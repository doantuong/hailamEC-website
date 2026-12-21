import type { CalculatorType, ServiceCategory } from '../utils/analytics';

export type CalculatorSlug =
  | 'voltage-drop'
  | 'plc-analog-scaling'
  | 'motor-rated-current'
  | 'plc-io-estimator'
  | '4-20ma-loop-scaling';

export type Lang = 'vi' | 'en';

export interface CalculatorMeta {
  slug: CalculatorSlug;
  analyticsType: CalculatorType;
  serviceCategory: ServiceCategory;
  rfqServiceValue: string;
  discipline: { vi: string; en: string };
  title: { vi: string; en: string };
  shortLabel: { vi: string; en: string };
  seoTitle: { vi: string; en: string };
  seoDescription: { vi: string; en: string };
  purpose: { vi: string; en: string };
  formulaDisplay: string;
  formulaExplanation: { vi: string; en: string };
  workedExample: { vi: string; en: string };
  authoritativeRef: string;
  applicableStandards: { vi: string; en: string };
  manufacturerGuidance: { vi: string; en: string };
  assumptions: { vi: string; en: string };
  limitations: { vi: string; en: string };
  safetyNotice: { vi: string; en: string };
}

export const CALCULATOR_SPECS: readonly CalculatorMeta[] = [
  {
    slug: 'voltage-drop',
    analyticsType: 'voltage_drop',
    serviceCategory: 'electrical_epc',
    rfqServiceValue: 'Turnkey EPC Project',
    discipline: { vi: 'Điện công nghiệp', en: 'Electrical Engineering' },
    title: {
      vi: 'Tính độ sụt áp cáp đồng ba pha',
      en: 'Three-Phase Copper Voltage Drop Calculator',
    },
    shortLabel: { vi: 'Độ sụt áp (Voltage Drop)', en: 'Voltage Drop' },
    seoTitle: {
      vi: 'Công cụ tính độ sụt áp cáp đồng ba pha | HAILAM E&C',
      en: '3-Phase Copper Voltage Drop Calculator | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Ước tính sơ bộ độ sụt áp (V và %) cho cáp đồng ba pha theo dòng tải, chiều dài tuyến cáp một chiều và tiết diện dây dẫn.',
      en: 'Preliminary 3-phase copper cable voltage drop estimation (V and %) by load current, one-way route length, and cross-section.',
    },
    purpose: {
      vi: 'Kiểm tra sơ bộ mức sụt áp trên tuyến cáp động lực hạ thế 3 pha cân bằng.',
      en: 'Estimate preliminary feeder voltage drop along a balanced 3-phase low-voltage copper cable run.',
    },
    formulaDisplay: 'ΔV = (√3 × I × L × 0.0225) / A  |  ΔV% = (ΔV / V) × 100',
    formulaExplanation: {
      vi: 'Mô hình thuần trở ba pha cân bằng sử dụng điện trở suất hiệu dụng của đồng ρ ≈ 0.0225 Ω·mm²/m, dòng tải I (A), chiều dài tuyến một chiều L (m) và tiết diện ruột dẫn A (mm²).',
      en: 'Simplified balanced three-phase resistive model using effective copper resistivity ρ ≈ 0.0225 Ω·mm²/m, load current I (A), one-way route length L (m), and conductor area A (mm²).',
    },
    workedExample: {
      vi: 'Ví dụ chuẩn: V = 400 V, I = 100 A, L = 50 m (1 chiều), A = 35 mm², ρ = 0.0225 Ω·mm²/m → ΔV ≈ 5.57 V (1.39%).',
      en: 'Worked example: V = 400 V, I = 100 A, L = 50 m (one-way), A = 35 mm², ρ = 0.0225 Ω·mm²/m → ΔV ≈ 5.57 V (1.39%).',
    },
    authoritativeRef: 'IEC 60364-5-52 / TCVN 9206 (Simplified Resistive Estimation)',
    applicableStandards: {
      vi: 'Tham khảo khái niệm giới hạn sụt áp lắp đặt hạ thế theo IEC 60364-5-52 và TCVN 9206 (không trích dẫn nguyên văn bảng tra bản quyền).',
      en: 'References general low-voltage installation voltage-drop practice under IEC 60364-5-52 and TCVN 9206 (no copyrighted tables reproduced).',
    },
    manufacturerGuidance: {
      vi: 'Đối chiếu trực tiếp catalogue nhà sản xuất cáp (LS-VINA, Cadivi, Prysmian, Lapp) về điện trở DC/AC ở nhiệt độ vận hành, điện kháng X (Ω/km) và hệ số suy giảm theo cách lắp đặt.',
      en: 'Verify actual DC/AC resistance at operating temperature, cable reactance X (Ω/km), and installation grouping derating factors from the cable manufacturer datasheet.',
    },
    assumptions: {
      vi: 'Tải 3 pha đối xứng, ruột dẫn đồng với điện trở suất hiệu dụng ρ ≈ 0.0225 Ω·mm²/m, chiều dài L nhập vào là chiều dài tuyến một chiều.',
      en: 'Assumes balanced three-phase load, copper conductors with effective resistivity ρ ≈ 0.0225 Ω·mm²/m, and one-way route length L.',
    },
    limitations: {
      vi: 'Bỏ qua điện kháng cảm ứng X (ảnh hưởng lớn với cáp tiết diện ≥ 50 mm²), bỏ qua góc lệch pha cos φ / sin φ, hiệu chỉnh nhiệt độ môi trường, dòng khởi động động cơ và khả năng chịu ngắn mạch. Kết quả không phải là hồ sơ chọn cáp được phê duyệt.',
      en: 'Ignores inductive reactance X (significant on feeders ≥ 50 mm²), load power factor angle (cos φ / sin φ), ambient derating, motor starting voltage dip, and short-circuit thermal withstand. Not a certified cable sizing calculation.',
    },
    safetyNotice: {
      vi: 'Ước tính kỹ thuật sơ bộ — không đại diện cho kết quả chọn cáp đạt chuẩn thiết kế thi công.',
      en: 'Preliminary engineering estimate only — do not represent as certified cable sizing.',
    },
  },
  {
    slug: 'motor-rated-current',
    analyticsType: 'motor_rated_current',
    serviceCategory: 'electrical_epc',
    rfqServiceValue: 'Electrical Panel Design',
    discipline: { vi: 'Điện công nghiệp', en: 'Electrical Engineering' },
    title: {
      vi: 'Tính dòng điện định mức động cơ 3 pha (FLA)',
      en: 'Three-Phase Motor Rated Current Calculator',
    },
    shortLabel: { vi: 'Dòng động cơ (Motor FLA)', en: 'Motor Rated Current' },
    seoTitle: {
      vi: 'Công cụ tính dòng điện định mức động cơ 3 pha (FLA) | HAILAM E&C',
      en: 'Three-Phase Motor Rated Current Calculator | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Tính toán dòng điện làm việc định mức ước tính (A) cho động cơ ba pha từ công suất trục kW, điện áp dây, hiệu suất và cos φ.',
      en: 'Estimate 3-phase induction motor rated current (A) from shaft power kW, line voltage, efficiency, and power factor.',
    },
    purpose: {
      vi: 'Ước tính dòng làm việc đầy tải theo công suất cơ đầu trục ở giai đoạn thiết kế sơ bộ tủ điện MCC.',
      en: 'Estimate steady-state rated operating current from shaft power for preliminary MCC panel evaluation.',
    },
    formulaDisplay: 'I = (P × 1000) / (√3 × V × η × cos φ)  |  S_kVA = (√3 × V × I) / 1000',
    formulaExplanation: {
      vi: 'Quy đổi từ công suất cơ đầu trục P (kW) sang công suất điện đầu vào qua hiệu suất η, sau đó chia cho √3 × V × cos φ để thu được dòng dây ba pha cân bằng.',
      en: 'Converts mechanical shaft output power P (kW) to electrical input power via efficiency η, then divides by √3 × V × cos φ for balanced line current.',
    },
    workedExample: {
      vi: 'Ví dụ chuẩn: P = 55 kW, V = 400 V, η = 0.92, cos φ = 0.85 → I = 101.52 A (S ≈ 70.33 kVA).',
      en: 'Worked example: P = 55 kW, V = 400 V, η = 0.92, cos φ = 0.85 → I = 101.52 A (S ≈ 70.33 kVA).',
    },
    authoritativeRef: 'IEC 60034-1 Rotating Electrical Machines Principle',
    applicableStandards: {
      vi: 'Tham khảo nguyên lý tính công suất ba pha cân bằng và hiệu suất động cơ quay theo IEC 60034-1.',
      en: 'Based on standard balanced three-phase induction machine power relationships consistent with IEC 60034-1 definitions.',
    },
    manufacturerGuidance: {
      vi: 'Luôn kiểm tra trực tiếp nhãn máy (motor nameplate), bảng dòng đầy tải (FLA), dòng khởi động khóa rotor (LRA/LRC) và khuyến nghị chọn contactor/MCCB của ABB, Siemens, Schneider hoặc hãng động cơ.',
      en: 'Always verify actual nameplate FLA, locked-rotor starting current (LRC), and manufacturer Type-2 coordination tables (ABB, Siemens, Schneider) before equipment selection.',
    },
    assumptions: {
      vi: 'Động cơ không đồng bộ 3 pha làm việc ổn định ở tải định mức đối xứng và điện áp nguồn danh định.',
      en: 'Balanced three-phase induction motor operating at steady rated shaft load and nominal line-to-line supply voltage.',
    },
    limitations: {
      vi: 'Cần phân biệt rõ: Dòng định mức ước tính (Estimated Rated Current) KHÁC với dòng ghi trên nhãn động cơ thực tế (Nameplate FLA), dòng khởi động trực tiếp/sao-tam giác (Starting Current 5–8× FLA) và ngưỡng chọn thiết bị bảo vệ (MCCB, rơ-le nhiệt, biến tần).',
      en: 'Important distinction: Estimated rated current differs from actual OEM motor nameplate current, motor starting / locked-rotor current (typically 5–8× FLA), and short-circuit/overload protective device sizing (MCCB, thermal overload, VFD).',
    },
    safetyNotice: {
      vi: 'Ước tính sơ bộ — không sử dụng thay cho thông số nameplate động cơ và tính toán phối hợp bảo vệ đóng cắt.',
      en: 'Preliminary estimation only — verify motor nameplate current and protective device coordination prior to procurement.',
    },
  },
  {
    slug: 'plc-analog-scaling',
    analyticsType: 'plc_analog_scaling',
    serviceCategory: 'plc_scada_automation',
    rfqServiceValue: 'PLC / SCADA Programming',
    discipline: { vi: 'Tự động hóa PLC/SCADA', en: 'Automation Engineering' },
    title: {
      vi: 'Quy đổi tín hiệu Analog PLC (Raw sang EU)',
      en: 'PLC Analog Scaling Calculator (Raw to EU)',
    },
    shortLabel: { vi: 'PLC Analog Scaling', en: 'PLC Analog Scaling' },
    seoTitle: {
      vi: 'Công cụ quy đổi tín hiệu Analog PLC (Raw sang EU) | HAILAM E&C',
      en: 'PLC Analog Scaling Calculator (Raw to EU) | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Chuyển đổi nhanh giá trị thanh ghi thô PLC (4000–20000, 0–27648, 0–32767) sang đơn vị kỹ thuật EU cho kỹ sư lập trình PLC/SCADA.',
      en: 'Linearly scale PLC analog register counts (4000–20000, 0–27648, 0–32767) to Engineering Units (EU) for PLC/SCADA engineering.',
    },
    purpose: {
      vi: 'Kiểm tra phép nội suy tuyến tính giữa giá trị thanh ghi đếm thô của card Analog PLC và đơn vị kỹ thuật (EU).',
      en: 'Verify linear interpolation between raw PLC analog input register counts and scaled process engineering units (EU).',
    },
    formulaDisplay: 'EU = ((Raw − RawMin) / (RawMax − RawMin)) × (EUMax − EUMin) + EUMin',
    formulaExplanation: {
      vi: 'Ánh xạ tuyến tính giữa khoảng đếm thô [RawMin, RawMax] và khoảng đơn vị kỹ thuật [EUMin, EUMax]. Ngăn chia cho 0 khi RawMax = RawMin.',
      en: 'Linear mapping between raw integer span [RawMin, RawMax] and engineering unit span [EUMin, EUMax], with explicit zero-span protection.',
    },
    workedExample: {
      vi: 'Ví dụ chuẩn: Raw 4000–20000, EU 0–100, Input Raw = 12000 → EU = 50.00 (50.00% span).',
      en: 'Worked example: Raw range 4000–20000, EU range 0–100, Input = 12000 → EU = 50.00 (50.00% span).',
    },
    authoritativeRef: 'IEC 61131-3 Linear Scaling Principle',
    applicableStandards: {
      vi: 'Nguyên lý chuẩn hóa tuyến tính trong môi trường lập trình PLC IEC 61131-3.',
      en: 'Standard IEC 61131-3 linear analog normalization and scaling calculation method.',
    },
    manufacturerGuidance: {
      vi: 'Khoảng Raw phụ thuộc hãng PLC: Siemens S7-1200/1500 thường dùng 0–27648 (đơn cực) hoặc -27648..27648 (lưỡng cực) với overflow ở >32511 và underflow ở <-32512; một số module Modbus/Rockwell/Mitsubishi dùng 4000–20000, 0–32000 hoặc 0–4095. Kiểm tra manual card I/O để biết xử lý kẹp (clamping) và mã lỗi đứt dây.',
      en: 'Vendor raw counts vary: Siemens S7 uses 0–27648 (rated range, overflow >32511 / wire-break < -4864 on 4–20 mA), while Allen-Bradley/Modbus/Mitsubishi cards vary (4000–20000, 0–32767, 0–4095). Verify out-of-range behavior in the module manual.',
    },
    assumptions: {
      vi: 'Giả định quan hệ giữa tín hiệu thanh ghi thô và đại lượng đo là tuyến tính, không dùng kẹp ngầm cho giá trị ngoài khoảng.',
      en: 'Assumes linear relationship between raw counts and engineering units; out-of-range inputs extrapolate linearly without silent clamping.',
    },
    limitations: {
      vi: 'Không áp dụng trực tiếp cho tín hiệu chênh áp lưu lượng chưa khai căn (square-root), cặp nhiệt ngẫu/RTD cần tuyến tính hóa đa thức hoặc khi PLC bật bộ lọc / kẹp ngưỡng phần cứng.',
      en: 'Not directly applicable to nonlinear DP flow signals requiring square-root extraction, unlinearized thermocouple/RTD curves, or cards with hardware clamping enabled.',
    },
    safetyNotice: {
      vi: 'Công cụ hỗ trợ lập trình và kiểm thử — kiểm tra bit trạng thái lỗi (Overrange/Underrange/Wire Break) trong logic an toàn PLC.',
      en: 'PLC/SCADA engineering aid — always monitor module diagnostic bits (overflow/wire-break) in control logic.',
    },
  },
  {
    slug: 'plc-io-estimator',
    analyticsType: 'plc_io_estimation',
    serviceCategory: 'plc_scada_automation',
    rfqServiceValue: 'PLC / SCADA Programming',
    discipline: { vi: 'Tự động hóa PLC/SCADA', en: 'Automation Engineering' },
    title: {
      vi: 'Ước tính số lượng I/O & cấu trúc module PLC',
      en: 'PLC I/O & Module Architecture Estimator',
    },
    shortLabel: { vi: 'Ước tính PLC I/O', en: 'PLC I/O Estimator' },
    seoTitle: {
      vi: 'Công cụ ước tính số điểm I/O và cấu hình module PLC | HAILAM E&C',
      en: 'PLC I/O & Module Architecture Estimator | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Ước tính tổng số điểm DI, DO, AI, AO gồm dự phòng (%) và số lượng module PLC theo số kênh cấu hình trên mỗi module.',
      en: 'Calculate required PLC DI, DO, AI, AO points including spare margin and upward-rounded module quantities per configurable channel density.',
    },
    purpose: {
      vi: 'Lập nhanh cấu hình số lượng điểm I/O có dự phòng và số lượng module PLC sơ bộ cho giai đoạn thiết kế cơ sở hoặc dự toán BOQ.',
      en: 'Rapidly estimate required I/O points with spare capacity and preliminary PLC module counts during concept design and BOQ budgeting.',
    },
    formulaDisplay: 'ReqPts = ceil(BasePts × (1 + Spare% / 100))  |  Modules = ceil(ReqPts / ChPerMod)',
    formulaExplanation: {
      vi: 'Mỗi loại tín hiệu (DI, DO, AI, AO) được nhân hệ số dự phòng và làm tròn lên số nguyên; sau đó chia cho mật độ kênh cấu hình của từng loại module và tiếp tục làm tròn lên.',
      en: 'Each I/O type (DI, DO, AI, AO) is multiplied by (1 + Spare%/100) and rounded up to whole points, then divided by configurable channels per module and rounded upward.',
    },
    workedExample: {
      vi: 'Ví dụ chuẩn: 40 DI, 20 DO, 12 AI, 4 AO với 20% dự phòng → Điểm yêu cầu: 48 DI, 24 DO, 15 AI, 5 AO (tổng 6 module với 32-ch DI/DO & 8-ch AI/AO).',
      en: 'Worked example: 40 DI, 20 DO, 12 AI, 4 AO with 20% spare → Required: 48 DI, 24 DO, 15 AI, 5 AO (6 modules at 32-ch digital / 8-ch analog).',
    },
    authoritativeRef: 'ISA-5.1 / Typical Industrial PLC Rack Practice',
    applicableStandards: {
      vi: 'Tham khảo quy ước phân loại tín hiệu I&C (DI/DO/AI/AO) theo chuẩn tài liệu điều khiển công nghiệp.',
      en: 'Follows conventional industrial I&C discrete and analog I/O signal grouping practice.',
    },
    manufacturerGuidance: {
      vi: 'Không mặc định mọi hãng PLC (Siemens, Rockwell, Schneider, Mitsubishi, Omron) đều có cùng mật độ kênh (8/16/32 ch DI/DO; 4/8/16 ch AI/AO) hay giới hạn slot trên một rack.',
      en: 'Do not assume all PLC manufacturers share identical module channel counts (8/16/32-ch digital; 4/8/16-ch analog) or backplane slot limits; check specific OEM hardware catalogs.',
    },
    assumptions: {
      vi: 'Ước tính gộp chung các tín hiệu cùng loại (DI, DO, AI, AO) với tỷ lệ dự phòng phần trăm đồng nhất và làm tròn lên số nguyên gần nhất.',
      en: 'Groups standard non-safety channels uniformly per I/O type, rounding both required points with spares and module quantities upward.',
    },
    limitations: {
      vi: 'KHÔNG dùng làm cơ sở duyệt BOM cuối cùng. Chưa bao gồm: Safety I/O (SIL/Failsafe), bộ cách ly an toàn cháy nổ Ex-i (IS barriers), kiến trúc dự phòng kép (Redundancy), tính toán công suất nguồn backplane/24 VDC và chi tiết kiến trúc mạng truyền thông.',
      en: 'Excluded from automatic final BOM approval: Safety/SIL I/O separation, hazardous-area intrinsic safety (IS) barriers, CPU/I/O redundancy, backplane & 24 VDC power budget, and detailed network topology.',
    },
    safetyNotice: {
      vi: 'Ước tính kiến trúc sơ bộ — tách riêng Safety I/O, Ex-i và kiểm tra power budget trước khi đặt hàng vật tư.',
      en: 'Preliminary hardware architecture estimate — verify safety I/O, IS barriers, redundancy, and power budget before BOM release.',
    },
  },
  {
    slug: '4-20ma-loop-scaling',
    analyticsType: 'loop_4_20ma_scaling',
    serviceCategory: 'instrumentation_cems',
    rfqServiceValue: 'Instrumentation & Control',
    discipline: { vi: 'Đo lường & Điều khiển (I&C)', en: 'Instrumentation Engineering' },
    title: {
      vi: 'Tính quy đổi vòng dòng 4–20 mA (NAMUR NE 43)',
      en: '4–20 mA Instrument Loop Scaling (NAMUR NE 43)',
    },
    shortLabel: { vi: 'Vòng dòng 4–20 mA', en: '4–20 mA Loop Scaling' },
    seoTitle: {
      vi: 'Công cụ tính quy đổi vòng dòng 4–20 mA (NAMUR NE 43) | HAILAM E&C',
      en: '4–20 mA Instrument Loop Scaling Calculator | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Quy đổi hai chiều dòng điện 4–20 mA ↔ giá trị đo (LRV–URV), % span và dòng tính ngược kèm hồ sơ tham chiếu NAMUR NE 43 gồm 7 vùng (đo danh định, bão hòa, chuyển tiếp và cảnh báo lỗi thấp/cao). Ngưỡng thực tế tùy cấu hình thiết bị.',
      en: 'Forward and reverse 4–20 mA scaling (LRV–URV), % span, and reverse current with a 7-band NAMUR NE 43 reference profile (nominal, low/high saturation, transition, and diagnostic alarm). Reference aid; actual thresholds depend on device configuration.',
    },
    purpose: {
      vi: 'Công cụ tham khảo kỹ thuật hỗ trợ quy đổi hai chiều tín hiệu 4–20 mA theo 7 vùng NAMUR NE 43: vùng đo danh định, dưới/trên dải đo (bão hòa thấp/cao), chuyển tiếp thấp/cao và cảnh báo lỗi thấp/cao. Ngưỡng thực tế phụ thuộc cấu hình nhà sản xuất.',
      en: 'Engineering reference tool for bidirectional 4–20 mA scaling with a 7-band NAMUR NE 43 profile: nominal range, low/high saturation, low/high transition, and low/high diagnostic alarm regions. Actual device behavior depends on manufacturer configuration.',
    },
    formulaDisplay: 'PV = LRV + ((I − 4) / 16) × (URV − LRV)  |  I_rev = 4 + ((PV − LRV) / (URV − LRV)) × 16',
    formulaExplanation: {
      vi: 'Khoảng tín hiệu sống 16 mA (từ 4 mA ứng với LRV đến 20 mA ứng với URV). Hỗ trợ cả dải đo âm (ví dụ -50 đến 150 °C), dải đo nghịch (LRV > URV) và tính ngược dòng mA từ giá trị quá trình.',
      en: '16 mA live-zero linear span (4 mA at LRV to 20 mA at URV), supporting negative LRV/URV engineering ranges, reverse ranges (LRV > URV), and reverse current calculation without silent clamping.',
    },
    workedExample: {
      vi: 'Ví dụ chuẩn: 0–10 bar (4 mA → 0 bar, 12 mA → 5 bar, 20 mA → 10 bar) | Dải âm -50..150 °C tại 12 mA → 50.00 °C.',
      en: 'Worked examples: 0–10 bar (4 mA → 0, 12 mA → 5, 20 mA → 10 bar) | Negative span -50 to 150 °C at 12 mA → 50.00 °C.',
    },
    authoritativeRef: 'NAMUR NE 43 Reference Diagnostic Profile (4–20 mA)',
    applicableStandards: {
      vi: 'Công cụ áp dụng hồ sơ tham chiếu chẩn đoán NAMUR NE 43 gồm 7 vùng: cảnh báo lỗi thấp (≤ 3.6 mA), chuyển tiếp thấp cần kiểm tra (3.6 < I < 3.8 mA), dưới dải đo (3.8 ≤ I < 4.0 mA), đo danh định (4.0–20.0 mA), trên dải đo (20.0 < I ≤ 20.5 mA), chuyển tiếp cao cần kiểm tra (20.5 < I < 21.0 mA) và cảnh báo lỗi cao (≥ 21.0 mA). Ngưỡng thực tế tùy thuộc model và cấu hình thiết bị.',
      en: 'Uses a reference NAMUR NE 43 diagnostic profile with seven regions: low diagnostic alarm (≤ 3.6 mA), low transition / verify signal (3.6 < I < 3.8 mA), low saturation / underrange (3.8 ≤ I < 4.0 mA), nominal measurement range (4.0–20.0 mA), high saturation / overrange (20.0 < I ≤ 20.5 mA), high transition / verify signal (20.5 < I < 21.0 mA), and high diagnostic alarm (≥ 21.0 mA).',
    },
    manufacturerGuidance: {
      vi: 'Ngưỡng cảnh báo của transmitter và hệ thống tiếp nhận (AI card, barrier, DCS/PLC) phụ thuộc model thiết bị, cấu hình người dùng và tài liệu nhà sản xuất (ví dụ Rosemount, Endress+Hauser, Yokogawa, Siemens có thể cài khác như 3.5/3.6/3.75 mA hoặc 21.0/21.5/22.0 mA). Tín hiệu bất thường không mặc định khẳng định cảm biến hỏng — cần kiểm tra vòng dây, nguồn cấp, tải điện trở và cấu hình.',
      en: 'Actual transmitter alarm levels and receiving-system thresholds depend on the device model, user configuration, and manufacturer documentation (e.g., some transmitters default to 3.5/3.6/3.75 mA or 21.0/21.5/22.0 mA). An abnormal signal does not definitively prove sensor failure — check wiring, loop power, load resistance, and configuration.',
    },
    assumptions: {
      vi: 'Transmitter xuất dòng tuyến tính 4–20 mA và card AI nhận đúng dải tín hiệu chuẩn. Giá trị ngoài dải 4–20 mA vẫn được ngoại suy toán học mà không kẹp ngầm nhưng được đánh dấu riêng khỏi giá trị đo đáng tin cậy.',
      en: 'Assumes linear 4–20 mA transmitter scaling. Signals outside 4–20 mA are extrapolated mathematically without silent clamping and explicitly flagged separately from trustworthy process measurements.',
    },
    limitations: {
      vi: 'Đây không phải thiết bị chẩn đoán hay an toàn được chứng nhận. Công cụ không kiểm tra sụt áp nguồn vòng 24 VDC, điện trở tải tối đa của barrier Ex-i, sai số bù nhiệt, tính phi tuyến cảm biến hay truyền thông HART đa biến.',
      en: 'Not a certified diagnostic or safety instrument. Does not calculate 24 VDC loop voltage budget, IS barrier resistance limits, sensor non-linearity, or HART digital multidrop offsets.',
    },
    safetyNotice: {
      vi: 'Công cụ hỗ trợ tham khảo kỹ thuật — không thay thế chẩn đoán được chứng nhận; luôn đối chiếu tài liệu hãng và cấu hình thực tế trên hiện trường.',
      en: 'Reference engineering aid only — not a certified diagnostic or safety instrument; always verify device-specific thresholds in field documentation.',
    },
  },
] as const;

