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
    vi: 'Lập trình và nâng cấp PLC/HMI/SCADA, đánh giá hệ hiện hữu, tích hợp và thay thế thiết bị, truyền thông công nghiệp và hỗ trợ FAT/SAT.',
    en: 'PLC/HMI/SCADA engineering and upgrades, existing system assessment, device integration and replacement, industrial comms and FAT/SAT support.',
  },
  rfqOptionValue: 'PLC / SCADA Programming',
  relatedServiceSlugs: [
    'instrumentation-control',
    'commissioning-troubleshooting',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Tự động hóa công nghiệp, nâng cấp PLC, HMI & SCADA | Hải Lam E&C',
      en: 'Industrial Automation & PLC, HMI, SCADA Upgrades | Hải Lam E&C',
    },
    description: {
      vi: 'Dịch vụ tự động hóa công nghiệp: lập trình và nâng cấp PLC/HMI/SCADA, đánh giá hệ thống hiện hữu, tích hợp và thay thế thiết bị, truyền thông Modbus/PROFINET/EtherNet/IP/OPC UA và hỗ trợ FAT/SAT.',
      en: 'Industrial automation engineering: PLC/HMI/SCADA programming and upgrades, existing system assessments, device integration and replacement, Modbus/PROFINET/EtherNet/IP/OPC UA networking and FAT/SAT support.',
    },
    serviceType: {
      vi: 'Tự động hóa công nghiệp, lập trình và nâng cấp PLC, HMI và SCADA',
      en: 'Industrial Automation, PLC, HMI and SCADA Engineering and Upgrades',
    },
  },
  breadcrumbLabel: {
    vi: 'Tự động hóa công nghiệp',
    en: 'Industrial Automation',
  },
  hero: {
    eyebrow: {
      vi: 'TỰ ĐỘNG HÓA CÔNG NGHIỆP · PLC / HMI / SCADA',
      en: 'INDUSTRIAL AUTOMATION · PLC / HMI / SCADA',
    },
    h1: {
      vi: 'Tự động hóa công nghiệp, tích hợp & nâng cấp PLC, HMI, SCADA',
      en: 'Industrial Automation, Device Integration & PLC, HMI, SCADA Upgrades',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ lập trình và nâng cấp PLC/HMI/SCADA, đánh giá hệ điều khiển hiện hữu, tích hợp và thay thế thiết bị qua giao thức công nghiệp mở, cùng hồ sơ kiểm thử FAT/SAT rõ ràng để giảm rủi ro dừng máy.',
      en: 'Hải Lam E&C delivers PLC/HMI/SCADA engineering and upgrades, existing control system assessments, multi-vendor device integration and replacement over open industrial protocols, and structured FAT/SAT verification to manage downtime risk.',
    },
    primaryCta: {
      vi: 'Yêu cầu báo giá Automation',
      en: 'Request Automation Quote',
    },
    secondaryCta: {
      vi: 'Xem hồ sơ bàn giao',
      en: 'View Deliverables',
    },
    diagramCaption: {
      vi: 'Sơ đồ kiến trúc tự động hóa minh họa từ thiết bị trường đến PLC, HMI, SCADA và Historian.',
      en: 'Illustrative automation architecture from field instruments through PLC, HMI, SCADA and Historian.',
    },
    audienceNote: {
      vi: 'Hỗ trợ nhà máy sản xuất, OEM, đơn vị tích hợp hệ thống và dự án nâng cấp dây chuyền điều khiển trên nhiều nền tảng PLC/SCADA thông dụng theo chuẩn giao tiếp mở.',
      en: 'Supporting industrial plants, OEMs, system integrators and control modernization projects across common PLC/SCADA platforms using open communication standards.',
    },
  },
  capabilities: {
    heading: {
      vi: 'Phạm vi 5 gói công việc Tự động hóa công nghiệp',
      en: 'Five Industrial Automation Work Packages',
    },
    intro: {
      vi: 'Gồm 5 gói công việc thương mại chính (IA-01 đến IA-05) cùng 3 mục tham chiếu kỹ thuật về giao tiếp, dữ liệu và ranh giới triển khai.',
      en: 'Five core commercial work packages (IA-01 through IA-05) complemented by three supporting reference scopes covering protocols, Historian data and delivery boundaries.',
    },
    items: [
      {
        number: 'IA-01',
        title: { vi: 'Lập trình PLC / HMI / SCADA', en: 'PLC / HMI / SCADA Engineering' },
        items: {
          vi: [
            'Soạn thảo Control Narrative, FDS và ma trận Cause & Effect trước khi viết mã',
            'Lập trình logic điều khiển trình tự, chế độ Auto/Manual, liên động và PID scaling',
            'Thiết kế màn hình HMI/SCADA, faceplate thiết bị nhất quán và phân cấp cảnh báo',
            'Phạm vi tách rõ kỹ thuật phần mềm điều khiển và gia công phần cứng tủ điện',
          ],
          en: [
            'Control Narrative, FDS and Cause & Effect Matrix prior to coding',
            'Structured sequence logic, Auto/Manual modes, interlocks and PID scaling',
            'Operator-focused HMI/SCADA screens, consistent faceplates and alarm hierarchy',
            'Clear split between control software engineering and physical panel fabrication',
          ],
        },
      },
      {
        number: 'IA-02',
        title: { vi: 'Đánh giá hệ thống hiện hữu', en: 'Existing System Assessment' },
        items: {
          vi: [
            'Rà soát hiện trạng kiến trúc tủ điều khiển, cấu hình I/O và nền tảng PLC/HMI đang chạy',
            'Đối chiếu sơ đồ đấu dây, Register Map và hồ sơ phần mềm hiện có của nhà máy',
            'Nhận diện điểm nghẽn, thiết bị lỗi thời và đề xuất lộ trình nâng cấp từng bước',
            'Không bẻ khóa mật khẩu PLC trái phép; khảo sát theo lịch tiếp cận an toàn',
          ],
          en: [
            'Audit existing cabinet architecture, I/O allocation and legacy PLC/HMI platforms',
            'Cross-check wiring drawings, register maps and available plant software backups',
            'Identify obsolescence risks and propose phased upgrade options',
            'No unauthorized PLC password bypassing; site access follows plant safety rules',
          ],
        },
      },
      {
        number: 'IA-03',
        title: { vi: 'Tích hợp & thay thế thiết bị', en: 'Device Integration & Replacement' },
        items: {
          vi: [
            'Tích hợp và thay thế biến tần (VFD), Remote I/O, đồng hồ năng lượng và thiết bị đo',
            'Lập Communication Register Map chi tiết kèm kiểu dữ liệu, hệ số quy đổi và byte-order',
            'Kiểm tra tương thích tín hiệu 4–20 mA, xung và truyền thông khi thay thiết bị tương đương',
            'Thêm logic giám sát trạng thái thiết bị, lỗi truyền thông và ghi chú dự phòng module',
          ],
          en: [
            'Integrate and replace VFDs, Remote I/O, power meters and smart field devices',
            'Documented Communication Register Maps covering data types, scaling and byte order',
            'Signal compatibility checks (4–20 mA, discrete, comms) for drop-in replacements',
            'Device health feedback, comms-loss diagnostics and spare-channel planning',
          ],
        },
      },
      {
        number: 'IA-04',
        title: { vi: 'Nâng cấp hệ thống điều khiển', en: 'Control System Upgrade' },
        items: {
          vi: [
            'Lập kế hoạch chuyển đổi PLC/HMI/SCADA đời cũ sang nền tảng mới theo yêu cầu dự án',
            'Ánh xạ quy đổi địa chỉ I/O, Tag Database và cấu trúc logic tương đương',
            'Xây dựng kịch bản cutover và phương án quay lui nhằm giảm thời gian dừng máy',
            'Cập nhật đồng bộ bản vẽ mạng, tài liệu vận hành và hồ sơ as-built sau nâng cấp',
          ],
          en: [
            'Structured migration planning for legacy PLC/HMI/SCADA upgrades',
            'Complete I/O address mapping, tag database conversion and logic equivalence review',
            'Cutover checklists and rollback steps designed to minimize unplanned downtime',
            'Updated network drawings, operating notes and as-built functional records',
          ],
        },
      },
      {
        number: 'IA-05',
        title: { vi: 'Hỗ trợ nghiệm thu FAT / SAT', en: 'FAT / SAT Support' },
        items: {
          vi: [
            'Biên soạn kịch bản kiểm thử mô phỏng trước xuất xưởng (FAT) bám sát FDS',
            'Kiểm chứng liên động an toàn, trình tự vận hành, cảnh báo và lỗi mất kết nối',
            'Phối hợp chạy thử hiện trường (SAT) đối chiếu tín hiệu thực tế và danh mục punch list',
            'Thiết bị tải thử và máy móc công nghệ do nhà cung cấp hoặc chủ đầu tư chuẩn bị',
          ],
          en: [
            'FDS-aligned Factory Acceptance Test (FAT) scripts and simulation checklists',
            'Verification of interlocks, sequences, alarms and comms-fail behavior',
            'Site Acceptance Test (SAT) coordination with live signals and punch-list tracking',
            'Test loads and mechanical equipment provided by supplier or site owner',
          ],
        },
      },
      {
        number: 'REF-1',
        title: { vi: 'Truyền thông công nghiệp mở', en: 'Open Industrial Protocols' },
        items: {
          vi: [
            'Hỗ trợ Modbus RTU/TCP, PROFINET, PROFIBUS DP/PA, EtherNet/IP và OPC UA',
            'Lập sơ đồ kiến trúc mạng (Network Architecture), IP plan và port schedule',
            'Phối hợp giao diện trao đổi dữ liệu với hệ DCS hoặc PLC hiện hữu khác hãng',
            'Lựa chọn thiết bị chuyển đổi giao thức (gateway) trung lập hãng theo yêu cầu',
          ],
          en: [
            'Modbus RTU/TCP, PROFINET, PROFIBUS DP/PA, EtherNet/IP and OPC UA support',
            'Network Architecture diagrams, IP addressing plans and managed switch port schedules',
            'Data interface mapping with existing DCS or third-party PLC controllers',
            'Vendor-neutral protocol gateway selection aligned with project requirements',
          ],
        },
      },
      {
        number: 'REF-2',
        title: { vi: 'Historian, Trend & báo cáo', en: 'Historian, Trends & Reporting' },
        items: {
          vi: [
            'Cấu hình ghi nhận xu hướng (Trend) và lịch sử thông số trọng yếu với deadband hợp lý',
            'Lưu trữ nhật ký cảnh báo và thao tác vận hành để phục vụ truy xuất sự cố',
            'Thiết lập báo cáo ca/ngày/tháng dạng bảng hoặc CSV cho bộ phận sản xuất',
            'Chuẩn hóa cấu trúc tag sẵn sàng tích hợp lên hệ quản trị cấp trên khi cần',
          ],
          en: [
            'Process trend and Historian archiving with practical scan rates and deadbands',
            'Alarm history and operator event logs supporting post-upset review',
            'Structured shift, daily and monthly tabular or CSV operational reports',
            'Clean tag naming ready for future upper-level system integration',
          ],
        },
      },
      {
        number: 'REF-3',
        title: { vi: 'Ranh giới nền tảng & phần cứng', en: 'Platform & Hardware Boundaries' },
        items: {
          vi: [
            'Giữ vị thế trung lập nền tảng — không cam kết đại lý độc quyền cho một hãng cố định',
            'Tập trung kỹ thuật điều khiển, tích hợp truyền thông, tài liệu và kiểm thử',
            'Gia công, lắp ráp tủ điện và cung ứng thiết bị phần cứng được báo giá tách bạch nếu có',
            'Không thay thế đánh giá chứng nhận an toàn chức năng chuyên ngành (SIS/HAZOP)',
          ],
          en: [
            'Platform-agnostic engineering — no exclusive vendor lock-in or unverified partnerships',
            'Focused on control software, communications integration, docs and verification',
            'Panel fabrication and hardware supply are quoted separately where applicable',
            'Does not replace specialized functional-safety certification studies (SIS/HAZOP)',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Giao thức truyền thông & nhóm kỹ thuật hỗ trợ',
      en: 'Supported Protocols & Automation Scope',
    },
    intro: {
      vi: 'Triển khai trung lập nền tảng giữa thiết bị trường, bộ điều khiển PLC, biến tần và hệ SCADA/Historian theo chuẩn giao tiếp công nghiệp mở.',
      en: 'Platform-agnostic data exchange across field devices, PLCs, drives and supervisory SCADA/Historian platforms using open industrial standards.',
    },
    groups: [
      {
        title: { vi: 'Mạng Ethernet công nghiệp', en: 'Industrial Ethernet' },
        items: {
          vi: ['PROFINET', 'EtherNet/IP', 'Modbus TCP', 'Industrial Ethernet (Managed Switch & VLAN)'],
          en: ['PROFINET', 'EtherNet/IP', 'Modbus TCP', 'Industrial Ethernet (Managed switches & VLAN)'],
        },
      },
      {
        title: { vi: 'Fieldbus nối tiếp & thiết bị trường', en: 'Serial & Fieldbus Protocols' },
        items: {
          vi: ['Modbus RTU (RS-485)', 'PROFIBUS DP / PA', 'Kết nối Remote I/O, VFD và bộ chuyển đổi giao thức'],
          en: ['Modbus RTU (RS-485)', 'PROFIBUS DP / PA', 'Remote I/O stations, VFDs and protocol gateways'],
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
    note: {
      vi: 'Hải Lam E&C giữ vị thế trung lập nền tảng: không nêu cam kết đối tác hãng khi chưa xác nhận theo hợp đồng. Phạm vi phần mềm điều khiển được tách bạch với gia công cơ khí – lắp ráp tủ điện.',
      en: 'Hải Lam E&C remains platform-agnostic with no unverified vendor-partner claims. Control software engineering is separated cleanly from physical panel fabrication scope.',
    },
  },
  deliverables: {
    heading: {
      vi: 'Danh mục hồ sơ bàn giao tự động hóa',
      en: 'Automation Engineering Deliverables',
    },
    intro: {
      vi: 'Bộ 13 hồ sơ từ đánh giá hiện trạng đến FAT/SAT giúp đội ngũ vận hành và bảo trì nắm rõ hệ thống sau bàn giao.',
      en: 'Thirteen structured deliverables from existing system assessment through FAT/SAT handover so plant teams can operate and maintain software confidently.',
    },
    formatNote: {
      vi: 'Định dạng tài liệu (XLSX, CSV, PDF, DOCX, DWG) và mã nguồn PLC/HMI/SCADA được bàn giao theo thỏa thuận từng dự án.',
      en: 'Document formats (XLSX, CSV, PDF, DOCX, DWG) and control project source files are confirmed in the agreed project scope.',
    },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Existing System Assessment Report', en: 'Existing System Assessment Report' }, input: { vi: 'Hiện trạng tủ PLC/HMI, bản vẽ cũ, danh sách lỗi', en: 'Legacy panel status, drawings, fault list' }, output: { vi: 'Báo cáo đánh giá hiện trạng, rủi ro lỗi thời và lộ trình nâng cấp', en: 'As-is audit, obsolescence notes and phased upgrade roadmap' }, format: 'PDF / DOCX' },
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
      vi: 'Dữ liệu minh họa — chỉ dùng để tham khảo cấu trúc hồ sơ kỹ thuật, không phản ánh dự án khách hàng cụ thể.',
      en: 'Illustrative sample data — for engineering documentation preview only, not an actual client project.',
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
  insight: {
    eyebrow: { vi: 'CHECKLIST TRƯỚC BÁO GIÁ', en: 'PRE-QUOTE CHECKLIST' },
    heading: {
      vi: 'Cần chuẩn bị gì để báo giá lập trình & nâng cấp PLC/SCADA?',
      en: 'Pre-Quote Checklist for PLC, SCADA & Migration Projects',
    },
    intro: {
      vi: 'Xác định rõ hiện trạng hệ thống, số điểm I/O và yêu cầu giao tiếp thiết bị giúp Hải Lam E&C lập phạm vi công việc sát thực tế trước khi nâng cấp hoặc thay thế.',
      en: 'Clarifying system status, I/O counts and device communication requirements enables Hải Lam E&C to scope upgrade and integration packages accurately.',
    },
    points: {
      vi: [
        'Phân loại dự án: lập trình mới (IA-01), đánh giá hệ cũ (IA-02), tích hợp/thay thế thiết bị (IA-03) hay nâng cấp chuyển đổi PLC/HMI/SCADA (IA-04).',
        'Số điểm I/O dự kiến, danh sách thiết bị giao tiếp (VFD, đồng hồ, Remote I/O) kèm tài liệu thanh ghi của nhà sản xuất.',
        'Hiện trạng mã nguồn/backup chương trình cũ (nếu nâng cấp) và khung thời gian dừng máy dự kiến để lập kế hoạch cutover.',
        'Yêu cầu tài liệu FDS, Alarm List, Historian và phạm vi nghiệm thu FAT/SAT (IA-05).',
      ],
      en: [
        'Define engagement type: new build (IA-01), legacy assessment (IA-02), device integration/replacement (IA-03) or PLC/HMI/SCADA upgrade (IA-04).',
        'Estimated I/O count and third-party device list (VFDs, meters, Remote I/O) with OEM register manuals.',
        'Availability of existing backups/source files (for upgrades) and allowable shutdown window for cutover planning.',
        'Required FDS, Alarm List, Historian trends and FAT/SAT witness scope (IA-05).',
      ],
    },
    note: {
      vi: 'Lưu ý: Không gửi tệp mã nguồn chứa mật khẩu hoặc tài liệu mật qua biểu mẫu liên hệ công khai. Mọi đánh giá chương trình cũ được thực hiện hợp pháp trên bản sao lưu do chủ đầu tư cung cấp.',
      en: 'Note: Do not upload password-protected source files or confidential drawings through the public contact form. Legacy reviews use authorized backups provided by the client.',
    },
    ctaLabel: {
      vi: 'Đánh giá hệ thống hiện hữu',
      en: 'Assess Existing System',
    },
    ctaIntent: 'consultation',
  },
  customerInputs: {
    heading: { vi: 'Thông tin đầu vào cần chuẩn bị', en: 'Required Customer Inputs' },
    intro: {
      vi: 'Những dữ liệu nền giúp chúng tôi đánh giá đúng khối lượng lập trình, tích hợp thiết bị, nâng cấp và kiểm thử.',
      en: 'Key inputs that help define programming, device integration, upgrade and testing scope accurately.',
    },
    items: {
      vi: [
        'Bản vẽ P&ID và mô tả nguyên lý vận hành (Control Philosophy)',
        'Danh sách thiết bị, số điểm I/O ước tính và nền tảng PLC/HMI/SCADA dự kiến',
        'Sơ đồ mạng và tài liệu truyền thông của thiết bị bên thứ 3 (VFD, đồng hồ đo, Remote I/O, thiết bị thay thế)',
        'Yêu cầu báo cáo, lưu trữ Historian và phân quyền người dùng',
        'Tình trạng mã nguồn/backup PLC cũ và thời gian dừng máy cho phép (nếu là dự án nâng cấp)',
        'Tiến độ dự kiến cho FAT, giao hàng và SAT hiện trường',
      ],
      en: [
        'P&ID drawings and process operating philosophy',
        'Equipment list, estimated I/O count and target PLC/HMI/SCADA platform',
        'Network layout and OEM communication manuals for third-party or replacement devices (VFDs, meters, Remote I/O)',
        'Reporting, Historian retention and user-access requirements',
        'Existing backup/source status and allowable shutdown window (for upgrades or replacements)',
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
      vi: 'Sáu giai đoạn kiểm soát chất lượng từ đánh giá hiện trạng và FDS đến nghiệm thu FAT/SAT.',
      en: 'Six controlled stages from assessment and functional specification through FAT/SAT verification.',
    },
    steps: [
      { number: '01', title: { vi: 'Khảo sát hiện trạng & FDS', en: 'Assessment & FDS' }, description: { vi: 'Đánh giá hệ cũ (nếu có), thống nhất logic, I/O List và kiến trúc mạng.', en: 'Assess legacy setup, align control philosophy, I/O list and topology.' } },
      { number: '02', title: { vi: 'Chuẩn hóa Tag Database', en: 'Tag Database Setup' }, description: { vi: 'Thiết lập quy ước đặt tên tag, cảnh báo và register map thiết bị.', en: 'Define naming standards, alarms and device register maps.' } },
      { number: '03', title: { vi: 'Phát triển PLC & truyền thông', en: 'PLC & Comms Coding' }, description: { vi: 'Xây dựng hàm chuẩn, logic trình tự, liên động và kết nối VFD/IO.', en: 'Develop structured blocks, sequences, interlocks and comms.' } },
      { number: '04', title: { vi: 'Thiết kế HMI / SCADA', en: 'HMI / SCADA Build' }, description: { vi: 'Xây dựng màn hình vận hành, faceplate, cảnh báo và báo cáo.', en: 'Build operator screens, faceplates, alarms and reports.' } },
      { number: '05', title: { vi: 'Mô phỏng & kiểm thử FAT', en: 'Simulation & FAT' }, description: { vi: 'Kiểm tra giả lập tín hiệu, liên động và danh mục cảnh báo.', en: 'Verify simulated signals, interlocks and alarm behavior.' } },
      { number: '06', title: { vi: 'Hỗ trợ SAT & bàn giao', en: 'SAT & Handover' }, description: { vi: 'Phối hợp cutover/chạy thử thực tế và hoàn thiện hồ sơ as-built.', en: 'Support cutover/site verification and issue updated documentation.' } },
    ],
  },
  challenges: {
    heading: { vi: 'Thách thức phổ biến trong dự án tự động hóa', en: 'Common Automation Challenges' },
    intro: {
      vi: 'Giảm rủi ro tích hợp giữa thiết bị hiện hữu khác hãng và bảo đảm dễ bảo trì dài hạn.',
      en: 'Minimizing multi-vendor integration risks across existing equipment and ensuring long-term software maintainability.',
    },
    items: [
      { title: { vi: 'Sai khác thanh ghi khi tích hợp thiết bị', en: 'Register & Byte-Order Mismatches' }, description: { vi: 'Đọc sai offset (0-based/1-based) hoặc thứ tự word của số thực 32-bit khi ghép VFD, đồng hồ hoặc thiết bị phân tích.', en: 'Misaligned 0-based/1-based offsets or swapped 32-bit float word order when integrating VFDs, meters or analyzers.' } },
      { title: { vi: 'Tràn cảnh báo (Alarm flooding)', en: 'Alarm Flooding on Trips' }, description: { vi: 'Thiếu phân cấp ưu tiên và lọc cảnh báo kéo theo làm người vận hành khó nhận diện lỗi gốc.', en: 'Unprioritized cascading alarms obscure the initiating fault during process upsets.' } },
      { title: { vi: 'Hệ cũ thiếu tài liệu khi nâng cấp', en: 'Undocumented Legacy Systems' }, description: { vi: 'Thiếu mã nguồn mới nhất, comment logic, Control Narrative hoặc sơ đồ mạng làm tăng rủi ro dừng máy khi nâng cấp.', en: 'Missing source backups, logic comments, control narratives or updated network diagrams elevate upgrade downtime risk.' } },
    ],
  },
  industries: {
    heading: { vi: 'Ngành công nghiệp ứng dụng', en: 'Application Industries' },
    intro: {
      vi: 'Giải pháp PLC, HMI và SCADA phù hợp cho nhiều dây chuyền công nghiệp, trạm phụ trợ và dự án nâng cấp.',
      en: 'PLC, HMI and SCADA solutions suited to diverse industrial processes, utilities and modernization projects.',
    },
    items: {
      vi: ['Trạm xử lý nước sạch & nước thải', 'Hệ thống bơm, quạt và chiller công nghiệp', 'Dây chuyền đóng gói & chế biến thực phẩm', 'Hệ thống phối trộn hóa chất / nguyên liệu', 'Lò hơi công nghiệp & quản lý năng lượng', 'Trạm quan trắc môi trường tự động', 'Băng tải & vận chuyển vật liệu rời', 'Dự án nâng cấp PLC/SCADA hiện hữu'],
      en: ['Water & wastewater treatment plants', 'Industrial pumping, fans and chillers', 'Packaging & food processing lines', 'Batching and material mixing systems', 'Boilers & plant energy monitoring', 'Environmental monitoring stations', 'Conveyors & bulk handling systems', 'Legacy PLC/SCADA migration projects'],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hợp tác', en: 'Engagement Options' },
    intro: {
      vi: 'Phân gói rõ ràng theo từng nhóm nhu cầu từ lập trình mới, tích hợp thiết bị đến nâng cấp hệ hiện hữu và FAT/SAT.',
      en: 'Structured options mapped directly to IA-01 through IA-05 covering new builds, upgrades, device integration and FAT/SAT.',
    },
    disclaimer: { vi: 'Phạm vi bàn giao và điều khoản thương mại được xác nhận cụ thể theo từng báo giá.', en: 'Deliverables and commercial terms are confirmed per individual quotation.' },
    options: [
      { code: 'A', title: { vi: 'Gói lập trình & hồ sơ tự động hóa (IA-01, IA-03)', en: 'Fixed-Scope Automation Package (IA-01, IA-03)' }, description: { vi: 'Triển khai trọn gói PLC/HMI/SCADA theo FDS, I/O List và tích hợp thiết bị truyền thông đã thống nhất.', en: 'Full PLC/HMI/SCADA implementation and device integration against an agreed FDS and I/O List.' }, fit: { vi: 'Phù hợp cho dự án mới có yêu cầu rõ ràng.', en: 'Best for new projects with defined requirements.' } },
      { code: 'B', title: { vi: 'Đánh giá hệ cũ & nâng cấp/cutover (IA-02, IA-04)', en: 'Legacy Assessment & Upgrade Plan (IA-02, IA-04)' }, description: { vi: 'Phân tích chương trình cũ, lập bản đồ quy đổi I/O/tag và hồ sơ chuyển đổi giảm rủi ro dừng máy.', en: 'Review existing systems, map I/O and tags, and prepare phased cutover documentation.' }, fit: { vi: 'Phù hợp trước các đợt bảo dưỡng lớn hoặc thay thế thiết bị lỗi thời.', en: 'Ideal prior to planned shutdowns or legacy migrations.' } },
      { code: 'C', title: { vi: 'Tích hợp truyền thông & FAT/SAT (IA-03, IA-05)', en: 'Integration & FAT/SAT Support (IA-03, IA-05)' }, description: { vi: 'Lập Register Map, kiểm thử tích hợp thiết bị bên thứ 3 và biên soạn/hỗ trợ nghiệm thu FAT/SAT.', en: 'Register mapping, third-party device integration and FAT/SAT script execution support.' }, fit: { vi: 'Phù hợp cho đơn vị tích hợp, OEM và xưởng lắp tủ.', en: 'Ideal for integrators, OEMs and panel builders.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Định hướng kỹ thuật của Hải Lam E&C', en: 'Engineering Discipline' },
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
    intro: { vi: 'Các thông tin thường được quan tâm khi lập phạm vi dự án lập trình, tích hợp thiết bị và nâng cấp hệ thống điều khiển.', en: 'Common questions when scoping PLC/HMI/SCADA programming, device integration and modernization projects.' },
    items: [
      { question: { vi: 'Cần gửi tài liệu gì để nhận báo giá lập trình hoặc nâng cấp PLC/SCADA?', en: 'What documents are needed for a PLC/SCADA or upgrade quote?' }, answer: { vi: 'Tối thiểu gồm P&ID hoặc danh sách thiết bị, số điểm I/O dự kiến, mô tả quy trình vận hành cơ bản, nền tảng PLC/HMI/SCADA mong muốn và bản sao lưu hiện có nếu là dự án nâng cấp.', en: 'Helpful inputs include P&IDs or equipment lists, approximate I/O count, basic operating philosophy, target PLC/HMI/SCADA platform and existing backups for upgrade projects.' } },
      { question: { vi: 'Hải Lam E&C có lập FDS trước khi bắt đầu lập trình không?', en: 'Does Hải Lam E&C prepare an FDS before coding starts?' }, answer: { vi: 'Có. Với các dự án trọn gói, FDS giúp hai bên thống nhất logic, liên động, cảnh báo và màn hình trước khi viết mã để giảm tối đa thay đổi về sau.', en: 'Yes. For fixed-scope projects, an FDS aligns control logic, interlocks, alarms and HMI screens before implementation to minimize late rework.' } },
      { question: { vi: 'Có thể tích hợp và thay thế thiết bị (VFD, đồng hồ, Remote I/O) qua Modbus/PROFINET không?', en: 'Can VFDs, meters and replacement devices be integrated over Modbus or PROFINET?' }, answer: { vi: 'Có. Chúng tôi đối chiếu tài liệu thanh ghi của nhà sản xuất, lập Communication Register Map rõ ràng, cấu hình trao đổi dữ liệu và thêm logic phát hiện mất kết nối truyền thông.', en: 'Yes. We review OEM register manuals, document register maps, configure cyclic/acyclic exchanges and include communication-loss monitoring.' } },
      { question: { vi: 'Sự khác biệt giữa FAT và SAT là gì?', en: 'What is the difference between FAT and SAT?' }, answer: { vi: 'FAT được thực hiện bằng mô phỏng/thiết bị thử trước khi bàn giao ra công trường để phát hiện lỗi logic sớm. SAT diễn ra tại nhà máy sau lắp đặt với tín hiệu và thiết bị thực tế.', en: 'FAT validates logic using simulation or test rigs prior to shipment. SAT takes place on-site after installation against real field signals and equipment.' } },
      { question: { vi: 'Có thể nâng cấp từng phần hệ thống PLC cũ mà không thay toàn bộ SCADA không?', en: 'Can legacy PLCs be upgraded without replacing the whole SCADA?' }, answer: { vi: 'Tùy thuộc giao thức và khả năng hỗ trợ của SCADA hiện hữu. Bước đánh giá hệ thống (IA-02) sẽ kiểm tra khả năng dùng driver/OPC UA hoặc gateway chuyển đổi phù hợp.', en: 'That depends on existing SCADA drivers and protocols. An existing system assessment (IA-02) evaluates compatibility via native drivers, OPC UA or protocol gateways.' } },
      { question: { vi: 'Dịch vụ có bao gồm gia công tủ điện hay chỉ phần mềm điều khiển?', en: 'Does this scope include panel fabrication or control software engineering?' }, answer: { vi: 'Gói tự động hóa tập trung vào kỹ thuật điều khiển, tích hợp truyền thông, tài liệu và hỗ trợ FAT/SAT. Phần gia công lắp ráp tủ điện hoặc cung ứng phần cứng được tách riêng theo báo giá cụ thể nếu có nhu cầu.', en: 'This service focuses on control software, communications integration, documentation and FAT/SAT support. Panel fabrication and hardware supply are quoted separately when required.' } },
      { question: { vi: 'Hải Lam E&C có hỗ trợ bẻ khóa mật khẩu PLC cũ khi mất mã nguồn không?', en: 'Do you bypass passwords on locked legacy PLCs?' }, answer: { vi: 'Không. Chúng tôi không thực hiện bẻ khóa hoặc vượt mật khẩu trái phép. Khi thiếu mã nguồn, phương án an toàn là đánh giá hiện trạng I/O và viết lại Control Narrative/logic từ đầu theo xác nhận vận hành của nhà máy.', en: 'No. We never bypass PLC passwords without authorization. When source code is unavailable, the safe approach is auditing I/O and rebuilding the Control Narrative and logic with plant sign-off.' } },
      { question: { vi: 'Tài liệu bàn giao có hỗ trợ tiếng Anh cho đối tác quốc tế không?', en: 'Can documentation be delivered in English?' }, answer: { vi: 'Có. Tag Database, FDS, Register Map, báo cáo đánh giá, kịch bản FAT/SAT và ghi chú HMI có thể thực hiện bằng tiếng Anh, tiếng Việt hoặc song ngữ.', en: 'Yes. Tag databases, FDS documents, register maps, assessment reports, FAT/SAT scripts and HMI labels can be prepared in English, Vietnamese or bilingual formats.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Trao đổi dự án PLC, HMI, SCADA & nâng cấp', en: 'Discuss Your PLC, HMI, SCADA & Upgrade Project' },
    description: { vi: 'Gửi quy mô I/O, danh sách thiết bị cần tích hợp hoặc hiện trạng hệ thống cũ để Hải Lam E&C tư vấn phương án phù hợp.', en: 'Share your I/O count, device list or legacy system status to request an engineering proposal.' },
    primaryCta: { vi: 'Yêu cầu báo giá Automation', en: 'Request Automation Quote' },
    secondaryCta: { vi: 'Đánh giá hệ thống', en: 'Request Consultation' },
  },
};
