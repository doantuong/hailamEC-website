import type { ServicePageData } from './types';

export const INDUSTRIAL_ELECTRICAL_SERVICE: ServicePageData = {
  slug: 'industrial-electrical',
  routeBase: 'services/industrial-electrical',
  enabled: true,
  shortLabel: {
    vi: 'Điện công nghiệp & Phân phối điện',
    en: 'Industrial Electrical Engineering',
  },
  summary: {
    vi: 'Thiết kế phân phối hạ thế, MDB/DB/MCC, tủ điện, nhánh cấp động cơ, bảng tải, SLD và Cable Schedule.',
    en: 'LV distribution, MDB/DB/MCC, electrical panel engineering, motor feeders, SLDs and cable schedules.',
  },
  rfqOptionValue: 'Industrial Electrical Engineering',
  relatedServiceSlugs: [
    'industrial-automation',
    'engineering-outsourcing',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Kỹ thuật điện công nghiệp và hệ thống phân phối điện | HAILAM E&C',
      en: 'Industrial Electrical Engineering & Power Distribution | HAILAM E&C',
    },
    description: {
      vi: 'Dịch vụ kỹ thuật điện công nghiệp: đánh giá phụ tải, phân phối hạ thế, tủ MDB/DB/MCC, nhánh động cơ, VFD, hồ sơ cáp, tiếp địa và báo cáo tính toán điện.',
      en: 'Industrial electrical engineering: load assessment, LV power distribution, MDB/DB/MCC panels, motor feeders, VFD applications, cable schedules, earthing support and calculation reports.',
    },
    serviceType: {
      vi: 'Kỹ thuật điện công nghiệp và hệ thống phân phối điện',
      en: 'Industrial Electrical Engineering and Power Distribution',
    },
  },
  breadcrumbLabel: {
    vi: 'Điện công nghiệp',
    en: 'Industrial Electrical',
  },
  hero: {
    eyebrow: {
      vi: 'KỸ THUẬT ĐIỆN CÔNG NGHIỆP',
      en: 'INDUSTRIAL ELECTRICAL ENGINEERING',
    },
    h1: {
      vi: 'Kỹ thuật điện công nghiệp và hệ thống phân phối điện',
      en: 'Industrial Electrical Engineering & Power Distribution',
    },
    description: {
      vi: 'Lập hồ sơ thiết kế điện hạ thế, sơ đồ đơn tuyến (SLD), tủ phân phối MDB/DB/MCC, nhánh cấp động cơ, hệ thống cáp và tài liệu tính toán phục vụ báo giá, thi công và nghiệm thu.',
      en: 'Structured LV power distribution engineering, single line diagrams, MDB/DB/MCC panel packages, motor feeders, cable engineering and calculation documentation supporting quotation and installation.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá điện', en: 'Request an Electrical Quote' },
    secondaryCta: { vi: 'Xem hồ sơ bàn giao', en: 'Explore Deliverables' },
    diagramCaption: {
      vi: 'Sơ đồ đơn tuyến nhánh cấp động cơ M-101 minh họa — không bao gồm cỡ cáp hoặc dòng cắt CB cuối cùng.',
      en: 'Illustrative single line diagram for M-101 motor feeder — final cable sizes and protection ratings are not assumed.',
    },
    audienceNote: {
      vi: 'Hỗ trợ nhà máy công nghiệp, đơn vị sản xuất tủ điện, nhà thầu EPC và nhóm dự án cần bộ hồ sơ điện đầy đủ, minh bạch.',
      en: 'Supporting industrial facilities, panel builders, EPC contractors and project teams requiring structured electrical engineering packages.',
    },
  },
  capabilities: {
    heading: { vi: 'Năng lực kỹ thuật điện công nghiệp', en: 'Electrical Engineering Capabilities' },
    intro: {
      vi: 'Triển khai từ đánh giá phụ tải, phân phối hạ thế, thiết kế tủ bảng đến hồ sơ tuyến cáp và hỗ trợ nghiệm thu.',
      en: 'Spanning load assessment, LV distribution, panel documentation, cable engineering and testing support.',
    },
    items: [
      {
        number: '01',
        title: { vi: 'Đánh giá phụ tải điện', en: 'Load Assessment' },
        items: {
          vi: ['Tổng hợp Electrical Load List theo khu vực/dây chuyền', 'Phân loại phụ tải thường xuyên, gián đoạn và dự phòng', 'Hỗ trợ xác định hệ số đồng thời & dự phòng công suất', 'Cơ sở dữ liệu đầu vào cho tủ MDB/MCC'],
          en: ['Electrical Load List compilation by plant area', 'Continuous, intermittent and standby load classification', 'Diversity and spare-capacity input tracking', 'Structured basis for MDB/MCC scoping'],
        },
      },
      {
        number: '02',
        title: { vi: 'Phân phối điện hạ thế (LV)', en: 'LV Power Distribution' },
        items: {
          vi: ['Phát triển sơ đồ đơn tuyến (Single Line Diagram)', 'Phân nhánh nguồn từ tủ chính đến tủ phụ và tải động lực', 'Bố trí đo đếm điện năng và cảnh báo trạng thái', 'Phối hợp giao diện với máy biến áp/máy phát dự phòng'],
          en: ['Single Line Diagram (SLD) preparation', 'Power distribution architecture from main switchboards to sub-panels', 'Power metering and breaker status provisions', 'Interface notes for transformers and standby generators'],
        },
      },
      {
        number: '03',
        title: { vi: 'Kỹ thuật tủ MDB, DB & MCC', en: 'MDB, DB & MCC Engineering' },
        items: {
          vi: ['Lập Panel Schedule và bố trí thiết bị mặt tủ (GA)', 'Xác định sơ đồ nguyên lý điều khiển & mạch động lực', 'Lập Bill of Materials (BOM) phục vụ bóc tách vật tư', 'Hồ sơ giao tiếp tín hiệu với PLC/SCADA'],
          en: ['Panel Schedules and General Arrangement (GA) layouts', 'Power and control schematic documentation', 'Bill of Materials (BOM) compilation for procurement', 'Hardwired/comm interface mapping to PLC/SCADA'],
        },
      },
      {
        number: '04',
        title: { vi: 'Nhánh cấp động cơ & VFD', en: 'Motor Feeders & VFD Applications' },
        items: {
          vi: ['Phân loại phương thức khởi động (DOL, Star-Delta, Soft Starter, VFD)', 'Chuẩn bị Motor List và thông số vận hành cơ bản', 'Tích hợp lệnh điều khiển tại chỗ/từ xa (Local/Remote)', 'Ghi chú tản nhiệt và không gian lắp đặt VFD trong tủ'],
          en: ['Starting method documentation (DOL, Star-Delta, Soft Starter, VFD)', 'Motor List compilation with operating parameters', 'Local/Remote control circuit integration notes', 'VFD enclosure ventilation and layout considerations'],
        },
      },
      {
        number: '05',
        title: { vi: 'Kỹ thuật cáp động lực & điều khiển', en: 'Cable Engineering' },
        items: {
          vi: ['Lập Cable Schedule với mã cáp và điểm đầu–cuối rõ ràng', 'Xây dựng Cable Routing Layout theo máng cáp/ống luồn', 'Hỗ trợ kiểm tra sụt áp sơ bộ theo thông số đầu vào', 'Tách biệt hợp lý giữa tuyến cáp động lực và tín hiệu'],
          en: ['Cable Schedules with unique tags, origin and destination', 'Cable Routing Layouts along trays, ladders and conduits', 'Preliminary voltage drop checks based on project inputs', 'Practical separation of power and signal cable routes'],
        },
      },
      {
        number: '06',
        title: { vi: 'Tiếp địa, đẳng thế & lắp đặt', en: 'Earthing, Bonding & Installation' },
        items: {
          vi: ['Hỗ trợ bản vẽ bố trí thanh tiếp địa, dây đẳng thế vỏ tủ', 'Bản vẽ mặt bằng lắp đặt thiết bị điện (Electrical Layout)', 'Sơ đồ đấu nối liên kết giữa các tủ (Interconnection Diagram)', 'Danh mục lưu ý lắp đặt và kiểm soát tuyến cáp'],
          en: ['Earthing and protective bonding design support', 'Electrical equipment location layouts', 'Inter-panel Interconnection Diagrams', 'Installation notes and routing coordination'],
        },
      },
      {
        number: '07',
        title: { vi: 'Tính toán kỹ thuật điện', en: 'Electrical Calculation Support' },
        items: {
          vi: ['Lập báo cáo tính toán dòng điện định mức và sụt áp sơ bộ', 'Ghi rõ toàn bộ giả thiết đầu vào cần kỹ sư chủ trì xác nhận', 'Phục vụ rà soát phương án trước khi chốt thiết kế thi công', 'Chưa giả định cỡ cáp/CB cuối cùng khi thiếu dữ liệu hiện trường'],
          en: ['Preliminary rated-current and voltage-drop reports', 'Explicit documentation of all engineering assumptions', 'Concept verification ahead of detailed design freeze', 'No assumed final cable sizes or breaker ratings without full inputs'],
        },
      },
      {
        number: '08',
        title: { vi: 'Hỗ trợ kiểm tra & nghiệm thu điện', en: 'Testing & Commissioning Support' },
        items: {
          vi: ['Biên soạn biểu mẫu kiểm tra thông mạch và cách điện', 'Danh mục kiểm tra trước khi đóng điện (Pre-commissioning)', 'Ghi nhận chiều quay động cơ và tín hiệu bảo vệ', 'Tổng hợp hồ sơ hoàn công (As-built) sau kiểm tra'],
          en: ['Continuity and insulation-resistance record templates', 'Pre-energization inspection checklists', 'Motor rotation and protection-trip test logs', 'As-built documentation updates post-testing'],
        },
      },
    ],
  },
  deliverables: {
    heading: { vi: 'Danh mục hồ sơ bàn giao điện công nghiệp', en: 'Electrical Engineering Deliverables' },
    intro: {
      vi: 'Bộ 12 tài liệu điện cốt lõi giúp kết nối mượt mà từ giai đoạn lập dự toán, mua sắm tủ bảng đến thi công.',
      en: 'Twelve structured electrical documents bridging estimation, panel procurement, installation and testing.',
    },
    formatNote: {
      vi: 'Định dạng trao đổi (XLSX, PDF, DWG) được xác nhận theo yêu cầu dự án. Các thông số tính toán cuối cùng phụ thuộc đầy đủ dữ liệu hiện trường.',
      en: 'Exchange formats (XLSX, PDF, DWG) are confirmed per project. Final ratings depend on complete site and system inputs.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Electrical Load List', en: 'Electrical Load List' }, input: { vi: 'Danh sách máy móc, công suất định mức', en: 'Equipment list, rated powers' }, output: { vi: 'Bảng tổng hợp phụ tải theo tủ và chế độ vận hành', en: 'Load summary grouped by board and operating duty' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Single Line Diagram (SLD)', en: 'Single Line Diagram (SLD)' }, input: { vi: 'Load List, cấu trúc nguồn điện', en: 'Load List, supply topology' }, output: { vi: 'Sơ đồ đơn tuyến phân phối từ nguồn đến phụ tải', en: 'Power distribution schematic from supply to loads' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Panel Schedule', en: 'Panel Schedule' }, input: { vi: 'SLD, Load List', en: 'SLD, Load List' }, output: { vi: 'Bảng phân bổ nhánh cấp cho từng tủ MDB/DB/MCC', en: 'Circuit schedule for each MDB, DB and MCC board' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Motor List', en: 'Motor List' }, input: { vi: 'Dữ liệu cơ khí/công nghệ', en: 'Process/mechanical equipment data' }, output: { vi: 'Danh mục động cơ kèm công suất, điện áp, kiểu khởi động', en: 'Motor register with kW, voltage and starter type' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' }, input: { vi: 'Motor List, Panel Schedule, mặt bằng', en: 'Motor list, panel schedules, layout' }, output: { vi: 'Bảng danh mục tuyến cáp động lực và điều khiển', en: 'Power and control cable schedule with origin/dest.' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Cable Routing Layout', en: 'Cable Routing Layout' }, input: { vi: 'Mặt bằng nhà xưởng, kết cấu chính', en: 'Plant layout and structural plans' }, output: { vi: 'Bản vẽ tuyến thang/máng cáp và ống luồn chính', en: 'Main tray, ladder and conduit routing drawings' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Electrical Layout', en: 'Electrical Layout' }, input: { vi: 'Mặt bằng bố trí thiết bị', en: 'Equipment arrangement plan' }, output: { vi: 'Vị trí lắp đặt tủ điện, công tắc tại chỗ và phụ tải', en: 'Panel, local isolator and electrical equipment layout' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Interconnection Diagram', en: 'Interconnection Diagram' }, input: { vi: 'Sơ đồ tủ, Cable Schedule', en: 'Panel schematics, cable schedule' }, output: { vi: 'Sơ đồ liên kết đầu dây giữa các tủ và thiết bị', en: 'Inter-panel terminal-to-terminal wiring reference' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Panel General Arrangement (GA)', en: 'Panel General Arrangement (GA)' }, input: { vi: 'Danh sách thiết bị, kích thước tủ', en: 'Component list, enclosure constraints' }, output: { vi: 'Bản vẽ bố trí tổng thể mặt ngoài và bên trong tủ', en: 'Front-view and internal panel layout drawings' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Bill of Materials (BOM)', en: 'Bill of Materials (BOM)' }, input: { vi: 'SLD, Panel GA, Cable Schedule', en: 'SLD, Panel GA, cable schedule' }, output: { vi: 'Bảng thống kê vật tư phục vụ bóc tách và báo giá', en: 'Material quantity list supporting quotation/ordering' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Electrical Calculation Report', en: 'Electrical Calculation Report' }, input: { vi: 'Thông số động cơ, chiều dài cáp, nhiệt độ', en: 'Motor data, route lengths, conditions' }, output: { vi: 'Báo cáo tính toán sơ bộ kèm toàn bộ giả thiết đầu vào', en: 'Preliminary calculation report with explicit assumptions' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Testing Documentation', en: 'Testing Documentation' }, input: { vi: 'SLD, Interconnection, Motor List', en: 'SLD, interconnection, motor list' }, output: { vi: 'Biểu mẫu kiểm tra cách điện, thông mạch và thử động cơ', en: 'Inspection, IR/continuity and motor test record sheets' }, format: 'XLSX / PDF' },
    ],
  },
  sample: {
    heading: { vi: 'Ví dụ minh họa dữ liệu đầu vào động cơ M-101', en: 'Illustrative Example: Motor M-101 Engineering Inputs' },
    intro: {
      vi: 'Một động cơ 15 kW / 400 V 3 pha chưa đủ cơ sở để chốt ngay cỡ cáp hay thiết bị đóng cắt cuối cùng. Dưới đây là các dữ liệu kỹ thuật cần xác nhận trước khi tính toán chính thức.',
      en: 'Knowing only 15 kW mechanical output at 400 V three-phase is insufficient to finalize cable size or protection ratings. These inputs must be confirmed before final sizing.',
    },
    docTitle: { vi: 'MOTOR DATA REVIEW · M-101 (MINH HỌA — CHƯA CHỐT CỠ CÁP / CB)', en: 'MOTOR DATA REVIEW · M-101 (ILLUSTRATIVE — SIZING TBD)' },
    disclaimer: {
      vi: 'Ví dụ minh họa đầu vào kỹ thuật — không ấn định cỡ cáp hay dòng định mức thiết bị bảo vệ cuối cùng.',
      en: 'Illustrative input checklist — does not prescribe final cable sizes or protection ratings.',
    },
    ctaLabel: { vi: 'Yêu cầu hồ sơ mẫu điện', en: 'Request Sample Electrical Docs' },
    columns: ['Parameter', 'Item / Basis', 'Status', 'Required Clarification', 'Output Impact'],
    rows: [
      { tagNo: 'M-101', instrumentType: 'Rated Power / Supply', service: '15 kW · 400 V 3Ø', signal: 'Known baseline', system: 'Motor List' },
      { tagNo: 'η & cos φ', instrumentType: 'Efficiency & PF', service: 'Nameplate / Vendor', signal: 'Required input', system: 'Full-load current' },
      { tagNo: 'START', instrumentType: 'Starting Method', service: 'DOL / SD / SS / VFD', signal: 'Required input', system: 'Inrush & starter' },
      { tagNo: 'ROUTE', instrumentType: 'Cable Route & Duty', service: 'Length, ambient, tray', signal: 'Required input', system: 'Derating & V-drop' },
    ],
    explanationHeading: {
      vi: 'Sáu thông số đầu vào bắt buộc trước khi tính toán chính thức',
      en: 'Six Required Inputs Prior to Final Engineering Calculations',
    },
    explanationItems: {
      vi: [
        'Hiệu suất động cơ (Efficiency η) theo catalogue hoặc nhãn máy thực tế.',
        'Hệ số công suất (Power Factor cos φ) tại tải định mức.',
        'Phương thức khởi động (DOL, Star-Delta, Soft Starter hoặc VFD).',
        'Tuyến cáp thực tế: chiều dài, phương thức đi cáp và số mạch đi chung.',
        'Chế độ vận hành (Operating Duty: liên tục S1, gián đoạn, khởi động thường xuyên).',
        'Điều kiện lắp đặt: nhiệt độ môi trường, độ ẩm, bụi và cấp bảo vệ vỏ tủ yêu cầu.',
      ],
      en: [
        'Motor efficiency (η) from manufacturer datasheet or nameplate.',
        'Power factor (cos φ) at rated operating load.',
        'Starting method (DOL, Star-Delta, Soft Starter or VFD).',
        'Cable route details: length, tray/conduit method and grouping.',
        'Operating duty (continuous S1, intermittent, frequent starts).',
        'Installation conditions: ambient temperature, environment and IP rating.',
      ],
    },
  },
  insight: {
    eyebrow: { vi: 'CHUẨN BỊ BÁO GIÁ TỦ ĐIỆN', en: 'PANEL QUOTATION PREPARATION' },
    heading: { vi: 'Hướng dẫn chuẩn bị thông tin để nhận báo giá tủ điện chính xác', en: 'How to Prepare Information for an Electrical Panel Quotation' },
    intro: {
      vi: 'Cung cấp rõ yêu cầu đầu vào giúp đơn vị thiết kế và lắp ráp tủ bảng đưa ra giải pháp kỹ thuật sát thực tế, tránh phát sinh khi sản xuất.',
      en: 'Complete upfront specifications help panel engineers size enclosures, busbars and auxiliaries accurately without costly late revisions.',
    },
    points: {
      vi: [
        'Sơ đồ đơn tuyến (SLD) hoặc danh sách tải kèm công suất, điện áp và kiểu khởi động.',
        'Yêu cầu thiết bị đóng cắt / hãng sản xuất ưu tiên (nếu có trong hồ sơ dự án).',
        'Kích thước tủ giới hạn, hướng đi cáp vào/ra (Top/Bottom entry) và cấp bảo vệ IP.',
        'Số lượng tín hiệu điều khiển/cảnh báo cần đưa về PLC, BMS hoặc SCADA.',
        'Điều kiện lắp đặt (trong nhà / ngoài trời / môi trường ăn mòn) và yêu cầu thử nghiệm.',
      ],
      en: [
        'Single Line Diagram (SLD) or load schedule with kW, voltage and starting method.',
        'Preferred switchgear brands or approved vendor list (if required).',
        'Space constraints, top/bottom cable entry direction and required IP rating.',
        'Control, status and metering signals required for PLC, BMS or SCADA.',
        'Installation environment (indoor/outdoor/corrosive) and witness testing requirements.',
      ],
    },
    note: {
      vi: 'Nếu bạn chỉ cần hỗ trợ thiết kế/gia công tủ bảng chuyên biệt, tùy chọn "Electrical Panel Design" hiện có vẫn được giữ nguyên trên biểu mẫu liên hệ.',
      en: 'For panel-specific enquiries, the existing "Electrical Panel Design" option remains available in the contact form.',
    },
    ctaLabel: { vi: 'Gửi yêu cầu báo giá tủ điện', en: 'Request Panel Quote' },
    ctaIntent: 'quote',
  },
  review: {
    eyebrow: { vi: 'KIỂM SOÁT HỒ SƠ ĐIỆN', en: 'ELECTRICAL DESIGN CONSISTENCY' },
    heading: { vi: 'Rà soát tính nhất quán giữa SLD, Panel Schedule và Cable Schedule', en: 'Cross-Checking SLDs, Panel Schedules and Cable Schedules' },
    description: {
      vi: 'Bảo đảm số lượng lộ ra, thông số tải, điểm đấu nối và giao diện điều khiển không bị xung đột giữa bản vẽ điện và tự động hóa.',
      en: 'Ensuring feeders, load ratings, terminal links and control interfaces stay aligned between electrical and automation packages.',
    },
    checksHeading: { vi: 'Hạng mục kiểm tra chính', en: 'Core Checks' },
    checks: {
      vi: ['Đối chiếu số lộ tải trên SLD và Panel Schedule', 'Kiểm tra thống nhất công suất và điện áp trong Motor List', 'Xác nhận tín hiệu Run/Trip/Fault giữa tủ MCC và PLC I/O List', 'Kiểm tra sự trùng khớp mã cáp trên sơ đồ và bảng thống kê'],
      en: ['Feeder count alignment between SLD and Panel Schedules', 'Motor kW and voltage consistency across registers', 'Run/Trip/Fault interface match between MCC and PLC I/O List', 'Cable tag consistency across layouts and schedules'],
    },
    outputsHeading: { vi: 'Hồ sơ rà soát dự kiến', en: 'Review Outputs' },
    outputs: {
      vi: ['Bảng sai khác kỹ thuật và câu hỏi làm rõ', 'Danh mục thông số đầu vào còn thiếu', 'Phiên bản BOM và SLD đã cập nhật đồng bộ', 'Lưu ý phối hợp trước khi gia công tủ'],
      en: ['Discrepancy log and clarification notes', 'Missing engineering input tracker', 'Updated synchronized SLD and BOM baseline', 'Pre-fabrication coordination checklist'],
    },
    scopeNote: {
      vi: 'Các tính toán điện chi tiết cuối cùng cần được kỹ sư điện có thẩm quyền phê duyệt theo tiêu chuẩn và quy định áp dụng tại địa điểm dự án.',
      en: 'Final detailed electrical sizing and protection coordination must be approved by a qualified engineer under applicable site codes.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình triển khai thiết kế điện', en: 'Electrical Engineering Workflow' },
    intro: { vi: 'Sáu bước rõ ràng giúp kiểm soát dữ liệu phụ tải, bản vẽ tủ và tuyến cáp trước thi công.', en: 'Six structured steps controlling load data, panel drawings and cable documentation prior to construction.' },
    steps: [
      { number: '01', title: { vi: 'Thu thập danh sách tải', en: 'Collect Load Data' }, description: { vi: 'Ghi nhận công suất, điện áp, chế độ và yêu cầu nguồn.', en: 'Capture ratings, duty cycles and supply conditions.' } },
      { number: '02', title: { vi: 'Lập SLD & Load List', en: 'SLD & Load List' }, description: { vi: 'Xây dựng sơ đồ phân phối chính và nhánh phụ.', en: 'Develop distribution architecture and load schedules.' } },
      { number: '03', title: { vi: 'Tính toán sơ bộ & giả thiết', en: 'Preliminary Checks' }, description: { vi: 'Xác định dòng tải, sụt áp sơ bộ và điểm cần làm rõ.', en: 'Perform preliminary checks and flag missing inputs.' } },
      { number: '04', title: { vi: 'Thiết kế tủ MDB/MCC & cáp', en: 'Panels & Cable Docs' }, description: { vi: 'Lập Panel GA, BOM, Cable Schedule và mặt bằng.', en: 'Prepare GA drawings, BOM, cable schedules and layouts.' } },
      { number: '05', title: { vi: 'Đối chiếu QA/QC nội bộ', en: 'QA/QC Review' }, description: { vi: 'Kiểm tra chéo mã mạch, mã cáp và giao diện PLC.', en: 'Cross-check circuit tags, cables and PLC interfaces.' } },
      { number: '06', title: { vi: 'Bàn giao & hồ sơ kiểm tra', en: 'Handover & Test Docs' }, description: { vi: 'Phát hành hồ sơ kèm biểu mẫu kiểm tra đóng điện.', en: 'Issue package with pre-energization test templates.' } },
    ],
  },
  industries: {
    heading: { vi: 'Ứng dụng trong nhà máy công nghiệp', en: 'Application Industries' },
    intro: { vi: 'Phục vụ các hệ thống phân phối điện hạ thế và tủ điều khiển động lực trong nhiều lĩnh vực.', en: 'Supporting LV distribution and motor control systems across industrial sectors.' },
    items: {
      vi: ['Nhà máy sản xuất & khu công nghiệp', 'Trạm bơm nước sạch & xử lý nước thải', 'Hệ thống HVAC & phòng máy kỹ thuật', 'Nhà máy chế biến thực phẩm & đồ uống', 'Hệ thống băng tải & đóng gói', 'Kho lạnh & hạ tầng phụ trợ công nghiệp', 'Nhà máy vật liệu & khoáng sản', 'Trạm thiết bị phụ trợ lò hơi / năng lượng'],
      en: ['Manufacturing plants & industrial estates', 'Water & wastewater pumping stations', 'Industrial HVAC & plant utility rooms', 'Food & beverage processing facilities', 'Conveyor & packaging lines', 'Cold storage & industrial utilities', 'Materials & mineral processing', 'Auxiliary boiler & energy systems'],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hợp tác', en: 'Engagement Options' },
    intro: { vi: 'Phù hợp cho giai đoạn lập hồ sơ đấu thầu, thiết kế kỹ thuật hoặc phối hợp gia công tủ bảng.', en: 'Flexible support for tender packages, detailed drafting or panel documentation coordination.' },
    disclaimer: { vi: 'Phạm vi công việc và điều khoản thương mại được xác nhận riêng theo từng báo giá.', en: 'Scope and commercial terms are confirmed individually per quotation.' },
    options: [
      { code: 'A', title: { vi: 'Gói hồ sơ điện trọn bộ', en: 'Fixed-Scope Electrical Package' }, description: { vi: 'Triển khai Load List, SLD, Panel Schedule, Cable Schedule và BOM theo phạm vi đã chốt.', en: 'Load List, SLD, Panel Schedules, Cable Schedules and BOM for defined scope.' }, fit: { vi: 'Phù hợp cho dự án có danh sách tải rõ ràng.', en: 'Best when equipment lists are established.' } },
      { code: 'B', title: { vi: 'Hồ sơ tủ điện & đấu nối', en: 'Panel Documentation Support' }, description: { vi: 'Lập bản vẽ GA, sơ đồ nguyên lý, BOM và bảng đấu nối cho các tủ MDB/DB/MCC.', en: 'GA layouts, schematics, BOMs and terminal schedules for MDB/DB/MCC panels.' }, fit: { vi: 'Phù hợp cho đơn vị tủ bảng và nhà thầu M&E.', en: 'Ideal for panel builders and M&E contractors.' } },
      { code: 'C', title: { vi: 'Rà soát hồ sơ & hỗ trợ tính toán sơ bộ', en: 'Review & Preliminary Study' }, description: { vi: 'Đối chiếu nhất quán SLD/Cable/BOM và ghi nhận các thông số cần bổ sung trước thi công.', en: 'Audit consistency across existing drawings and identify missing design inputs.' }, fit: { vi: 'Phù hợp trước giai đoạn đặt hàng hoặc lắp đặt.', en: 'Ideal ahead of procurement or installation.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Nguyên tắc thiết kế của HAILAM E&C', en: 'Design Principles' },
    intro: { vi: 'Minh bạch về giả thiết, nhất quán trong mã mạch và gắn kết chặt với hệ điều khiển.', en: 'Transparent assumptions, consistent tagging and tight alignment with control systems.' },
    items: [
      { title: { vi: 'Không suy diễn thông số an toàn', en: 'No Assumed Safety Ratings' }, description: { vi: 'Mọi cỡ cáp và thiết bị bảo vệ đều chờ đủ dữ liệu đầu vào trước khi chốt chính thức.', en: 'Cable sizes and breaker ratings are never guessed without complete input data.' } },
      { title: { vi: 'Đồng bộ giữa điện động lực & I&C', en: 'Power-to-Control Alignment' }, description: { vi: 'Liên kết rõ tín hiệu điều khiển, trạng thái và bảo vệ giữa tủ MCC với PLC.', en: 'Clear interface tracking connecting MCC feeders directly to PLC I/O lists.' } },
      { title: { vi: 'Tài liệu rõ ràng phục vụ thi công', en: 'Construction-Ready Clarity' }, description: { vi: 'Đánh mã mạch, mã cáp và bảng đấu nối nhất quán để dễ kiểm tra hiện trường.', en: 'Structured tags, cable schedules and terminal sheets simplify site checks.' } },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức điện công nghiệp liên quan', en: 'Related Electrical Knowledge' },
    intro: { vi: 'Tham khảo các chủ đề kỹ thuật về tủ điện điều khiển, cáp điện và tính toán phụ tải.', en: 'Explore technical topics covering electrical panels, cable schedules and load sizing.' },
    topics: {
      vi: ['Tủ điện điều khiển', 'Cable Schedule', 'Sụt áp tuyến cáp', 'Dòng định mức động cơ', 'Single Line Diagram'],
      en: ['Electrical Panels', 'Cable Schedule', 'Voltage Drop', 'Motor Rated Current', 'Single Line Diagram'],
    },
    matchSlugs: ['tu-dien', 'cable-schedule', 'dong-co', 'sut-ap', 'motor'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về kỹ thuật điện công nghiệp đang được rà soát trước khi xuất bản. Bạn có thể xem nội dung hiện hành tại Thư viện kiến thức.',
      en: 'Detailed electrical engineering articles are under editorial review. Visit the Knowledge Hub for published resources.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán điện liên quan', en: 'Related Electrical Calculators' },
    intro: { vi: 'Sử dụng nhanh công cụ ước tính dòng định mức động cơ và kiểm tra sụt áp sơ bộ.', en: 'Use free calculators for preliminary motor rated current and voltage drop estimation.' },
    toolSlugs: ['motor-rated-current', 'voltage-drop'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về kỹ thuật điện', en: 'Industrial Electrical FAQs' },
    intro: { vi: 'Các vấn đề thường gặp khi chuẩn bị hồ sơ điện hạ thế và báo giá tủ bảng.', en: 'Common questions on LV electrical documentation and panel quotation preparation.' },
    items: [
      { question: { vi: 'Chỉ biết động cơ 15 kW, 400 V 3 pha có chốt được cỡ cáp và CB ngay không?', en: 'Can final cable size and breaker rating be finalized from 15 kW / 400 V alone?' }, answer: { vi: 'Chưa đủ. Cần bổ sung hiệu suất (η), hệ số công suất (cos φ), phương thức khởi động, chiều dài/tuyến cáp, chế độ vận hành và điều kiện lắp đặt để tính toán chính xác theo tiêu chuẩn áp dụng.', en: 'No. Efficiency (η), power factor (cos φ), starting method, cable length/route, operating duty and installation conditions are required before finalizing sizing under applicable standards.' } },
      { question: { vi: 'Sự khác nhau giữa tủ MDB, DB và MCC là gì?', en: 'How do MDB, DB and MCC panels differ?' }, answer: { vi: 'MDB là tủ phân phối tổng nhận nguồn chính; DB là tủ phân phối nhánh cho chiếu sáng/ổ cắm/tải nhỏ; MCC là tủ trung tâm điều khiển động cơ tích hợp khởi động từ, bảo vệ hoặc VFD cho các tải động lực.', en: 'MDB is the main distribution board; DB distributes power to smaller branch loads; MCC centralizes motor starters, protection devices and VFDs for industrial motor feeders.' } },
      { question: { vi: 'Cần cung cấp gì để bắt đầu lập Single Line Diagram (SLD)?', en: 'What inputs are needed to draft a Single Line Diagram?' }, answer: { vi: 'Cần danh sách phụ tải (công suất, điện áp, số pha), nguồn cấp hiện có, phân nhóm tủ chính/tủ phụ và yêu cầu dự phòng công suất hoặc đo đếm điện năng.', en: 'Supply rating, equipment load list (kW, voltage, phase), grouping into main/sub-panels and any metering or spare-capacity requirements.' } },
      { question: { vi: 'Cable Schedule mang lại lợi ích gì cho công trường?', en: 'How does a Cable Schedule support site execution?' }, answer: { vi: 'Nó thống nhất mã cáp, tuyến đi, điểm đầu–cuối và loại cáp, giúp đội thi công kéo cáp, bấm đầu cốt và nghiệm thu thông mạch không bị nhầm lẫn.', en: 'It provides a single reference for cable tags, routes, origins, destinations and cable types, minimizing pulling and termination errors.' } },
      { question: { vi: 'Hồ sơ tủ điện có thể dùng để gửi báo giá nhiều nhà cung cấp không?', en: 'Can the panel documentation support multi-vendor bidding?' }, answer: { vi: 'Có. SLD, Panel Schedule, GA và BOM được lập rõ ràng giúp việc so sánh báo giá giữa các xưởng tủ công bằng và minh bạch.', en: 'Yes. Standardized SLDs, schedules, GA layouts and BOMs allow fair, apples-to-apples comparisons across panel builders.' } },
      { question: { vi: 'Có thể phân biệt giữa dịch vụ điện công nghiệp tổng thể và thiết kế tủ điện không?', en: 'How do Industrial Electrical Engineering and Panel Design enquiries differ?' }, answer: { vi: 'Yêu cầu "Industrial Electrical Engineering" phù hợp cho cả hệ thống phân phối, tải, tuyến cáp và tính toán; tùy chọn "Electrical Panel Design" tập trung riêng vào hồ sơ tủ bảng.', en: 'Use "Industrial Electrical Engineering" for system-wide distribution, load, cable and calculation scopes, or "Electrical Panel Design" for panel-focused enquiries.' } },
      { question: { vi: 'HAILAM có cung cấp biểu mẫu kiểm tra trước khi đóng điện không?', en: 'Do you provide pre-energization testing templates?' }, answer: { vi: 'Có. Hồ sơ bàn giao có thể đính kèm checklist kiểm tra cách điện, thông mạch, xiết lực thanh cái, nhãn mạch và kiểm tra tín hiệu điều khiển.', en: 'Yes. Packages can include structured sheets for insulation resistance, continuity, labeling, torque checks and control-circuit verification.' } },
      { question: { vi: 'Hồ sơ điện có thể xuất theo định dạng CAD và Excel song ngữ không?', en: 'Can electrical packages be delivered in bilingual CAD and Excel?' }, answer: { vi: 'Có. Các bản vẽ DWG/PDF và bảng tính XLSX có thể trình bày bằng tiếng Việt, tiếng Anh hoặc song ngữ theo yêu cầu dự án.', en: 'Yes. DWG/PDF drawings and XLSX registers can be issued in Vietnamese, English or bilingual formats.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Cần hỗ trợ hồ sơ điện công nghiệp?', en: 'Need Industrial Electrical Engineering Support?' },
    description: { vi: 'Gửi danh sách tải, SLD sơ bộ hoặc yêu cầu tủ điện để HAILAM E&C tư vấn phạm vi phù hợp.', en: 'Share your load list, preliminary SLD or panel scope to discuss a suitable engineering proposal.' },
    primaryCta: { vi: 'Yêu cầu báo giá điện', en: 'Request an Electrical Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
