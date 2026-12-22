# HAILAM E&C — PHASE 11A TECHNICAL VIDEO INVENTORY & AUDIT

**Audit Date:** 2026-12-21  
**Source of Truth:** `content/video-catalog.csv` + `content/video-topics-content.ts` (`TOPIC_CONTENT_MAP`)  
**Catalog Baseline:** 34 records (`HLVID-001`–`HLVID-034`), 0 published, 34 `ready_for_review`, 0 errors, 0 warnings  
**Known Company Channels:** TikTok `https://www.tiktok.com/@hailam.ec` | Facebook `https://www.facebook.com/profile.php?id=61580355839912` | YouTube (owner uploading progressively; 0 URLs in catalog)  
**Terminology Notice:** Bilingual article entries in `content/video-topics-part*.ts` are structured **educational guide content** — NOT verbatim video transcripts (`transcript` field is empty on all 34 records).

---

## 1. Executive Summary Metrics

| Metric | Verified Value | Status |
|---|---|---|
| Total catalog rows | `34` (`HLVID-001`–`HLVID-034`) | `VERIFIED` |
| Parse / preview / prod errors | `0` / `0` / `0` (`0` warnings) | `VERIFIED` |
| Publication status | `34` `ready_for_review`, `0` `published`, `0` `draft`, `0` `archived` | `VERIFIED` |
| TikTok URLs | `34/34` (`URL_VALID`, `0` duplicates, `HTTP/2 200` header check) | `VERIFIED` (playback `NOT TESTED`) |
| Facebook Reel URLs | `9/34` (`HLVID-003`–`HLVID-011`, `URL_VALID`, `HTTP/2 200` header check) | `VERIFIED` (playback `NOT TESTED`) |
| YouTube URLs | `0/34` | `MISSING DATA` |
| Aspect ratio | `34/34` `9:16` (`0` `16:9`) | `VERIFIED` |
| Missing `thumbnail` | `34/34` empty | `MISSING DATA` |
| Missing `duration_seconds` | `34/34` empty | `MISSING DATA` |
| Missing `published_date` | `34/34` empty | `MISSING DATA` |
| Missing `video_language` | `34/34` empty | `MISSING DATA` |
| Bilingual VI/EN articles present | `34/34` (`0` duplicates, `0` placeholders, `0` broken related links) | `VERIFIED` |
| Technical tables (`VI` / `EN`) | `16` / `16` (`32` bilingual HTML pages when all 34 published) | `VERIFIED` |
| Technical formulas (`VI`) | `1` (`HLVID-032`) | `VERIFIED` |
| Engineering `reviewNotice` entries | `6` (`HLVID-002`, `003`, `004`, `010`, `024`, `030`) | `REQUIRES REVIEW` |
| `VideoObject` JSON-LD emitted | `0/34` (returns `null` due to missing `thumbnail` + `published_date`) | `MISSING DATA` |
| Headless iframe/playback QA | Playwright/Chromium unavailable in environment | `NOT TESTED` |

---

## 2. Category Distribution & Recommended Customer-Facing Tags

| Internal Category (`KNOWLEDGE_CATEGORIES`) | Video Count | Homepage Anchor | Notes |
|---|---:|---:|---|
| `instrumentation` | 19 | — | Core measurement, control valves, level, flow, DP, HART, 4–20 mA, shielding |
| `engineering-practice` | 10 | — | P&ID, deliverables, specs, datasheets, I/O list, index, loop/cable/C&E |
| `plc-scada` | 4 | — | PLC comms, sensor interfacing, 0–10 V vs 4–20 mA, RJ45 troubleshooting |
| `energy-efficiency` | 1 | — | Solar-to-hydrogen overview (`HLVID-004`) |
| `industrial-electrical` | 0 | 1 | Candidate for future videos (voltage drop, motor sizing, MCC) |
| `industrial-automation` | 0 | 0 | Existing PLC/SCADA topics overlap conceptually; map via tags/service slugs |
| `environmental-monitoring` | 0 | 0 | No dedicated video yet; flow/level topics cross-link as secondary |

**Recommended Customer-Facing Tags (for Phase 11B filtering, without breaking internal category IDs):**
- Engineering Documentation (P&ID, Spec, Datasheet, Index, I/O List, Cable Schedule, Loop Diagram, Cause & Effect)
- Control Valves & Actuators (`HLVID-019`–`HLVID-021`)
- Level Measurement (`HLVID-017`, `HLVID-023`–`HLVID-027`)
- Flow Measurement (`HLVID-003`, `HLVID-028`, `HLVID-029`, `HLVID-031`)
- 4–20 mA & Signal Loops (`HLVID-002`, `HLVID-009`, `HLVID-030`, `HLVID-032`, `HLVID-033`)
- PLC & Fieldbus (`HLVID-001`, `HLVID-018`, `HLVID-034`)
- Commissioning & Troubleshooting (`HLVID-005`, `HLVID-024`, `HLVID-029`, `HLVID-030`, `HLVID-034`)

