import fs from 'node:fs';
import path from 'node:path';
import type { MediaFileInspection, ProjectMediaFormat } from './types';

const LOCAL_PROJECTS_PREFIX = '/projects/';

function isSafeRelativeProjectMediaPath(localPath: string): boolean {
  if (typeof localPath !== 'string' || localPath.trim().length === 0) return false;
  if (!localPath.startsWith(LOCAL_PROJECTS_PREFIX)) return false;
  if (
    localPath.includes('\\') ||
    localPath.includes('..') ||
    localPath.includes('?') ||
    localPath.includes('#') ||
    localPath.includes('\0')
  ) {
    return false;
  }
  return true;
}

function isValidPngBuffer(buf: Buffer): boolean {
  if (buf.length < 33) return false;
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(pngSig)) return false;
  if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') return false;
  // Ensure the final chunk trailer contains IEND
  return buf.includes(Buffer.from('IEND', 'ascii'));
}

function isValidJpegBuffer(buf: Buffer): boolean {
  if (buf.length < 4) return false;
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return false;
  // Require JPEG EOI marker (FF D9) near the end (allowing trailing null padding bytes only)
  let end = buf.length;
  while (end > 2 && buf[end - 1] === 0x00) {
    end -= 1;
  }
  if (end < 4) return false;
  return buf[end - 2] === 0xff && buf[end - 1] === 0xd9;
}

function isValidWebpBuffer(buf: Buffer): boolean {
  if (buf.length < 16) return false;
  if (buf.subarray(0, 4).toString('ascii') !== 'RIFF') return false;
  if (buf.subarray(8, 12).toString('ascii') !== 'WEBP') return false;
  const chunkType = buf.subarray(12, 16).toString('ascii');
  return chunkType === 'VP8 ' || chunkType === 'VP8L' || chunkType === 'VP8X';
}

function isValidSvgBuffer(buf: Buffer): boolean {
  if (buf.length === 0) return false;
  // Reject obvious binary files containing NUL bytes
  if (buf.includes(0x00)) return false;
  const text = buf.toString('utf8').replace(/^\uFEFF/, '').trim();
  if (text.includes('\uFFFD')) return false;
  const hasOpeningSvg = /<svg(?:\s|>|\/)/i.test(text);
  if (!hasOpeningSvg) return false;
  const hasClosingSvg = /<\/svg\s*>/i.test(text);
  const isSelfClosing = /<svg\b[^>]*\/>/i.test(text);
  return hasClosingSvg || isSelfClosing;
}

function detectFormat(buf: Buffer): ProjectMediaFormat | 'unknown' {
  if (isValidJpegBuffer(buf)) return 'jpeg';
  if (isValidPngBuffer(buf)) return 'png';
  if (isValidWebpBuffer(buf)) return 'webp';
  if (isValidSvgBuffer(buf)) return 'svg';
  return 'unknown';
}

/**
 * Build-time / test-time ONLY Node.js media inspector.
 *
 * DO NOT import this module from browser-facing React components or Vite
 * client bundles. Use it only in Node.js build scripts and automated tests.
 */
export function createNodeMediaInspector(
  publicDir: string = path.join(process.cwd(), 'public')
): (localPath: string) => MediaFileInspection {
  const projectsRoot = path.resolve(publicDir, 'projects');

  return (localPath: string): MediaFileInspection => {
    if (!isSafeRelativeProjectMediaPath(localPath)) {
      return {
        exists: false,
        format: 'unknown',
        corrupted: false,
        reason: `Unsafe or malformed local project media path "${String(localPath)}".`,
      };
    }

    const relativeSubPath = localPath.slice(LOCAL_PROJECTS_PREFIX.length);
    if (!relativeSubPath || relativeSubPath.startsWith('/')) {
      return {
        exists: false,
        format: 'unknown',
        corrupted: false,
        reason: `Malformed local project media path "${localPath}".`,
      };
    }

    const resolved = path.resolve(projectsRoot, relativeSubPath);
    const relativeToRoot = path.relative(projectsRoot, resolved);
    if (
      relativeToRoot.startsWith('..') ||
      path.isAbsolute(relativeToRoot) ||
      relativeToRoot.length === 0
    ) {
      return {
        exists: false,
        format: 'unknown',
        corrupted: false,
        reason: `Media path "${localPath}" escapes the approved projects directory.`,
      };
    }

    if (!fs.existsSync(resolved)) {
      return {
        exists: false,
        reason: `Referenced media file "${localPath}" does not exist on disk.`,
      };
    }

    let lstat: fs.Stats;
    try {
      lstat = fs.lstatSync(resolved);
    } catch {
      return {
        exists: false,
        reason: `Unable to inspect media file "${localPath}".`,
      };
    }

    if (lstat.isSymbolicLink()) {
      let realPath: string;
      try {
        realPath = fs.realpathSync(resolved);
      } catch {
        return {
          exists: false,
          reason: `Broken symlink referenced by "${localPath}".`,
        };
      }
      const realRoot = fs.existsSync(projectsRoot) ? fs.realpathSync(projectsRoot) : projectsRoot;
      const realRel = path.relative(realRoot, realPath);
      if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
        return {
          exists: false,
          reason: `Symlink "${localPath}" escapes the approved projects directory.`,
        };
      }
    }

    let stat: fs.Stats;
    try {
      stat = fs.statSync(resolved);
    } catch {
      return {
        exists: false,
        reason: `Unable to stat media file "${localPath}".`,
      };
    }

    if (!stat.isFile()) {
      return {
        exists: false,
        reason: `Referenced media path "${localPath}" is not a regular file.`,
      };
    }

    let buf: Buffer;
    try {
      buf = fs.readFileSync(resolved);
    } catch {
      return {
        exists: true,
        format: 'unknown',
        corrupted: true,
        reason: `Unable to read media file "${localPath}".`,
      };
    }

    if (buf.length === 0) {
      return {
        exists: true,
        format: 'unknown',
        corrupted: true,
        byteLength: 0,
        reason: `Referenced media file "${localPath}" is empty (0 bytes).`,
      };
    }

    const format = detectFormat(buf);
    if (format === 'unknown') {
      return {
        exists: true,
        format: 'unknown',
        corrupted: true,
        byteLength: buf.length,
        reason: `Referenced media file "${localPath}" is corrupted or has an unsupported file signature.`,
      };
    }

    return {
      exists: true,
      format,
      corrupted: false,
      byteLength: buf.length,
    };
  };
}

/**
 * Convenience default inspector anchored at `<cwd>/public`.
 */
export const inspectProjectMediaFromDisk = createNodeMediaInspector();
