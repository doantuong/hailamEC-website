import React, { useId } from 'react';

export const DIAGRAM_VIEWBOX = '0 0 480 300';
export const DIAGRAM_WIDTH = 480;
export const DIAGRAM_HEIGHT = 300;

export const DIAGRAM_PALETTE = {
  deepForest: '#0F2420',
  deepForestSurface: '#15312C',
  graphite: '#202B29',
  graphiteSurface: '#283633',
  engineeringGreen: '#2F7D62',
  mint: '#64D8BA',
  lightMint: '#CDEFE5',
  techBg: '#F1F6F4',
  white: '#FFFFFF',
  signatureRed: '#C81010',
  probeSignal: '#2F6878',
  borderLight: '#A8C1B9',
  borderDark: '#365C52',
  gridLight: '#CFDCD7',
  gridDark: '#64D8BA',
  textDark: '#162824',
  textMutedLight: '#49635C',
  textMutedDark: '#9EBAB1',
} as const;

export type DiagramDetailMode = 'compact' | 'full';

export interface DiagramComponentProps {
  lang: 'vi' | 'en';
  className?: string;
  decorative?: boolean;
  detail?: DiagramDetailMode;
}

export const FONT_MONO =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";
export const FONT_SANS =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function sanitizeSvgId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

export interface DiagramSvgShellProps {
  title: string;
  description: string;
  background: string;
  frameStroke: string;
  headerLeft: string;
  headerRight: string;
  headerColor: string;
  headerMutedColor: string;
  accentTopBar?: boolean;
  hideHeader?: boolean;
  className?: string;
  decorative?: boolean;
  children: React.ReactNode;
}

export function DiagramSvgShell({
  title,
  description,
  background,
  frameStroke,
  headerLeft,
  headerRight,
  headerColor,
  headerMutedColor,
  accentTopBar = true,
  hideHeader = false,
  className = '',
  decorative = false,
  children,
}: DiagramSvgShellProps) {
  const uid = sanitizeSvgId(useId());
  const titleId = `hlcap-t-${uid}`;
  const descId = `hlcap-d-${uid}`;

  const accessibilityProps = decorative
    ? {
        'aria-hidden': true as const,
        focusable: 'false' as const,
      }
    : {
        role: 'img' as const,
        'aria-labelledby': `${titleId} ${descId}`,
      };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={DIAGRAM_VIEWBOX}
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      className={className ? `block w-full h-auto ${className}` : 'block w-full h-auto'}
      fill="none"
      {...accessibilityProps}
    >
      {!decorative && (
        <>
          <title id={titleId}>{title}</title>
          <desc id={descId}>{description}</desc>
        </>
      )}

      {/* Canvas background */}
      <rect x="0" y="0" width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT} fill={background} />

      {/* Inner drawing content (may include TechnicalGrid) */}
      {children}

      {/* Safe-area engineering border & corner datum ticks */}
      <rect
        x="16"
        y="16"
        width="448"
        height="268"
        fill="none"
        stroke={frameStroke}
        strokeWidth="0.9"
      />
      <path
        d="M16 26 V16 H26 M454 16 H464 V26 M16 274 V284 H26 M454 284 H464 V274"
        fill="none"
        stroke={frameStroke}
        strokeWidth="1.4"
      />

      {accentTopBar && (
        <rect x="16" y="16" width="32" height="2.2" fill={DIAGRAM_PALETTE.signatureRed} />
      )}

      {!hideHeader && (
        <>
          {/* Subtle sheet header strip */}
          <text
            x="26"
            y="29"
            fill={headerColor}
            fontSize="7.5"
            fontFamily={FONT_MONO}
            fontWeight="700"
            letterSpacing="0.08em"
          >
            {headerLeft}
          </text>
          <text
            x="454"
            y="29"
            textAnchor="end"
            fill={headerMutedColor}
            fontSize="7.2"
            fontFamily={FONT_MONO}
            fontWeight="500"
            letterSpacing="0.05em"
          >
            {headerRight}
          </text>
        </>
      )}
    </svg>
  );
}

