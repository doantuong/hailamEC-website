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
    vi: 'Đánh giá trạm CEMS & WQMS, lựa chọn và thay thế thiết bị tương thích, cấu hình Data Logger, truyền dữ liệu, nâng cấp và bảo trì định kỳ.',
    en: 'CEMS & WQMS assessment, compatible equipment replacement, Data Logger and transmission integration, upgrades and periodic maintenance.',
  },
  rfqOptionValue: 'Environmental Monitoring (CEMS/WQMS)',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'commissioning-troubleshooting',
  ],
  seo: {
    title: {
      vi: 'Quan trắc môi trường CEMS & WQMS, Data Logger & bảo trì | Hải Lam E&C',
      en: 'CEMS & WQMS Integration, Data Logger & Maintenance | Hải Lam E&C',
    },
    description: {
      vi: 'Dịch vụ kỹ thuật trạm quan trắc CEMS & WQMS: đánh giá hiện trạng, tích hợp và thay thế thiết bị tương thích, cấu hình Data Logger, truyền dữ liệu, nâng cấp trạm và bảo trì định kỳ.',
      en: 'CEMS and WQMS technical services: station assessment, compatible equipment selection and replacement, Data Logger configuration, data transmission, station upgrades and periodic maintenance.',
    },
    serviceType: {
      vi: 'Kỹ thuật hệ thống quan trắc môi trường tự động CEMS và WQMS',
      en: 'Continuous Environmental Monitoring Systems (CEMS and WQMS) Engineering',
    },
  },
  breadcrumbLabel: {
    vi: 'Quan trắc môi trường',
    en: 'Environmental Monitoring',
  },
  hero: {
    eyebrow: { vi: 'QUAN TRẮC MÔI TRƯỜNG · CEMS & WQMS', en: 'ENVIRONMENTAL MONITORING · CEMS & WQMS' },
    h1: {
      vi: 'Hệ thống quan trắc môi trường tự động CEMS & WQMS',
      en: 'Continuous Environmental Monitoring Systems (CEMS & WQMS)',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ kỹ thuật cho trạm khí thải (CEMS) và nước thải (WQMS): đánh giá hiện trạng, tích hợp và thay thế thiết bị tương thích, cấu hình Data Logger, truyền dữ liệu, nâng cấp trạm và bảo trì định kỳ.',
      en: 'Hải Lam E&C provides technical engineering for emission (CEMS) and water quality (WQMS) stations: system assessment, compatible equipment replacement, Data Logger setup, data transmission, upgrades and periodic maintenance.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá CEMS/WQMS', en: 'Request CEMS/WQMS Quote' },
    secondaryCta: { vi: 'Xem hồ sơ bàn giao', en: 'View Deliverables' },
    diagramCaption: {
      vi: 'Sơ đồ kiến trúc CEMS & WQMS minh họa. Danh mục thông số và phương thức truyền dữ liệu phụ thuộc giấy phép và yêu cầu thực tế của từng dự án.',
      en: 'Illustrative CEMS & WQMS architecture. Parameter lists and transmission methods depend on site permits and project-specific requirements.',
    },
    audienceNote: {
      vi: 'Phù hợp cho nhà máy công nghiệp, khu công nghiệp, trạm xử lý nước thải và đơn vị cần cấu hình Data Logger, truyền dữ liệu, nâng cấp hoặc bảo trì định kỳ trạm quan trắc.',
      en: 'Suited for industrial plants, industrial parks, wastewater facilities and operators requiring Data Logger setup, transmission integration, upgrades or periodic station maintenance.',
    },
  },
  capabilities: {
    heading: { vi: 'Phạm vi 5 gói công việc CEMS & WQMS', en: 'Five CEMS & WQMS Work Packages' },
    intro: {
      vi: 'Gồm 5 gói công việc thương mại chính (EM-01 đến EM-05) cùng 3 mục tham chiếu kỹ thuật về SCADA nội bộ, đào tạo và ranh giới pháp lý.',
      en: 'Five core commercial work packages (EM-01 through EM-05) complemented by three supporting reference scopes covering local dashboards, operator training and legal boundaries.',
    },
    items: [
      {
        number: 'EM-01',
        title: { vi: 'Đánh giá hiện trạng CEMS / WQMS', en: 'CEMS / WQMS System Assessment' },
        items: {
          vi: [
            'Rà soát kiến trúc tủ trạm, tín hiệu analog 4–20 mA, RS-485/Modbus và nguồn cấp',
            'Đối chiếu số liệu hiển thị giữa thiết bị phân tích, Data Logger và SCADA nội bộ',
            'Kiểm kê tình trạng bộ nhớ đệm, đường truyền dữ liệu và hồ sơ đấu nối hiện hữu',
            'Phục vụ kỹ thuật vận hành nội bộ — không cấp giấy chứng nhận hợp chuẩn pháp lý',
          ],
          en: [
            'Audit station cabinet layout, 4–20 mA loops, RS-485/Modbus links and power backup',
            'Cross-check live readouts across analyzers, Data Logger and local SCADA',
            'Review local buffering status, transmission logs and existing wiring records',
            'Internal engineering audit only — does not issue statutory compliance certificates',
          ],
        },
      },
      {
        number: 'EM-02',
        title: { vi: 'Lựa chọn & thay thế thiết bị', en: 'Equipment Selection & Replacement' },
        items: {
          vi: [
            'Kiểm tra tương thích dải đo, nguồn cấp, tín hiệu 4–20 mA/Modbus và kích thước lắp đặt',
            'Chuẩn bị datasheet, sơ đồ đấu nối cập nhật khi thay thế đầu đo hoặc máy phân tích',
            'Tách rõ tư vấn kỹ thuật – tích hợp lắp đặt và việc cung ứng phần cứng (báo giá riêng)',
            'Thử nghiệm đối chứng/kiểm định pháp lý sau thay thế do đơn vị có thẩm quyền thực hiện',
          ],
          en: [
            'Verify range, power, 4–20 mA/Modbus interface and mechanical fit compatibility',
            'Update datasheets and wiring sketches when replacing probes or analyzers',
            'Separate engineering integration from hardware supply (quoted separately if requested)',
            'Statutory verification after replacement is coordinated with licensed testing bodies',
          ],
        },
      },
      {
        number: 'EM-03',
        title: { vi: 'Cấu hình Data Logger & truyền dữ liệu', en: 'Data Integration & Transmission' },
        items: {
          vi: [
            'Khai báo kênh analog 4–20 mA, RS-485/Modbus, đơn vị đo và hệ số quy đổi trên Data Logger',
            'Ánh xạ rõ cờ trạng thái thiết bị (Measuring / Calibrating / Fault) và bộ đệm mất mạng',
            'Thiết lập và kiểm tra truyền dữ liệu đến hệ thống tiếp nhận được ủy quyền theo đặc tả',
            'Lập Data Register Map và nhật ký kiểm tra truyền/phục hồi đường truyền rõ ràng',
          ],
          en: [
            'Configure 4–20 mA, RS-485/Modbus channels, units and scaling on Data Loggers',
            'Map device status flags (Measuring / Calibrating / Fault) and local outage buffers',
            'Configure and test links to authorized receiving systems per project interface specs',
            'Issue Data Register Maps and transmission/recovery verification logs',
          ],
        },
      },
      {
        number: 'EM-04',
        title: { vi: 'Nâng cấp hệ thống quan trắc', en: 'System Upgrade' },
        items: {
          vi: [
            'Thiết kế nâng cấp tủ trạm cũ, chuẩn hóa sơ đồ dây, nguồn dự phòng và chống nhiễu',
            'Thay thế và cấu hình Data Logger mới khi thiết bị cũ hết hỗ trợ hoặc thiếu bộ đệm',
            'Đồng bộ lại Monitoring Architecture, Panel Drawings, Cable Schedule và hồ sơ hoàn công',
            'Không tự đặt ngưỡng cảnh báo pháp lý ngoài tài liệu và giấy phép của nhà máy',
          ],
          en: [
            'Upgrade aging station cabinets, wiring layouts, backup power and signal conditioning',
            'Replace and configure modern Data Loggers when legacy units lack support or buffering',
            'Update Monitoring Architecture, Panel Drawings, Cable Schedules and as-built records',
            'No invented regulatory alarm thresholds outside client permits and official specs',
          ],
        },
      },
      {
        number: 'EM-05',
        title: { vi: 'Bảo trì định kỳ hệ thống quan trắc CEMS/WQMS', en: 'Periodic CEMS & WQMS Maintenance' },
        items: {
          vi: [
            'Kiểm tra tình trạng Analyzer, Sensor, nguồn điện, tủ điều khiển và UPS theo cấu hình trạm',
            'Kiểm tra tín hiệu 4–20 mA, Modbus, Data Logger và đường truyền dữ liệu về hệ thống tiếp nhận',
            'Đối chiếu dữ liệu hiển thị giữa thiết bị đo với Data Logger và kiểm tra hệ thống lấy mẫu, thiết bị phụ trợ',
            'Ghi nhận bất thường, lập hồ sơ sau bảo trì và đề xuất biện pháp khắc phục phù hợp',
          ],
          en: [
            'Check Analyzer, Sensor, power supply, control cabinet and UPS status per station setup',
            'Verify 4–20 mA, Modbus signals, Data Logger health and data transmission links',
            'Cross-check analyzer readings against Data Logger values and inspect sampling/auxiliary units',
            'Log anomalies, issue service records and recommend targeted corrective actions',
          ],
        },
      },
      {
        number: 'REF-1',
        title: { vi: 'Environmental SCADA & Dashboard', en: 'Environmental SCADA & Dashboards' },
        items: {
          vi: [
            'Giao diện hiển thị thông số thời gian thực tại trạm và phòng điều khiển nhà máy',
            'Biểu đồ xu hướng (Trend) và chỉ báo trạng thái đường truyền dữ liệu rõ ràng',
            'Cảnh báo nội bộ do đơn vị vận hành thiết lập để hỗ trợ theo dõi sớm',
            'Xuất báo cáo vận hành dạng bảng/CSV phục vụ lưu trữ và phân tích kỹ thuật',
          ],
          en: [
            'Local real-time parameter dashboards for station and control-room visibility',
            'Historical trend charts and clear transmission-link status indicators',
            'Internal operator-defined alert thresholds supporting early awareness',
            'Tabular/CSV operational exports for internal engineering tracking',
          ],
        },
      },
      {
        number: 'REF-2',
        title: { vi: 'Kiểm tra hiện trường & đào tạo', en: 'Onsite Checks & Operator Training' },
        items: {
          vi: [
            'Đối chiếu thực tế giữa thiết bị phân tích, Data Logger và dữ liệu hiển thị/truyền thử',
            'Hướng dẫn nhân sự vận hành đọc cờ trạng thái, kiểm tra lỗi đường truyền cơ bản',
            'Thực hành sử dụng checklist bảo trì định kỳ an toàn và ghi nhật ký sự cố tại trạm',
            'Bàn giao tài liệu hướng dẫn ngắn gọn, dễ tra cứu ngay tại tủ quan trắc',
          ],
          en: [
            'Onsite cross-checks across analyzers, Data Loggers and permitted test links',
            'Operator guidance on status flags and basic transmission-outage checks',
            'Safe use of routine maintenance checklists and station fault recordkeeping',
            'Concise quick-reference guides tailored for station technicians',
          ],
        },
      },
      {
        number: 'REF-3',
        title: { vi: 'Ranh giới dịch vụ & điều kiện thương mại', en: 'Scope & Commercial Boundaries' },
        items: {
          vi: [
            'Tập trung tích hợp kỹ thuật, Data Logger, truyền dữ liệu và bảo trì định kỳ theo phạm vi thỏa thuận',
            'Vật tư tiêu hao, phụ tùng thay thế và sửa chữa phát sinh được xác định riêng trong báo giá',
            'Hiệu chuẩn, kiểm định hoặc hoạt động có yêu cầu pháp lý được làm rõ theo quy định áp dụng',
            'Các thủ tục kiểm định và phê duyệt chính thức do đơn vị đủ thẩm quyền thực hiện',
          ],
          en: [
            'Focused on technical integration, Data Loggers, data links and scheduled maintenance per scope',
            'Consumables, replacement parts and additional repairs are quoted separately',
            'Calibration, verification and regulated activities follow applicable site requirements',
            'Statutory verification and approvals are handled by qualified, authorized organizations',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: { vi: 'Phân tách phạm vi kỹ thuật: CEMS và WQMS', en: 'Separate Technical Treatment: CEMS vs WQMS' },
    intro: {
      vi: 'Hai hệ thống có đặc thù lấy mẫu, môi trường lắp đặt và nhóm thông số riêng biệt. Danh sách thông số dưới đây chỉ mang tính tham khảo — không ngụ ý bắt buộc cho mọi nhà máy.',
      en: 'CEMS and WQMS require distinct sampling setups and analyzer types. Listed parameters are illustrative options — not universal mandatory requirements.',
    },
    layout: 'split',
    groups: [
      {
        title: { vi: 'CEMS — Quan trắc khí thải liên tục', en: 'CEMS — Continuous Emission Monitoring' },
        subtitle: { vi: 'Đánh giá, tích hợp, Data Logger & bảo trì định kỳ ống khói', en: 'Assessment, integration, Data Logger & periodic maintenance for stacks' },
        items: {
          vi: [
            'Thiết bị phân tích khí (Gas analyzers), cảm biến bụi và lưu lượng ống khói',
            'Hệ thống lấy mẫu và điều hòa mẫu (Sampling & Sample Conditioning)',
            'Thông số thường gặp: SO₂, NOₓ, CO, O₂, bụi, lưu lượng khí (tùy yêu cầu từng dự án)',
            'Tủ phân tích, bộ thu thập tín hiệu, Data Logger và đường truyền đồng bộ',
          ],
          en: [
            'Gas analyzers, dust monitors and stack-flow measurement devices',
            'Sampling lines and sample-conditioning subsystems',
            'Commonly monitored parameters: SO₂, NOₓ, CO, O₂, dust, flow (site-dependent)',
            'Analyzer cabinets, signal acquisition, synchronized Data Logger and data link',
          ],
        },
      },
      {
        title: { vi: 'WQMS — Quan trắc nước thải / chất lượng nước', en: 'WQMS — Water Quality Monitoring' },
        subtitle: { vi: 'Đánh giá, thay thế tương thích, truyền dữ liệu & bảo trì trạm nước', en: 'Assessment, compatible replacement, transmission & periodic maintenance' },
        items: {
          vi: [
            'Thiết bị phân tích nước, đầu đo chìm/tuyến ống và máy lấy mẫu tự động',
            'Hệ thống tủ quan trắc, nguồn dự phòng và thiết bị truyền thông công nghiệp',
            'Thông số thường gặp: pH, nhiệt độ, lưu lượng, độ dẫn điện, DO, COD, TSS, amoni (NH₄⁺)',
            'Kết nối giám sát nội bộ (SCADA/Dashboard), Data Logger và lưu trữ cục bộ',
          ],
          en: [
            'Water quality analyzers, inline/immersion probes and automatic samplers',
            'Monitoring enclosures, power backup and industrial comms hardware',
            'Commonly monitored parameters: pH, temperature, flow, conductivity, DO, COD, TSS, ammonium',
            'Local SCADA/dashboard visualization, Data Logger and timestamped buffering',
          ],
        },
      },
    ],
    note: {
      vi: 'Vật tư tiêu hao, phụ tùng thay thế và các công việc sửa chữa phát sinh được xác định riêng trong báo giá. Phạm vi hiệu chuẩn, kiểm định hoặc các hoạt động có yêu cầu pháp lý được làm rõ theo yêu cầu áp dụng và năng lực của đơn vị thực hiện.',
      en: 'Consumables, replacement parts and additional repairs are quoted separately. Calibration, verification and other regulated activities are defined according to applicable requirements and the qualifications of the performing organization.',
    },
  },
  deliverables: {
    heading: { vi: 'Danh mục hồ sơ bàn giao quan trắc', en: 'Monitoring System Deliverables' },
    intro: { vi: 'Bộ 17 hồ sơ giúp quản lý rõ kiến trúc phần cứng, cấu hình Data Logger, truyền thông và hồ sơ bảo trì định kỳ. Hồ sơ thực tế phụ thuộc phạm vi hợp đồng.', en: 'Seventeen structured deliverables covering station architecture, logger config, communications and periodic maintenance records. Actual deliverables depend on contract scope.' },
    formatNote: { vi: 'Hồ sơ thực tế và định dạng bàn giao (PDF, XLSX, CSV, DWG) phụ thuộc phạm vi hợp đồng của từng dự án.', en: 'Actual deliverables and document formats (PDF, XLSX, CSV, DWG) depend on the agreed contract scope.' },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Monitoring Architecture', en: 'Monitoring Architecture' }, input: { vi: 'Yêu cầu trạm, loại thông số', en: 'Station scope, parameter list' }, output: { vi: 'Sơ đồ kiến trúc từ cảm biến đến hệ thống tiếp nhận', en: 'End-to-end architecture from analyzers to receiving link' }, format: 'PDF / DWG' },
      { deliverable: { vi: 'Instrument List', en: 'Instrument List' }, input: { vi: 'Yêu cầu dự án, danh mục thiết bị', en: 'Project specs, analyzer list' }, output: { vi: 'Danh mục đầu đo, thông số và tín hiệu giao tiếp', en: 'Register of analyzers, probes and signal types' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Analyzer Datasheets', en: 'Analyzer Datasheets' }, input: { vi: 'Dải đo, điều kiện mẫu', en: 'Ranges, sample conditions' }, output: { vi: 'Bảng thông số kỹ thuật thiết bị phân tích / thay thế', en: 'Technical specification sheets for new or replacement analyzers' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Sampling Documentation', en: 'Sampling Documentation' }, input: { vi: 'Vị trí lấy mẫu, lưu lượng', en: 'Sample point layout, conditions' }, output: { vi: 'Sơ đồ và mô tả hệ lấy mẫu / điều hòa mẫu', en: 'Sampling and conditioning interface documentation' }, format: 'PDF / DWG' },
      { deliverable: { vi: 'I/O List', en: 'I/O List' }, input: { vi: 'Instrument List, Data Logger', en: 'Instrument list, logger specs' }, output: { vi: 'Phân bổ kênh analog/digital/RS-485 trên tủ trạm', en: 'Channel mapping across analog, DI and serial ports' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Data Register Map', en: 'Data Register Map' }, input: { vi: 'Tài liệu thiết bị, giao thức', en: 'Analyzer manuals, protocols' }, output: { vi: 'Bảng thanh ghi Modbus/logger kèm đơn vị và hệ số', en: 'Register offsets, scaling factors and status flags' }, format: 'XLSX / CSV' },
      { deliverable: { vi: 'Communication Configuration Docs', en: 'Communication Config Docs' }, input: { vi: 'Yêu cầu truyền của hệ tiếp nhận', en: 'Receiving-system interface spec' }, output: { vi: 'Tài liệu cấu hình địa chỉ IP, cổng và định dạng truyền', en: 'Network, port, interval and transmission settings log' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Panel Drawings', en: 'Panel Drawings' }, input: { vi: 'Danh sách thiết bị tủ trạm', en: 'Station hardware list' }, output: { vi: 'Bản vẽ bố trí và đấu nối tủ quan trắc', en: 'Cabinet GA and internal wiring schematics' }, format: 'DWG / PDF' },
      { deliverable: { vi: 'Cable Schedule', en: 'Cable Schedule' }, input: { vi: 'Vị trí đầu đo và tủ trạm', en: 'Probe and cabinet locations' }, output: { vi: 'Danh mục tuyến cáp nguồn, tín hiệu và truyền thông', en: 'Power, signal and comms cable schedule' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Testing Records', en: 'Testing Records' }, input: { vi: 'Checklist kiểm tra trạm', en: 'Station verification protocol' }, output: { vi: 'Biên bản đối chiếu tín hiệu và kiểm tra truyền', en: 'Signal comparison and transmission test logs' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Checklist kiểm tra và bảo trì', en: 'Maintenance Checklist' }, input: { vi: 'Cấu hình trạm, hướng dẫn hãng', en: 'Station config, OEM guidance' }, output: { vi: 'Biểu mẫu kiểm tra định kỳ analyzer, nguồn, tín hiệu và tủ trạm', en: 'Routine inspection sheets for analyzers, power, signals and enclosures' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Biên bản thực hiện dịch vụ', en: 'Maintenance Service Report' }, input: { vi: 'Kết quả công việc tại trạm', en: 'Completed maintenance visit' }, output: { vi: 'Báo cáo nội dung đã thực hiện, thời điểm và xác nhận hoàn thành', en: 'Summary of tasks performed, visit date and sign-off confirmation' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Ghi nhận tình trạng thiết bị', en: 'Equipment Condition Record' }, input: { vi: 'Kiểm tra thực tế Analyzer/UPS/Logger', en: 'Field checks on analyzer/UPS/logger' }, output: { vi: 'Tình trạng hoạt động, sai lệch đo đối chiếu và cảnh báo sớm', en: 'Asset status log, readout cross-checks and early wear notes' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Danh sách lỗi và bất thường', en: 'Fault & Discrepancy Register' }, input: { vi: 'Nhật ký lỗi, đối chiếu dữ liệu', en: 'Fault logs, data cross-checks' }, output: { vi: 'Bảng tổng hợp bất thường về cảm biến, nguồn, tín hiệu hoặc đường truyền', en: 'Tracked register of sensor, power, signal or transmission anomalies' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Đề xuất biện pháp khắc phục', en: 'Recommended Corrective Actions' }, input: { vi: 'Danh sách lỗi và bất thường', en: 'Fault & discrepancy register' }, output: { vi: 'Kiến nghị xử lý kỹ thuật theo mức độ ưu tiên vận hành', en: 'Prioritized technical recommendations for corrective follow-up' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Danh mục vật tư tiêu hao và phụ tùng đề xuất', en: 'Spare Parts & Consumables Recommendations' }, input: { vi: 'Tình trạng thiết bị, chu kỳ bảo trì', en: 'Asset condition, OEM intervals' }, output: { vi: 'Danh sách phụ tùng, vật tư tiêu hao đề xuất chuẩn bị cho đợt tới', en: 'Recommended consumables and spare parts list for upcoming visits' }, format: 'XLSX / PDF' },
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
  challenges: {
    heading: { vi: 'Thách thức phổ biến tại trạm CEMS & WQMS', en: 'Common CEMS & WQMS Station Challenges' },
    intro: {
      vi: 'Xử lý thực chất các vấn đề khiến số liệu thiếu ổn định, gián đoạn đường truyền hoặc khó thay thế thiết bị tại trạm hiện hữu.',
      en: 'Addressing practical issues that cause unstable readings, link outages or replacement mismatches at operating stations.',
    },
    items: [
      {
        title: { vi: 'Sai lệch số liệu giữa Analyzer và Data Logger', en: 'Analyzer vs Data Logger Mismatches' },
        description: {
          vi: 'Cấu hình lệch dải scaling 4–20 mA, ngược thứ tự byte Modbus hoặc thiếu ánh xạ cờ trạng thái hiệu chuẩn/lỗi.',
          en: 'Mismatched 4–20 mA scaling, swapped Modbus byte order or unmapped calibration/fault status flags.',
        },
      },
      {
        title: { vi: 'Gián đoạn truyền dữ liệu & thiếu bộ đệm', en: 'Data Transmission Gaps & Weak Buffering' },
        description: {
          vi: 'Đường truyền mạng không ổn định, đồng hồ lệch thời gian hoặc Data Logger cũ thiếu bộ nhớ lưu đệm khi mất kết nối.',
          en: 'Unstable links, drifted clocks or aging Data Loggers lacking reliable buffering during temporary network outages.',
        },
      },
      {
        title: { vi: 'Khó thay thế thiết bị do thiếu hồ sơ trạm', en: 'Missing Station Records for Replacements' },
        description: {
          vi: 'Đầu đo hoặc thiết bị phân tích hỏng nhưng thiếu sơ đồ đấu nối tủ trạm và I/O List để chọn model tương thích nhanh.',
          en: 'Failed probes or analyzers without updated cabinet wiring drawings or I/O Lists slow compatible replacement checks.',
        },
      },
    ],
  },
  insight: {
    eyebrow: { vi: 'DỊCH VỤ HỖ TRỢ TRỰC TIẾP', en: 'TARGETED COMMERCIAL SUPPORT' },
    heading: { vi: 'Cấu hình Data Logger, truyền dữ liệu, nâng cấp & bảo trì định kỳ', en: 'Data Logger Setup, Transmission, Upgrades & Periodic Maintenance' },
    intro: {
      vi: 'Nhiều nhà máy đã lắp đặt sẵn thiết bị phân tích nhưng cần đơn vị kỹ thuật độc lập hỗ trợ cấu hình Data Logger, ổn định truyền dữ liệu, kiểm tra thay thế tương thích và bảo trì định kỳ trạm.',
      en: 'Many plants already have analyzers installed and need focused engineering support for Data Logger configuration, stable transmission, compatible replacements and periodic station maintenance.',
    },
    points: {
      vi: [
        'Cấu hình kênh analog/Modbus, đơn vị đo, cờ trạng thái, bộ đệm và lịch sử trên Data Logger (EM-03).',
        'Thiết lập và kiểm tra kết nối gửi dữ liệu đến hệ thống tiếp nhận được ủy quyền theo đặc tả kỹ thuật dự án.',
        'Đánh giá hiện trạng và thay thế tương thích thiết bị đo/Data Logger cũ khi cần nâng cấp (EM-01, EM-02, EM-04).',
        'Lịch bảo trì kỹ thuật định kỳ, kiểm tra đối chiếu nội bộ và hướng dẫn vận hành an toàn tại trạm (EM-05).',
      ],
      en: [
        'Configure analog/Modbus channels, units, status flags, buffers and logging intervals on Data Loggers (EM-03).',
        'Set up and test transmission links to authorized receiving systems per project technical specs.',
        'Assess existing stations and support compatible analyzer or Data Logger upgrades (EM-01, EM-02, EM-04).',
        'Schedule periodic technical maintenance, internal cross-checks and safe operator guidance (EM-05).',
      ],
    },
    note: {
      vi: 'Vật tư tiêu hao, phụ tùng thay thế và các công việc sửa chữa phát sinh được xác định riêng trong báo giá. Phạm vi hiệu chuẩn, kiểm định hoặc các hoạt động có yêu cầu pháp lý được làm rõ theo yêu cầu áp dụng và năng lực của đơn vị thực hiện.',
      en: 'Consumables, replacement parts and additional repairs are quoted separately. Calibration, verification and other regulated activities are defined according to applicable requirements and the qualifications of the performing organization.',
    },
    ctaLabel: { vi: 'Yêu cầu báo giá cấu hình & bảo trì', en: 'Request Config & Maintenance Quote' },
    ctaIntent: 'quote',
  },
  customerInputs: {
    heading: { vi: 'Thông tin cần chuẩn bị để báo giá', en: 'Information Needed to Prepare a Quote' },
    intro: { vi: 'Cung cấp trước các thông tin nền giúp Hải Lam E&C đánh giá chính xác khối lượng cấu hình Data Logger, nâng cấp hoặc bảo trì định kỳ trạm.', en: 'Sharing these key details helps Hải Lam E&C scope Data Logger configuration, upgrades or periodic maintenance accurately.' },
    items: {
      vi: [
        'Loại trạm: CEMS (khí thải) hoặc WQMS (nước thải / chất lượng nước)',
        'Địa điểm và số lượng trạm cần hỗ trợ',
        'Danh sách chỉ tiêu quan trắc theo yêu cầu vận hành hoặc giấy phép',
        'Hãng, model và số lượng thiết bị phân tích, cảm biến và thiết bị phụ trợ',
        'Cấu hình Data Logger và yêu cầu truyền dữ liệu (nếu có tài liệu đơn vị tiếp nhận)',
        'Hiện trạng vận hành tủ điều khiển, nguồn điện/UPS và kết nối mạng',
        'Lịch sử bảo trì và sự cố gần đây (nếu là trạm đang vận hành)',
        'Tần suất bảo trì mong muốn (theo từng đợt, hàng tháng hoặc hàng quý)',
        'Yêu cầu hồ sơ bàn giao và đào tạo vận hành đi kèm',
      ],
      en: [
        'Station type: CEMS (emissions) or WQMS (water quality)',
        'Site location and number of stations requiring support',
        'List of monitored parameters per operating or permit requirements',
        'Brand, model and quantity of analyzers, sensors and auxiliary equipment',
        'Data Logger configuration and receiving-system transmission specs (if applicable)',
        'Current operating status of cabinets, power/UPS and network links',
        'Recent maintenance and fault history (for operating stations)',
        'Desired maintenance frequency (single visit, monthly or quarterly schedule)',
        'Expected deliverable package and operator training needs',
      ],
    },
    note: {
      vi: 'Lưu ý bảo mật: Vui lòng không gửi mật khẩu, thông tin truy cập hệ thống hoặc hồ sơ mật qua biểu mẫu liên hệ công khai.',
      en: 'Security note: Please do not send passwords, system credentials or confidential records through the public contact form.',
    },
  },
  review: {
    eyebrow: { vi: 'ĐỘ TIN CẬY DỮ LIỆU TRẠM', en: 'MONITORING DATA RELIABILITY' },
    heading: { vi: 'Rà soát luồng dữ liệu từ cảm biến đến hệ thống tiếp nhận', en: 'Reviewing Data Integrity From Probe to Receiving Link' },
    description: { vi: 'Đảm bảo giá trị đo, đơn vị, mốc thời gian và trạng thái lỗi thiết bị không bị sai lệch qua từng lớp truyền tín hiệu.', en: 'Confirming measurement values, units, timestamps and fault flags stay consistent across every signal hop.' },
    checksHeading: { vi: 'Các điểm đối chiếu chính', en: 'Key Review Points' },
    checks: {
      vi: ['Đối chiếu dải đo và đơn vị giữa thiết bị đo (Analyzer/Sensor) và Data Logger', 'Kiểm tra nguồn điện, tủ điều khiển, UPS và đồng bộ thời gian (Time sync)', 'Kiểm tra hệ thống lấy mẫu, thiết bị phụ trợ và cờ trạng thái Measuring / Calibrating / Fault', 'Kiểm tra bộ nhớ đệm và khả năng khôi phục khi mất kết nối tạm thời'],
      en: ['Cross-check range and units between analyzers/sensors and Data Logger', 'Check power supply, control cabinet, UPS and clock synchronization', 'Inspect sampling/auxiliary subsystems and Measuring / Calibrating / Fault flags', 'Verify local buffering and recovery after temporary link outages'],
    },
    outputsHeading: { vi: 'Kết quả bàn giao', en: 'Review Outputs' },
    outputs: {
      vi: ['Biên bản đối chiếu số liệu và tình trạng thiết bị thực tế', 'Danh sách lỗi và bất thường về tín hiệu, nguồn hoặc đường truyền', 'Đề xuất biện pháp khắc phục và vật tư cần lưu ý', 'Checklist kiểm tra và bảo trì cập nhật cho đội vận hành'],
      en: ['Readout comparison and equipment condition record', 'Fault & discrepancy register covering signal, power or links', 'Recommended corrective actions and spare parts notes', 'Updated maintenance checklist for plant operators'],
    },
    scopeNote: {
      vi: 'Tất cả thông số và kết quả kiểm tra phục vụ quản lý kỹ thuật vận hành theo đúng phạm vi hợp đồng đã thống nhất.',
      en: 'All review findings support operational reliability within the agreed contract scope.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình triển khai quan trắc', en: 'Delivery Workflow' },
    intro: { vi: 'Sáu bước rõ ràng cho cả dự án lắp mới, nâng cấp Data Logger lẫn bảo trì định kỳ trạm đang vận hành.', en: 'Six structured steps supporting new stations, Data Logger upgrades and periodic maintenance.' },
    steps: [
      { number: '01', title: { vi: 'Đánh giá thiết bị & yêu cầu', en: 'Assessment & Scope' }, description: { vi: 'Ghi nhận loại trạm, danh sách analyzer, tình trạng tủ và yêu cầu truyền.', en: 'Review station type, analyzers, cabinet status and link specs.' } },
      { number: '02', title: { vi: 'Thiết kế kiến trúc & Register Map', en: 'Architecture & Maps' }, description: { vi: 'Lập sơ đồ kết nối, I/O List và bảng thanh ghi dữ liệu.', en: 'Prepare topology, I/O list and data register map.' } },
      { number: '03', title: { vi: 'Tích hợp tủ & thay thế tương thích', en: 'Cabinet & Replacement' }, description: { vi: 'Hoàn thiện tài liệu tủ, đấu nối 4–20 mA / RS-485 và thiết bị tương thích.', en: 'Finalize enclosure drawings, wiring and compatible replacements.' } },
      { number: '04', title: { vi: 'Cấu hình Logger & truyền dữ liệu', en: 'Logger & Transmission' }, description: { vi: 'Khai báo kênh đo, cờ trạng thái, cảnh báo nội bộ và đường truyền.', en: 'Configure logging, status flags, local screens and data links.' } },
      { number: '05', title: { vi: 'Kiểm tra hiện trường', en: 'Onsite Testing' }, description: { vi: 'Đối chiếu thực tế giữa thiết bị, logger và hệ nhận.', en: 'Cross-check readings across analyzer, logger and link.' } },
      { number: '06', title: { vi: 'Đào tạo & bảo trì định kỳ', en: 'Training & Maintenance' }, description: { vi: 'Hướng dẫn nhân sự trạm và bàn giao lịch/checklist bảo trì định kỳ.', en: 'Train operators and deliver periodic maintenance checklists.' } },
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
    intro: { vi: 'Lựa chọn linh hoạt gắn với EM-01 đến EM-05 theo nhu cầu cấu hình Data Logger, nâng cấp hoặc bảo trì định kỳ.', en: 'Flexible options aligned with EM-01 through EM-05 covering logger config, station upgrades and periodic maintenance.' },
    disclaimer: { vi: 'Phạm vi công việc, lịch trình, vật tư và chi phí được xác nhận cụ thể theo từng báo giá. Không cam kết lịch huy động chưa xác nhận.', en: 'Scope, schedule, parts and commercial terms are confirmed per individual quotation. Mobilization schedules are confirmed upon order.' },
    options: [
      { code: 'A', title: { vi: 'Đánh giá & cấu hình Data Logger / Truyền dữ liệu (EM-01, EM-03)', en: 'Assessment & Logger / Data Link (EM-01, EM-03)' }, description: { vi: 'Rà soát hiện trạng trạm, cấu hình kênh đo, lập Register Map và kiểm tra truyền dữ liệu.', en: 'Station audit, channel config, register maps and transmission verification.' }, fit: { vi: 'Phù hợp cho trạm đã lắp sẵn thiết bị đo cần ổn định số liệu.', en: 'Ideal when analyzers are already installed.' } },
      { code: 'B', title: { vi: 'Nâng cấp trạm & tích hợp thiết bị (EM-02, EM-04)', en: 'Station Upgrade & Replacement (EM-02, EM-04)' }, description: { vi: 'Tư vấn tương thích thay thế thiết bị, cập nhật hồ sơ tủ trạm, Data Logger và SCADA nội bộ.', en: 'Compatible device checks, panel updates, logger replacement and local SCADA.' }, fit: { vi: 'Phù hợp cho dự án cải tạo hoặc mở rộng trạm quan trắc.', en: 'Best for upgrading or expanding existing stations.' } },
      { code: 'C', title: { vi: 'Bảo trì định kỳ và hỗ trợ vận hành', en: 'Periodic Maintenance & Operations Support' }, description: { vi: 'Hải Lam E&C tiếp nhận yêu cầu bảo trì hệ thống quan trắc theo từng đợt hoặc theo kế hoạch định kỳ hàng tháng, hàng quý. Phạm vi công việc được xác định dựa trên cấu hình trạm, số lượng thiết bị, điều kiện vận hành và yêu cầu hồ sơ bàn giao, có thể kết hợp đào tạo vận hành theo thỏa thuận.', en: 'Hải Lam E&C supports individual maintenance visits and scheduled maintenance programs for environmental monitoring systems. The scope is defined according to station configuration, equipment inventory, operating conditions and reporting requirements, and can include operator training where agreed.' }, fit: { vi: 'Phù hợp cho nhà máy và KCN cần duy trì vận hành ổn định theo kế hoạch.', en: 'Ideal for plants and industrial parks seeking planned operational support.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Thế mạnh phối hợp kỹ thuật', en: 'Practical Strengths' },
    intro: { vi: 'Kết hợp kiến thức thiết bị đo trường (I&C), tự động hóa SCADA và giao tiếp truyền thông công nghiệp.', en: 'Combining field instrumentation, SCADA visualization and industrial communications expertise.' },
    items: [
      { title: { vi: 'Hiểu sâu cả tín hiệu analog & số', en: 'Analog & Serial Fluency' }, description: { vi: 'Làm chủ từ 4–20 mA đến Modbus RTU/TCP và cờ trạng thái thiết bị.', en: 'Comfortable across 4–20 mA loops, Modbus and device status flags.' } },
      { title: { vi: 'Hồ sơ minh bạch, đúng ranh giới pháp lý', en: 'Transparent Technical Boundaries' }, description: { vi: 'Ghi rõ phạm vi kỹ thuật, không tự đặt ngưỡng pháp lý hay hứa hẹn ngoài thẩm quyền.', en: 'Clear technical scope with zero fabricated regulatory promises.' } },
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
    intro: { vi: 'Giải đáp thực tế về thông số, cấu hình Data Logger, truyền dữ liệu, nâng cấp và bảo trì định kỳ trạm.', en: 'Practical answers on parameters, Data Logger configuration, transmission, upgrades and periodic maintenance.' },
    items: [
      { question: { vi: 'Có phải mọi trạm quan trắc đều bắt buộc đo cùng một danh sách thông số không?', en: 'Do all monitoring stations measure the same mandatory parameters?' }, answer: { vi: 'Không. Danh mục thông số (SO₂, NOₓ, CO, O₂, bụi, lưu lượng hay pH, COD, TSS, DO, amoni...) phụ thuộc hoàn toàn vào ngành nghề, giấy phép và yêu cầu áp dụng cho từng công trình cụ thể.', en: 'No. Applicable parameters depend entirely on the industry, permits and site-specific requirements — there is no single universal mandatory list.' } },
      { question: { vi: 'Hải Lam E&C có cam kết đảm bảo tuân thủ pháp lý hay chứng nhận kiểm định không?', en: 'Does Hải Lam E&C guarantee legal compliance or issue statutory certifications?' }, answer: { vi: 'Không. Chúng tôi cung cấp dịch vụ kỹ thuật tích hợp, cấu hình Data Logger, truyền dữ liệu, bảo trì nội bộ và đào tạo. Các thủ tục kiểm định/phê duyệt pháp lý thuộc thẩm quyền của đơn vị được cấp phép và cơ quan quản lý.', en: 'No. We provide engineering integration, logger setup, transmission support, internal maintenance and training. Statutory verification and compliance approvals remain with authorized bodies.' } },
      { question: { vi: 'Hải Lam E&C có nhận cấu hình lại Data Logger cho trạm đã lắp sẵn thiết bị không?', en: 'Can you reconfigure a Data Logger for an existing station?' }, answer: { vi: 'Có. Chỉ cần cung cấp model thiết bị phân tích, tài liệu giao thức (Modbus/analog) và yêu cầu kỹ thuật của hệ thống tiếp nhận để chúng tôi khảo sát và đề xuất phương án.', en: 'Yes. Share analyzer models, protocol manuals and receiving-system interface specs so we can assess and propose a reconfiguration scope.' } },
      { question: { vi: 'Vì sao dữ liệu trên Data Logger và trên màn hình thiết bị phân tích đôi khi lệch nhau?', en: 'Why can readings differ between the analyzer screen and the Data Logger?' }, answer: { vi: 'Nguyên nhân thường gặp gồm lệch dải đo 4–20 mA (LRV/URV), sai hệ số nhân hoặc thứ tự byte trên Modbus, sai đơn vị đo hoặc độ trễ chu kỳ lấy mẫu.', en: 'Common causes include mismatched 4–20 mA LRV/URV ranges, Modbus scaling/byte-order errors, unit differences or sampling intervals.' } },
      { question: { vi: 'Cần thông tin gì khi yêu cầu hỗ trợ truyền dữ liệu?', en: 'What information is needed for data transmission support?' }, answer: { vi: 'Cần tài liệu hướng dẫn kỹ thuật của hệ thống tiếp nhận được ủy quyền, phương thức mạng hiện có tại trạm và thông tin model Data Logger đang sử dụng.', en: 'Provide the authorized receiving-system technical spec, available site network connection and current Data Logger model.' } },
      { question: { vi: 'Hải Lam E&C có nhận bảo trì định kỳ trạm quan trắc nước thải và khí thải không?', en: 'Does Hải Lam E&C provide periodic maintenance for CEMS and water quality monitoring stations?' }, answer: { vi: 'Có. Chúng tôi nhận bảo trì theo từng đợt hoặc theo kế hoạch định kỳ hàng tháng, hàng quý. Phạm vi kiểm tra tùy cấu hình trạm gồm Analyzer/Sensor, nguồn điện, tủ điều khiển, UPS, tín hiệu 4–20 mA/Modbus, Data Logger, đường truyền dữ liệu, hệ thống lấy mẫu và đối chiếu số liệu. Để báo giá, vui lòng gửi loại trạm, địa điểm, số lượng trạm/thiết bị, danh sách chỉ tiêu và tần suất mong muốn. Sau mỗi đợt có checklist, biên bản dịch vụ, ghi nhận tình trạng thiết bị, danh sách lỗi, đề xuất khắc phục và vật tư đề xuất. Vật tư tiêu hao, phụ tùng thay thế và sửa chữa phát sinh được báo giá riêng; các hoạt động hiệu chuẩn/kiểm định có yêu cầu pháp lý được xác định theo quy định áp dụng.', en: 'Yes. We support individual maintenance visits and scheduled monthly or quarterly programs. Depending on station configuration, checks cover analyzers/sensors, power, cabinets, UPS, 4–20 mA/Modbus signals, Data Loggers, transmission links, sampling subsystems and readout cross-checks. To prepare a quote, please share station type, location, station/equipment count, parameter list and desired frequency. Deliverables include a checklist, service report, equipment condition record, fault register, corrective actions and recommended spare parts list. Consumables, replacement parts and additional repairs are quoted separately, and regulated calibration or verification is handled per applicable requirements.' } },
      { question: { vi: 'Khi thay thế đầu đo hoặc máy phân tích hỏng, cần kiểm tra tương thích những yếu tố nào?', en: 'What compatibility factors are checked when replacing a probe or analyzer?' }, answer: { vi: 'Cần đối chiếu dải đo, điều kiện mẫu (nhiệt độ, áp suất, ăn mòn), nguồn cấp, chuẩn tín hiệu 4–20 mA hoặc thanh ghi Modbus, kích thước lắp đặt trong tủ/hố ga và khả năng tích hợp vào Data Logger hiện có.', en: 'Key checks include measuring range, sample conditions, power supply, 4–20 mA or Modbus register compatibility, physical mounting fit and Data Logger channel integration.' } },
      { question: { vi: 'Có thể lập tài liệu và giao diện trạm bằng tiếng Anh hoặc song ngữ không?', en: 'Can documentation and dashboards be bilingual or English-only?' }, answer: { vi: 'Có. Tài liệu kỹ thuật, Register Map, checklist bảo trì định kỳ và hướng dẫn vận hành có thể lập bằng tiếng Việt, tiếng Anh hoặc song ngữ.', en: 'Yes. Documentation, register maps, periodic maintenance checklists and operator guides can be prepared in Vietnamese, English or bilingual formats.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Bạn cần bảo trì, nâng cấp hoặc xử lý sự cố hệ thống quan trắc?', en: 'Need maintenance, upgrades or troubleshooting for your monitoring system?' },
    description: { vi: 'Hãy cung cấp loại trạm, địa điểm, danh sách thiết bị và nhu cầu hỗ trợ để Hải Lam E&C đánh giá phạm vi và đề xuất phương án phù hợp.', en: 'Share your station type, location, equipment list and support requirements so our engineering team can assess the scope and recommend a suitable approach.' },
    primaryCta: { vi: 'Yêu cầu báo giá CEMS/WQMS', en: 'Request CEMS/WQMS Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