export function getCalculatorSpec(slug: string | null | undefined): CalculatorMeta {
  return CALCULATOR_SPECS.find((c) => c.slug === slug) ?? CALCULATOR_SPECS[0];
}

export function parseFiniteNumber(raw: string): { valid: boolean; value: number } {
  if (typeof raw !== 'string' || raw.trim() === '') {
    return { valid: false, value: NaN };
  }
  const value = Number(raw);
  return { valid: Number.isFinite(value), value };
}

/**
 * Formats a finite number using decimal round-half-away-from-zero with bounded
 * relative IEEE-754 binary64 tolerance (~16 ULPs scaled to the decimal rounding
 * magnitude, not a blind fixed epsilon). Preserves full-precision calculation
 * values externally and normalizes displayed negative zero to positive zero.
 */
export function formatEngineeringNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return 'NaN';
  const safeDecimals = Math.max(0, Math.trunc(decimals));
  const factor = 10 ** safeDecimals;
  const absScaled = Math.abs(value) * factor;
  const ulpTolerance = 16 * Number.EPSILON * Math.max(1, absScaled);
  const roundedAbs = Math.floor(absScaled + 0.5 + ulpTolerance);
  if (roundedAbs === 0) {
    return (0).toFixed(safeDecimals);
  }
  const signed = value < 0 ? -roundedAbs / factor : roundedAbs / factor;
  return signed.toFixed(safeDecimals);
}

