import type { ServicePageData } from './types';

export const INSTRUMENTATION_CONTROL_SERVICE: ServicePageData = {
  slug: 'instrumentation-control',
  routeBase: 'services/instrumentation-control',
  enabled: true,
  shortLabel: {
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control (I&C)',
  },
  summary: {
    vi: 'Lựa chọn thiết bị đo, lập Instrument Index, Datasheet, I/O List, Loop Diagram, Hook-up và hỗ trợ loop check.',
    en: 'Instrument selection, Index, Datasheet, I/O List, Loop Diagram, Hook-up and loop check engineering support.',
  },
  rfqOptionValue: 'Instrumentation & Control',
  relatedServiceSlugs: [
    'industrial-automation',
    'environmental-monitoring',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Kỹ thuật Đo lường & Điều khiển công nghiệp (I&C) | HAILAM E&C',
      en: 'Industrial Instrumentation & Control Engineering | HAILAM E&C',
    },
    description: {
      vi: 'Dịch vụ kỹ thuật đo lường & điều khiển (I&C): lựa chọn cảm biến, lập Instrument Index, Datasheet, I/O List, Loop Diagram, Hook-up, Cable Schedule và hỗ trợ loop check.',
      en: 'Industrial instrumentation and control engineering: instrument selection, datasheets, I/O lists, loop diagrams, hook-up drawings, cable schedules and loop checking support.',
    },
    serviceType: {
      vi: 'Kỹ thuật đo lường và điều khiển công nghiệp (I&C)',
      en: 'Industrial Instrumentation and Control Engineering',
    },
  },
  breadcrumbLabel: {
    vi: 'Đo lường & Điều khiển',
    en: 'Instrumentation & Control',
  },
  hero: {
    eyebrow: {
      vi: 'KỸ THUẬT ĐO LƯỜNG & ĐIỀU KHIỂN (I&C)',
      en: 'INSTRUMENTATION & CONTROL ENGINEERING',
    },
    h1: {
      vi: 'Kỹ thuật Đo lường & Điều khiển công nghiệp',
      en: 'Industrial Instrumentation & Control Engineering',
    },
    description: {
      vi: 'Thiết kế và chuẩn hóa hồ sơ đo lường – điều khiển quá trình từ lựa chọn cảm biến trường, van điều khiển, giao tiếp PLC/DCS đến bản vẽ lắp đặt và kiểm tra vòng tín hiệu.',
      en: 'Structured process instrumentation and control engineering from field device selection, control valves and PLC/DCS interfacing through installation drawings and loop checking support.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá I&C',
      en: 'Request an I&C Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'Explore Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ vòng đo áp suất PT-101 minh họa — không phải bản vẽ thi công của dự án thực tế.',
      en: 'Illustrative PT-101 pressure loop diagram — not a client construction drawing.',
    },
    audienceNote: {
      vi: 'Phù hợp cho nhà máy công nghiệp, đơn vị tư vấn, nhà thầu EPC và nhóm dự án cần hồ sơ đo lường rõ ràng, truy xuất xuyên suốt từ P&ID đến HMI.',
      en: 'Designed for industrial plants, consultants, EPC contractors and project teams requiring traceable I&C documentation from P&ID through HMI.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Năng lực kỹ thuật Đo lường & Điều khiển',
      en: 'I&C Engineering Capabilities',
    },
    intro: {
      vi: 'Bao phủ đầy đủ chuỗi kỹ thuật thiết bị đo trường, truyền tín hiệu và tích hợp giao diện với hệ điều khiển.',
      en: 'Comprehensive engineering coverage across field instrumentation, signal transmission and control system interfacing.',
    },
    items: [
      {
        number: '01',
        title: {
          vi: 'Kỹ thuật đo lường quá trình',
          en: 'Instrumentation Engineering',
        },
        items: {
          vi: [
            'Bóc tách tag thiết bị từ bản vẽ P&ID',
            'Lập cấu trúc Instrument Index chuẩn hóa',
            'Phân loại thiết bị hiện trường theo khu vực lắp đặt',
            'Kiểm soát phiên bản hồ sơ đo lường',
          ],
          en: [
            'Tag extraction from process P&IDs',
            'Structured Instrument Index development',
            'Area classification and device grouping',
            'Revision tracking across I&C registers',
          ],
        },
      },
      {
        number: '02',
        title: {
          vi: 'Lựa chọn & đặc tả thiết bị',
          en: 'Instrument Selection & Specification',
        },
        items: {
          vi: [
            'Soạn thảo Instrument Specification & Datasheet',
            'Đánh giá dải đo, độ chính xác và vật liệu tiếp xúc lưu chất',
            'So sánh kỹ thuật báo giá giữa các nhà cung cấp',
            'Ghi nhận dữ liệu công nghệ còn thiếu cần xác nhận',
          ],
          en: [
            'Instrument Specification & Datasheet drafting',
            'Range, accuracy and wetted-material assessment',
            'Vendor technical bid evaluation support',
            'Missing process-data clarification registers',
          ],
        },
      },
      {
        number: '03',
        title: {
          vi: 'Đo áp suất, lưu lượng, nhiệt độ & mức',
          en: 'Pressure, Flow, Temperature & Level',
        },
        items: {
          vi: [
            'Transmitter áp suất và chênh áp (PT, DPT)',
            'Đồng hồ lưu lượng (Vortex, Coriolis, Magnetic, DP)',
            'Cảm biến nhiệt độ RTD, Thermocouple & thermowell',
            'Thiết bị đo mức Radar, Siêu âm, Thủy tĩnh',
          ],
          en: [
            'Pressure and differential pressure transmitters',
            'Flow meters (Vortex, Coriolis, Magnetic, DP)',
            'RTD, Thermocouple and thermowell assemblies',
            'Radar, ultrasonic and hydrostatic level devices',
          ],
        },
      },
      {
        number: '04',
        title: {
          vi: 'Thiết bị đo phân tích',
          en: 'Analytical Instrumentation',
        },
        items: {
          vi: [
            'Đầu đo pH, độ dẫn điện (Conductivity), oxy hòa tan (DO)',
            'Hệ cảm biến độ đục, TSS và thông số nước công nghệ',
            'Tích hợp bộ chuyển đổi (Analyzer Transmitter)',
            'Yêu cầu lấy mẫu và hiệu chuẩn định kỳ',
          ],
          en: [
            'pH, conductivity and dissolved oxygen sensors',
            'Turbidity, TSS and process water analyzers',
            'Analyzer transmitter signal integration',
            'Sampling and routine calibration provisions',
          ],
        },
      },
      {
        number: '05',
        title: {
          vi: 'Van điều khiển & cơ cấu chấp hành',
          en: 'Control Valves & Actuators',
        },
        items: {
          vi: [
            'Tập hợp thông số cho van điều khiển và van On/Off',
            'Lựa chọn actuator khí nén, điện và positioner',
            'Xác định trạng thái an toàn khi mất nguồn/mất khí (Fail-safe)',
            'Ghi chú tín hiệu phản hồi mở/đóng (Limit Switch)',
          ],
          en: [
            'Control and on/off valve datasheet preparation',
            'Pneumatic/electric actuator and positioner scoping',
            'Fail-safe action documentation per process intent',
            'Open/closed limit switch feedback definitions',
          ],
        },
      },
      {
        number: '06',
        title: {
          vi: 'Giao diện PLC / DCS',
          en: 'PLC / DCS Interface Engineering',
        },
        items: {
          vi: [
            'Phân loại tín hiệu AI, AO, DI, DO, HART và fieldbus',
            'Lập I/O List kèm dải quy đổi kỹ thuật (Engineering Range)',
            'Xác định nguồn cấp vòng đo (Loop Power / Active / Passive)',
            'Hỗ trợ bố trí marshalling và dự phòng kênh',
          ],
          en: [
            'AI, AO, DI, DO, HART and fieldbus classification',
            'I/O List with engineering scaling ranges',
            'Loop-power topology (Active vs Passive)',
            'Marshalling allocation and spare channel tracking',
          ],
        },
      },
      {
        number: '07',
        title: {
          vi: 'Kỹ thuật lắp đặt hiện trường',
          en: 'Installation Engineering',
        },
        items: {
          vi: [
            'Bản vẽ lắp đặt cơ khí – công nghệ (Hook-up Drawing)',
            'Mặt bằng bố trí thiết bị đo (Instrument Location Layout)',
            'Danh mục hộp đấu nối (Junction Box Schedule) và cáp',
            'Bảng thống kê vật tư lắp đặt (MTO)',
          ],
          en: [
            'Process and mechanical Hook-up Drawings',
            'Instrument Location Layouts',
            'Junction Box and Cable Schedules',
            'Installation Material Take-Off (MTO)',
          ],
        },
      },
      {
        number: '08',
        title: {
          vi: 'Kiểm tra vòng đo & chạy thử',
          en: 'Loop Checking & Commissioning',
        },
        items: {
          vi: [
            'Biên soạn phiếu kiểm tra hiệu chuẩn (Calibration Sheet)',
            'Lập biểu mẫu Loop Check từ cảm biến đến HMI',
            'Đối chiếu ngưỡng cảnh báo (Alarm & Setpoint List)',
            'Ghi nhận sai lệch và danh sách khắc phục trước bàn giao',
          ],
          en: [
            'Calibration record templates',
            'End-to-end Loop Check Sheets (field to HMI)',
            'Alarm and setpoint verification lists',
            'Discrepancy logging and punch-list closeout',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Phạm vi thiết bị & tín hiệu hỗ trợ',
      en: 'Equipment & Signal Scope',
    },
    intro: {
      vi: 'Hồ sơ kỹ thuật hỗ trợ đầy đủ các nhóm thiết bị đo trường và chuẩn tín hiệu phổ biến trong nhà máy công nghiệp.',
      en: 'Engineering documentation covers mainstream field instruments and industrial signal interfaces.',
    },
    groups: [
      {
        title: { vi: 'Thiết bị đo trường', en: 'Field Measurement Devices' },
        items: {
          vi: [
            'Áp suất / Chênh áp (Gauge, Absolute, Differential)',
            'Lưu lượng (Electromagnetic, Vortex, Coriolis, Thermal, Orifice)',
            'Nhiệt độ (Pt100 RTD, Thermocouple K/J, Temperature Transmitter)',
            'Mức (Radar không tiếp xúc, Guided Wave, Ultrasonic, Float)',
          ],
          en: [
            'Pressure & differential pressure transmitters',
            'Flow meters (Electromagnetic, Vortex, Coriolis, Thermal, Orifice)',
            'Temperature (Pt100 RTD, Thermocouple K/J, transmitters)',
            'Level (Non-contact radar, guided wave, ultrasonic, float)',
          ],
        },
      },
      {
        title: { vi: 'Cơ cấu chấp hành & phụ kiện', en: 'Valves & Field Accessories' },
        items: {
          vi: [
            'Van điều khiển tuyến tính (Globe, Butterfly, Ball) kèm Positioner',
            'Van đóng/mở (XV) kèm Solenoid Valve & Switch Box',
            'Bộ lọc khí, manifold 2/3/5 ngả và ống xung áp',
            'Hộp đấu nối ngoài trời (Junction Box), tuyến ống luồn & khay cáp',
          ],
          en: [
            'Control valves (Globe, Butterfly, Ball) with positioners',
            'On/off valves (XV) with solenoid valves and limit switches',
            'Air filter regulators, 2/3/5-way manifolds and impulse lines',
            'Field junction boxes, conduit runs and instrument cable trays',
          ],
        },
      },
      {
        title: { vi: 'Giao tiếp & tín hiệu', en: 'Signal & Protocol Interfaces' },
        items: {
          vi: [
            'Analog 4–20 mA (2-wire loop-powered, 4-wire active)',
            'HART trên nền 4–20 mA phục vụ cấu hình và chẩn đoán',
            'Tín hiệu rời rạc 24 VDC, Dry Contact, Namur',
            'Modbus RTU (RS-485), PROFIBUS PA/DP, PROFINET, EtherNet/IP',
          ],
          en: [
            '4–20 mA analog loops (2-wire loop-powered, 4-wire active)',
            'HART superimposed over 4–20 mA for diagnostics & config',
            'Discrete 24 VDC, dry contacts and NAMUR signals',
            'Modbus RTU (RS-485), PROFIBUS PA/DP, PROFINET, EtherNet/IP',
          ],
        },
      },
    ],
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao I&C',
      en: 'I&C Engineering Deliverables',
    },
    intro: {
      vi: 'Bộ 14 hồ sơ tiêu chuẩn được đồng bộ hóa theo mã Tag duy nhất nhằm phục vụ mua sắm, lắp đặt và chạy thử.',
      en: 'Fourteen core engineering deliverables synchronized around consistent instrument tag numbering for procurement, installation and commissioning.',
    },
    formatNote: {
      vi: 'Định dạng tệp bàn giao (XLSX, PDF, CSV, DWG) được xác nhận theo yêu cầu từng dự án và biểu mẫu của khách hàng.',
      en: 'Exchange formats (XLSX, PDF, CSV, DWG) are confirmed per project requirements and client templates.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Engineering Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      {
        deliverable: { vi: 'Instrument Index', en: 'Instrument Index' },
        input: { vi: 'P&ID, quy ước đánh tag', en: 'P&ID drawings, tag rules' },
        output: { vi: 'Danh mục thiết bị đo đầy đủ thuộc tính và tham chiếu', en: 'Master register of all tagged field devices and references' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Instrument Datasheet', en: 'Instrument Datasheet' },
        input: { vi: 'Dữ liệu công nghệ, dải đo, lưu chất', en: 'Process conditions, ranges, media' },
        output: { vi: 'Phiếu đặc tả kỹ thuật chi tiết cho từng thiết bị đo', en: 'Populated technical specification sheet per instrument' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Instrument Specification', en: 'Instrument Specification' },
        input: { vi: 'Tiêu chuẩn dự án, điều kiện môi trường', en: 'Project standards, area conditions' },
        output: { vi: 'Tài liệu yêu cầu kỹ thuật chung cho gói mua sắm I&C', en: 'General technical specification supporting procurement' },
        format: 'PDF / DOCX',
      },
      {
        deliverable: { vi: 'I/O List', en: 'I/O List' },
        input: { vi: 'Instrument Index, yêu cầu điều khiển', en: 'Instrument Index, control philosophy' },
        output: { vi: 'Bảng phân bổ kênh AI/AO/DI/DO kèm dải scaling', en: 'Channel allocation register with scaling & loop power notes' },
        format: 'XLSX / CSV',
      },
      {
        deliverable: { vi: 'Loop Diagram', en: 'Loop Diagram' },
        input: { vi: 'I/O List, sơ đồ tủ, terminal strip', en: 'I/O List, panel & terminal drawings' },
        output: { vi: 'Sơ đồ đấu nối vòng tín hiệu từ hiện trường đến PLC/DCS', en: 'End-to-end schematic from field device to PLC/DCS' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Hook-up Drawing', en: 'Hook-up Drawing' },
        input: { vi: 'Đường kính ống, áp suất, kiểu kết nối', en: 'Line size, pressure rating, process conn.' },
        output: { vi: 'Bản vẽ lắp đặt cơ khí – công nghệ điển hình cho cảm biến', en: 'Typical mechanical/process mounting details per device type' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Instrument Location Layout', en: 'Instrument Location Layout' },
        input: { vi: 'Mặt bằng nhà máy, tuyến ống, P&ID', en: 'Plant layout, piping plan, P&IDs' },
        output: { vi: 'Bản vẽ vị trí lắp đặt thiết bị đo và hộp nối', en: 'Plot plan showing instrument and junction box locations' },
        format: 'DWG / PDF',
      },
      {
        deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' },
        input: { vi: 'Location Layout, I/O List, tuyến cáp', en: 'Location layout, I/O List, routing' },
        output: { vi: 'Danh mục tuyến cáp tín hiệu, điểm đầu–cuối và lõi cáp', en: 'Signal cable schedule detailing routing and core allocation' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Junction Box Schedule', en: 'Junction Box Schedule' },
        input: { vi: 'Cable Schedule, phân nhóm tín hiệu', en: 'Cable schedule, signal grouping' },
        output: { vi: 'Bảng đấu nối terminal, gland và dự phòng cho từng JB', en: 'JB terminal assignment, cable gland and spare register' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Cause & Effect Matrix', en: 'Cause & Effect Matrix' },
        input: { vi: 'Mô tả công nghệ, yêu cầu liên động', en: 'Process narrative, interlock notes' },
        output: { vi: 'Ma trận nguyên nhân – hệ quả cho liên động và bảo vệ', en: 'Interlock matrix linking initiating signals to actions' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Control Narrative', en: 'Control Narrative' },
        input: { vi: 'P&ID, quy trình vận hành', en: 'P&ID, operating philosophy' },
        output: { vi: 'Tài liệu mô tả nguyên lý điều khiển bằng văn bản rõ ràng', en: 'Written description of loops, modes and sequences' },
        format: 'PDF / DOCX',
      },
      {
        deliverable: { vi: 'Alarm and Setpoint List', en: 'Alarm and Setpoint List' },
        input: { vi: 'Datasheet, Control Narrative', en: 'Datasheets, control narrative' },
        output: { vi: 'Danh mục ngưỡng LL/L/H/HH, độ trễ và mức ưu tiên', en: 'Alarm setpoints, deadbands and priority assignments' },
        format: 'XLSX / CSV',
      },
      {
        deliverable: { vi: 'Material Take-Off (MTO)', en: 'Material Take-Off (MTO)' },
        input: { vi: 'Hook-up, Location Layout, Cable Schedule', en: 'Hook-ups, layouts, cable schedule' },
        output: { vi: 'Bảng thống kê khối lượng vật tư phụ, cáp và phụ kiện', en: 'Quantity summary for bulk materials, tubing and accessories' },
        format: 'XLSX / PDF',
      },
      {
        deliverable: { vi: 'Calibration & Loop Check Records', en: 'Calibration & Loop Check Records' },
        input: { vi: 'Datasheet, Loop Diagram, Alarm List', en: 'Datasheets, loop diagrams, alarm list' },
        output: { vi: 'Biểu mẫu kiểm tra hiệu chuẩn và xác nhận vòng đo hiện trường', en: 'Structured sheets for bench calibration and loop verification' },
        format: 'XLSX / PDF',
      },
    ],
  },
  sample: {
    heading: {
      vi: 'Ví dụ minh họa vòng đo áp suất PT-101',
      en: 'Illustrative Example: PT-101 Pressure Loop',
    },
    intro: {
      vi: 'Minh họa mối liên kết nhất quán từ thông số công nghệ đến dòng tín hiệu 4–20 mA, quy đổi trên PLC và hiển thị trên màn hình HMI.',
      en: 'An illustrative trace showing how process pressure maps consistently from field measurement to 4–20 mA signal, PLC scaling and HMI readout.',
    },
    docTitle: {
      vi: 'VÍ DỤ MINH HỌA · VÒNG ĐO PT-101 (NƯỚC CÔNG NGHỆ)',
      en: 'ILLUSTRATIVE EXAMPLE · PT-101 PRESSURE LOOP (PROCESS WATER)',
    },
    disclaimer: {
      vi: 'Số liệu kỹ thuật minh họa — không phải thông số vận hành dự án thực tế.',
      en: 'Illustrative engineering data — for demonstration only.',
    },
    ctaLabel: {
      vi: 'Yêu cầu hồ sơ mẫu I&C',
      en: 'Request Sample I&C Docs',
    },
    columns: ['Tag No.', 'Instrument Type', 'Process Service', 'Signal & Range', 'PLC / HMI'],
    rows: [
      {
        tagNo: 'PT-101',
        instrumentType: 'Pressure Transmitter',
        service: 'Process Water Pressure',
        signal: '4–20 mA · 0–10 bar',
        system: '5.00 bar (50%)',
      },
      {
        tagNo: 'JB-101',
        instrumentType: 'Field Junction Box',
        service: 'Marshalling Interface',
        signal: '12.00 mA (Loop Pair)',
        system: 'Shielded TB',
      },
      {
        tagNo: 'AI-01',
        instrumentType: 'PLC Analog Input',
        service: 'Signal Acquisition',
        signal: '12.00 mA → 50% Span',
        system: 'PV: 5.00 bar',
      },
      {
        tagNo: 'HMI-PT101',
        instrumentType: 'Operator Display',
        service: 'Indication & Alarm',
        signal: 'Eng. Unit: bar',
        system: 'Display: 5.00 bar',
      },
    ],
    metrics: [
      { label: { vi: 'Lưu chất', en: 'Medium' }, value: 'Process Water' },
      { label: { vi: 'Dải đo (Range)', en: 'Range' }, value: '0–10 bar' },
      { label: { vi: 'Tín hiệu ra', en: 'Output' }, value: '4–20 mA' },
      { label: { vi: 'Áp suất đo', en: 'Measured' }, value: '5.00 bar' },
      { label: { vi: 'Dòng điện vòng', en: 'Current' }, value: '12.00 mA' },
      { label: { vi: 'Phần trăm dải', en: 'Span' }, value: '50%' },
    ],
    relationChain: ['P&ID', 'Instrument Index', 'Datasheet', 'I/O List', 'Loop Diagram', 'HMI'],
    relationNote: {
      vi: 'Mã tag PT-101 trên P&ID được định danh một lần trong Instrument Index, đặc tả dải 0–10 bar và đầu ra 4–20 mA tại Datasheet, ánh xạ kênh AI-01 trong I/O List, thể hiện terminal đấu nối trong Loop Diagram và hiển thị nhất quán 5.00 bar (50% dải đo) trên HMI.',
      en: 'Tag PT-101 originates on the P&ID, is registered once in the Instrument Index, specified with 0–10 bar and 4–20 mA in the Datasheet, mapped to AI-01 in the I/O List, wired terminal-by-terminal on the Loop Diagram, and displayed consistently as 5.00 bar (50% span) on the HMI.',
    },
  },
  customerInputs: {
    heading: {
      vi: 'Thông tin khách hàng nên chuẩn bị',
      en: 'Information Needed From Your Team',
    },
    intro: {
      vi: 'Cung cấp sớm các tài liệu đầu vào sau giúp rút ngắn vòng làm rõ kỹ thuật và nâng cao độ chính xác báo giá.',
      en: 'Sharing available input documents upfront reduces clarification rounds and improves quotation accuracy.',
    },
    items: {
      vi: [
        'Bản vẽ P&ID mới nhất hoặc danh sách tag thiết bị hiện có',
        'Thông số công nghệ: lưu chất, áp suất, nhiệt độ, lưu lượng',
        'Mặt bằng lắp đặt và phân vùng môi trường (nếu có khu vực nguy hiểm)',
        'Nền tảng hệ điều khiển PLC/DCS dự kiến và loại tín hiệu',
        'Biểu mẫu (template) Excel/CAD và quy ước đặt tag của dự án',
        'Phạm vi hồ sơ bàn giao, định dạng tệp và mốc tiến độ mong muốn',
      ],
      en: [
        'Latest P&ID drawings or preliminary instrument tag list',
        'Process conditions: medium, pressure, temperature and flow rates',
        'Plant layout and hazardous-area classification (if applicable)',
        'Target PLC/DCS platform and preferred signal interfaces',
        'Client Excel/CAD templates and tag numbering conventions',
        'Required deliverable list, exchange formats and project schedule',
      ],
    },
  },
  review: {
    eyebrow: {
      vi: 'KIỂM SOÁT NHẤT QUÁN DỮ LIỆU',
      en: 'CROSS-DOCUMENT CONSISTENCY',
    },
    heading: {
      vi: 'Đảm bảo liên kết xuyên suốt từ P&ID đến HMI',
      en: 'Maintaining Traceability From P&ID to HMI',
    },
    description: {
      vi: 'Phần lớn sai lệch khi thi công và chạy thử xuất phát từ việc các bảng I&C không được cập nhật đồng bộ khi P&ID thay đổi.',
      en: 'Most installation and commissioning rework stems from uncoordinated revisions across P&IDs, indexes, datasheets and I/O registers.',
    },
    checksHeading: {
      vi: 'Hạng mục kiểm tra chéo chính',
      en: 'Key Verification Checks',
    },
    checks: {
      vi: [
        'Đối chiếu mã tag giữa P&ID và Instrument Index',
        'Kiểm tra dải đo thống nhất giữa Datasheet, I/O List và Alarm List',
        'Xác nhận loại nguồn 2-wire / 4-wire phù hợp module AI',
        'Đối chiếu số terminal giữa Loop Diagram và Junction Box Schedule',
      ],
      en: [
        'Tag alignment between P&IDs and Instrument Index',
        'Scaling consistency across Datasheets, I/O List and Alarm List',
        '2-wire vs 4-wire loop-power compatibility with AI cards',
        'Terminal numbering match between Loop Diagrams and JB Schedules',
      ],
    },
    outputsHeading: {
      vi: 'Kết quả rà soát bàn giao',
      en: 'Review Outputs',
    },
    outputs: {
      vi: [
        'Bảng đối chiếu sai khác theo từng mã tag',
        'Danh mục thông tin công nghệ còn thiếu cần xác nhận',
        'Phiên bản hồ sơ I&C đã đồng bộ',
        'Danh sách ghi chú phục vụ loop check hiện trường',
      ],
      en: [
        'Tag-by-tag discrepancy register',
        'Missing process-data clarification list',
        'Synchronized I&C document baseline',
        'Loop check readiness notes for site execution',
      ],
    },
    scopeNote: {
      vi: 'Công tác kiểm tra nhất quán dựa trên hồ sơ được cung cấp theo phạm vi thống nhất; không thay thế chứng nhận thẩm tra độc lập của bên thứ ba.',
      en: 'Consistency reviews reflect the agreed scope of supplied project documents and do not substitute certified third-party verification.',
    },
  },
  workflow: {
    heading: {
      vi: 'Quy trình triển khai kỹ thuật I&C',
      en: 'I&C Engineering Workflow',
    },
    intro: {
      vi: 'Sáu bước rõ ràng giúp đồng bộ dữ liệu thiết bị đo, kiểm soát thay đổi và chuẩn bị sẵn sàng cho chạy thử.',
      en: 'Six structured stages aligning instrumentation data, revision control and commissioning readiness.',
    },
    steps: [
      {
        number: '01',
        title: { vi: 'Tiếp nhận P&ID & yêu cầu', en: 'Receive P&IDs & Scope' },
        description: { vi: 'Thu thập P&ID, quy ước tag và danh mục hồ sơ cần lập.', en: 'Collect P&IDs, tag rules and required deliverables.' },
      },
      {
        number: '02',
        title: { vi: 'Xây dựng Instrument Index', en: 'Build Instrument Index' },
        description: { vi: 'Lập danh mục tag chuẩn hóa và ghi nhận thông tin thiếu.', en: 'Establish master tag register and flag missing inputs.' },
      },
      {
        number: '03',
        title: { vi: 'Đặc tả & lựa chọn thiết bị', en: 'Specify & Select Devices' },
        description: { vi: 'Lập Datasheet, Specification và đối chiếu dữ liệu hãng.', en: 'Prepare datasheets, specs and vendor technical comparisons.' },
      },
      {
        number: '04',
        title: { vi: 'Hồ sơ I/O, Loop & cáp', en: 'I/O, Loop & Cable Docs' },
        description: { vi: 'Phát triển I/O List, Loop Diagram, Hook-up, JB & Cable Schedule.', en: 'Produce I/O lists, loops, hook-ups, JB and cable schedules.' },
      },
      {
        number: '05',
        title: { vi: 'Kiểm tra QA/QC chéo', en: 'Cross-Discipline QA/QC' },
        description: { vi: 'Rà soát dải đo, nguồn vòng, cực tính và mã lõi cáp.', en: 'Verify ranges, loop power, polarity and cable core tags.' },
      },
      {
        number: '06',
        title: { vi: 'Bàn giao & hỗ trợ loop check', en: 'Handover & Loop Support' },
        description: { vi: 'Bàn giao hồ sơ hoàn thiện kèm biểu mẫu hiệu chuẩn/loop check.', en: 'Issue final package with calibration and loop check sheets.' },
      },
    ],
  },
  challenges: {
    heading: {
      vi: 'Các thách thức kỹ thuật thường gặp',
      en: 'Common Technical Challenges',
    },
    intro: {
      vi: 'Nhận diện sớm các rủi ro phổ biến giúp giảm đáng kể thời gian chỉnh sửa ở công trường.',
      en: 'Addressing recurring instrumentation risks during design prevents costly site rework.',
    },
    items: [
      {
        title: { vi: 'Lệch dải đo (Scaling mismatch)', en: 'Signal Scaling Mismatches' },
        description: {
          vi: 'Transmitter cấu hình 0–10 bar nhưng thẻ AI trên PLC khai báo 0–16 bar làm sai lệch giá trị hiển thị và ngưỡng cảnh báo.',
          en: 'Field transmitter configured for 0–10 bar while PLC AI scaling assumes 0–16 bar corrupts displayed values and alarms.',
        },
      },
      {
        title: { vi: 'Nhầm lẫn vòng 2-wire và 4-wire', en: '2-Wire vs 4-Wire Loop Power' },
        description: {
          vi: 'Đấu sai nguồn vòng đo active/passive dễ gây mất tín hiệu hoặc ảnh hưởng kênh analog.',
          en: 'Mixing active and passive 4–20 mA power wiring leads to no-signal faults or damaged analog channels.',
        },
      },
      {
        title: { vi: 'Hồ sơ không cập nhật đồng bộ', en: 'Unsynchronized Revisions' },
        description: {
          vi: 'Bổ sung cảm biến trên P&ID nhưng thiếu trên Cable Schedule, Junction Box hoặc Alarm List.',
          en: 'Instruments added on P&IDs missing from Cable Schedules, Junction Boxes or Alarm Lists.',
        },
      },
    ],
  },
  industries: {
    heading: {
      vi: 'Lĩnh vực công nghiệp ứng dụng',
      en: 'Application Industries',
    },
    intro: {
      vi: 'Hồ sơ I&C được áp dụng cho các nhà máy quy trình và công trình phụ trợ công nghiệp.',
      en: 'I&C engineering documentation supports process plants and industrial utility systems.',
    },
    items: {
      vi: [
        'Xử lý nước & nước thải công nghiệp',
        'Thực phẩm & đồ uống (F&B)',
        'Hóa chất & vật liệu công nghiệp',
        'Năng lượng & hệ thống lò hơi phụ trợ',
        'Nhà máy xi măng & khoáng sản',
        'HVAC & hệ thống tiện ích nhà xưởng',
        'Trạm bơm & phân phối chất lỏng',
        'Dây chuyền sản xuất tự động hóa',
      ],
      en: [
        'Water & industrial wastewater treatment',
        'Food & beverage processing (F&B)',
        'Chemical & industrial materials',
        'Energy & utility boiler systems',
        'Cement & mineral processing',
        'Industrial HVAC & plant utilities',
        'Pumping stations & fluid handling',
        'Automated manufacturing lines',
      ],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hợp tác', en: 'Engagement Options' },
    intro: {
      vi: 'Linh hoạt theo giai đoạn dự án: thiết kế cơ sở, thiết kế chi tiết, mua sắm hoặc hỗ trợ chạy thử.',
      en: 'Flexible scope options across basic design, detailed engineering, procurement support and commissioning prep.',
    },
    disclaimer: {
      vi: 'Phạm vi công việc, đầu ra và điều khoản thương mại được xác nhận cụ thể theo từng báo giá.',
      en: 'Scope boundaries, deliverables and commercial terms are confirmed individually per quotation.',
    },
    options: [
      {
        code: 'A',
        title: { vi: 'Gói hồ sơ I&C trọn gói', en: 'Fixed-Scope I&C Package' },
        description: {
          vi: 'Thực hiện trọn bộ Instrument Index, Datasheet, I/O List và Loop Diagram theo danh mục tag đã thống nhất.',
          en: 'Defined package of Instrument Index, Datasheets, I/O List and Loop Diagrams for an agreed tag count.',
        },
        fit: { vi: 'Phù hợp khi P&ID và phạm vi đã xác định rõ.', en: 'Ideal when P&IDs and tag scope are well defined.' },
      },
      {
        code: 'B',
        title: { vi: 'Hỗ trợ kỹ thuật theo giờ/giai đoạn', en: 'Staged Engineering Support' },
        description: {
          vi: 'Bổ sung nguồn lực xử lý Datasheet, kiểm tra báo giá hãng hoặc cập nhật hồ sơ theo từng đợt thay đổi.',
          en: 'Supplement your team during bid reviews, datasheet updates or rolling P&ID revisions.',
        },
        fit: { vi: 'Phù hợp khi dự án còn điều chỉnh liên tục.', en: 'Suitable for evolving project scopes.' },
      },
      {
        code: 'C',
        title: { vi: 'Rà soát hồ sơ & chuẩn bị loop check', en: 'Review & Loop-Check Prep' },
        description: {
          vi: 'Đối chiếu chéo bộ hồ sơ hiện có và biên soạn biểu mẫu hiệu chuẩn, loop check trước khi ra công trường.',
          en: 'Cross-check existing I&C packages and prepare calibration/loop-check documentation prior to site work.',
        },
        fit: { vi: 'Phù hợp trước giai đoạn mua sắm hoặc SAT.', en: 'Suitable ahead of procurement or SAT.' },
      },
    ],
  },
  whyHailam: {
    heading: { vi: 'Cách tiếp cận kỹ thuật của HAILAM E&C', en: 'Our Engineering Approach' },
    intro: {
      vi: 'Chú trọng độ chính xác dữ liệu, tính thực tiễn lắp đặt và khả năng phối hợp trực tiếp với nhóm lập trình PLC/SCADA.',
      en: 'Focused on data accuracy, installability and seamless handoff to PLC/SCADA integration teams.',
    },
    items: [
      {
        title: { vi: 'Truy xuất tag một nguồn sự thật', en: 'Single-Source Tag Traceability' },
        description: { vi: 'Mỗi mã tag được giữ đồng bộ từ P&ID, Index, Datasheet đến Loop và HMI.', en: 'Consistent tag records maintained across P&IDs, Index, Datasheets, Loops and HMI.' },
      },
      {
        title: { vi: 'Gắn kết chặt chẽ I&C với PLC/SCADA', en: 'Practical I&C-to-PLC Integration' },
        description: { vi: 'Cấu trúc I/O List sẵn sàng chuyển tiếp cho kỹ sư lập trình điều khiển.', en: 'I/O registers formatted cleanly for downstream control programming.' },
      },
      {
        title: { vi: 'Giao tiếp kỹ thuật song ngữ Anh – Việt', en: 'Bilingual Engineering Communication' },
        description: { vi: 'Tài liệu và bảng câu hỏi làm rõ có thể lập bằng tiếng Việt, tiếng Anh hoặc song ngữ.', en: 'Deliverables and clarification logs prepared in English, Vietnamese or bilingual formats.' },
      },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức kỹ thuật liên quan', en: 'Related Engineering Knowledge' },
    intro: {
      vi: 'Khám phá thêm các chủ đề thực tiễn về đo lường, vòng tín hiệu 4–20 mA, HART và hồ sơ I&C.',
      en: 'Explore practical guides on process instrumentation, 4–20 mA loops, HART and I&C documentation.',
    },
    topics: {
      vi: ['Instrument Index', 'Instrument Datasheet', 'Loop Diagram', 'Nguyên lý truyền thông HART', 'Vortex Flowmeter', 'Van điều khiển'],
      en: ['Instrument Index', 'Instrument Datasheet', 'Loop Diagram', 'HART Communication', 'Vortex Flowmeter', 'Control Valves'],
    },
    matchSlugs: ['instrument', 'loop-diagram', 'hart', 'vortex', 'control-valve', 'p-id'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về chủ đề đo lường & điều khiển đang trong quá trình biên tập và rà soát trước khi xuất bản. Bạn có thể xem các nội dung đã phát hành tại Thư viện kiến thức.',
      en: 'Detailed articles covering instrumentation and control are currently under editorial review prior to publication. Browse currently published resources in our Knowledge Hub.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán I&C liên quan', en: 'Related I&C Calculators' },
    intro: {
      vi: 'Kiểm tra nhanh vòng dòng 4–20 mA, quy đổi analog trên PLC và ước tính số kênh I/O dự kiến.',
      en: 'Perform quick checks for 4–20 mA loop scaling, PLC analog counts and preliminary I/O estimation.',
    },
    toolSlugs: ['4-20ma-loop-scaling', 'plc-analog-scaling', 'plc-io-estimator'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về dịch vụ I&C', en: 'I&C Engineering FAQs' },
    intro: {
      vi: 'Giải đáp các câu hỏi thực tế về phạm vi tài liệu, lựa chọn cảm biến, biểu mẫu và quy trình kiểm tra vòng đo.',
      en: 'Practical answers regarding deliverables, instrument selection, templates and loop checking.',
    },
    items: [
      {
        question: { vi: 'Hồ sơ Instrument Index khác gì so với I/O List?', en: 'How does an Instrument Index differ from an I/O List?' },
        answer: {
          vi: 'Instrument Index quản lý toàn bộ thiết bị đo và van hiện trường (bao gồm cả đồng hồ cơ tại chỗ không có dây tín hiệu). I/O List chỉ liệt kê các tín hiệu điện/truyền thông kết nối vào PLC/DCS kèm địa chỉ, loại module và dải scaling.',
          en: 'An Instrument Index registers every tagged field instrument and valve (including local mechanical gauges). An I/O List tracks only signals wired or mapped into PLC/DCS modules, including signal type and scaling ranges.',
        },
      },
      {
        question: { vi: 'HAILAM E&C có hỗ trợ chọn thiết bị đo không phụ thuộc hãng không?', en: 'Can you assist with vendor-neutral instrument specification?' },
        answer: {
          vi: 'Có. Chúng tôi lập thông số kỹ thuật theo yêu cầu công nghệ (dải đo, vật liệu, cấp bảo vệ, tín hiệu) và lập bảng so sánh kỹ thuật khi khách hàng gửi catalogue từ nhiều nhà cung cấp.',
          en: 'Yes. We prepare datasheets based on process requirements (range, wetted materials, enclosure rating, signal) and provide side-by-side technical comparisons of vendor submittals.',
        },
      },
      {
        question: { vi: 'Cần thông tin gì để tính toán và kiểm tra vòng tín hiệu 4–20 mA?', en: 'What inputs are needed to verify a 4–20 mA loop?' },
        answer: {
          vi: 'Cần biết dải đo kỹ thuật (LRV/URV), kiểu cấp nguồn (2-wire passive hay 4-wire active), điện áp nguồn, trở kháng vào của module PLC/DCS và chiều dài/điện trở cáp nếu kiểm tra điện áp rơi vòng đo.',
          en: 'Required details include calibrated range (LRV/URV), loop-power type (2-wire passive or 4-wire active), supply voltage, PLC/DCS input impedance and cable resistance for loop-voltage checks.',
        },
      },
      {
        question: { vi: 'Khi nào cần lập bản vẽ Hook-up Drawing?', en: 'When are Hook-up Drawings needed?' },
        answer: {
          vi: 'Hook-up Drawing được lập trước giai đoạn mua sắm phụ kiện và thi công lắp đặt để thống nhất van khóa, manifold, ống xung áp, khớp nối ren/mặt bích và cách bố trí cảm biến trên đường ống.',
          en: 'Hook-up Drawings are prepared ahead of bulk-material procurement and installation to clarify isolation valves, manifolds, impulse tubing, process connections and sensor mounting.',
        },
      },
      {
        question: { vi: 'HAILAM có hỗ trợ lập Loop Diagram theo biểu mẫu riêng của khách hàng không?', en: 'Can Loop Diagrams follow our existing CAD templates?' },
        answer: {
          vi: 'Có. Chúng tôi làm việc theo khung tên (title block), layer, ký hiệu ISA và quy ước đánh số dây của khách hàng khi được cung cấp file mẫu.',
          en: 'Yes. We follow your title blocks, layer standards, ISA symbols and wire-numbering conventions when sample templates are supplied.',
        },
      },
      {
        question: { vi: 'Có thể rà soát lại bộ hồ sơ I&C cũ của dự án cải tạo không?', en: 'Can you review legacy I&C documents for a brownfield upgrade?' },
        answer: {
          vi: 'Có. Chúng tôi đối chiếu hồ sơ hiện có với thông tin cập nhật mới, lập danh sách điểm sai khác, tag trùng/thiếu và các mục cần khảo sát lại ngoài hiện trường.',
          en: 'Yes. We cross-check existing registers and drawings against updated project inputs, issuing discrepancy logs and lists of items requiring site verification.',
        },
      },
      {
        question: { vi: 'Hồ sơ bàn giao I&C có dùng được trực tiếp cho bước lập trình PLC/SCADA không?', en: 'Are deliverables ready for PLC/SCADA programmers?' },
        answer: {
          vi: 'Có. I/O List, Alarm & Setpoint List và Control Narrative được cấu trúc theo bảng dữ liệu sạch (XLSX/CSV) giúp kỹ sư tự động hóa ánh xạ tag nhanh và hạn chế nhập sai.',
          en: 'Yes. I/O Lists, Alarm & Setpoint Lists and Control Narratives are structured cleanly in XLSX/CSV so control engineers can import and map tags reliably.',
        },
      },
      {
        question: { vi: 'Biểu mẫu Calibration & Loop Check có thể tùy chỉnh theo dự án không?', en: 'Can Calibration and Loop Check sheets be customized?' },
        answer: {
          vi: 'Có. Các điểm kiểm tra (ví dụ 0%, 25%, 50%, 75%, 100% dải đo), thông tin thiết bị chuẩn hiệu chuẩn và ô ký xác nhận được điều chỉnh theo yêu cầu QA/QC của từng dự án.',
          en: 'Yes. Verification points (e.g., 0%, 25%, 50%, 75%, 100% span), test-equipment fields and sign-off blocks are tailored to your project QA/QC procedures.',
        },
      },
    ],
  },
  finalCta: {
    heading: {
      vi: 'Cần hỗ trợ hồ sơ đo lường & điều khiển I&C?',
      en: 'Need Instrumentation & Control Engineering Support?',
    },
    description: {
      vi: 'Gửi P&ID hoặc danh sách thiết bị đo dự kiến để Hải Lam E&C đề xuất phạm vi hồ sơ và phương án phối hợp phù hợp.',
      en: 'Share your P&IDs or preliminary instrument list to discuss deliverables, templates and an engineering quotation.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá I&C', en: 'Request an I&C Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