---

## 3. Complete 34-Topic Inventory Table (22 Columns)

URL verification legend: `URL_VALID` (syntax/provider ID parsed & unique), `SOURCE_ACCESSIBLE*` (returned `HTTP/2 200` via `curl -I` header check only; body/deleted-video/login wall not parsed), `EMBED_RENDERED` (`NOT_TESTED` — no Chromium), `PLAYBACK_CONFIRMED` (`NOT_TESTED` — no Chromium).

| ID | Slug | Category | Title (VI) | Title (EN) | Status | Aspect | TikTok URL | FB Reel URL | YouTube URL | URL Check | Primary Provider | Embed URL | Thumbnail | Duration | Pub Date | Video Lang | Tables VI/EN | Formulas | Review Notice | Related Tools | Tags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---:|---:|---|---|---|
| HLVID-001 | `plc-phan-biet-du-lieu-nhiet-do-va-ap-suat-tren-cung-duong-truyen` | `plc-scada` | PLC phân biệt dữ liệu nhiệt độ và áp suất trên cùng đường truyền | How a PLC distinguishes temperature and pressure data on the same communication link | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7655258636440063239) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7655258636440063239` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | plc-analog-scaling, plc-io-estimator | PLC & Fieldbus |
| HLVID-002 | `nguyen-ly-truyen-thong-hart` | `instrumentation` | Nguyên lý truyền thông HART | HART communication operating principle | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7652975869211839751) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7652975869211839751` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | `YES` | 4-20ma-loop-scaling, plc-analog-scaling | Fieldbus & HART |
| HLVID-003 | `vortex-flowmeter-do-luu-luong-bang-cach-nao` | `instrumentation` | Vortex Flowmeter đo lưu lượng bằng cách nào? | How does a Vortex Flowmeter measure flow? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7685568563326831880) | [Reel](https://www.facebook.com/reel/1928622135185034/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7685568563326831880` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | `YES` | — | Flow Measurement |
| HLVID-004 | `tu-dien-mat-troi-den-hydrogen-va-phat-dien-tro-lai` | `energy-efficiency` | Từ điện mặt trời đến hydrogen và phát điện trở lại | From solar power to green hydrogen and power regeneration | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7682643871045537031) | [Reel](https://www.facebook.com/reel/1583560456752495/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7682643871045537031` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | `YES` | — | Energy & Process Overview |
| HLVID-005 | `plc-nhan-tin-hieu-da-du-de-xac-nhan-loop-dung-chua` | `instrumentation` | PLC nhận tín hiệu đã đủ để xác nhận loop đúng chưa? | Is signal presence on the PLC enough to verify an instrument loop? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7681951895694494983) | [Reel](https://www.facebook.com/reel/877778601932451/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7681951895694494983` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | 4-20ma-loop-scaling, plc-analog-scaling | Commissioning & Loop Check |
| HLVID-006 | `can-gi-ngoai-p-id-de-lap-transmitter` | `engineering-practice` | Cần gì ngoài P&ID để lắp transmitter? | What is needed beyond a P&ID to install a transmitter? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7681946059140009224) | [Reel](https://www.facebook.com/reel/1129355579519414/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7681946059140009224` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | — | Engineering Documentation |
| HLVID-007 | `instrument-selection-va-lua-chon-transmitter` | `instrumentation` | Instrument Selection và lựa chọn transmitter | Instrument selection and transmitter specification | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7681567884711087378) | [Reel](https://www.facebook.com/reel/2155950248685738/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7681567884711087378` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | 4-20ma-loop-scaling | Instrumentation Selection |
| HLVID-008 | `cable-schedule-va-truy-tim-tuyen-cap` | `engineering-practice` | Cable Schedule và truy tìm tuyến cáp | Cable Schedule and cable routing traceability | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7679331785347452178) | [Reel](https://www.facebook.com/reel/29132528349681075/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7679331785347452178` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | voltage-drop | Engineering Documentation |
| HLVID-009 | `loop-diagram-va-duong-di-tin-hieu-420-ma` | `engineering-practice` | Loop Diagram và đường đi tín hiệu 4–20 mA | Loop Diagram and 4–20 mA signal path | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7679075705598070024) | [Reel](https://www.facebook.com/reel/1383458560522922/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7679075705598070024` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | 4-20ma-loop-scaling | Engineering Documentation |
| HLVID-010 | `cause-effect-trong-dieu-khien-cong-nghiep` | `engineering-practice` | Cause & Effect trong điều khiển công nghiệp | Cause & Effect matrix in industrial control | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7678228617842740487) | [Reel](https://www.facebook.com/reel/2642109806308252/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7678228617842740487` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | `YES` | plc-io-estimator | Control Logic & Safety Docs |
| HLVID-011 | `instrument-specification-la-gi` | `engineering-practice` | Instrument Specification là gì? | What is an Instrument Specification? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7677627057374874887) | [Reel](https://www.facebook.com/reel/2075395213060978/) | — | TT/FB: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7677627057374874887` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | — | Engineering Documentation |
| HLVID-012 | `i-o-list-tu-p-id-den-plc-va-dcs` | `engineering-practice` | I/O List từ P&ID đến PLC và DCS | I/O List from P&ID to PLC and DCS | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7676762531863612680) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7676762531863612680` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | plc-io-estimator, plc-analog-scaling | Engineering Documentation |
| HLVID-013 | `instrument-datasheet-la-gi` | `engineering-practice` | Instrument Datasheet là gì? | What is an Instrument Datasheet? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7675375437505203464) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7675375437505203464` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Engineering Documentation |
| HLVID-014 | `instrument-index-trong-quan-ly-du-lieu-thiet-bi` | `engineering-practice` | Instrument Index trong quản lý dữ liệu thiết bị | Instrument Index in equipment data management | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7674285213094038792) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7674285213094038792` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | plc-io-estimator | Engineering Documentation |
| HLVID-015 | `doc-so-do-p-id` | `engineering-practice` | Đọc sơ đồ P&ID | How to read a P&ID diagram | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7674272989604547847) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7674272989604547847` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | P&ID & Engineering Basics |
| HLVID-016 | `tu-p-id-den-ho-so-thiet-ke-ky-thuat` | `engineering-practice` | Từ P&ID đến hồ sơ thiết kế kỹ thuật | From P&ID to detailed engineering deliverables | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7674168846533610759) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7674168846533610759` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | plc-io-estimator | Engineering Documentation |
| HLVID-017 | `nguyen-ly-guided-wave-radar` | `instrumentation` | Nguyên lý Guided Wave Radar | Guided Wave Radar (GWR) operating principle | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7670801837636865298) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7670801837636865298` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | 4-20ma-loop-scaling | Level Measurement |
| HLVID-018 | `plc-giao-tiep-voi-cam-bien-nhu-the-nao` | `plc-scada` | PLC giao tiếp với cảm biến như thế nào? | How does a PLC communicate with sensors? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7670537044757613831) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7670537044757613831` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | plc-io-estimator, plc-analog-scaling | PLC & Fieldbus |
| HLVID-019 | `dieu-gi-giup-control-valve-hoat-dong-chinh-xac` | `instrumentation` | Điều gì giúp Control Valve hoạt động chính xác? | What enables accurate Control Valve operation? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7670194351498202386) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7670194351498202386` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | 4-20ma-loop-scaling | Control Valves & Actuators |
| HLVID-020 | `cau-tao-ben-trong-control-valve` | `instrumentation` | Cấu tạo bên trong Control Valve | Internal construction of a Control Valve | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7669005120717278472) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7669005120717278472` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | — | Control Valves & Actuators |
| HLVID-021 | `vai-tro-cua-control-valve` | `instrumentation` | Vai trò của Control Valve | Role of the Control Valve in process loops | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7668588369445752082) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7668588369445752082` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Control Valves & Actuators |
| HLVID-022 | `khi-nao-nen-dung-do-chenh-ap-dp` | `instrumentation` | Khi nào nên dùng đo chênh áp DP? | When should you use differential pressure (DP) measurement? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7668556205089918216) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7668556205089918216` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | 4-20ma-loop-scaling | Pressure & DP Measurement |
| HLVID-023 | `chon-radar-hay-ultrasonic-de-do-muc` | `instrumentation` | Chọn Radar hay Ultrasonic để đo mức? | Should you choose Radar or Ultrasonic for level measurement? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7664072292216933639) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7664072292216933639` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | — | Level Measurement |
| HLVID-024 | `do-muc-sieu-am-khi-bon-gan-day` | `instrumentation` | Đo mức siêu âm khi bồn gần đầy | Ultrasonic level measurement when a tank is nearly full | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7663522608608054536) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7663522608608054536` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | `YES` | — | Level Measurement |
| HLVID-025 | `nguyen-ly-do-muc-sieu-am-khong-tiep-xuc` | `instrumentation` | Nguyên lý đo mức siêu âm không tiếp xúc | Non-contact ultrasonic level measurement principle | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7663093154928659730) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7663093154928659730` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Level Measurement |
| HLVID-026 | `nguyen-ly-do-muc-radar-khong-tiep-xuc` | `instrumentation` | Nguyên lý đo mức radar không tiếp xúc | Non-contact radar level measurement principle | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7662785881824120082) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7662785881824120082` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Level Measurement |
| HLVID-027 | `level-transmitter-do-muc-bang-cach-nao` | `instrumentation` | Level Transmitter đo mức bằng cách nào? | How does a Level Transmitter measure level? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7662685990112300296) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7662685990112300296` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | plc-analog-scaling | Level Measurement |
| HLVID-028 | `nguyen-ly-luu-luong-ke-dien-tu` | `instrumentation` | Nguyên lý lưu lượng kế điện từ | Electromagnetic flowmeter operating principle | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7662556617950416136) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7662556617950416136` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Flow Measurement |
| HLVID-029 | `sai-so-do-luu-luong-khi-ong-khong-day` | `instrumentation` | Sai số đo lưu lượng khi ống không đầy | Flow measurement error in partially filled pipes | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7662029005687721224) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7662029005687721224` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | No | — | Flow Measurement |
| HLVID-030 | `dau-shield-va-nhieu-tin-hieu` | `instrumentation` | Đấu shield và nhiễu tín hiệu | Cable shield termination and signal noise | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7661063779219819783) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7661063779219819783` | MISSING | MISSING | MISSING | MISSING | 0/0 | 0 | `YES` | — | Signal Integrity & Shielding |
| HLVID-031 | `flowmeter-do-luu-luong-nhu-the-nao` | `instrumentation` | Flowmeter đo lưu lượng như thế nào? | How does an industrial Flowmeter measure flow? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7660793179691552018) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7660793179691552018` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | — | Flow Measurement |
| HLVID-032 | `tin-hieu-420-ma-truyen-duoc-bao-xa` | `instrumentation` | Tín hiệu 4–20 mA truyền được bao xa? | How far can a 4–20 mA signal travel? | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7660513387691953415) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7660513387691953415` | MISSING | MISSING | MISSING | MISSING | 0/0 | 1 | No | 4-20ma-loop-scaling, voltage-drop | 4–20 mA & Signal Loops |
| HLVID-033 | `so-sanh-tin-hieu-010-v-va-420-ma` | `plc-scada` | So sánh tín hiệu 0–10 V và 4–20 mA | Comparing 0–10 V and 4–20 mA analog signals | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7660435130531515656) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7660435130531515656` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | 4-20ma-loop-scaling, plc-analog-scaling | 4–20 mA & Signal Loops |
| HLVID-034 | `cung-cap-rj45-nhung-plc-khong-giao-tiep-duoc` | `plc-scada` | Cùng cáp RJ45 nhưng PLC không giao tiếp được | Same RJ45 cable, yet the PLC fails to communicate | `ready_for_review` | `9:16` | [TikTok](https://www.tiktok.com/@hailam.ec/video/7659460220158102792) | — | — | TT: `URL_VALID` + `SOURCE_ACCESSIBLE*` | `tiktok` | `https://www.tiktok.com/embed/v2/7659460220158102792` | MISSING | MISSING | MISSING | MISSING | 1/1 | 0 | No | plc-io-estimator | Commissioning & Troubleshooting |

---

## 4. Complete Commercial Service, Calculator, RFQ & Editorial Score Matrix

> **Editorial Score Disclaimer (A–F, 1–10):** Qualitative internal readiness & editorial assessment — **NOT** traffic, search volume, revenue, or conversion data. Criteria: **A** Engineering Credibility, **B** Commercial RFQ Value, **C** Educational/Search Usefulness, **D** Service/Calculator Alignment, **E** Content Completeness, **F** Cross-Platform Readiness (8 = TikTok+FB, 6 = TikTok only).

| ID | Primary Service Slug | Secondary Service Slugs | RFQ Intent | Calculators | CTA (VI) | CTA (EN) | A | B | C | D | E | F | Avg | Wave | Readiness |
|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| HLVID-001 | `industrial-automation` | `instrumentation-control`, `commissioning-troubleshooting` | `consultation` | plc-analog-scaling, plc-io-estimator | Trao đổi tích hợp truyền thông PLC & chuẩn hóa tag SCADA | Discuss PLC communication integration & SCADA tag mapping | 8 | 8 | 8 | 9 | 8 | 6 | **7.8** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-002 | `instrumentation-control` | `commissioning-troubleshooting` | `consultation` | 4-20ma-loop-scaling, plc-analog-scaling | Tư vấn thiết kế vòng lặp 4–20 mA & chuẩn HART | Consult on 4–20 mA loop & HART engineering design | 9 | 8 | 9 | 9 | 8 | 6 | **8.2** | Wave 2 (Review) | `REQUIRES_REVIEW` |
| HLVID-003 | `instrumentation-control` | `engineering-outsourcing` | `quote` | — | Yêu cầu tư vấn lựa chọn lưu lượng kế Vortex & lắp đặt | Request Vortex flowmeter selection & installation review | 8 | 8 | 8 | 8 | 8 | 8 | **8.0** | Wave 2 (Review) | `REQUIRES_REVIEW` |
| HLVID-004 | `industrial-electrical` | `industrial-automation`, `environmental-monitoring` | `consultation` | — | Trao đổi giải pháp giám sát năng lượng & tự động hóa | Discuss energy monitoring & automation integration | 7 | 5 | 6 | 5 | 7 | 8 | **6.3** | Wave 3 (Review) | `REQUIRES_REVIEW` |
| HLVID-005 | `commissioning-troubleshooting` | `instrumentation-control`, `industrial-automation` | `consultation` | 4-20ma-loop-scaling, plc-analog-scaling | Đặt tư vấn loop check & chạy thử tín hiệu đo lường | Request loop-check & instrumentation commissioning support | 9 | 9 | 9 | 10 | 9 | 8 | **9.0** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-006 | `engineering-outsourcing` | `instrumentation-control` | `sample` | — | Yêu cầu mẫu hồ sơ thiết kế chi tiết đo lường | Request a sample I&C detailed engineering deliverable | 10 | 10 | 9 | 9 | 9 | 8 | **9.2** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-007 | `instrumentation-control` | `engineering-outsourcing` | `quote` | 4-20ma-loop-scaling | Yêu cầu báo giá & tư vấn lựa chọn transmitter | Request transmitter selection & engineering quote | 8 | 9 | 8 | 8 | 8 | 8 | **8.2** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-008 | `engineering-outsourcing` | `industrial-electrical`, `instrumentation-control` | `sample` | voltage-drop | Yêu cầu mẫu bảng Cable Schedule E&I | Request a sample E&I Cable Schedule deliverable | 9 | 9 | 9 | 9 | 8 | 8 | **8.7** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-009 | `engineering-outsourcing` | `instrumentation-control`, `commissioning-troubleshooting` | `sample` | 4-20ma-loop-scaling | Yêu cầu mẫu sơ đồ Loop Diagram 4–20 mA | Request a sample 4–20 mA Loop Diagram deliverable | 9 | 9 | 9 | 9 | 8 | 8 | **8.7** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-010 | `engineering-outsourcing` | `industrial-automation`, `commissioning-troubleshooting` | `consultation` | plc-io-estimator | Trao đổi rà soát ma trận Cause & Effect (phi-SIS/phối hợp) | Discuss Cause & Effect matrix engineering support | 9 | 9 | 8 | 8 | 8 | 8 | **8.3** | Wave 2 (Review) | `REQUIRES_REVIEW` |
| HLVID-011 | `engineering-outsourcing` | `instrumentation-control` | `sample` | — | Yêu cầu mẫu tài liệu Instrument Specification | Request a sample Instrument Specification deliverable | 9 | 9 | 8 | 8 | 8 | 8 | **8.3** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-012 | `engineering-outsourcing` | `industrial-automation`, `instrumentation-control` | `sample` | plc-io-estimator, plc-analog-scaling | Yêu cầu mẫu I/O List chuẩn cho PLC/DCS | Request a sample PLC/DCS I/O List deliverable | 9 | 10 | 9 | 10 | 8 | 6 | **8.7** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-013 | `engineering-outsourcing` | `instrumentation-control` | `sample` | — | Yêu cầu mẫu Instrument Datasheet dự án | Request a sample Instrument Datasheet deliverable | 8 | 9 | 8 | 8 | 7 | 6 | **7.7** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-014 | `engineering-outsourcing` | `instrumentation-control`, `industrial-automation` | `sample` | plc-io-estimator | Yêu cầu mẫu Instrument Index quản lý tag thiết bị | Request a sample Instrument Index tag database | 9 | 10 | 8 | 9 | 8 | 6 | **8.3** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-015 | `engineering-outsourcing` | `instrumentation-control` | `consultation` | — | Trao đổi triển khai bóc tách kỹ thuật từ P&ID | Discuss engineering extraction from P&ID drawings | 8 | 8 | 9 | 7 | 6 | 6 | **7.3** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-016 | `engineering-outsourcing` | `instrumentation-control` | `quote` | plc-io-estimator | Yêu cầu báo giá trọn gói hồ sơ thiết kế chi tiết từ P&ID | Request a quote for P&ID-to-detailed-engineering packages | 8 | 9 | 8 | 8 | 7 | 6 | **7.7** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-017 | `instrumentation-control` | `environmental-monitoring` | `quote` | 4-20ma-loop-scaling | Tư vấn ứng dụng cảm biến mức Guided Wave Radar | Consult on Guided Wave Radar level measurement | 8 | 7 | 8 | 8 | 7 | 6 | **7.3** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-018 | `industrial-automation` | `instrumentation-control` | `consultation` | plc-io-estimator, plc-analog-scaling | Trao đổi kiến trúc kết nối cảm biến và PLC | Discuss PLC-to-sensor interfacing architecture | 8 | 8 | 9 | 9 | 8 | 6 | **8.0** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-019 | `instrumentation-control` | `commissioning-troubleshooting` | `quote` | 4-20ma-loop-scaling | Tư vấn hiệu chỉnh & lựa chọn van điều khiển | Consult on control valve sizing & accuracy | 8 | 8 | 8 | 8 | 7 | 6 | **7.5** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-020 | `instrumentation-control` | `commissioning-troubleshooting` | `consultation` | — | Trao đổi kỹ thuật & bảo trì van điều khiển | Discuss control valve engineering & maintenance | 8 | 7 | 8 | 7 | 8 | 6 | **7.3** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-021 | `instrumentation-control` | `industrial-automation` | `consultation` | — | Tư vấn tích hợp vòng điều khiển quá trình với van | Consult on control valve loop integration | 7 | 7 | 8 | 7 | 7 | 6 | **7.0** | Wave 3 | `READY_WITH_METADATA_GAP` |
| HLVID-022 | `instrumentation-control` | `engineering-outsourcing` | `quote` | 4-20ma-loop-scaling | Tư vấn lựa chọn thiết bị đo chênh áp DP | Consult on DP transmitter selection | 8 | 8 | 8 | 8 | 7 | 6 | **7.5** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-023 | `instrumentation-control` | `environmental-monitoring` | `quote` | — | Nhận tư vấn chọn Radar hay Ultrasonic cho bồn chứa | Get guidance choosing Radar vs Ultrasonic level sensors | 8 | 8 | 9 | 7 | 8 | 6 | **7.7** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-024 | `instrumentation-control` | `commissioning-troubleshooting` | `consultation` | — | Tư vấn xử lý lỗi vùng mù cảm biến siêu âm | Consult on ultrasonic dead-band installation issues | 8 | 7 | 8 | 7 | 7 | 6 | **7.2** | Wave 3 (Review) | `REQUIRES_REVIEW` |
| HLVID-025 | `instrumentation-control` | `environmental-monitoring` | `consultation` | — | Tư vấn ứng dụng đo mức siêu âm không tiếp xúc | Consult on non-contact ultrasonic level measurement | 7 | 6 | 8 | 6 | 6 | 6 | **6.5** | Wave 3 | `READY_WITH_METADATA_GAP` |
| HLVID-026 | `instrumentation-control` | `environmental-monitoring` | `consultation` | — | Tư vấn ứng dụng đo mức radar không tiếp xúc | Consult on non-contact radar level measurement | 7 | 7 | 8 | 6 | 7 | 6 | **6.8** | Wave 3 | `READY_WITH_METADATA_GAP` |
| HLVID-027 | `instrumentation-control` | `industrial-automation` | `consultation` | plc-analog-scaling | Trao đổi lựa chọn và scaling Level Transmitter | Discuss level transmitter selection & scaling | 7 | 7 | 8 | 8 | 7 | 6 | **7.2** | Wave 3 | `READY_WITH_METADATA_GAP` |
| HLVID-028 | `instrumentation-control` | `environmental-monitoring` | `quote` | — | Tư vấn lựa chọn lưu lượng kế điện từ (Magmeter) | Consult on electromagnetic flowmeter selection | 8 | 7 | 8 | 7 | 7 | 6 | **7.2** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-029 | `instrumentation-control` | `commissioning-troubleshooting`, `environmental-monitoring` | `consultation` | — | Tư vấn khắc phục sai số đo lưu lượng thực tế | Consult on field flow-measurement error troubleshooting | 8 | 7 | 8 | 7 | 7 | 6 | **7.2** | Wave 2 | `READY_WITH_METADATA_GAP` |
| HLVID-030 | `commissioning-troubleshooting` | `industrial-electrical`, `instrumentation-control` | `consultation` | — | Tư vấn xử lý nhiễu tín hiệu và đấu shield công nghiệp | Consult on industrial signal-noise & shield grounding | 9 | 8 | 9 | 8 | 7 | 6 | **7.8** | Wave 2 (Review) | `REQUIRES_REVIEW` |
| HLVID-031 | `instrumentation-control` | `environmental-monitoring` | `consultation` | — | Tư vấn chọn công nghệ đo lưu lượng công nghiệp | Consult on industrial flowmeter technology selection | 7 | 7 | 8 | 7 | 7 | 6 | **7.0** | Wave 3 | `READY_WITH_METADATA_GAP` |
| HLVID-032 | `instrumentation-control` | `industrial-electrical`, `engineering-outsourcing` | `consultation` | 4-20ma-loop-scaling, voltage-drop | Kiểm tra tính toán điện trở tải & sụt áp vòng 4–20 mA | Verify 4–20 mA loop resistance & cable voltage drop | 9 | 9 | 10 | 10 | 9 | 6 | **8.8** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-033 | `industrial-automation` | `instrumentation-control` | `consultation` | 4-20ma-loop-scaling, plc-analog-scaling | Tư vấn thiết kế tín hiệu analog 4–20 mA cho PLC | Consult on analog 4–20 mA vs 0–10 V PLC design | 9 | 8 | 10 | 10 | 8 | 6 | **8.5** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |
| HLVID-034 | `commissioning-troubleshooting` | `industrial-automation` | `consultation` | plc-io-estimator | Hỗ trợ xử lý sự cố truyền thông mạng PLC tại hiện trường | Request field PLC communication troubleshooting support | 9 | 9 | 9 | 9 | 9 | 6 | **8.5** | Wave 1 (Top 10) | `READY_WITH_METADATA_GAP` |

---

## 5. Exact Review Notices Requiring Owner Engineering Sign-Off (6 Topics)

In `mode: "preview"` these notices display to reviewers; in `mode: "published"` they are **automatically stripped**. Therefore, owner engineering review is mandatory before flipping any of these 6 rows to `published`.

- **HLVID-002**
  - VI: Kiểm tra điện trở tải tối thiểu/tối đa và tài liệu chuẩn HART chính thức trước khi chốt thiết kế phần cứng.
  - EN: Verify minimum/maximum loop resistance and official HART documentation before finalizing hardware design.
- **HLVID-003**
  - VI: Thông số đoạn ống thẳng thượng/hạ lưu, số Reynolds tối thiểu và bù áp suất–nhiệt độ cần xác nhận theo tài liệu nhà sản xuất.
  - EN: Confirm upstream/downstream straight-run lengths, minimum Reynolds number, and P/T compensation requirements against OEM sizing data.
- **HLVID-004**
  - VI: Các hệ thống liên quan đến hydrogen có yêu cầu nghiêm ngặt về phân vùng nguy hiểm cháy nổ và an toàn quá trình; luôn rà soát theo quy chuẩn chuyên ngành áp dụng.
  - EN: Hydrogen systems involve strict hazardous-area classification and process safety requirements; always verify against applicable codes and standards.
- **HLVID-010**
  - VI: Các liên động liên quan đến an toàn quá trình (SIS/ESD) cần được rà soát độc lập bởi kỹ sư an toàn quá trình theo quy chuẩn dự án.
  - EN: Safety-related interlocks (SIS/ESD) require independent process safety review in accordance with project standards.
- **HLVID-024**
  - VI: Giá trị vùng mù (blocking distance) khác nhau tùy model và tần số đầu dò; luôn tra datasheet nhà sản xuất.
  - EN: Exact blocking distance varies by sensor model and frequency; always verify against the OEM datasheet.
- **HLVID-030**
  - VI: Yêu cầu nối đất shield tần số cao (truyền thông công nghiệp) và mạch an toàn nội tại (IS) cần tuân thủ cụ thể tài liệu nhà sản xuất và quy chuẩn nối đất dự án.
  - EN: High-frequency fieldbus and intrinsic safety (IS) shield grounding must follow OEM guidelines and project earthing specifications.

---

## 6. Recommended First 10 Topics for Owner Review (Wave 1)

Selection rationale: **0 active `reviewNotice` items**, **5/10 already cross-posted to both TikTok + Facebook**, **8/10 linked to existing engineering calculators**, **7/10 include structured bilingual tables**, **1 includes a technical formula (`HLVID-032`)**, and balanced commercial coverage across Engineering Outsourcing, Instrumentation & Control, Industrial Automation, and Commissioning & Troubleshooting.

1. `HLVID-005` — PLC nhận tín hiệu đã đủ để xác nhận loop đúng chưa?
2. `HLVID-006` — Cần gì ngoài P&ID để lắp transmitter?
3. `HLVID-008` — Cable Schedule và truy tìm tuyến cáp
4. `HLVID-009` — Loop Diagram và đường đi tín hiệu 4–20 mA
5. `HLVID-011` — Instrument Specification là gì?
6. `HLVID-012` — I/O List từ P&ID đến PLC và DCS
7. `HLVID-014` — Instrument Index trong quản lý dữ liệu thiết bị
8. `HLVID-032` — Tín hiệu 4–20 mA truyền được bao xa?
9. `HLVID-033` — So sánh tín hiệu 0–10 V và 4–20 mA
10. `HLVID-034` — Cùng cáp RJ45 nhưng PLC không giao tiếp được

---

## 7. Multi-Platform & Technical Gap Analysis

### Verified Live Header Checks (2026-12-21)
- **TikTok profile** (`https://www.tiktok.com/@hailam.ec`): `HTTP/2 200` (`SOURCE_ACCESSIBLE*`).
- **Facebook profile** (`https://www.facebook.com/profile.php?id=61580355839912`): `HTTP/2 301` redirect to `facebook.com/people/H%E1%BA%A3i-Lam-Engineering-Construction/61580355839912/`.
- **All 34 TikTok video URLs:** `HTTP/2 200` (no redirect to login in HEAD response).
- **All 9 Facebook Reel URLs (`HLVID-003`–`HLVID-011`):** `HTTP/2 200` (no redirect to login in HEAD response).
- **Sample embed endpoints:** `tiktok.com/embed/v2/7655258636440063239` (`HTTP/2 200`, no `X-Frame-Options: DENY`) and `facebook.com/plugins/video.php?href=...` (`HTTP/2 200`, no `X-Frame-Options: DENY`).
- **Caveat:** HTTP 200 on SPA shells does NOT guarantee the video is public/playable or immune to client-side login walls. Real browser QA (`EMBED_RENDERED`, `PLAYBACK_CONFIRMED`) remains **`NOT_TESTED`** (Playwright/Chromium unavailable).

### Architecture Gaps Logged for Phases 11B–11F
1. **No in-player platform switcher** (`EngineeringVideoPlayer.tsx` embeds only the primary platform; secondary platforms are external `<a>` links).
2. **No iframe timeout/error fallback** when third-party players block embedding or stall on client networks.
3. **Hardcoded `<pattern id="vid-grid">`** in `EngineeringVideoPlayer.tsx` (risk of duplicate ID if multiple players appear together).
4. **SEO video schema & sitemap:** `buildVideoObjectJsonLd()` returns `null` on all 34 records due to missing `thumbnail` and `published_date`; `buildVideoSitemapEntries()` is not wired into `scripts/generate-knowledge-pages.ts`.
5. **Service slug normalization:** CSV `related_services` uses free-text labels rather than the 6 canonical Phase 10 slugs; article CTAs link generically to `/{lang}/#contact`.
6. **Knowledge Hub UI:** Current grid uses generic category SVG illustrations rather than a video-first showcase with `9:16` thumbnail framing, platform badges, and customer-facing tags.

---

## 8. Isolated Publication & Withdrawal Simulation Results

Executed in `/tmp/hailam_phase11a_sim` using real production functions (`validateAndBuildCatalog`, `buildHubPageHtml`, `buildArticleDetailHtml`, `cleanupObsoleteKnowledgeArticlePages`, `reconcileSitemapWithKnowledgeUrls`, `buildVideoObjectJsonLd`). Production `/app/applet` files and `dist/` were NOT modified.

| Scenario | Published Topics | Errors / Warnings | Detail HTML | Knowledge HTML | Projected Site HTML | Sitemap URLs | Obsolete Removed | Review Notice Leaks | Preview Banner Leaks | Broken Unpub Refs | Table Pages | Related Art. Pages | Canonical/Hreflang OK | `VideoObject` Non-Null |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **A:** 0 published | 0 | 0 / 0 | 0 | 2 | 30 | 29 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **B:** 10 Wave-1 | 10 | 0 / 0 | 20 | 22 | 50 | 49 | 0 | 0 | 0 | 0 | 14 | 16 (8 VI + 8 EN) | 20 / 20 | 0 |
| **C:** All 34 | 34 | 0 / 0 | 68 | 70 | 98 | 97 | 0 | 0 | 0 | 0 | 32 | 68 (34 VI + 34 EN) | 68 / 68 | 0 |
| **D1:** Withdraw 34 → 10 | 10 | 0 / 0 | 20 | 22 | 50 | 49 | **48** | 0 | 0 | 0 | 14 | 16 (8 VI + 8 EN) | 20 / 20 | 0 |
| **D2:** Withdraw 10 → 0 | 0 | 0 / 0 | 0 | 2 | 30 | 29 | **20** | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

---

## 9. Missing Data Needed from Owner

1. **Approved local thumbnails** (one per published video, ideally lightweight WebP/JPG for `9:16` or `16:9` aspect framing) — required for rich cards and `VideoObject` JSON-LD.
2. **`duration_seconds`** (exact integer duration per video) — optional for publishing, recommended for `VideoObject` JSON-LD and UI badges.
3. **`published_date`** (ISO `YYYY-MM-DD`) — required alongside `thumbnail` for `VideoObject` JSON-LD.
4. **`video_language`** (`vi`, `en`, or `vi-en` bilingual subtitle indicator).
5. **YouTube URLs** as videos are uploaded (preferred primary embed platform per `VIDEO_PLATFORM_PRIORITY`).
6. **Facebook Reel URLs** for the remaining 25 topics (`HLVID-001`, `HLVID-002`, `HLVID-012`–`HLVID-034`) if cross-posted.
7. **Technical sign-off** on the 6 `reviewNotice` records (`HLVID-002`, `003`, `004`, `010`, `024`, `030`) and publication approval list for Wave 1.
8. **Optional transcripts** if verbatim captions/transcripts are desired (distinct from the existing educational guide articles).