export interface CalcValidationResult<T> {
  ok: boolean;
  error?: { vi: string; en: string };
  data?: T;
}

// 1. Voltage Drop
export interface VoltageDropOutput {
  voltageDropV: number;
  voltageDropPercent: number;
  status: 'nominal' | 'caution' | 'warning';
}

export function calculateVoltageDrop(
  voltageStr: string,
  currentStr: string,
  lengthStr: string,
  areaStr: string
): CalcValidationResult<VoltageDropOutput> {
  const v = parseFiniteNumber(voltageStr);
  const i = parseFiniteNumber(currentStr);
  const l = parseFiniteNumber(lengthStr);
  const a = parseFiniteNumber(areaStr);

  if (!v.valid || !i.valid || !l.valid || !a.valid) {
    return {
      ok: false,
      error: {
        vi: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.',
        en: 'Please enter valid numeric values for all fields.',
      },
    };
  }
  if (v.value <= 0 || a.value <= 0) {
    return {
      ok: false,
      error: {
        vi: 'Điện áp hệ thống và tiết diện cáp phải lớn hơn 0.',
        en: 'System voltage and cable cross-section must be greater than 0.',
      },
    };
  }
  if (i.value < 0 || l.value < 0) {
    return {
      ok: false,
      error: {
        vi: 'Dòng điện và chiều dài cáp không được âm.',
        en: 'Load current and cable length cannot be negative.',
      },
    };
  }

  const voltageDropV = (Math.sqrt(3) * i.value * l.value * 0.0225) / a.value;
  const voltageDropPercent = (voltageDropV / v.value) * 100;

  if (!Number.isFinite(voltageDropV) || !Number.isFinite(voltageDropPercent)) {
    return {
      ok: false,
      error: {
        vi: 'Giá trị vượt quá giới hạn tính toán số học.',
        en: 'Input values exceed finite numerical range.',
      },
    };
  }

  const status =
    voltageDropPercent > 5 ? 'warning' : voltageDropPercent > 3 ? 'caution' : 'nominal';

  return { ok: true, data: { voltageDropV, voltageDropPercent, status } };
}

