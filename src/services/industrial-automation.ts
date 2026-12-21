import type { ServicePageData } from './types';

export const INDUSTRIAL_AUTOMATION_SERVICE: ServicePageData = {
  slug: 'industrial-automation',
  routeBase: 'services/industrial-automation',
  enabled: true,
  shortLabel: {
    vi: 'Tự động hóa PLC, HMI & SCADA',
    en: 'Industrial Automation (PLC, HMI & SCADA)',
  },
  summary: {
    vi: 'Lập trình PLC/HMI, thiết kế SCADA, truyền thông công nghiệp, thu thập dữ liệu Historian và nâng cấp hệ thống.',
    en: 'PLC/HMI programming, SCADA engineering, industrial networking, Historian integration and modernization.',
  },
  rfqOptionValue: 'PLC / SCADA Programming',
  relatedServiceSlugs: [
    'instrumentation-control',
    'commissioning-troubleshooting',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Tự động hóa công nghiệp PLC, HMI và SCADA | HAILAM E&C',
      en: 'Industrial Automation, PLC, HMI & SCADA Engineering | HAILAM E&C',
    },
    description: {
      vi: 'Dịch vụ tự động hóa công nghiệp: lập trình PLC, phát triển HMI/SCADA, giao tiếp DCS, liên động, cảnh báo, truyền thông Modbus/PROFINET/OPC UA, Historian và nâng cấp hệ thống.',
      en: 'Industrial automation engineering: PLC programming, HMI/SCADA development, DCS interfacing, interlocks, alarms, industrial protocols, Historian integration and modernization.',
    },
    serviceType: {
      vi: 'Tự động hóa công nghiệp PLC, HMI và SCADA',
      en: 'Industrial Automation, PLC, HMI and SCADA Engineering',
    },
  },
  breadcrumbLabel: {
    vi: 'Tự động hóa công nghiệp',
    en: 'Industrial Automation',
  },
  hero: {
    eyebrow: {
      vi: 'TỰ ĐỘNG HÓA CÔNG NGHIỆP',
      en: 'INDUSTRIAL AUTOMATION ENGINEERING',
    },
    h1: {
      vi: 'Tự động hóa công nghiệp PLC, HMI và SCADA',
      en: 'Industrial Automation, PLC, HMI & SCADA Engineering',
    },
    description: {
      vi: 'Phát triển logic điều khiển, giao diện vận hành HMI/SCADA, tích hợp mạng truyền thông công nghiệp, thu thập dữ liệu và tài liệu kỹ thuật phục vụ nghiệm thu FAT/SAT.',
      en: 'Structured PLC logic, HMI/SCADA visualization, industrial network integration, data acquisition and FAT/SAT documentation for reliable plant operations.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá tự động hóa',
      en: 'Request an Automation Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'Explore Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ kiến trúc tự động hóa minh họa từ thiết bị trường đến SCADA/Historian.',
      en: 'Illustrative automation architecture from field instruments to SCADA and Historian.',
    },
    audienceNote: {
      vi: 'Hỗ trợ nhà máy sản xuất, OEM, đơn vị tích hợp hệ thống và dự án nâng cấp dây chuyền điều khiển.',
      en: 'Supporting industrial plants, OEMs, system integrators and control modernization projects.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Năng lực tự động hóa công nghiệp',
      en: 'Automation Engineering Capabilities',
    },
    intro: {
      vi: 'Tổ chức kiến trúc điều khiển rõ ràng, dễ bảo trì và có đầy đủ tài liệu chức năng đi kèm.',
      en: 'Maintainable control architectures backed by clear functional documentation and structured tag engineering.',
    },
    items: [
      {
        number: '01',
        title: { vi: 'Lập trình PLC & điều khiển trình tự', en: 'PLC & Sequence Control' },
        items: {
          vi: ['Lập trình logic điều khiển theo mô tả công nghệ', 'Điều khiển trình tự (Sequence) & chế độ Auto/Manual', 'Thiết kế liên động an toàn (Interlocks) & Permissives', 'Xử lý tín hiệu analog, PID và scaling'],
          en: ['Control logic derived from process narratives', 'Sequence control with Auto/Manual operating modes', 'Process interlocks and permissive logic', 'Analog scaling and closed-loop control support'],
        },
      },
      {
        number: '02',
        title: { vi: 'Phát triển HMI vận hành', en: 'HMI Development' },
        items: {
          vi: ['Màn hình tổng quan công nghệ và điều khiển thiết bị', 'Hiển thị trạng thái Run/Stop/Trip và phản hồi tốc độ', 'Cửa sổ điều khiển (Faceplate) nhất quán cho bơm/van/quạt', 'Điều hướng trực quan, hạn chế cảnh báo gây nhiễu'],
          en: ['Process overview and equipment control screens', 'Run/Stop/Trip status and speed feedback displays', 'Consistent faceplates for pumps, valves and fans', 'Clear navigation designed for operator clarity'],
        },
      },
      {
        number: '03',
        title: { vi: 'Kỹ thuật SCADA & giao diện DCS', en: 'SCADA & DCS Interface Engineering' },
        items: {
          vi: ['Xây dựng cơ sở dữ liệu Tag SCADA đồng bộ với PLC', 'Quản lý danh mục cảnh báo (Alarm Management)', 'Lập bản đồ trao đổi tín hiệu với hệ DCS hiện hữu', 'Phân quyền vận hành theo vai trò người dùng'],
          en: ['PLC-synchronized SCADA tag database engineering', 'Structured alarm management and prioritization', 'Interface mapping with existing DCS systems', 'Role-based operator access planning'],
        },
      },
      {
        number: '04',
        title: { vi: 'Tích hợp Remote I/O & biến tần (VFD)', en: 'Remote I/O & VFD Integration' },
        items: {
          vi: ['Cấu hình trạm Remote I/O phân tán theo khu vực', 'Tích hợp lệnh chạy/dừng, đặt tốc độ và đọc lỗi VFD', 'Ánh xạ thanh ghi truyền thông cho đồng hồ đo năng lượng', 'Ghi chú dự phòng module và chẩn đoán mất kết nối'],
          en: ['Distributed Remote I/O rack configuration', 'VFD start/stop, speed setpoint and fault feedback', 'Register mapping for power meters and smart devices', 'Module spare planning and comms-loss diagnostics'],
        },
      },
      {
        number: '05',
        title: { vi: 'Truyền thông công nghiệp', en: 'Industrial Communication' },
        items: {
          vi: ['Thiết kế sơ đồ mạng công nghiệp (Network Architecture)', 'Tích hợp Modbus RTU/TCP, PROFINET, PROFIBUS', 'Tích hợp EtherNet/IP và OPC UA giữa thiết bị & máy chủ', 'Lập bảng ánh xạ thanh ghi (Register Map) đầy đủ'],
          en: ['Industrial Ethernet network topology design', 'Modbus RTU/TCP, PROFINET and PROFIBUS integration', 'EtherNet/IP and OPC UA data exchange setup', 'Documented communication register maps'],
        },
      },
      {
        number: '06',
        title: { vi: 'Thu thập dữ liệu, Historian & báo cáo', en: 'Data Acquisition & Historian' },
        items: {
          vi: ['Cấu hình ghi nhận lịch sử thông số (Trend & Historian)', 'Thiết lập báo cáo ca/ngày/tháng cho vận hành', 'Lưu trữ sự kiện cảnh báo và nhật ký thao tác', 'Chuẩn bị cấu trúc dữ liệu sẵn sàng cho hệ quản trị'],
          en: ['Process trend and Historian logging setup', 'Shift, daily and monthly operational reports', 'Alarm and operator event history recording', 'Structured data tags for higher-level systems'],
        },
      },
      {
        number: '07',
        title: { vi: 'Nâng cấp hệ thống tự động hóa', en: 'Automation Modernization' },
        items: {
          vi: ['Đánh giá hiện trạng PLC/HMI cũ cần chuyển đổi', 'Lập bảng quy đổi địa chỉ I/O và logic tương đương', 'Hỗ trợ lập kế hoạch chuyển đổi giảm thời gian dừng máy', 'Cập nhật tài liệu kỹ thuật đồng bộ sau nâng cấp'],
          en: ['Assessment of legacy PLC/HMI platforms', 'I/O and tag mapping for migration planning', 'Cutover documentation to manage downtime risk', 'Updated as-built functional documentation'],
        },
      },
      {
        number: '08',
        title: { vi: 'Triết lý điều khiển & nghiệm thu FAT/SAT', en: 'Control Philosophy & FAT/SAT' },
        items: {
          vi: ['Soạn thảo Functional Design Specification (FDS)', 'Xây dựng kịch bản kiểm thử mô phỏng trước khi xuất xưởng (FAT)', 'Biên soạn biên bản chạy thử hiện trường (SAT)', 'Xác nhận chéo liên động, cảnh báo và lỗi truyền thông'],
          en: ['Functional Design Specification (FDS) drafting', 'Factory Acceptance Test (FAT) script preparation', 'Site Acceptance Test (SAT) record templates', 'Interlock, alarm and comms-fail verification'],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Giao thức & công nghệ truyền thông hỗ trợ',
      en: 'Supported Industrial Protocols & Technologies',
    },
    intro: {
      vi: 'Tích hợp dữ liệu tin cậy giữa thiết bị đo, biến tần, bộ điều khiển PLC và hệ SCADA/Historian.',
      en: 'Reliable data exchange across field devices, drives, PLCs and supervisory SCADA/Historian platforms.',
    },
    groups: [
      {
        title: { vi: 'Mạng Ethernet công nghiệp', en: 'Industrial Ethernet' },
        items: {
          vi: ['PROFINET', 'EtherNet/IP', 'Modbus TCP', 'Industrial Ethernet (Managed Switch & VLAN)'],
          en: ['PROFINET', 'EtherNet/IP', 'Modbus TCP', 'Industrial Ethernet (Managed switches)'],
        },
      },
      {
        title: { vi: 'Fieldbus nối tiếp & thiết bị trường', en: 'Serial & Fieldbus Protocols' },
        items: {
          vi: ['Modbus RTU (RS-485)', 'PROFIBUS DP / PA', 'Kết nối Remote I/O và bộ chuyển đổi giao thức'],
          en: ['Modbus RTU (RS-485)', 'PROFIBUS DP / PA', 'Remote I/O stations and protocol gateways'],
        },
      },
      {
        title: { vi: 'Trao đổi dữ liệu cấp giám sát', en: 'Supervisory Data Exchange' },
        items: {
          vi: ['OPC UA', 'Historian data logging & trending', 'Xuất báo cáo vận hành dạng bảng/CSV'],
          en: ['OPC UA', 'Historian data logging and trending', 'Structured CSV/tabular operational reports'],
        },
      },
    ],
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao tự động hóa',
      en: 'Automation Engineering Deliverables',
    },
    intro: {
      vi: 'Tài liệu rõ ràng giúp đội ngũ vận hành và bảo trì nắm bắt logic hệ thống ngay cả sau khi bàn giao.',
      en: 'Clear documentation enabling plant engineers to operate, verify and maintain control software after handover.',
    },
    formatNote: {
      vi: 'Định dạng tài liệu (XLSX, CSV, PDF, DOCX) và mã nguồn PLC/HMI/SCADA được bàn giao theo thỏa thuận dự án.',
      en: 'Document formats (XLSX, CSV, PDF, DOCX) and project source files are confirmed in the agreed project scope.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'PLC I/O List', en: 'PLC I/O List' }, input: { vi: 'P&ID, Instrument Index', en: 'P&IDs, Instrument Index' }, output: { vi: 'Bảng tín hiệu kèm rack/slot/kênh và dự phòng', en: 'Channel mapping by rack, slot and spare capacity' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Tag Database', en: 'Tag Database' }, input: { vi: 'PLC I/O List, quy chuẩn đặt tên', en: 'I/O List, naming convention' }, output: { vi: 'Cơ sở dữ liệu tag PLC chuẩn hóa kèm kiểu dữ liệu', en: 'Normalized PLC tag table with data types & units' }, format: 'CSV / XLSX' },
      { deliverable: { vi: 'Control Narrative', en: 'Control Narrative' }, input: { vi: 'Yêu cầu công nghệ, P&ID', en: 'Process requirements, P&ID' }, output: { vi: 'Mô tả nguyên lý vận hành, chế độ và liên động', en: 'Plain-language operating modes and control intent' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Functional Design Specification (FDS)', en: 'Functional Design Specification (FDS)' }, input: { vi: 'Control Narrative, I/O List', en: 'Control narrative, I/O List' }, output: { vi: 'Tài liệu đặc tả chức năng phần mềm trước lập trình', en: 'Baseline functional spec for client approval' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Sequence Description', en: 'Sequence Description' }, input: { vi: 'FDS, bước công nghệ', en: 'FDS, process step logic' }, output: { vi: 'Sơ đồ trạng thái và điều kiện chuyển bước trình tự', en: 'Step-by-step sequence states and transition criteria' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Cause & Effect Matrix', en: 'Cause & Effect Matrix' }, input: { vi: 'Yêu cầu liên động và bảo vệ', en: 'Interlock and safety intent' }, output: { vi: 'Ma trận liên kết tín hiệu kích hoạt và tác động', en: 'Matrix mapping initiating events to output actions' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Alarm List', en: 'Alarm List' }, input: { vi: 'I/O List, FDS, ngưỡng kỹ thuật', en: 'I/O List, FDS, thresholds' }, output: { vi: 'Danh mục cảnh báo, mức ưu tiên và hành động xử lý', en: 'Alarm register with priority, text and response notes' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'HMI Screen List', en: 'HMI Screen List' }, input: { vi: 'FDS, cây điều hướng', en: 'FDS, navigation hierarchy' }, output: { vi: 'Danh sách màn hình, faceplate và phân cấp điều khiển', en: 'Screen hierarchy, faceplate inventory and user roles' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'SCADA Tag List', en: 'SCADA Tag List' }, input: { vi: 'Tag Database, Alarm List', en: 'Tag Database, Alarm List' }, output: { vi: 'Bảng tag SCADA kèm chu kỳ quét và lưu Historian', en: 'Supervisory tag import file with scan/archive rules' }, format: 'CSV / XLSX' },
      { deliverable: { vi: 'Communication Register Map', en: 'Communication Register Map' }, input: { vi: 'Tài liệu thiết bị, giao thức', en: 'Device manuals, protocols' }, output: { vi: 'Bảng địa chỉ thanh ghi, kiểu dữ liệu, hệ số nhân', en: 'Register offsets, data types, byte order and scaling' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Network Architecture', en: 'Network Architecture' }, input: { vi: 'Danh sách thiết bị mạng, khoảng cách', en: 'Node inventory, topology' }, output: { vi: 'Sơ đồ mạng công nghiệp, IP plan và switch port map', en: 'Topology drawing, IP addressing and port schedule' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'FAT / SAT Documentation', en: 'FAT / SAT Documentation' }, input: { vi: 'FDS, I/O List, Alarm List', en: 'FDS, I/O List, Alarm List' }, output: { vi: 'Kịch bản kiểm thử, biên bản nghiệm thu và punch list', en: 'Test scripts, witness records and punch list log' }, format: 'PDF / XLSX' },
    ],
  },
  sample: {
    heading: {
      vi: 'Ví dụ minh họa giám sát bơm P-101',
      en: 'Illustrative Example: Pump P-101 Monitoring',
    },
    intro: {
      vi: 'Minh họa cấu trúc dữ liệu chuẩn cho một thiết bị bơm điều khiển qua biến tần khi đưa lên giao diện HMI/SCADA.',
      en: 'An illustrative tag mapping structure for a VFD-driven pump integrated into HMI/SCADA.',
    },
    docTitle: {
      vi: 'TAG MAPPING MINH HỌA · BƠM P-101',
      en: 'ILLUSTRATIVE TAG MAPPING · PUMP P-101',
    },
    disclaimer: {
      vi: 'Dữ liệu minh họa — chỉ dùng để tham khảo cấu trúc hồ sơ kỹ thuật.',
      en: 'Illustrative data — for engineering documentation preview only.',
    },
    ctaLabel: { vi: 'Yêu cầu hồ sơ mẫu tự động hóa', en: 'Request Sample Automation Docs' },
    columns: ['Tag Name', 'Signal Group', 'Description', 'Data Type / Range', 'System'],
    rows: [
      { tagNo: 'P101_RUN_FB', instrumentType: 'Digital Input', service: 'Run Feedback', signal: 'BOOL (0 = Stop, 1 = Run)', system: 'PLC / SCADA' },
      { tagNo: 'P101_TRIP', instrumentType: 'Digital Input', service: 'Trip Indication', signal: 'BOOL (1 = Fault/Trip)', system: 'PLC / Alarm' },
      { tagNo: 'P101_SPD_FB', instrumentType: 'Analog / Comm', service: 'Speed Feedback', signal: 'REAL (0–50.0 Hz / %)', system: 'VFD → PLC' },
      { tagNo: 'PT101_PV', instrumentType: 'Analog Input', service: 'Pressure Feedback', signal: 'REAL (0–10.00 bar)', system: 'PLC / Trend' },
      { tagNo: 'P101_MODE', instrumentType: 'Status / Cmd', service: 'Operating Mode', signal: 'INT (0=OFF, 1=MAN, 2=AUTO)', system: 'HMI / SCADA' },
    ],
  },
  customerInputs: {
    heading: { vi: 'Thông tin đầu vào cần chuẩn bị', en: 'Required Customer Inputs' },
    intro: {
      vi: 'Những dữ liệu nền giúp chúng tôi đánh giá đúng khối lượng lập trình, truyền thông và kiểm thử.',
      en: 'Key inputs that help define programming, communications and testing scope accurately.',
    },
    items: {
      vi: [
        'Bản vẽ P&ID và mô tả nguyên lý vận hành (Control Philosophy)',
        'Danh sách thiết bị, số điểm I/O ước tính và hãng PLC/HMI/SCADA',
        'Sơ đồ mạng hoặc danh sách thiết bị giao tiếp (VFD, đồng hồ đo, Remote I/O)',
        'Yêu cầu báo cáo, lưu trữ Historian và phân quyền người dùng',
        'Thông tin mã nguồn hiện hữu (nếu là dự án nâng cấp hoặc mở rộng)',
        'Tiến độ dự kiến cho FAT, giao hàng và SAT hiện trường',
      ],
      en: [
        'P&ID drawings and process operating philosophy',
        'Equipment list, estimated I/O count and target PLC/HMI/SCADA platform',
        'Network layout or smart device list (VFDs, meters, Remote I/O)',
        'Reporting, Historian retention and user-access requirements',
        'Existing backup/source status (for upgrades or expansions)',
        'Target milestones for FAT, delivery and site SAT',
      ],
    },
  },
  review: {
    eyebrow: { vi: 'CHẨN ĐOÁN DỮ LIỆU PLC → SCADA', en: 'PLC-TO-SCADA DIAGNOSTIC REVIEW' },
    heading: {
      vi: 'Cần rà soát gì khi giá trị PLC đổi nhưng SCADA vẫn giữ giá trị cũ?',
      en: 'Review Areas When PLC Values Change but SCADA Remains Stale',
    },
    description: {
      vi: 'Khi thông số trong PLC cập nhật đúng nhưng màn hình SCADA không thay đổi, cần kiểm tra có hệ thống chuỗi truyền dẫn dữ liệu từ driver đến giao diện.',
      en: 'When live PLC tags update accurately while SCADA displays outdated values, review the entire data path systematically from driver to screen binding.',
    },
    checksHeading: { vi: 'Nhóm mục kiểm tra kỹ thuật', en: 'Diagnostic Review Areas' },
    checks: {
      vi: [
        'Trạng thái kết nối driver / OPC UA / Modbus và mã chất lượng dữ liệu (Quality)',
        'Địa chỉ ánh xạ tag (Tag Mapping), Data Type và thứ tự byte (Byte Order)',
        'Chu kỳ quét (Scan Rate), Deadband và điều kiện kích hoạt cập nhật màn hình',
        'Ghi đè giá trị tạm thời, quyền ghi tag hoặc bộ nhớ đệm (Cache) của client',
      ],
      en: [
        'Driver / OPC UA / Modbus link status and tag quality flags',
        'Tag address mapping, data type and register byte/word order',
        'Scan rate, deadband thresholds and display refresh triggers',
        'Stale client cache, duplicated tag names or frozen Historian buffers',
      ],
    },
    outputsHeading: { vi: 'Cách ghi nhận & xử lý đề xuất', en: 'Structured Resolution Steps' },
    outputs: {
      vi: [
        'Đối chiếu đồng thời timestamp trên PLC, driver và SCADA',
        'Xác nhận tag mapping với Communication Register Map gốc',
        'Ghi nhận nguyên nhân và cập nhật tài liệu cấu hình sau chỉnh sửa',
        'Kiểm tra xác nhận lại trên HMI/SCADA và trend Historian',
      ],
      en: [
        'Compare timestamps across PLC, driver and SCADA client',
        'Verify tag definitions against the master Communication Register Map',
        'Log root cause and update configuration documentation',
        'Re-verify live updates across HMI screens and Historian trends',
      ],
    },
    scopeNote: {
      vi: 'Đây là hướng dẫn rà soát kỹ thuật mang tính hệ thống; việc thay đổi chương trình trên hệ thống đang vận hành cần tuân thủ quy trình phê duyệt và an toàn tại nhà máy.',
      en: 'These are conceptual review checkpoints; any live system change must follow site change-control and safety authorization.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình triển khai tự động hóa', en: 'Automation Delivery Workflow' },
    intro: {
      vi: 'Sáu giai đoạn kiểm soát chất lượng từ đặc tả chức năng đến nghiệm thu FAT/SAT.',
      en: 'Six controlled stages from functional specification through FAT/SAT verification.',
    },
    steps: [
      { number: '01', title: { vi: 'Khảo sát yêu cầu & FDS', en: 'Requirements & FDS' }, description: { vi: 'Thống nhất logic điều khiển, I/O List và kiến trúc mạng.', en: 'Align control philosophy, I/O list and network topology.' } },
      { number: '02', title: { vi: 'Chuẩn hóa Tag Database', en: 'Tag Database Setup' }, description: { vi: 'Thiết lập quy ước đặt tên tag, cảnh báo và register map.', en: 'Define naming standards, alarms and register maps.' } },
      { number: '03', title: { vi: 'Phát triển PLC & truyền thông', en: 'PLC & Comms Coding' }, description: { vi: 'Xây dựng hàm chuẩn, logic trình tự, liên động và kết nối VFD/IO.', en: 'Develop structured blocks, sequences, interlocks and comms.' } },
      { number: '04', title: { vi: 'Thiết kế HMI / SCADA', en: 'HMI / SCADA Build' }, description: { vi: 'Xây dựng màn hình vận hành, faceplate, cảnh báo và báo cáo.', en: 'Build operator screens, faceplates, alarms and reports.' } },
      { number: '05', title: { vi: 'Mô phỏng & kiểm thử FAT', en: 'Simulation & FAT' }, description: { vi: 'Kiểm tra giả lập tín hiệu, liên động và danh mục cảnh báo.', en: 'Verify simulated signals, interlocks and alarm behavior.' } },
      { number: '06', title: { vi: 'Hỗ trợ SAT & bàn giao', en: 'SAT & Handover' }, description: { vi: 'Phối hợp chạy thử thực tế và hoàn thiện hồ sơ as-built.', en: 'Support site verification and issue updated documentation.' } },
    ],
  },
  challenges: {
    heading: { vi: 'Thách thức phổ biến trong dự án tự động hóa', en: 'Common Automation Challenges' },
    intro: {
      vi: 'Giảm rủi ro tích hợp giữa các thiết bị khác hãng và bảo đảm dễ bảo trì dài hạn.',
      en: 'Minimizing multi-vendor integration risks and ensuring long-term software maintainability.',
    },
    items: [
      { title: { vi: 'Sai khác định dạng thanh ghi Modbus', en: 'Modbus Register & Byte-Order Gaps' }, description: { vi: 'Đọc sai offset (0-based/1-based) hoặc thứ tự word của số thực REAL 32-bit.', en: 'Misaligned 0-based/1-based offsets or swapped 32-bit float word order.' } },
      { title: { vi: 'Tràn cảnh báo (Alarm flooding)', en: 'Alarm Flooding on Trips' }, description: { vi: 'Thiếu phân cấp ưu tiên và lọc cảnh báo kéo theo làm người vận hành khó nhận diện lỗi gốc.', en: 'Unprioritized cascading alarms obscure the initiating fault during upsets.' } },
      { title: { vi: 'Thiếu tài liệu khi nâng cấp', en: 'Undocumented Legacy Logic' }, description: { vi: 'Hệ thống cũ thiếu ghi chú comment, register map hoặc bản vẽ mạng mới nhất.', en: 'Older systems often lack tag comments, register maps or updated network diagrams.' } },
    ],
  },
  industries: {
    heading: { vi: 'Ngành công nghiệp ứng dụng', en: 'Application Industries' },
    intro: {
      vi: 'Giải pháp PLC, HMI và SCADA phù hợp cho nhiều dây chuyền công nghiệp và trạm phụ trợ.',
      en: 'PLC, HMI and SCADA solutions suited to diverse industrial processes and utilities.',
    },
    items: {
      vi: ['Trạm xử lý nước sạch & nước thải', 'Hệ thống bơm, quạt và chiller công nghiệp', 'Dây chuyền đóng gói & chế biến thực phẩm', 'Hệ thống phối trộn hóa chất / nguyên liệu', 'Lò hơi công nghiệp & quản lý năng lượng', 'Trạm quan trắc môi trường tự động', 'Băng tải & vận chuyển vật liệu rời', 'Dự án nâng cấp PLC/SCADA hiện hữu'],
      en: ['Water & wastewater treatment plants', 'Industrial pumping, fans and chillers', 'Packaging & food processing lines', 'Batching and material mixing systems', 'Boilers & plant energy monitoring', 'Environmental monitoring stations', 'Conveyors & bulk handling systems', 'Legacy PLC/SCADA migration projects'],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hợp tác', en: 'Engagement Options' },
    intro: {
      vi: 'Hỗ trợ từ xa hoặc phối hợp theo từng giai đoạn FAT/SAT phù hợp với đội ngũ dự án.',
      en: 'Structured collaboration covering software preparation, remote support or FAT/SAT coordination.',
    },
    disclaimer: { vi: 'Phạm vi bàn giao và điều khoản thương mại được xác nhận cụ thể theo từng báo giá.', en: 'Deliverables and commercial terms are confirmed per individual quotation.' },
    options: [
      { code: 'A', title: { vi: 'Gói lập trình PLC/HMI/SCADA theo FDS', en: 'Fixed-Scope Software Package' }, description: { vi: 'Triển khai trọn gói theo FDS, I/O List và danh mục màn hình đã thống nhất.', en: 'Full implementation against an agreed FDS, I/O List and screen list.' }, fit: { vi: 'Phù hợp cho dự án mới có yêu cầu rõ ràng.', en: 'Best for new projects with defined FDS.' } },
      { code: 'B', title: { vi: 'Hỗ trợ tích hợp & chuẩn hóa Tag', en: 'Integration & Tag Support' }, description: { vi: 'Bổ sung nhân lực lập Tag Database, Register Map, màn hình HMI hoặc tài liệu FAT/SAT.', en: 'Targeted support for tag databases, register maps, HMI screens or test scripts.' }, fit: { vi: 'Phù hợp cho đơn vị tích hợp cần mở rộng nguồn lực.', en: 'Ideal for integrators scaling delivery capacity.' } },
      { code: 'C', title: { vi: 'Tư vấn nâng cấp & chuẩn bị migration', en: 'Modernization Assessment' }, description: { vi: 'Phân tích chương trình cũ, lập bản đồ chuyển đổi I/O và hồ sơ chuẩn bị dừng máy.', en: 'Review legacy systems, prepare I/O migration maps and cutover checklists.' }, fit: { vi: 'Phù hợp trước các đợt bảo dưỡng lớn.', en: 'Ideal prior to planned shutdown upgrades.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Định hướng kỹ thuật của HAILAM E&C', en: 'Engineering Discipline' },
    intro: { vi: 'Ưu tiên tính rõ ràng, chuẩn hóa dữ liệu và khả năng bảo trì lâu dài cho đội ngũ vận hành.', en: 'Prioritizing clarity, standardized data and long-term maintainability for plant teams.' },
    items: [
      { title: { vi: 'Tư duy từ thiết bị trường lên SCADA', en: 'Field-to-SCADA Continuity' }, description: { vi: 'Hiểu sâu cả tín hiệu I&C bên dưới lẫn logic phần mềm điều khiển bên trên.', en: 'Strong alignment between physical field instrumentation and supervisory software.' } },
      { title: { vi: 'Mã nguồn & tài liệu có cấu trúc', en: 'Structured Code & Documentation' }, description: { vi: 'Cung cấp Tag Database, Register Map và FDS rõ ràng để dễ kiểm tra.', en: 'Delivering organized tag databases, register maps and clear functional specs.' } },
      { title: { vi: 'Kiểm thử có hệ thống trước bàn giao', en: 'Systematic Verification' }, description: { vi: 'Kịch bản mô phỏng FAT/SAT kiểm tra đầy đủ liên động, cảnh báo và trạng thái lỗi.', en: 'Structured FAT/SAT checklists covering interlocks, alarms and fault states.' } },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức PLC & Tự động hóa liên quan', en: 'Related Automation Knowledge' },
    intro: { vi: 'Tham khảo các bài viết chuyên đề về PLC, SCADA, truyền thông công nghiệp và scaling tín hiệu.', en: 'Browse technical resources on PLC, SCADA, industrial communication and signal scaling.' },
    topics: {
      vi: ['PLC/SCADA', 'Modbus RTU/TCP', 'PROFINET', 'Analog Scaling', 'Alarm List', 'Tag Database'],
      en: ['PLC/SCADA', 'Modbus RTU/TCP', 'PROFINET', 'Analog Scaling', 'Alarm List', 'Tag Database'],
    },
    matchSlugs: ['plc', 'scada', 'modbus', 'profinet', 'hmi', 'alarm', 'scaling'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về PLC, SCADA và truyền thông công nghiệp đang được biên tập trước khi xuất bản. Bạn có thể xem các chủ đề đã phát hành tại Thư viện kiến thức.',
      en: 'Detailed articles on PLC, SCADA and industrial networks are undergoing editorial review. Visit the Knowledge Hub for published resources.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán tự động hóa liên quan', en: 'Related Automation Calculators' },
    intro: { vi: 'Hỗ trợ kiểm tra nhanh giá trị raw/engineering PLC, số lượng I/O và dòng định mức động cơ.', en: 'Quickly verify PLC analog scaling, I/O estimates, 4–20 mA loops and motor rated current.' },
    toolSlugs: ['plc-analog-scaling', 'plc-io-estimator', '4-20ma-loop-scaling', 'motor-rated-current'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về PLC / HMI / SCADA', en: 'Automation Engineering FAQs' },
    intro: { vi: 'Các thông tin thường được quan tâm khi lập phạm vi dự án tự động hóa công nghiệp.', en: 'Common questions when scoping industrial automation projects.' },
    items: [
      { question: { vi: 'Cần gửi tài liệu gì để nhận báo giá lập trình PLC/SCADA?', en: 'What documents are needed for a PLC/SCADA quote?' }, answer: { vi: 'Tối thiểu gồm P&ID hoặc danh sách thiết bị, số điểm I/O dự kiến, mô tả quy trình vận hành cơ bản, nền tảng PLC/HMI/SCADA mong muốn và yêu cầu kết nối truyền thông.', en: 'Helpful inputs include P&IDs or equipment lists, approximate I/O count, basic operating philosophy, target PLC/HMI/SCADA platform and communication requirements.' } },
      { question: { vi: 'HAILAM có lập FDS trước khi bắt đầu lập trình không?', en: 'Do you prepare an FDS before coding starts?' }, answer: { vi: 'Có. Với các dự án trọn gói, FDS giúp hai bên thống nhất logic, liên động, cảnh báo và màn hình trước khi viết mã để giảm tối đa thay đổi về sau.', en: 'Yes. For fixed-scope projects, an FDS aligns control logic, interlocks, alarms and HMI screens before implementation to minimize late rework.' } },
      { question: { vi: 'Có thể tích hợp biến tần (VFD) và đồng hồ đo qua Modbus/PROFINET không?', en: 'Can VFDs and power meters be integrated over Modbus or PROFINET?' }, answer: { vi: 'Có. Chúng tôi lập Communication Register Map rõ ràng, cấu hình trao đổi dữ liệu và thêm logic phát hiện mất kết nối truyền thông.', en: 'Yes. We document register maps, configure cyclic/acyclic exchanges and include communication-loss monitoring.' } },
      { question: { vi: 'Sự khác biệt giữa FAT và SAT là gì?', en: 'What is the difference between FAT and SAT?' }, answer: { vi: 'FAT được thực hiện bằng mô phỏng/thiết bị thử trước khi bàn giao ra công trường để phát hiện lỗi logic sớm. SAT diễn ra tại nhà máy sau lắp đặt với tín hiệu và thiết bị thực tế.', en: 'FAT validates logic using simulation or test rigs prior to shipment. SAT takes place on-site after installation against real field signals and equipment.' } },
      { question: { vi: 'Có thể nâng cấp từng phần hệ thống PLC cũ mà không thay toàn bộ SCADA không?', en: 'Can legacy PLCs be upgraded without replacing the whole SCADA?' }, answer: { vi: 'Tùy thuộc giao thức và khả năng hỗ trợ của SCADA hiện hữu. Bước đánh giá ban đầu sẽ kiểm tra khả năng dùng driver/OPC UA hoặc gateway chuyển đổi phù hợp.', en: 'That depends on existing SCADA drivers and protocols. An initial review assesses compatibility via native drivers, OPC UA or protocol gateways.' } },
      { question: { vi: 'Dữ liệu Historian và báo cáo thường được cấu trúc như thế nào?', en: 'How are Historian trends and reports typically structured?' }, answer: { vi: 'Chỉ chọn các tag vận hành quan trọng kèm chu kỳ ghi hợp lý và deadband để cân bằng độ chi tiết dữ liệu với dung lượng lưu trữ.', en: 'Selected process tags are archived with appropriate sample rates and deadbands to balance diagnostic resolution and storage usage.' } },
      { question: { vi: 'Khi SCADA mất cập nhật giá trị nhưng PLC vẫn chạy bình thường, nên làm gì trước?', en: 'What should be checked first if SCADA freezes while the PLC updates?' }, answer: { vi: 'Nên kiểm tra trạng thái kết nối driver/OPC UA, cờ chất lượng dữ liệu (Quality), địa chỉ tag mapping và timestamp mà chưa vội tác động vào logic điều khiển đang vận hành.', en: 'Inspect driver/OPC UA link health, tag quality flags, address mapping and timestamps first without altering live control logic.' } },
      { question: { vi: 'Tài liệu bàn giao có hỗ trợ tiếng Anh cho đối tác quốc tế không?', en: 'Can documentation be delivered in English?' }, answer: { vi: 'Có. Tag Database, FDS, Register Map, kịch bản FAT/SAT và ghi chú HMI có thể thực hiện bằng tiếng Anh, tiếng Việt hoặc song ngữ.', en: 'Yes. Tag databases, FDS documents, register maps, FAT/SAT scripts and HMI labels can be prepared in English, Vietnamese or bilingual formats.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Trao đổi yêu cầu PLC, HMI & SCADA', en: 'Discuss Your PLC, HMI & SCADA Project' },
    description: { vi: 'Gửi quy mô I/O, mô tả công nghệ và nền tảng điều khiển để HAILAM E&C tư vấn phương án phù hợp.', en: 'Share your I/O count, process intent and control platform to request an engineering proposal.' },
    primaryCta: { vi: 'Yêu cầu báo giá tự động hóa', en: 'Request an Automation Quote' },
    secondaryCta: { vi: 'Tư vấn kỹ thuật', en: 'Request Consultation' },
  },
};