export function TechnicalGrid({
  stroke,
  opacity = 0.45,
  step = 20,
}: {
  stroke: string;
  opacity?: number;
  step?: number;
}) {
  const uid = sanitizeSvgId(useId());
  const patternId = `hlcap-grid-${uid}`;
  return (
    <g>
      <defs>
        <pattern
          id={patternId}
          width={step}
          height={step}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${step} 0 L 0 0 0 ${step}`}
            fill="none"
            stroke={stroke}
            strokeWidth="0.55"
            strokeOpacity={opacity}
          />
        </pattern>
      </defs>
      <rect
        x="16"
        y="16"
        width="448"
        height="268"
        fill={`url(#${patternId})`}
      />
    </g>
  );
}

export function ConnectionLine({
  d,
  stroke,
  strokeWidth = 2,
  dashed,
  opacity = 1,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  dashed?: string;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={dashed}
      strokeOpacity={opacity}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function ConnectionNode({
  cx,
  cy,
  r = 3,
  fill,
  stroke,
  strokeWidth = 1.4,
}: {
  cx: number;
  cy: number;
  r?: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? strokeWidth : undefined}
    />
  );
}

export function DirectionArrow({
  x,
  y,
  direction,
  fill,
  size = 5,
}: {
  x: number;
  y: number;
  direction: 'right' | 'left' | 'down' | 'up';
  fill: string;
  size?: number;
}) {
  const half = size * 0.65;
  let points: string;
  switch (direction) {
    case 'right':
      points = `${x},${y} ${x - size},${y - half} ${x - size},${y + half}`;
      break;
    case 'left':
      points = `${x},${y} ${x + size},${y - half} ${x + size},${y + half}`;
      break;
    case 'down':
      points = `${x},${y} ${x - half},${y - size} ${x + half},${y - size}`;
      break;
    case 'up':
      points = `${x},${y} ${x - half},${y + size} ${x + half},${y + size}`;
      break;
  }
  return <polygon points={points} fill={fill} />;
}

export function EquipmentFrame({
  x,
  y,
  width,
  height,
  fill,
  stroke,
  strokeWidth = 1.6,
  rx = 2,
  headerHeight,
  headerFill,
  dashed,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  rx?: number;
  headerHeight?: number;
  headerFill?: string;
  dashed?: string;
  children?: React.ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed}
      />
      {headerHeight && headerFill && (
        <rect
          x={x + 0.8}
          y={y + 0.8}
          width={Math.max(0, width - 1.6)}
          height={headerHeight}
          fill={headerFill}
        />
      )}
      {children}
    </g>
  );
}

export function EngineeringLabel({
  x,
  y,
  children,
  fill,
  fontSize = 8.5,
  weight = 600,
  anchor = 'start',
  mono = true,
  letterSpacing,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  fill: string;
  fontSize?: number;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  mono?: boolean;
  letterSpacing?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={fontSize}
      fontWeight={weight}
      fontFamily={mono ? FONT_MONO : FONT_SANS}
      textAnchor={anchor}
      dominantBaseline="alphabetic"
      letterSpacing={letterSpacing}
    >
      {children}
    </text>
  );
}

export interface DocumentTableColumn {
  label: string;
  width: number;
  mono?: boolean;
}

export interface DocumentTableProps {
  x: number;
  y: number;
  columns: readonly DocumentTableColumn[];
  rows: readonly (readonly string[])[];
  headerHeight?: number;
  rowHeight?: number;
  highlightedRowIndex?: number;
  headerFill: string;
  headerTextColor: string;
  borderColor: string;
  textColor: string;
  highlightFill: string;
  highlightAccent: string;
}

export function DocumentTable({
  x,
  y,
  columns,
  rows,
  headerHeight = 24,
  rowHeight = 28,
  highlightedRowIndex,
  headerFill,
  headerTextColor,
  borderColor,
  textColor,
  highlightFill,
  highlightAccent,
}: DocumentTableProps) {
  const totalWidth = columns.reduce((acc, col) => acc + col.width, 0);
  const totalHeight = headerHeight + rows.length * rowHeight;

  const colOffsets: number[] = [];
  let cursor = 0;
  for (const col of columns) {
    colOffsets.push(cursor);
    cursor += col.width;
  }

  return (
    <g transform={`translate(${x},${y})`}>
      {/* Table body border */}
      <rect
        x="0"
        y="0"
        width={totalWidth}
        height={totalHeight}
        fill={DIAGRAM_PALETTE.white}
        stroke={borderColor}
        strokeWidth="1.2"
      />
      {/* Header band */}
      <rect
        x="0"
        y="0"
        width={totalWidth}
        height={headerHeight}
        fill={headerFill}
      />
      <line
        x1="0"
        y1={headerHeight}
        x2={totalWidth}
        y2={headerHeight}
        stroke={borderColor}
        strokeWidth="1.1"
      />

      {/* Header labels */}
      {columns.map((col, idx) => (
        <EngineeringLabel
          key={col.label}
          x={colOffsets[idx] + 8}
          y={headerHeight - 8}
          fill={headerTextColor}
          fontSize={7.8}
          weight={700}
          letterSpacing="0.04em"
        >
          {col.label}
        </EngineeringLabel>
      ))}

      {/* Rows */}
      {rows.map((cells, rowIdx) => {
        const ry = headerHeight + rowIdx * rowHeight;
        const isHighlighted = rowIdx === highlightedRowIndex;
        return (
          <g key={`row-${rowIdx}`}>
            {isHighlighted && (
              <>
                <rect
                  x="0.6"
                  y={ry + 0.5}
                  width={totalWidth - 1.2}
                  height={rowHeight - 1}
                  fill={highlightFill}
                />
                <rect
                  x="0"
                  y={ry}
                  width="3"
                  height={rowHeight}
                  fill={highlightAccent}
                />
              </>
            )}
            {rowIdx > 0 && (
              <line
                x1="0"
                y1={ry}
                x2={totalWidth}
                y2={ry}
                stroke={borderColor}
                strokeOpacity="0.65"
                strokeWidth="0.8"
              />
            )}
            {cells.map((cell, colIdx) => (
              <EngineeringLabel
                key={`cell-${rowIdx}-${colIdx}`}
                x={colOffsets[colIdx] + 8}
                y={ry + rowHeight * 0.64}
                fill={
                  isHighlighted && colIdx === 0
                    ? DIAGRAM_PALETTE.deepForest
                    : textColor
                }
                fontSize={colIdx === 0 ? 8.8 : 8.2}
                weight={colIdx === 0 ? 700 : 500}
                mono={columns[colIdx]?.mono !== false}
              >
                {cell}
              </EngineeringLabel>
            ))}
          </g>
        );
      })}

      {/* Column dividers */}
      {colOffsets.slice(1).map((ox) => (
        <line
          key={`col-${ox}`}
          x1={ox}
          y1="0"
          x2={ox}
          y2={totalHeight}
          stroke={borderColor}
          strokeOpacity="0.5"
          strokeWidth="0.7"
        />
      ))}
    </g>
  );
}