// 2. PLC Analog Scaling
export interface PlcAnalogOutput {
  scaledEu: number;
  spanPercent: number;
  outOfRange: boolean;
}

export function calculatePlcAnalogScaling(
  rawMinStr: string,
  rawMaxStr: string,
  euMinStr: string,
  euMaxStr: string,
  rawValStr: string
): CalcValidationResult<PlcAnalogOutput> {
  const rMin = parseFiniteNumber(rawMinStr);
  const rMax = parseFiniteNumber(rawMaxStr);
  const eMin = parseFiniteNumber(euMinStr);
  const eMax = parseFiniteNumber(euMaxStr);
  const rVal = parseFiniteNumber(rawValStr);

  if (!rMin.valid || !rMax.valid || !eMin.valid || !eMax.valid || !rVal.valid) {
    return {
      ok: false,
      error: {
        vi: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.',
        en: 'Please enter valid numeric values for all fields.',
      },
    };
  }
  if (rMax.value === rMin.value) {
    return {
      ok: false,
      error: {
        vi: 'Raw Max phải khác Raw Min để tránh chia cho 0.',
        en: 'Raw Max must differ from Raw Min to avoid division by zero.',
      },
    };
  }

  const ratio = (rVal.value - rMin.value) / (rMax.value - rMin.value);
  const scaledEu = ratio * (eMax.value - eMin.value) + eMin.value;
  const spanPercent = ratio * 100;

  if (!Number.isFinite(scaledEu) || !Number.isFinite(spanPercent)) {
    return {
      ok: false,
      error: {
        vi: 'Giá trị vượt quá giới hạn tính toán số học.',
        en: 'Input values exceed finite numerical range.',
      },
    };
  }

  return {
    ok: true,
    data: {
      scaledEu,
      spanPercent,
      outOfRange: spanPercent < 0 || spanPercent > 100,
    },
  };
}

