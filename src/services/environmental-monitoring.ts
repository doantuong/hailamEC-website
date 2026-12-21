import type { ServicePageData } from './types';

export const ENVIRONMENTAL_MONITORING_SERVICE: ServicePageData = {
  slug: 'environmental-monitoring',
  routeBase: 'services/environmental-monitoring',
  enabled: true,
  shortLabel: {
    vi: 'Quan trắc môi trường (CEMS & WQMS)',
    en: 'Environmental Monitoring (CEMS & WQMS)',
  },
  summary: {
    vi: 'Tích hợp hệ thống CEMS & WQMS, cấu hình Data Logger, truyền dữ liệu, SCADA môi trường, kiểm tra hiện trường và đào tạo.',
    en: 'CEMS & WQMS integration, data logger config, data transmission, dashboards, onsite testing and operator training.',
  },
  rfqOptionValue: 'Environmental Monitoring (CEMS/WQMS)',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Hệ thống quan trắc môi trường tự động CEMS & WQMS | HAILAM E&C',
      en: 'Continuous Environmental Monitoring Systems (CEMS & WQMS) | HAILAM E&C',
    },
    description: {
      vi: 'Dịch vụ kỹ thuật hệ thống quan trắc môi trường tự động CEMS & WQMS: tích hợp thiết bị phân tích, cấu hình Data Logger, truyền dữ liệu, SCADA, bảo trì, kiểm tra hiện trường và đào tạo vận hành.',
      en: 'CEMS and WQMS engineering support: analyzer integration, data logger configuration, transmission setup, environmental SCADA, maintenance, onsite testing and operator training.',
    },
    serviceType: {
      vi: 'Hệ thống quan trắc môi trường tự động CEMS và WQMS',
      en: 'Continuous Environmental Monitoring Systems (CEMS and WQMS)',
    },
  },
  breadcrumbLabel: {
    vi: 'Quan trắc môi trường',
    en: 'Environmental Monitoring',
  },
  hero: {
    eyebrow: { vi: 'QUAN TRẮC MÔI TRƯỜNG TỰ ĐỘNG', en: 'ENVIRONMENTAL MONITORING SYSTEMS' },
    h1: {
      vi: 'Hệ thống quan trắc môi trường tự động CEMS & WQMS',
      en: 'Continuous Environmental Monitoring Systems',
    },
    description: {
      vi: 'Tích hợp kỹ thuật cho trạm quan trắc khí thải (CEMS) và nước thải (WQMS): thu thập tín hiệu thiết bị phân tích, cấu hình Data Logger, truyền dữ liệu, bảng giám sát SCADA, kiểm tra hiện trường và đào tạo vận hành.',
      en: 'Technical integration for continuous emission (CEMS) and water quality (WQMS) monitoring stations: signal acquisition, data logger setup, transmission integration, dashboards, onsite testing and operator training.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá quan trắc', en: 'Request a Monitoring Quote' },
    secondaryCta: { vi: 'Xem hồ sơ bàn giao', en: 'Explore Deliverables' },
    diagramCaption: {
      vi: 'Sơ đồ kiến trúc CEMS & WQMS minh họa. Danh mục thông số và phương thức truyền dữ liệu phụ thuộc yêu cầu thực tế của từng dự án.',
      en: 'Illustrative CEMS & WQMS architecture. Parameter lists and transmission methods depend on site-specific requirements.',
    },
    audienceNote: {
      vi: 'Phù hợp cho nhà máy công nghiệp, khu công nghiệp, trạm xử lý nước thải và đơn vị cần cấu hình Data Logger, truyền dữ liệu hoặc hỗ trợ bảo trì trạm.',
      en: 'Suited for industrial plants, utility operators and facilities requiring data logger setup, transmission integration, testing or maintenance support.',
    },
  },
  capabilities: {
    heading: { vi: 'Năng lực kỹ thuật CEMS & WQMS', en: 'Monitoring System Capabilities' },
    intro: {
      vi: 'Hỗ trợ từ thiết kế kiến trúc thu thập tín hiệu, cấu hình tủ trạm đến kiểm tra truyền dữ liệu và hướng dẫn vận hành.',
      en: 'Supporting monitoring architecture, signal integration, station cabinets, data transmission and operator handover.',
    },
    items: [
      { number: '01', title: { vi: 'Hệ thống quan trắc khí thải (CEMS)', en: 'Continuous Emission Monitoring (CEMS)' }, items: { vi: ['Tích hợp thiết bị phân tích khí, bụi và lưu lượng ống khói', 'Phối hợp tủ lấy mẫu và điều hòa mẫu khí (Sample Conditioning)', 'Thu thập trạng thái thiết bị, cảnh báo lỗi và chế độ hiệu chuẩn', 'Tài liệu hóa sơ đồ đấu nối và đường tín hiệu'], en: ['Integration of gas, dust and stack-flow analyzers', 'Sampling and sample-conditioning interface documentation', 'Device health, fault status and calibration-mode signals', 'Complete wiring and signal-flow schematics'] } },
      { number: '02', title: { vi: 'Hệ thống quan trắc nước thải (WQMS)', en: 'Water Quality Monitoring (WQMS)' }, items: { vi: ['Tích hợp đầu đo phân tích nước và lưu lượng kênh/ống', 'Kết nối máy lấy mẫu tự động (Automatic Sampler)', 'Theo dõi trạng thái bơm mẫu, rửa cảm biến và mất nguồn', 'Sơ đồ bố trí tủ quan trắc và đấu nối tín hiệu'], en: ['Integration of water analyzers and flow meters', 'Automatic sampler trigger and status interfacing', 'Sample-pump, cleaning and power-loss monitoring', 'Station cabinet layout and termination schedules'] } },
      { number: '03', title: { vi: 'Cấu hình Data Logger', en: 'Data Logger Configuration' }, items: { vi: ['Khai báo kênh analog 4–20 mA và giao tiếp RS-485/Modbus', 'Cấu hình đơn vị đo, dải quy đổi và chu kỳ ghi nhận dữ liệu', 'Ánh xạ trạng thái hiệu chuẩn, lỗi thiết bị và bộ nhớ đệm', 'Lập bảng Data Register Map để dễ kiểm tra đối chiếu'], en: ['Analog 4–20 mA and RS-485/Modbus channel setup', 'Engineering units, scaling and logging-interval setup', 'Calibration/fault flags and local buffering checks', 'Documented Data Register Map for verification'] } },
      { number: '04', title: { vi: 'Tích hợp truyền dữ liệu', en: 'Data Transmission Integration' }, items: { vi: ['Cấu hình thiết bị truyền thông công nghiệp theo yêu cầu dự án', 'Kiểm tra kết nối từ Data Logger đến hệ thống tiếp nhận được ủy quyền', 'Ghi nhận log kiểm tra truyền, gián đoạn và phục hồi đường truyền', 'Lưu ý: cấu hình phụ thuộc giao thức của bên tiếp nhận'], en: ['Industrial communication setup per project requirements', 'Connectivity checks to authorized receiving systems', 'Transmission, interruption and recovery verification logs', 'Note: configuration depends on receiving-system specs'] } },
      { number: '05', title: { vi: 'Environmental SCADA & Dashboard', en: 'Environmental SCADA & Dashboards' }, items: { vi: ['Giao diện hiển thị thông số thời gian thực tại trạm', 'Biểu đồ xu hướng (Trend) và trạng thái kết nối truyền dữ liệu', 'Cảnh báo vượt ngưỡng nội bộ do đơn vị vận hành thiết lập', 'Xuất báo cáo vận hành dạng bảng/CSV phục vụ theo dõi'], en: ['Local real-time parameter display screens', 'Historical trends and transmission-link status indicators', 'Internal operator-defined alert thresholds', 'Tabular/CSV operational export reports'] } },
      { number: '06', title: { vi: 'Bảo trì & xử lý sự cố trạm', en: 'Maintenance & Troubleshooting' }, items: { vi: ['Rà soát tín hiệu sai lệch giữa bộ phân tích, logger và màn hình', 'Kiểm tra kết nối RS-485, 4–20 mA, nguồn cấp và thiết bị mạng', 'Biên soạn checklist bảo dưỡng định kỳ cho tủ và cảm biến', 'Ghi nhận nhật ký lỗi và đề xuất kiểm tra tiếp theo'], en: ['Signal verification across analyzer, logger and screen', 'RS-485, 4–20 mA, power and network link diagnostics', 'Preventive maintenance checklists for cabinets and probes', 'Fault logs and recommended follow-up checks'] } },
      { number: '07', title: { vi: 'Kiểm tra hiện trường (Onsite Testing)', en: 'Onsite Testing Support' }, items: { vi: ['Kiểm tra đối chiếu giá trị hiển thị giữa thiết bị và Data Logger', 'Kiểm tra trạng thái lỗi, mất tín hiệu và bộ đệm lưu trữ', 'Xác minh luồng truyền dữ liệu thử nghiệm đến hệ thống tiếp nhận', 'Lập biên bản kiểm tra nội bộ rõ ràng sau mỗi đợt'], en: ['Readout cross-checks between analyzer and data logger', 'Fault-flag, signal-loss and buffer verification', 'End-to-end test transmission checks where permitted', 'Structured internal test record sheets'] } },
      { number: '08', title: { vi: 'Đào tạo vận hành trạm', en: 'Operator Training' }, items: { vi: ['Hướng dẫn đọc thông số, trạng thái lỗi và lịch sử dữ liệu', 'Quy trình kiểm tra kết nối cơ bản khi gián đoạn đường truyền', 'Hướng dẫn sử dụng checklist bảo trì định kỳ an toàn', 'Cung cấp tài liệu hướng dẫn ngắn gọn, dễ tra cứu tại trạm'], en: ['Reading live parameters, fault flags and stored logs', 'Basic connectivity checks during transmission gaps', 'Using routine maintenance checklists safely', 'Concise quick-reference guides for station operators'] } },
    ],
  },
  technicalScope: {
    heading: { vi: 'Phân tách phạm vi kỹ thuật: CEMS và WQMS', en: 'Separate Technical Treatment: CEMS vs WQMS' },
    intro: {
      vi: 'Hai hệ thống có đặc thù thiết bị lấy mẫu, môi trường lắp đặt và nhóm thông số riêng biệt. Danh sách thông số dưới đây chỉ mang tính tham khảo — không ngụ ý bắt buộc cho mọi nhà máy.',
      en: 'CEMS and WQMS require distinct sampling setups and analyzer types. Listed parameters are illustrative options — not universal mandatory requirements.',
    },
    layout: 'split',
    groups: [
      {
        title: { vi: 'CEMS — Quan trắc khí thải liên tục', en: 'CEMS — Continuous Emission Monitoring' },
        subtitle: { vi: 'Ứng dụng trên ống khói và hệ thống xử lý khí thải công nghiệp', en: 'Applied to industrial stacks and flue-gas treatment lines' },
        items: {
          vi: ['Thiết bị phân tích khí (Gas analyzers), cảm biến bụi và lưu lượng ống khói', 'Hệ thống lấy mẫu và điều hòa mẫu (Sampling & Sample Conditioning)', 'Thông số thường gặp: SO₂, NOₓ, CO, O₂, bụi, lưu lượng khí (tùy yêu cầu từng dự án)', 'Tủ phân tích, bộ thu thập tín hiệu và Data Logger đồng bộ'],
          en: ['Gas analyzers, dust monitors and stack-flow measurement devices', 'Sampling lines and sample-conditioning subsystems', 'Commonly monitored parameters: SO₂, NOₓ, CO, O₂, dust, flow (site-dependent)', 'Analyzer cabinets, signal acquisition and synchronized Data Logger'],
        },
      },
      {
        title: { vi: 'WQMS — Quan trắc nước thải / chất lượng nước', en: 'WQMS — Water Quality Monitoring' },
        subtitle: { vi: 'Ứng dụng cho trạm xử lý nước thải và giám sát nước công nghiệp', en: 'Applied to wastewater treatment outlets and process water stations' },
        items: {
          vi: ['Thiết bị phân tích nước, đầu đo chìm/tuyến ống và máy lấy mẫu tự động', 'Hệ thống tủ quan trắc, nguồn dự phòng và thiết bị truyền thông công nghiệp', 'Thông số thường gặp: pH, nhiệt độ, lưu lượng, độ dẫn điện, DO, COD, TSS, amoni (NH₄⁺)', 'Kết nối giám sát nội bộ (SCADA/Dashboard) và lưu trữ dữ liệu cục bộ'],
          en: ['Water quality analyzers, inline/immersion probes and automatic samplers', 'Monitoring enclosures, power backup and industrial comms hardware', 'Commonly monitored parameters: pH, temperature, flow, conductivity, DO, COD, TSS, ammonium', 'Local SCADA/dashboard visualization and timestamped data logging'],
        },
      },
    ],
    note: {
      vi: 'Lưu ý quan trọng: HAILAM E&C không tự đặt ngưỡng quy chuẩn hay cam kết đảm bảo tuân thủ pháp lý tuyệt đối. Danh mục thông số, chu kỳ truyền và điều kiện vận hành phải căn cứ giấy phép và quy định áp dụng tại địa điểm dự án.',
      en: 'Important note: HAILAM E&C does not invent regulatory thresholds or guarantee legal compliance. Required parameters, transmission rules and limits must follow applicable site permits and regulations.',
    },
  },
  deliverables: {
    heading: { vi: 'Danh mục hồ sơ bàn giao quan trắc', en: 'Monitoring System Deliverables' },
    intro: { vi: 'Bộ 12 hồ sơ giúp quản lý rõ kiến trúc phần cứng, cấu hình Data Logger, truyền thông và bảo trì dài hạn.', en: 'Twelve structured deliverables covering station architecture, logger config, communications and ongoing maintenance.' },
    formatNote: { vi: 'Định dạng tài liệu (PDF, XLSX, CSV, DWG) được xác nhận theo phạm vi từng dự án.', en: 'Document formats (PDF, XLSX, CSV, DWG) are confirmed per project scope.' },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Monitoring Architecture', en: 'Monitoring Architecture' }, input: { vi: 'Yêu cầu trạm, loại thông số', en: 'Station scope, parameter list' }, output: { vi: 'Sơ đồ kiến trúc từ cảm biến đến hệ thống tiếp nhận', en: 'End-to-end architecture from analyzers to receiving link' }, format: 'PDF / DWG' },
      { deliverable: { vi: 'Instrument List', en: 'Instrument List' }, input: { vi: 'Yêu cầu dự án, danh mục thiết bị', en: 'Project specs, analyzer list' }, output: { vi: 'Danh mục đầu đo, thông số và tín hiệu giao tiếp', en: 'Register of analyzers, probes and signal types' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Analyzer Datasheets', en: 'Analyzer Datasheets' }, input: { vi: 'Dải đo, điều kiện mẫu', en: 'Ranges, sample conditions' }, output: { vi: 'Bảng thông số kỹ thuật thiết bị phân tích', en: 'Technical specification sheets for analyzers' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Sampling Documentation', en: 'Sampling Documentation' }, input: { vi: 'Vị trí lấy mẫu, lưu lượng', en: 'Sample point layout, conditions' }, output: { vi: 'Sơ đồ và mô tả hệ lấy mẫu / điều hòa mẫu', en: 'Sampling and conditioning interface documentation' }, format: 'PDF / DWG' },
      { deliverable: { vi: 'I/O List', en: 'I/O List' }, input: { vi: 'Instrument List, Data Logger', en: 'Instrument list, logger specs' }, output: { vi: 'Phân bổ kênh analog/digital/RS-485 trên tủ trạm', en: 'Channel mapping across analog, DI and serial ports' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Data Register Map', en: 'Data Register Map' }, input: { vi: 'Tài liệu thiết bị, giao thức', en: 'Analyzer manuals, protocols' }, output: { vi: 'Bảng thanh ghi Modbus/logger kèm đơn vị và hệ số', en: 'Register offsets, scaling factors and status flags' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Communication Configuration Docs', en: 'Communication Config Docs' }, input: { vi: 'Yêu cầu truyền của hệ tiếp nhận', en: 'Receiving-system interface spec' }, output: { vi: 'Tài liệu cấu hình địa chỉ IP, cổng và định dạng truyền', en: 'Network, port, interval and transmission settings log' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Panel Drawings', en: 'Panel Drawings' }, input: { vi: 'Danh sách thiết bị tủ trạm', en: 'Station hardware list' }, output: { vi: 'Bản vẽ bố trí và đấu nối tủ quan trắc', en: 'Cabinet GA and internal wiring schematics' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' }, input: { vi: 'Vị trí đầu đo và tủ trạm', en: 'Probe and cabinet locations' }, output: { vi: 'Danh mục tuyến cáp nguồn, tín hiệu và truyền thông', en: 'Power, signal and comms cable schedule' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Testing Records', en: 'Testing Records' }, input: { vi: 'Checklist kiểm tra trạm', en: 'Station verification protocol' }, output: { vi: 'Biên bản đối chiếu tín hiệu và kiểm tra truyền', en: 'Signal comparison and transmission test logs' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Maintenance Checklist', en: 'Maintenance Checklist' }, input: { vi: 'Hướng dẫn hãng thiết bị', en: 'OEM maintenance guidance' }, output: { vi: 'Biểu mẫu bảo trì định kỳ cho cảm biến và tủ trạm', en: 'Routine inspection sheets for probes and enclosures' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Training Materials', en: 'Training Materials' }, input: { vi: 'Tài liệu vận hành trạm', en: 'Station O&M documentation' }, output: { vi: 'Tài liệu hướng dẫn ngắn gọn cho nhân sự vận hành', en: 'Concise operational quick-reference training slides' }, format: 'PDF / PPTX' },
    ],
  },
  sample: {
    heading: { vi: 'Ví dụ minh họa trạm quan trắc nước thải (WQMS)', en: 'Illustrative Example: Water Monitoring Station Log' },
    intro: {
      vi: 'Minh họa cấu trúc dữ liệu thường được lưu trong Data Logger gồm giá trị đo, đơn vị, trạng thái chất lượng tín hiệu và trạng thái truyền dữ liệu.',
      en: 'An illustrative snapshot showing how water station measurements, status flags and transmission logs are structured in a Data Logger.',
    },
    docTitle: { vi: 'DATA LOGGER SNAPSHOT · WQMS (DỮ LIỆU MINH HỌA)', en: 'DATA LOGGER SNAPSHOT · WQMS (ILLUSTRATIVE DATA)' },
    disclaimer: {
      vi: 'Số liệu minh họa phục vụ trình bày cấu trúc — không đại diện cho ngưỡng quy chuẩn hay kết quả đo thực tế.',
      en: 'Illustrative sample values — not regulatory thresholds or actual site measurements.',
    },
    ctaLabel: { vi: 'Yêu cầu tài liệu mẫu CEMS/WQMS', en: 'Request Sample Monitoring Docs' },
    columns: ['Channel / Parameter', 'Input Type', 'Illustrative Value', 'Device Status', 'Transmission Status'],
    rows: [
      { tagNo: 'WQ_PH', instrumentType: '4–20 mA / Modbus', service: 'pH · 7.12 pH', signal: 'Normal / Measuring', system: 'Sent (Buffered OK)' },
      { tagNo: 'WQ_FLOW', instrumentType: '4–20 mA / Pulse', service: 'Flow · 42.5 m³/h', signal: 'Normal / Measuring', system: 'Sent (Buffered OK)' },
      { tagNo: 'WQ_TEMP', instrumentType: 'Modbus RTU', service: 'Temp · 28.4 °C', signal: 'Normal / Measuring', system: 'Sent (Buffered OK)' },
      { tagNo: 'TX_LINK', instrumentType: 'Logger Flag', service: 'Data Link Status', signal: 'Connected (Example)', system: 'Timestamp Synced' },
    ],
  },
  insight: {
    eyebrow: { vi: 'DỊCH VỤ HỖ TRỢ TRỰC TIẾP', en: 'TARGETED COMMERCIAL SUPPORT' },
    heading: { vi: 'Cấu hình Data Logger, truyền dữ liệu, kiểm tra hiện trường & đào tạo vận hành', en: 'Data Logger Configuration, Data Transmission, Onsite Testing & Operator Training' },
    intro: {
      vi: 'Nhiều nhà máy đã lắp đặt sẵn thiết bị phân tích nhưng cần đơn vị kỹ thuật độc lập hỗ trợ cấu hình phần mềm thu thập dữ liệu, kiểm tra truyền nhận và hướng dẫn đội ngũ vận hành.',
      en: 'Many plants already have analyzers installed and need focused engineering support for logger configuration, transmission verification and operator onboarding.',
    },
    points: {
      vi: [
        'Cấu hình kênh analog/Modbus, đơn vị đo, bộ đệm và lịch sử trên Data Logger.',
        'Kiểm tra kết nối và định dạng gói tin gửi đến hệ thống tiếp nhận được ủy quyền (theo tài liệu kỹ thuật dự án).',
        'Kiểm tra đối chiếu hiện trường giữa màn hình thiết bị phân tích, Data Logger và SCADA nội bộ.',
        'Hướng dẫn nhân sự vận hành đọc cờ lỗi, kiểm tra trạng thái truyền và ghi nhật ký bảo trì định kỳ.',
      ],
      en: [
        'Configure analog/Modbus channels, units, buffers and local logging intervals.',
        'Verify connectivity and file/link setup to authorized receiving systems per project specs.',
        'Perform onsite readout cross-checks across analyzers, data loggers and local SCADA.',
        'Train operators to read fault flags, check transmission status and log routine maintenance.',
      ],
    },
    note: {
      vi: 'Không bao gồm chứng nhận kiểm định pháp lý hay cam kết đáp ứng ngưỡng quy chuẩn môi trường — các thủ tục cấp phép do cơ quan chức năng và đơn vị có thẩm quyền thực hiện.',
      en: 'Excludes statutory certification or legal compliance guarantees; regulatory approvals remain with authorized bodies.',
    },
    ctaLabel: { vi: 'Yêu cầu tư vấn gói cấu hình & kiểm tra', en: 'Request Configuration & Testing Support' },
    ctaIntent: 'quote',
  },
  customerInputs: {
    heading: { vi: 'Thông tin cần chuẩn bị trước khi trao đổi', en: 'Information Needed From Your Team' },
    intro: { vi: 'Các thông tin cơ bản giúp đánh giá chính xác khối lượng cấu hình, vật tư và lịch kiểm tra hiện trường.', en: 'Basic details helping us scope configuration, cabling and onsite testing accurately.' },
    items: {
      vi: ['Loại trạm: CEMS (khí thải) hay WQMS (nước thải / chất lượng nước)', 'Danh sách thiết bị phân tích và model hiện có hoặc dự kiến', 'Danh sách thông số cần theo dõi theo yêu cầu dự án', 'Yêu cầu kỹ thuật truyền dữ liệu (nếu có tài liệu của đơn vị tiếp nhận)', 'Hiện trạng tủ quan trắc, Data Logger và nguồn điện tại chỗ', 'Nhu cầu kiểm tra hiện trường, bảo trì hay đào tạo vận hành'],
      en: ['Station type: CEMS (emissions) or WQMS (water quality)', 'Existing or planned analyzer brands and model numbers', 'Site-specific list of parameters to monitor', 'Receiving-system transmission specifications (if applicable)', 'Current status of station cabinet, Data Logger and power supply', 'Need for onsite testing, maintenance or operator training'],
    },
  },
  review: {
    eyebrow: { vi: 'ĐỘ TIN CẬY DỮ LIỆU TRẠM', en: 'MONITORING DATA RELIABILITY' },
    heading: { vi: 'Rà soát luồng dữ liệu từ cảm biến đến hệ thống tiếp nhận', en: 'Reviewing Data Integrity From Probe to Receiving Link' },
    description: { vi: 'Đảm bảo giá trị đo, đơn vị, mốc thời gian và trạng thái lỗi thiết bị không bị sai lệch qua từng lớp truyền tín hiệu.', en: 'Confirming measurement values, units, timestamps and fault flags stay consistent across every signal hop.' },
    checksHeading: { vi: 'Các điểm đối chiếu chính', en: 'Key Review Points' },
    checks: {
      vi: ['Đối chiếu dải đo và đơn vị giữa bộ phân tích và Data Logger', 'Kiểm tra đồng bộ thời gian (Time sync) và bộ nhớ đệm cục bộ', 'Xác minh phân biệt rõ trạng thái Measuring / Calibrating / Fault', 'Kiểm tra quy trình lưu trữ dữ liệu khi mất kết nối tạm thời'],
      en: ['Range and unit match between analyzer and Data Logger', 'Clock synchronization and local buffer behavior', 'Clear differentiation of Measuring / Calibrating / Fault flags', 'Buffering and recovery checks during temporary link outages'],
    },
    outputsHeading: { vi: 'Kết quả bàn giao', en: 'Review Outputs' },
    outputs: {
      vi: ['Bảng Register Map và cấu hình kênh đã đối chiếu', 'Biên bản kiểm tra luồng dữ liệu hiện trường', 'Danh sách lỗi tín hiệu hoặc điểm cần bảo dưỡng', 'Khuyến nghị cập nhật tài liệu hướng dẫn vận hành'],
      en: ['Verified Register Map and channel configuration sheet', 'Field signal-to-logger verification log', 'List of signal or maintenance issues to address', 'Updated operator checklist recommendations'],
    },
    scopeNote: {
      vi: 'Tất cả thông số và kết quả kiểm tra đều phục vụ quản lý kỹ thuật nội bộ theo đúng phạm vi hợp đồng.',
      en: 'All review findings support internal technical reliability within the agreed service scope.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình triển khai quan trắc', en: 'Delivery Workflow' },
    intro: { vi: 'Sáu bước rõ ràng cho cả dự án lắp mới lẫn hỗ trợ cấu hình, kiểm tra trạm đang vận hành.', en: 'Six structured steps supporting both new stations and operational upgrades.' },
    steps: [
      { number: '01', title: { vi: 'Khảo sát thiết bị & yêu cầu', en: 'Scope & Device Review' }, description: { vi: 'Ghi nhận loại trạm, danh sách analyzer và yêu cầu truyền.', en: 'Review station type, analyzers and link specs.' } },
      { number: '02', title: { vi: 'Thiết kế kiến trúc & Register Map', en: 'Architecture & Maps' }, description: { vi: 'Lập sơ đồ kết nối, I/O List và bảng thanh ghi dữ liệu.', en: 'Prepare topology, I/O list and data register map.' } },
      { number: '03', title: { vi: 'Tích hợp tủ & đấu nối', en: 'Cabinet & Wiring' }, description: { vi: 'Hoàn thiện tài liệu tủ, tín hiệu 4–20 mA / RS-485.', en: 'Finalize enclosure drawings and signal terminations.' } },
      { number: '04', title: { vi: 'Cấu hình Logger & SCADA', en: 'Logger & SCADA Setup' }, description: { vi: 'Khai báo kênh đo, cảnh báo nội bộ và đường truyền.', en: 'Configure logging, local screens and data links.' } },
      { number: '05', title: { vi: 'Kiểm tra hiện trường', en: 'Onsite Testing' }, description: { vi: 'Đối chiếu thực tế giữa thiết bị, logger và hệ nhận.', en: 'Cross-check readings across analyzer, logger and link.' } },
      { number: '06', title: { vi: 'Đào tạo & bàn giao checklist', en: 'Training & Handover' }, description: { vi: 'Hướng dẫn nhân sự trạm và bàn giao tài liệu bảo trì.', en: 'Train operators and deliver maintenance checklists.' } },
    ],
  },
  industries: {
    heading: { vi: 'Lĩnh vực áp dụng', en: 'Application Sectors' },
    intro: { vi: 'Hỗ trợ đa dạng các cơ sở công nghiệp và hạ tầng xử lý môi trường.', en: 'Supporting industrial facilities and environmental utility stations.' },
    items: {
      vi: ['Nhà máy xử lý nước thải tập trung', 'Khu công nghiệp & cụm công nghiệp', 'Nhà máy nhiệt điện & lò hơi công nghiệp', 'Xi măng, thép & vật liệu xây dựng', 'Hóa chất & phân bón', 'Chế biến thực phẩm & đồ uống', 'Ngành dệt nhuộm & giấy', 'Trạm giám sát nước mặt / nước cấp'],
      en: ['Centralized wastewater treatment plants', 'Industrial parks & utility zones', 'Power plants & industrial boilers', 'Cement, steel & building materials', 'Chemicals & fertilizer facilities', 'Food & beverage processing', 'Textile dyeing & pulp/paper', 'Surface & raw water monitoring stations'],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hợp tác', en: 'Engagement Options' },
    intro: { vi: 'Lựa chọn linh hoạt theo nhu cầu lắp mới, cấu hình lại Data Logger hoặc bảo trì định kỳ.', en: 'Flexible support for new setups, logger reconfiguration or routine station support.' },
    disclaimer: { vi: 'Phạm vi công việc, lịch trình và chi phí được xác nhận cụ thể theo từng báo giá.', en: 'Scope, schedule and commercial terms are confirmed per individual quotation.' },
    options: [
      { code: 'A', title: { vi: 'Gói cấu hình Logger & truyền dữ liệu', en: 'Logger & Transmission Package' }, description: { vi: 'Cấu hình kênh đo, lập Register Map, thiết lập và kiểm tra truyền dữ liệu.', en: 'Channel config, register maps and link verification.' }, fit: { vi: 'Phù hợp cho trạm đã lắp sẵn thiết bị đo.', en: 'Ideal when analyzers are already installed.' } },
      { code: 'B', title: { vi: 'Tích hợp hệ thống & SCADA nội bộ', en: 'Full Integration & Dashboard' }, description: { vi: 'Hồ sơ kiến trúc, tủ trạm, tích hợp thiết bị phân tích và giao diện giám sát.', en: 'Architecture, panel docs, analyzer integration and SCADA.' }, fit: { vi: 'Phù hợp cho dự án xây mới hoặc cải tạo trạm.', en: 'Best for new or upgraded monitoring stations.' } },
      { code: 'C', title: { vi: 'Kiểm tra hiện trường, bảo trì & đào tạo', en: 'Testing, Maintenance & Training' }, description: { vi: 'Rà soát tín hiệu định kỳ, xử lý lỗi truyền thông và hướng dẫn đội ngũ vận hành.', en: 'Periodic checks, troubleshooting and operator training.' }, fit: { vi: 'Phù hợp cho nhu cầu ổn định vận hành dài hạn.', en: 'Ideal for sustained operational reliability.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Thế mạnh phối hợp kỹ thuật', en: 'Practical Strengths' },
    intro: { vi: 'Kết hợp kiến thức thiết bị đo trường (I&C), tự động hóa SCADA và giao tiếp truyền thông công nghiệp.', en: 'Combining field instrumentation, SCADA visualization and industrial communications expertise.' },
    items: [
      { title: { vi: 'Hiểu sâu cả tín hiệu analog & số', en: 'Analog & Serial Fluency' }, description: { vi: 'Làm chủ từ 4–20 mA đến Modbus RTU/TCP và cờ trạng thái thiết bị.', en: 'Comfortable across 4–20 mA loops, Modbus and device status flags.' } },
      { title: { vi: 'Hồ sơ minh bạch, không cam kết quá đà', en: 'Transparent Engineering Scope' }, description: { vi: 'Ghi rõ phạm vi kỹ thuật, không tự đặt ngưỡng pháp lý hay hứa hẹn ngoài thẩm quyền.', en: 'Clear technical boundaries with zero fabricated regulatory promises.' } },
      { title: { vi: 'Hỗ trợ thực tế cho đội vận hành', en: 'Operator-Focused Handover' }, description: { vi: 'Bàn giao checklist và tài liệu ngắn gọn giúp nhân viên nhà máy tự kiểm tra dễ dàng.', en: 'Delivering concise guides and checklists tailored to plant technicians.' } },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức quan trắc & I&C liên quan', en: 'Related Monitoring Knowledge' },
    intro: { vi: 'Tham khảo các bài viết chuyên đề về cảm biến đo lường, vòng 4–20 mA và truyền thông công nghiệp.', en: 'Explore technical guides covering field sensors, 4–20 mA signals and industrial communication.' },
    topics: {
      vi: ['Quan trắc CEMS & WQMS', '4–20 mA Analog', 'Modbus RTU', 'Data Logger', 'Đo lưu lượng & pH'],
      en: ['CEMS & WQMS', '4–20 mA Analog', 'Modbus RTU', 'Data Logger', 'Flow & pH Measurement'],
    },
    matchSlugs: ['cems', 'wqms', 'quan-trac', '4-20', 'modbus', 'hart', 'flow'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về CEMS/WQMS đang trong quá trình biên tập và rà soát trước khi xuất bản. Bạn có thể xem các chủ đề đã phát hành tại Thư viện kiến thức.',
      en: 'Detailed articles covering CEMS/WQMS are undergoing editorial review. Visit the Knowledge Hub for published content.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán liên quan', en: 'Related Engineering Calculators' },
    intro: { vi: 'Hỗ trợ quy đổi tín hiệu 4–20 mA, scaling analog trên logger/PLC và ước tính số kênh I/O.', en: 'Useful calculators for 4–20 mA loop checks, analog scaling and I/O channel estimation.' },
    toolSlugs: ['4-20ma-loop-scaling', 'plc-analog-scaling', 'plc-io-estimator'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về CEMS & WQMS', en: 'Environmental Monitoring FAQs' },
    intro: { vi: 'Giải đáp thực tế về phạm vi thông số, cấu hình Data Logger, truyền dữ liệu và bảo trì trạm.', en: 'Practical answers on parameters, data logger configuration, data transmission and station support.' },
    items: [
      { question: { vi: 'Có phải mọi trạm quan trắc đều bắt buộc đo cùng một danh sách thông số không?', en: 'Do all monitoring stations measure the same mandatory parameters?' }, answer: { vi: 'Không. Danh mục thông số (SO₂, NOₓ, CO, O₂, bụi, lưu lượng hay pH, COD, TSS, DO, amoni...) phụ thuộc hoàn toàn vào ngành nghề, giấy phép và yêu cầu áp dụng cho từng công trình cụ thể.', en: 'No. Applicable parameters depend entirely on the industry, permits and site-specific requirements — there is no single universal mandatory list.' } },
      { question: { vi: 'HAILAM E&C có cam kết đảm bảo tuân thủ pháp lý hay chứng nhận kiểm định không?', en: 'Does HAILAM E&C guarantee legal compliance or issue statutory certifications?' }, answer: { vi: 'Không. Chúng tôi cung cấp dịch vụ kỹ thuật tích hợp, cấu hình Data Logger, truyền dữ liệu, kiểm tra nội bộ và đào tạo. Các thủ tục kiểm định/phê duyệt pháp lý thuộc thẩm quyền của đơn vị được cấp phép và cơ quan quản lý.', en: 'No. We provide engineering integration, logger setup, transmission support, internal testing and training. Statutory verification and compliance approvals remain with authorized bodies.' } },
      { question: { vi: 'HAILAM có nhận cấu hình lại Data Logger cho trạm đã lắp sẵn thiết bị không?', en: 'Can you reconfigure a Data Logger for an existing station?' }, answer: { vi: 'Có. Chỉ cần cung cấp model thiết bị phân tích, tài liệu giao thức (Modbus/analog) và yêu cầu kỹ thuật của hệ thống tiếp nhận để chúng tôi khảo sát và đề xuất phương án.', en: 'Yes. Share analyzer models, protocol manuals and receiving-system interface specs so we can assess and propose a reconfiguration scope.' } },
      { question: { vi: 'Vì sao dữ liệu trên Data Logger và trên màn hình thiết bị phân tích đôi khi lệch nhau?', en: 'Why can readings differ between the analyzer screen and the Data Logger?' }, answer: { vi: 'Nguyên nhân thường gặp gồm lệch dải đo 4–20 mA (LRV/URV), sai hệ số nhân hoặc thứ tự byte trên Modbus, sai đơn vị đo hoặc độ trễ chu kỳ lấy mẫu.', en: 'Common causes include mismatched 4–20 mA LRV/URV ranges, Modbus scaling/byte-order errors, unit differences or sampling intervals.' } },
      { question: { vi: 'Cần thông tin gì khi yêu cầu hỗ trợ truyền dữ liệu?', en: 'What information is needed for data transmission support?' }, answer: { vi: 'Cần tài liệu hướng dẫn kỹ thuật của hệ thống tiếp nhận được ủy quyền, phương thức mạng hiện có tại trạm và thông tin model Data Logger đang sử dụng.', en: 'Provide the authorized receiving-system technical spec, available site network connection and current Data Logger model.' } },
      { question: { vi: 'Hệ thống SCADA môi trường tại trạm hiển thị những gì?', en: 'What is typically shown on a local environmental SCADA dashboard?' }, answer: { vi: 'Hiển thị giá trị đo tức thời, biểu đồ xu hướng lịch sử, trạng thái thiết bị (đang đo/hiệu chuẩn/lỗi), trạng thái đường truyền và hỗ trợ xuất báo cáo bảng.', en: 'Real-time values, trend charts, device flags (measuring/calibrating/fault), transmission-link status and tabular data exports.' } },
      { question: { vi: 'Đào tạo vận hành trạm gồm những nội dung chính nào?', en: 'What does operator training typically cover?' }, answer: { vi: 'Hướng dẫn kiểm tra thông số hằng ngày, nhận diện cảnh báo mất tín hiệu/gián đoạn truyền, thực hiện checklist bảo trì an toàn và lưu hồ sơ vận hành cơ bản.', en: 'Daily readout checks, identifying signal/transmission alerts, safe routine maintenance checklists and basic operational recordkeeping.' } },
      { question: { vi: 'Có thể lập tài liệu và giao diện trạm bằng tiếng Anh hoặc song ngữ không?', en: 'Can documentation and dashboards be bilingual or English-only?' }, answer: { vi: 'Có. Tài liệu kỹ thuật, Register Map, checklist bảo trì và hướng dẫn vận hành có thể lập bằng tiếng Việt, tiếng Anh hoặc song ngữ.', en: 'Yes. Documentation, register maps, checklists and operator guides can be prepared in Vietnamese, English or bilingual formats.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Cần hỗ trợ kỹ thuật trạm CEMS hoặc WQMS?', en: 'Need Support for Your CEMS or WQMS Station?' },
    description: { vi: 'Gửi loại trạm, danh sách thiết bị và nhu cầu cấu hình Data Logger, truyền dữ liệu hoặc đào tạo để nhận tư vấn.', en: 'Share your station type, analyzers and logger, transmission or training needs to request a proposal.' },
    primaryCta: { vi: 'Yêu cầu báo giá quan trắc', en: 'Request a Monitoring Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