// 3. Motor Rated Current (FLA)
export interface MotorCurrentOutput {
  ratedCurrentA: number;
  apparentPowerKva: number;
}

export function calculateMotorRatedCurrent(
  powerStr: string,
  voltageStr: string,
  effStr: string,
  cosStr: string
): CalcValidationResult<MotorCurrentOutput> {
  const p = parseFiniteNumber(powerStr);
  const v = parseFiniteNumber(voltageStr);
  const eff = parseFiniteNumber(effStr);
  const cos = parseFiniteNumber(cosStr);

  if (!p.valid || !v.valid || !eff.valid || !cos.valid) {
    return {
      ok: false,
      error: {
        vi: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.',
        en: 'Please enter valid numeric values for all fields.',
      },
    };
  }
  if (p.value < 0 || v.value <= 0) {
    return {
      ok: false,
      error: {
        vi: 'Công suất không được âm và điện áp phải lớn hơn 0.',
        en: 'Motor power cannot be negative and voltage must be greater than 0.',
      },
    };
  }
  if (eff.value <= 0 || eff.value > 1 || cos.value <= 0 || cos.value > 1) {
    return {
      ok: false,
      error: {
        vi: 'Hiệu suất (η) và hệ số công suất (cos φ) phải nằm trong khoảng (0, 1].',
        en: 'Efficiency and power factor (cos φ) must be within (0, 1].',
      },
    };
  }

  const ratedCurrentA = (p.value * 1000) / (Math.sqrt(3) * v.value * eff.value * cos.value);
  const apparentPowerKva = (Math.sqrt(3) * v.value * ratedCurrentA) / 1000;

  if (!Number.isFinite(ratedCurrentA) || !Number.isFinite(apparentPowerKva)) {
    return {
      ok: false,
      error: {
        vi: 'Giá trị vượt quá giới hạn tính toán số học.',
        en: 'Input values exceed finite numerical range.',
      },
    };
  }

  return { ok: true, data: { ratedCurrentA, apparentPowerKva } };
}

// 4. PLC I/O Estimator
export interface PlcIoModuleDensity {
  di?: number;
  do?: number;
  ai?: number;
  ao?: number;
}

export interface PlcIoOutput {
  totalDi: number;
  totalDo: number;
  totalAi: number;
  totalAo: number;
  totalPoints: number;
  diModules: number;
  doModules: number;
  aiModules: number;
  aoModules: number;
  totalModules: number;
  topology: 'centralized' | 'distributed';
}

function ceilWithEpsilon(num: number): number {
  return Math.ceil(num - 1e-9);
}

export function calculatePlcIoEstimation(
  diStr: string,
  doStr: string,
  aiStr: string,
  aoStr: string,
  sparePctStr: string,
  digitalDensityOrMap: number | PlcIoModuleDensity = 32,
  analogDensityFallback = 8
): CalcValidationResult<PlcIoOutput> {
  const di = parseFiniteNumber(diStr);
  const do_ = parseFiniteNumber(doStr);
  const ai = parseFiniteNumber(aiStr);
  const ao = parseFiniteNumber(aoStr);
  const spare = parseFiniteNumber(sparePctStr);

  if (!di.valid || !do_.valid || !ai.valid || !ao.valid || !spare.valid) {
    return {
      ok: false,
      error: {
        vi: 'Vui lòng nhập đầy đủ số lượng kênh I/O và tỷ lệ dự phòng hợp lệ.',
        en: 'Please enter valid numeric counts for all I/O and spare fields.',
      },
    };
  }
  if (di.value < 0 || do_.value < 0 || ai.value < 0 || ao.value < 0) {
    return {
      ok: false,
      error: {
        vi: 'Số lượng kênh I/O không được âm.',
        en: 'I/O channel counts cannot be negative.',
      },
    };
  }
  if (!Number.isInteger(di.value) || !Number.isInteger(do_.value) || !Number.isInteger(ai.value) || !Number.isInteger(ao.value)) {
    return {
      ok: false,
      error: {
        vi: 'Số lượng điểm I/O cơ bản phải là số nguyên không âm.',
        en: 'Base I/O point counts must be non-negative whole integers.',
      },
    };
  }
  if (spare.value < 0 || spare.value > 100) {
    return {
      ok: false,
      error: {
        vi: 'Tỷ lệ dự phòng (Spare %) phải nằm trong khoảng 0% đến 100%.',
        en: 'Spare capacity must be between 0% and 100%.',
      },
    };
  }

  const diCh =
    typeof digitalDensityOrMap === 'number' ? digitalDensityOrMap : (digitalDensityOrMap.di ?? 32);
  const doCh =
    typeof digitalDensityOrMap === 'number' ? digitalDensityOrMap : (digitalDensityOrMap.do ?? 32);
  const aiCh =
    typeof digitalDensityOrMap === 'number' ? analogDensityFallback : (digitalDensityOrMap.ai ?? 8);
  const aoCh =
    typeof digitalDensityOrMap === 'number' ? analogDensityFallback : (digitalDensityOrMap.ao ?? 8);

  if (
    !Number.isFinite(diCh) || diCh <= 0 ||
    !Number.isFinite(doCh) || doCh <= 0 ||
    !Number.isFinite(aiCh) || aiCh <= 0 ||
    !Number.isFinite(aoCh) || aoCh <= 0
  ) {
    return {
      ok: false,
      error: {
        vi: 'Số kênh trên mỗi module PLC phải lớn hơn 0.',
        en: 'Channels per PLC module must be greater than 0.',
      },
    };
  }

  const scaleFactor = (100 + spare.value) / 100;
  const totalDi = ceilWithEpsilon(di.value * scaleFactor);
  const totalDo = ceilWithEpsilon(do_.value * scaleFactor);
  const totalAi = ceilWithEpsilon(ai.value * scaleFactor);
  const totalAo = ceilWithEpsilon(ao.value * scaleFactor);
  const totalPoints = totalDi + totalDo + totalAi + totalAo;

  const diModules = ceilWithEpsilon(totalDi / diCh);
  const doModules = ceilWithEpsilon(totalDo / doCh);
  const aiModules = ceilWithEpsilon(totalAi / aiCh);
  const aoModules = ceilWithEpsilon(totalAo / aoCh);
  const totalModules = diModules + doModules + aiModules + aoModules;
  const topology = totalModules > 8 ? 'distributed' : 'centralized';

  return {
    ok: true,
    data: {
      totalDi,
      totalDo,
      totalAi,
      totalAo,
      totalPoints,
      diModules,
      doModules,
      aiModules,
      aoModules,
      totalModules,
      topology,
    },
  };
}

// 5. 4-20 mA Loop Scaling (NAMUR NE 43)
export type NamurSignalState =
  | 'abnormal_oob'
  | 'under_fault'
  | 'low_transition'
  | 'low_saturation'
  | 'nominal'
  | 'high_saturation'
  | 'high_transition'
  | 'over_fault';

export const NAMUR_NE43_LABELS: Readonly<Record<NamurSignalState, { vi: string; en: string }>> = {
  under_fault: {
    vi: 'Vùng cảnh báo lỗi thấp',
    en: 'Low diagnostic alarm',
  },
  low_transition: {
    vi: 'Vùng chuyển tiếp thấp – cần kiểm tra tín hiệu',
    en: 'Low transition – verify signal',
  },
  low_saturation: {
    vi: 'Vùng dưới dải đo',
    en: 'Low saturation / underrange',
  },
  nominal: {
    vi: 'Vùng đo danh định',
    en: 'Nominal measurement range',
  },
  high_saturation: {
    vi: 'Vùng trên dải đo',
    en: 'High saturation / overrange',
  },
  high_transition: {
    vi: 'Vùng chuyển tiếp cao – cần kiểm tra tín hiệu',
    en: 'High transition – verify signal',
  },
  over_fault: {
    vi: 'Vùng cảnh báo lỗi cao',
    en: 'High diagnostic alarm',
  },
  abnormal_oob: {
    vi: 'Ngoài vùng tham chiếu 0–24 mA',
    en: 'Outside 0–24 mA reference range',
  },
};

export function getNamurNe43Label(state: NamurSignalState, lang: Lang): string {
  return NAMUR_NE43_LABELS[state][lang];
}

export interface Loop420mAOutput {
  currentMa: number;
  reverseCurrentMa: number;
  processEu: number;
  spanPercent: number;
  namurState: NamurSignalState;
  isAbnormalSignal: boolean;
}

/**
 * Narrowly bounded IEEE-754 double rounding tolerance (1e-12 mA).
 * Covers binary64 conversion drift (~1e-15 to 1e-13 mA) in reverse scaling
 * while remaining 1,000,000× smaller than 0.000001 mA (1e-6 mA).
 */
export const NAMUR_BOUNDARY_EPSILON_MA = 1e-12;

export function classifyNamurNe43(ma: number): NamurSignalState {
  if (!Number.isFinite(ma)) return 'abnormal_oob';
  if (ma < 0 - NAMUR_BOUNDARY_EPSILON_MA || ma > 24 + NAMUR_BOUNDARY_EPSILON_MA) {
    return 'abnormal_oob';
  }
  if (ma <= 3.6 + NAMUR_BOUNDARY_EPSILON_MA) return 'under_fault';
  if (ma < 3.8 - NAMUR_BOUNDARY_EPSILON_MA) return 'low_transition';
  if (ma < 4.0 - NAMUR_BOUNDARY_EPSILON_MA) return 'low_saturation';
  if (ma <= 20.0 + NAMUR_BOUNDARY_EPSILON_MA) return 'nominal';
  if (ma <= 20.5 + NAMUR_BOUNDARY_EPSILON_MA) return 'high_saturation';
  if (ma < 21.0 - NAMUR_BOUNDARY_EPSILON_MA) return 'high_transition';
  return 'over_fault';
}

export function calculateLoop420mAScaling(
  mode: 'ma_to_eu' | 'eu_to_ma',
  lrvStr: string,
  urvStr: string,
  inputValStr: string
): CalcValidationResult<Loop420mAOutput> {
  const lrv = parseFiniteNumber(lrvStr);
  const urv = parseFiniteNumber(urvStr);
  const inputVal = parseFiniteNumber(inputValStr);

  if (!lrv.valid || !urv.valid || !inputVal.valid) {
    return {
      ok: false,
      error: {
        vi: 'Vui lòng nhập đầy đủ LRV, URV và giá trị đầu vào hợp lệ.',
        en: 'Please enter valid numeric values for LRV, URV, and input.',
      },
    };
  }
  if (urv.value === lrv.value) {
    return {
      ok: false,
      error: {
        vi: 'URV phải khác LRV để tránh chia cho 0.',
        en: 'URV must differ from LRV to avoid division by zero.',
      },
    };
  }

  let currentMa: number;
  let processEu: number;
  let spanPercent: number;

  if (mode === 'ma_to_eu') {
    currentMa = inputVal.value;
    if (currentMa < 0 || currentMa > 25) {
      return {
        ok: false,
        error: {
          vi: 'Giá trị dòng vòng nằm ngoài ngưỡng phần cứng 0–25 mA (không tự kẹp tín hiệu).',
          en: 'Signal current is outside valid 0–25 mA hardware bounds (not silently clamped).',
        },
      };
    }
    const ratio = (currentMa - 4) / 16;
    spanPercent = ratio * 100;
    processEu = lrv.value + ratio * (urv.value - lrv.value);
  } else {
    processEu = inputVal.value;
    const ratio = (processEu - lrv.value) / (urv.value - lrv.value);
    spanPercent = ratio * 100;
    currentMa = 4 + ratio * 16;
  }

  const reverseCurrentMa =
    4 + ((processEu - lrv.value) / (urv.value - lrv.value)) * 16;

  if (
    !Number.isFinite(currentMa) ||
    !Number.isFinite(processEu) ||
    !Number.isFinite(spanPercent) ||
    !Number.isFinite(reverseCurrentMa)
  ) {
    return {
      ok: false,
      error: {
        vi: 'Giá trị vượt quá giới hạn tính toán số học.',
        en: 'Input values exceed finite numerical range.',
      },
    };
  }

  const namurState = classifyNamurNe43(currentMa);
  const isAbnormalSignal = namurState !== 'nominal';

  return {
    ok: true,
    data: {
      currentMa,
      reverseCurrentMa,
      processEu,
      spanPercent,
      namurState,
      isAbnormalSignal,
    },
  };
}
