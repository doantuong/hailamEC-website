import type { ServicePageData } from './types';

export const COMMISSIONING_TROUBLESHOOTING_SERVICE: ServicePageData = {
  slug: 'commissioning-troubleshooting',
  routeBase: 'services/commissioning-troubleshooting',
  enabled: true,
  shortLabel: {
    vi: 'Chạy thử & Xử lý sự cố công nghiệp',
    en: 'Commissioning & Troubleshooting',
  },
  summary: {
    vi: 'Hỗ trợ Loop Check, I/O Verification, chẩn đoán lỗi tín hiệu và truyền thông, điều tra kỹ thuật, FAT/SAT và punch list theo quy trình an toàn.',
    en: 'Loop Check support, I/O Verification, signal and comms troubleshooting, technical investigation, FAT/SAT and safe punch-list closeout.',
  },
  rfqOptionValue: 'Commissioning & Troubleshooting',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Chạy thử, Loop Check, I/O Verification & xử lý sự cố | Hải Lam E&C',
      en: 'Loop Check, I/O Verification & Troubleshooting | Hải Lam E&C',
    },
    description: {
      vi: 'Dịch vụ chạy thử và xử lý sự cố công nghiệp: Loop Check, I/O Verification, chẩn đoán tín hiệu 4–20 mA và truyền thông, điều tra kỹ thuật nguyên nhân gốc, FAT/SAT và quản lý punch list an toàn.',
      en: 'Industrial commissioning and troubleshooting: Loop Check support, I/O Verification, 4–20 mA signal and comms diagnostics, root-cause technical investigation, FAT/SAT and safe punch-list closeout.',
    },
    serviceType: {
      vi: 'Chạy thử, Loop Check, I/O Verification và điều tra sự cố kỹ thuật công nghiệp',
      en: 'Industrial Commissioning, Loop Check, I/O Verification and Technical Troubleshooting',
    },
  },
  breadcrumbLabel: {
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  hero: {
    eyebrow: { vi: 'CHẠY THỬ & CHẨN ĐOÁN · CT-01 → CT-05', en: 'COMMISSIONING & TROUBLESHOOTING' },
    h1: {
      vi: 'Chạy thử, Loop Check, I/O Verification & xử lý sự cố kỹ thuật',
      en: 'Commissioning, Loop Check, I/O Verification & Technical Investigation',
    },
    description: {
      vi: 'Hải Lam E&C hỗ trợ kiểm tra vòng đo (Loop Check), xác minh PLC I/O & SCADA, chẩn đoán lỗi tín hiệu và truyền thông công nghiệp, điều tra nguyên nhân gốc sự cố và phối hợp FAT/SAT theo quy trình an toàn LOTO.',
      en: 'Hải Lam E&C delivers Loop Check support, PLC I/O and SCADA verification, signal and industrial communication troubleshooting, root-cause technical investigation and FAT/SAT coordination following strict LOTO safety procedures.',
    },
    primaryCta: { vi: 'Yêu cầu báo giá hỗ trợ', en: 'Request a Quote' },
    secondaryCta: { vi: 'Xem hồ sơ bàn giao', en: 'View Deliverables' },
    diagramCaption: {
      vi: 'Sơ đồ kiểm tra minh họa luồng tín hiệu PT 5.00 bar khớp giữa hiện trường và PLC nhưng cần rà soát khi SCADA hiển thị giá trị cũ.',
      en: 'Illustrative verification trace: field and PLC match at 5.00 bar while SCADA requires review for outdated display.',
    },
    audienceNote: {
      vi: 'Hỗ trợ đội ngũ dự án và vận hành trong quá trình kiểm tra tín hiệu, chạy thử hệ thống và xử lý sự cố I&C, PLC, HMI và SCADA. Phương án hỗ trợ từ xa hoặc tại hiện trường được xác định theo tình trạng thiết bị và yêu cầu dự án.',
      en: 'Engineering support for project and operations teams during signal verification, system commissioning and troubleshooting of instrumentation, PLC, HMI and SCADA systems. Remote or onsite support is arranged according to equipment conditions and project requirements.',
    },
  },
  capabilities: {
    heading: { vi: 'Phạm vi 5 gói công việc Chạy thử & Xử lý sự cố', en: 'Five Commissioning & Troubleshooting Work Packages' },
    intro: {
      vi: 'Gồm 5 gói công việc thương mại chính (CT-01 đến CT-05) cùng 3 mục tham chiếu kỹ thuật về tiền chạy thử, FAT/SAT và ranh giới an toàn.',
      en: 'Five core commercial work packages (CT-01 through CT-05) complemented by three supporting reference scopes covering pre-commissioning, FAT/SAT and safety boundaries.',
    },
    items: [
      {
        number: 'CT-01',
        title: { vi: 'Hỗ trợ Loop Check', en: 'Loop Check Support' },
        items: {
          vi: [
            'Lập kế hoạch và biểu mẫu Loop Check Sheet theo từng mã tag và Loop Diagram',
            'Phối hợp kiểm tra thông mạch, cực tính và cách điện tín hiệu khi đã cô lập an toàn',
            'Kiểm chứng vòng đo 4–20 mA (ví dụ 0/25/50/75/100%) và tiếp điểm từ trường đến PLC/HMI',
            'Không cấp giấy chứng nhận hiệu chuẩn phòng thí nghiệm pháp lý',
          ],
          en: [
            'Plan and prepare Loop Check Sheets mapped to tag IDs and Loop Diagrams',
            'Verify continuity, polarity and insulation under approved safe isolation',
            'Check 4–20 mA loops (e.g. 0/25/50/75/100%) and discrete contacts end-to-end',
            'Does not issue statutory or accredited laboratory calibration certificates',
          ],
        },
      },
      {
        number: 'CT-02',
        title: { vi: 'Xác minh I/O & SCADA', en: 'I/O Verification' },
        items: {
          vi: [
            'Đối soát từng kênh DI/DO/AI/AO giữa hiện trường, card PLC và Tag Database',
            'Rà soát dải LRV/URV, phép scaling, logic NO/NC, địa chỉ gán nhầm và trạng thái fail-safe',
            'Kiểm tra hiển thị đơn vị, faceplate, ngưỡng cảnh báo và trend Historian trên HMI/SCADA',
            'Thao tác kích hoạt thiết bị quay hoặc van phải có sự cho phép của kỹ sư vận hành nhà máy',
          ],
          en: [
            'Channel-by-channel DI/DO/AI/AO audit across field, PLC cards and Tag Database',
            'Verify LRV/URV scaling, NO/NC logic, swapped addresses and fail-safe states',
            'Confirm display units, faceplates, alarm thresholds and Historian trends on HMI/SCADA',
            'Actuating motors or valves requires explicit site operator authorization',
          ],
        },
      },
      {
        number: 'CT-03',
        title: { vi: 'Xử lý lỗi tín hiệu đo', en: 'Signal Troubleshooting' },
        items: {
          vi: [
            'Khoanh vùng lỗi theo 4 lớp: Thiết bị trường → Nguồn/Dây vòng đo → PLC AI/Scaling → SCADA',
            'Chẩn đoán hiện tượng giá trị đứng, trôi số, dao động nhiễu hoặc lệch so với đồng hồ tại chỗ',
            'Kiểm tra sơ bộ sụt áp vòng loop, lỗi mass/chống nhiễu và đứt mạch trên bản vẽ',
            'Không hướng dẫn mở tủ đang mang điện hay thao tác trái quy trình LOTO',
          ],
          en: [
            'Isolate faults across 4 layers: Field Device → Loop Power/Wiring → PLC AI/Scaling → SCADA',
            'Diagnose frozen, drifting or noisy readings and field-vs-HMI discrepancies',
            'Review loop voltage drop, shielding/grounding issues and open-circuit points',
            'Never prescribe live energized enclosure access or unsafe LOTO shortcuts',
          ],
        },
      },
      {
        number: 'CT-04',
        title: { vi: 'Chẩn đoán lỗi truyền thông', en: 'Communication Troubleshooting' },
        items: {
          vi: [
            'Truy vết lỗi kết nối Modbus RTU/TCP, PROFINET, EtherNet/IP và OPC UA',
            'Rà soát địa chỉ node, cực tính/trở đầu cuối RS-485, IP/subnet và register offset',
            'Kiểm tra thứ tự byte/word (32-bit float), baudrate, chu kỳ quét và lỗi timeout',
            'Không bao gồm sửa chữa phần cứng switch công nghiệp hoặc card mạng bị hỏng',
          ],
          en: [
            'Trace connectivity faults across Modbus RTU/TCP, PROFINET, EtherNet/IP and OPC UA',
            'Check node IDs, RS-485 polarity/termination, IP/subnet settings and register offsets',
            'Inspect 32-bit float byte/word order, baud rate, polling intervals and timeouts',
            'Excludes physical hardware repair of failed switches or network modules',
          ],
        },
      },
      {
        number: 'CT-05',
        title: { vi: 'Điều tra kỹ thuật nguyên nhân gốc', en: 'Technical Investigation' },
        items: {
          vi: [
            'Phân tích có hệ thống sự cố tái diễn hoặc lỗi liên bộ môn Điện – Đo lường – Điều khiển',
            'Đối chiếu lịch sử cảnh báo, trend SCADA, bản vẽ as-is và bằng chứng kiểm tra hiện trường',
            'Tổng hợp punch list tồn đọng sau SAT, phân loại ưu tiên và kiến nghị khắc phục bền vững',
            'Kết luận kỹ thuật nội bộ — không thay thế giám định sự cố pháp lý hoặc bảo hiểm',
          ],
          en: [
            'Root-cause investigation of recurring faults across Electrical, I&C and Control layers',
            'Correlate alarm histories, SCADA trends, as-is drawings and measured site evidence',
            'Consolidate lingering SAT punch lists with severity ranking and preventive actions',
            'Internal engineering findings — not legal or insurance forensic determinations',
          ],
        },
      },
      {
        number: 'REF-1',
        title: { vi: 'Tiền chạy thử & kiểm tra tủ bảng', en: 'Pre-commissioning & Panel Checks' },
        items: {
          vi: [
            'Đối chiếu lắp đặt thực tế với bản vẽ thi công, nhãn tag và mã dây đấu nối',
            'Tổng hợp điều kiện sẵn sàng trước khi cấp nguồn theo quy trình phê duyệt của nhà máy',
            'Rà soát tín hiệu trạng thái/bảo vệ từ tủ MCC về PLC (Run/Stop/Trip/Local-Remote)',
            'Ghi nhận rõ các sai lệch trước khi bước vào nghiệm thu có chứng kiến',
          ],
          en: [
            'Installation review against approved drawings, tags and wire-ferrule labels',
            'Pre-energization readiness checklists following site approval procedures',
            'Verify MCC status and trip-feedback signals routed to PLC inputs',
            'Log open discrepancies cleanly before formal witness testing',
          ],
        },
      },
      {
        number: 'REF-2',
        title: { vi: 'Hỗ trợ FAT, SAT & Punch List', en: 'FAT, SAT & Punch List Closeout' },
        items: {
          vi: [
            'Soạn thảo và phối hợp thực thi kịch bản kiểm thử chức năng (FAT/SAT) theo FDS',
            'Kiểm tra trình tự vận hành và liên động bảo vệ trong trạng thái an toàn nguyên vẹn',
            'Quản lý bảng theo dõi tồn đọng Punch List theo bộ môn, người phụ trách và hạn đóng',
            'Rà soát đồng bộ hồ sơ hoàn công (As-built) sau khi xử lý xong tồn đọng',
          ],
          en: [
            'Draft and execute FDS-aligned FAT and SAT functional test scripts',
            'Verify sequences and interlocks with all safety functions kept intact',
            'Track punch-list items by discipline, owner and verified closeout status',
            'Review updated as-built records following approved corrective actions',
          ],
        },
      },
      {
        number: 'REF-3',
        title: { vi: 'Điều kiện an toàn & phối hợp hiện trường', en: 'Safety & Site Coordination' },
        items: {
          vi: [
            'Hỗ trợ từ xa hoặc tại hiện trường theo lịch trình và phạm vi đã thống nhất',
            'Phối hợp chặt chẽ với đội ngũ vận hành nhà máy trong suốt quá trình kiểm tra',
            'Tuân thủ quy trình cô lập năng lượng (LOTO), MOC và giữ nguyên liên động bảo vệ',
            'Không bao gồm thí nghiệm thiết bị điện trung/cao thế hay chứng nhận hiệu chuẩn phòng thí nghiệm',
          ],
          en: [
            'Remote or onsite support arranged around agreed schedules and technical scope',
            'Close coordination with site operations teams throughout testing and checks',
            'Strict adherence to LOTO isolation, MOC rules and intact protective interlocks',
            'Excludes medium/high-voltage testing and accredited calibration lab services',
          ],
        },
      },
    ],
  },
  technicalScope: {
    heading: {
      vi: 'Ba nhóm phạm vi kỹ thuật (CT-01 đến CT-05)',
      en: 'Three Technical Scope Groups (CT-01 to CT-05)',
    },
    intro: {
      vi: 'Tổ chức rõ theo từng tầng từ tín hiệu trường, logic PLC/SCADA đến truyền thông và điều tra sự cố giúp khoanh vùng nhanh và lưu hồ sơ truy xuất.',
      en: 'Structured cleanly from field loops through PLC/SCADA logic to comms diagnostics and root-cause investigation for fast, traceable verification.',
    },
    groups: [
      {
        title: { vi: '1. Kiểm tra vòng đo & lỗi tín hiệu', en: '1. Field Loop & Signal Verification' },
        items: {
          vi: [
            'Tiền chạy thử, kiểm tra nhãn thiết bị và đấu nối theo Loop Diagram',
            'Loop Check 4–20 mA / tiếp điểm số (CT-01)',
            'Chẩn đoán sụt áp vòng đo, nhiễu, đứt mạch và sai lệch cảm biến (CT-03)',
          ],
          en: [
            'Pre-commissioning, tag labeling and termination checks vs Loop Diagrams',
            '4–20 mA and discrete loop verification (CT-01)',
            'Diagnostics for loop voltage drop, noise, open circuits and drift (CT-03)',
          ],
        },
      },
      {
        title: { vi: '2. Xác minh PLC I/O & HMI/SCADA', en: '2. PLC I/O & SCADA Verification' },
        items: {
          vi: [
            'Đối soát gán kênh DI/DO/AI/AO và phát hiện địa chỉ ngược/nhầm (CT-02)',
            'Kiểm tra dải LRV/URV, scaling 0–100%, ngưỡng cảnh báo và liên động',
            'Xác minh cập nhật hiển thị HMI/SCADA và trend Historian',
          ],
          en: [
            'Channel-by-channel DI/DO/AI/AO audit for swapped/inverted points (CT-02)',
            'LRV/URV scaling (0–100%), alarm thresholds and interlock checks',
            'HMI/SCADA screen binding and Historian trend verification',
          ],
        },
      },
      {
        title: { vi: '3. Truyền thông, FAT/SAT & điều tra lỗi', en: '3. Comms, FAT/SAT & Investigation' },
        items: {
          vi: [
            'Truy vết lỗi Modbus RTU/TCP, PROFINET, EtherNet/IP, OPC UA (CT-04)',
            'Hỗ trợ FAT/SAT và quản lý Punch List sau chạy thử',
            'Điều tra nguyên nhân gốc rễ sự cố tái diễn (CT-05)',
          ],
          en: [
            'Modbus RTU/TCP, PROFINET, EtherNet/IP and OPC UA fault tracing (CT-04)',
            'FAT/SAT test support and structured punch-list closeout',
            'Root-cause technical investigation for recurring issues (CT-05)',
          ],
        },
      },
    ],
    note: {
      vi: 'Lưu ý: Phương án hỗ trợ từ xa hoặc onsite được xác nhận theo tình trạng thiết bị, điều kiện an toàn và yêu cầu thực tế của dự án (xem thêm điều kiện lịch hỗ trợ tại mục Câu hỏi thường gặp).',
      en: 'Note: Remote or onsite support is confirmed based on equipment condition, site safety readiness and project requirements (see scheduling terms in the FAQ section).',
    },
  },
  deliverables: {
    heading: { vi: 'Danh mục hồ sơ bàn giao chạy thử & xử lý sự cố', en: 'Commissioning & Troubleshooting Deliverables' },
    intro: { vi: 'Mọi hoạt động Loop Check, I/O Verification và điều tra sự cố đều được ghi nhận thành tài liệu có cấu trúc phục vụ truy xuất sau này.', en: 'Every Loop Check, I/O Verification and diagnostic engagement produces traceable engineering records.' },
    formatNote: { vi: 'Định dạng tài liệu (XLSX, PDF, DOCX) tùy biến theo biểu mẫu QA/QC của từng nhà máy hoặc dự án.', en: 'Document formats (XLSX, PDF, DOCX) align with client QA/QC templates.' },
    columns: {
      deliverable: { vi: 'Hồ sơ bàn giao', en: 'Deliverable' },
      input: { vi: 'Đầu vào điển hình', en: 'Typical Input' },
      output: { vi: 'Kết quả bàn giao dự kiến', en: 'Expected Output' },
      format: { vi: 'Định dạng', en: 'Format' },
    },
    rows: [
      { deliverable: { vi: 'Commissioning Checklist', en: 'Commissioning Checklist' }, input: { vi: 'Bản vẽ thi công, FDS', en: 'Approved drawings, FDS' }, output: { vi: 'Danh mục kiểm tra sẵn sàng trước chạy thử', en: 'Structured readiness checklist by subsystem' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Loop Check Sheet', en: 'Loop Check Sheet' }, input: { vi: 'Loop Diagram, Datasheet', en: 'Loop diagrams, datasheets' }, output: { vi: 'Biên bản xác nhận từng vòng đo từ hiện trường đến HMI', en: 'End-to-end loop verification record per tag' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'I/O Verification Record', en: 'I/O Verification Record' }, input: { vi: 'I/O List, Tag Database', en: 'I/O List, Tag Database' }, output: { vi: 'Bằng chứng kiểm tra từng kênh DI/DO/AI/AO', en: 'Channel-by-channel verification sign-off log' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Functional Test Record', en: 'Functional Test Record' }, input: { vi: 'Control Narrative, C&E Matrix', en: 'Control narrative, C&E matrix' }, output: { vi: 'Kết quả kiểm tra logic, trình tự và liên động', en: 'Sequence, alarm and interlock functional test log' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'FAT Protocol', en: 'FAT Protocol' }, input: { vi: 'FDS, HMI Screen List', en: 'FDS, HMI screen list' }, output: { vi: 'Kịch bản nghiệm thu mô phỏng tại xưởng trước giao hàng', en: 'Factory witness test script and sign-off sheets' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'SAT Protocol', en: 'SAT Protocol' }, input: { vi: 'FAT Protocol, hồ sơ lắp đặt', en: 'FAT protocol, site drawings' }, output: { vi: 'Kịch bản nghiệm thu thực tế tại nhà máy', en: 'Site acceptance test script and record sheets' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Punch List', en: 'Punch List' }, input: { vi: 'Kết quả kiểm tra hiện trường', en: 'Inspection & test findings' }, output: { vi: 'Danh sách tồn đọng, người phụ trách và trạng thái đóng', en: 'Tracked list of open items, owners and closeout status' }, format: 'XLSX / PDF' },
      { deliverable: { vi: 'Troubleshooting Report', en: 'Troubleshooting Report' }, input: { vi: 'Triệu chứng lỗi, log, dữ liệu kiểm tra', en: 'Symptoms, logs, test findings' }, output: { vi: 'Báo cáo mô tả hiện tượng, phân tích nguyên nhân và kiểm chứng', en: 'Structured fault summary, root-cause review and checks' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'Technical Recommendations', en: 'Technical Recommendations' }, input: { vi: 'Kết quả điều tra kỹ thuật', en: 'Investigation findings' }, output: { vi: 'Đề xuất cải thiện độ ổn định và phòng ngừa tái diễn', en: 'Actionable preventive and reliability recommendations' }, format: 'PDF / DOCX' },
      { deliverable: { vi: 'As-built Documentation Review', en: 'As-built Review' }, input: { vi: 'Bản vẽ mark-up hiện trường', en: 'Site redlines & mark-ups' }, output: { vi: 'Rà soát cập nhật đồng bộ bản vẽ và danh sách tag', en: 'Verification log of updated drawings and tag registers' }, format: 'PDF / XLSX' },
      { deliverable: { vi: 'Handover Records', en: 'Handover Records' }, input: { vi: 'Toàn bộ biên bản đã hoàn tất', en: 'Completed test & punch logs' }, output: { vi: 'Bộ hồ sơ nghiệm thu tổng hợp sẵn sàng lưu trữ', en: 'Consolidated commissioning archive for handover' }, format: 'PDF' },
    ],
  },
  sample: {
    heading: { vi: 'Ví dụ minh họa chẩn đoán sai khác: Hiện trường 5.00 bar / PLC 5.00 bar / SCADA cũ', en: 'Illustrative Case: Field 5.00 bar, PLC 5.00 bar, Stale SCADA Value' },
    intro: {
      vi: 'Tình huống điển hình minh họa cách thu hẹp vùng kiểm tra một cách có hệ thống trước khi thay đổi bất kỳ phần mềm hay đấu nối nào.',
      en: 'An illustrative diagnostic breakdown showing how to isolate stale supervisory values systematically before making changes.',
    },
    docTitle: { vi: 'DIAGNOSTIC TRACE · STALE SCADA VALUE (VÍ DỤ MINH HỌA)', en: 'DIAGNOSTIC TRACE · STALE SCADA VALUE (ILLUSTRATIVE)' },
    disclaimer: {
      vi: 'Ví dụ mang tính khái niệm phục vụ minh họa quy trình rà soát — không thay thế hướng dẫn an toàn tại công trường.',
      en: 'Conceptual review example — does not replace site-specific safety procedures.',
    },
    ctaLabel: { vi: 'Yêu cầu biểu mẫu chẩn đoán mẫu', en: 'Request Sample Check Sheets' },
    columns: ['Layer', 'Observed Value', 'Assessment', 'Key Review Areas', 'Documentation'],
    rows: [
      { tagNo: 'FIELD PT', instrumentType: 'Local Readout', service: '5.00 bar', signal: 'Normal baseline', system: 'Loop Check Sheet' },
      { tagNo: 'PLC INPUT', instrumentType: 'Scaled Tag', service: '5.00 bar', signal: 'Matches field', system: 'I/O Verification' },
      { tagNo: 'COMMS / OPC', instrumentType: 'Driver / Link', service: 'Check status', signal: 'Review quality flag', system: 'Driver & Comms Log' },
      { tagNo: 'SCADA UI', instrumentType: 'HMI Binding', service: 'Outdated value', signal: 'Stale — investigate', system: 'Troubleshooting Report' },
    ],
    explanationHeading: {
      vi: 'Các nhóm kiểm tra khái niệm cần rà soát theo thứ tự',
      en: 'Conceptual Review Areas in Order',
    },
    explanationItems: {
      vi: [
        'Signal Mapping: xác nhận tag SCADA trỏ đúng địa chỉ, data type và offset thanh ghi PLC.',
        'Data Quality: kiểm tra cờ chất lượng dữ liệu (Good / Uncertain / Bad) trên OPC UA hoặc driver SCADA.',
        'Timestamps: đối chiếu thời gian cập nhật gần nhất giữa PLC, server thu thập và client hiển thị.',
        'Documentation: so sánh lại với Tag Database, Register Map và ghi nhận nguyên nhân sau khi xử lý.',
      ],
      en: [
        'Signal Mapping: confirm SCADA tag binding matches PLC address, data type and register offset.',
        'Data Quality: inspect Good / Uncertain / Bad quality flags reported by the driver or OPC UA server.',
        'Timestamps: compare last-updated timestamps across PLC, server and operator workstation.',
        'Documentation: cross-check against Tag Database/Register Map and log findings cleanly.',
      ],
    },
  },
  challenges: {
    heading: { vi: 'Thách thức phổ biến khi chạy thử & xử lý sự cố', en: 'Common Commissioning & Diagnostic Challenges' },
    intro: {
      vi: 'Tập trung giải quyết nhanh các nguyên nhân thường khiến dự án chậm nghiệm thu SAT hoặc lặp lại sự cố vận hành.',
      en: 'Focusing on frequent root causes that delay SAT acceptance or trigger recurring operational faults.',
    },
    items: [
      {
        title: { vi: 'Tín hiệu đo đứng, trôi hoặc sai giá trị trên SCADA', en: 'Frozen, Drifting or Mismatched Readings' },
        description: {
          vi: 'Khó khoanh vùng nhanh lỗi nằm ở cảm biến hiện trường, sụt áp đường dây, card AI/scaling PLC hay liên kết màn hình SCADA.',
          en: 'Difficulty quickly isolating whether faults originate in the field probe, loop wiring, PLC AI/scaling or SCADA binding.',
        },
      },
      {
        title: { vi: 'Cắm dây mạng/RS-485 nhưng thiết bị không giao tiếp', en: 'No Comms Despite Physical Wiring' },
        description: {
          vi: 'Xung đột IP/node ID, đảo cực tính RS-485, thiếu trở đầu cuối hoặc ngược thứ tự byte dữ liệu số thực.',
          en: 'IP or node-ID conflicts, reversed RS-485 polarity, missing termination resistors or swapped float byte order.',
        },
      },
      {
        title: { vi: 'Thiếu hồ sơ kiểm chứng & tồn đọng Punch List kéo dài', en: 'Incomplete Verification Records & Open Punch Lists' },
        description: {
          vi: 'Chậm bàn giao sau chạy thử do thiếu Loop Check Sheet, I/O Verification Record chuẩn và phân tích nguyên nhân gốc sự cố lặp lại.',
          en: 'Delayed handover when standardized Loop Check Sheets, I/O Verification Records and recurring-fault reports are missing.',
        },
      },
    ],
  },
  insight: {
    eyebrow: { vi: 'CHUẨN BỊ THÔNG TIN CHẨN ĐOÁN', en: 'DIAGNOSTIC INTAKE GUIDE' },
    heading: {
      vi: 'Cần gửi gì để Hải Lam E&C hỗ trợ chẩn đoán hoặc lên lịch kiểm tra?',
      en: 'What to Share to Schedule Checks or Technical Investigation',
    },
    intro: {
      vi: 'Gửi trước thông tin nền an toàn giúp kỹ sư khoanh vùng giả thiết nhanh ngay từ buổi trao đổi đầu tiên trước khi hỗ trợ từ xa hoặc sắp lịch hiện trường.',
      en: 'Sharing concise, safely gathered details allows our engineers to frame initial diagnostic checks before remote triage or scheduled site visits.',
    },
    points: {
      vi: [
        'Mô tả hiện tượng lỗi, tần suất xảy ra và ảnh chụp cảnh báo/trend (chụp từ bên ngoài tủ an toàn).',
        'Sơ đồ đấu nối, Loop Diagram, I/O List hoặc danh sách kênh cần kiểm tra Loop Check / I/O Verification.',
        'File backup cấu hình, Communication Register Map và thông số baudrate/IP đang dùng (nếu là lỗi truyền thông).',
        'Điều kiện an toàn LOTO của nhà máy, thời gian dừng máy dự kiến và nhu cầu hỗ trợ (từ xa hay theo lịch tại chỗ).',
      ],
      en: [
        'Fault symptoms, timing and safely taken photos of alarm banners or SCADA trends outside live panels.',
        'Wiring schematics, Loop Diagrams, I/O Lists or target tag counts for Loop Check / I/O Verification.',
        'Configuration backups, Communication Register Maps and active baudrate/IP settings (for comms faults).',
        'Site LOTO safety requirements, planned shutdown windows and preferred mode (remote vs scheduled onsite).',
      ],
    },
    note: {
      vi: 'Cảnh báo an toàn: Tuyệt đối không mở tủ điện đang mang điện để chụp ảnh hoặc đo kiểm trái quy trình LOTO của nhà máy.',
      en: 'Safety warning: Never open live energized enclosures for photos or testing outside approved plant LOTO procedures.',
    },
    ctaLabel: {
      vi: 'Gửi thông tin chẩn đoán',
      en: 'Share Diagnostic Details',
    },
    ctaIntent: 'consultation',
  },
  customerInputs: {
    heading: { vi: 'Thông tin cần chuẩn bị trước khi yêu cầu hỗ trợ', en: 'Information to Prepare Before Requesting Support' },
    intro: { vi: 'Cung cấp trước các dữ liệu cơ bản giúp Hải Lam E&C đánh giá nhanh tình trạng sự cố và đề xuất phương án hỗ trợ phù hợp.', en: 'Sharing these key details helps Hải Lam E&C evaluate the issue quickly and propose a practical support approach.' },
    items: {
      vi: [
        'Mô tả sự cố và thời điểm phát sinh',
        'Model thiết bị hoặc hệ thống liên quan (I&C, PLC, HMI, SCADA, biến tần)',
        'Mã lỗi và cảnh báo hiển thị (ghi nhận an toàn từ bên ngoài tủ điện)',
        'Trạng thái vận hành hiện tại của thiết bị hoặc dây chuyền',
        'Thay đổi gần nhất trước khi xuất hiện lỗi (nếu có)',
        'Bản vẽ, Loop Diagram, I/O List hoặc sơ đồ liên quan nếu có',
        'Phạm vi hỗ trợ mong muốn (Loop Check, I/O Verification, chẩn đoán từ xa hay onsite)',
        'Địa điểm hiện trường nếu cần kỹ sư hỗ trợ onsite',
      ],
      en: [
        'Description of the issue and when it first occurred',
        'Affected equipment or system model (I&C, PLC, HMI, SCADA, drives)',
        'Error codes and alarm banners observed safely from outside live enclosures',
        'Current operating status of the affected equipment or process line',
        'Most recent change made before the issue appeared (if any)',
        'Relevant drawings, Loop Diagrams, I/O Lists or schematics if available',
        'Desired support scope (Loop Check, I/O Verification, remote or onsite troubleshooting)',
        'Site location if onsite engineering support is required',
      ],
    },
    note: {
      vi: 'Lưu ý an toàn & bảo mật: Tuyệt đối tuân thủ LOTO, không tự ý thao tác trên thiết bị đang mang điện hoặc bypass liên động bảo vệ. Vui lòng không gửi mật khẩu hay mã nguồn (source code) qua biểu mẫu liên hệ công khai.',
      en: 'Safety & security notice: Follow approved LOTO rules—never work on live energized equipment or bypass protective interlocks. Do not send passwords or source code through the public contact form.',
    },
  },
  review: {
    eyebrow: { vi: 'NGUYÊN TẮC AN TOÀN & CHẤT LƯỢNG', en: 'SAFETY & VERIFICATION PRINCIPLES' },
    heading: { vi: 'Chẩn đoán có hệ thống — phối hợp chặt chẽ cùng đội vận hành', en: 'Systematic Diagnostics Coordinated With Site Teams' },
    description: { vi: 'Mọi bước kiểm tra đều bám sát tài liệu thiết kế, quy trình cô lập năng lượng (LOTO) của nhà máy và bảo toàn đầy đủ chức năng bảo vệ.', en: 'All checks respect approved drawings, plant isolation (LOTO) rules, OEM safety limits and intact protective systems.' },
    checksHeading: { vi: 'Cam kết quy trình kỹ thuật', en: 'Technical Discipline' },
    checks: {
      vi: ['Phối hợp trực tiếp với đơn vị vận hành khi kiểm tra và kích hoạt thiết bị', 'Không hướng dẫn thao tác nguy hiểm trên thiết bị đang mang điện hoặc bypass liên động bảo vệ', 'Tách biệt rõ bằng chứng đo được với giả thiết kiểm tra ban đầu', 'Thực hiện thay đổi cấu hình theo phê duyệt thay đổi (MOC) của nhà máy'],
      en: ['Coordinate directly with site operations before checking or actuating equipment', 'No unsafe live-work instructions or bypassing of protective interlocks', 'Separate measured evidence from preliminary diagnostic hypotheses', 'Execute approved configuration changes under site change-control (MOC)'],
    },
    outputsHeading: { vi: 'Hồ sơ đảm bảo minh bạch', en: 'Transparent Records' },
    outputs: {
      vi: ['Nhật ký triệu chứng, thông số kiểm tra và trạng thái sau khắc phục', 'Danh sách punch list phân rõ mức ưu tiên an toàn/vận hành', 'Cập nhật lại hồ sơ tag và bản vẽ khi có điều chỉnh hợp lệ', 'Lưu ý phòng ngừa lỗi lặp lại cho đội ngũ bảo trì'],
      en: ['Logged symptoms, measured checks and post-action status', 'Severity-ranked punch list for transparent closeout', 'Updated tag/drawing references after authorized changes', 'Preventive notes supporting ongoing maintenance'],
    },
    scopeNote: {
      vi: 'Mọi đánh giá kỹ thuật dựa trên dữ liệu kiểm tra thực tế và điều kiện tiếp cận an toàn tại công trường.',
      en: 'All technical assessments rely on measured site evidence and safe authorized access conditions.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình chạy thử & xử lý sự cố', en: 'Commissioning & Diagnostic Workflow' },
    intro: { vi: 'Sáu bước đảm bảo mọi hạng mục được kiểm chứng đúng trình tự và bàn giao minh bạch.', en: 'Six disciplined steps keeping verification safe, orderly and traceable.' },
    steps: [
      { number: '01', title: { vi: 'Tiếp nhận thông tin & hồ sơ', en: 'Intake & Doc Review' }, description: { vi: 'Thu thập hiện tượng lỗi, bản vẽ, I/O List và điều kiện an toàn.', en: 'Gather symptoms, drawings, I/O lists and safety rules.' } },
      { number: '02', title: { vi: 'Lập kế hoạch / kịch bản kiểm tra', en: 'Test Planning' }, description: { vi: 'Xác định checklist, điểm đo cần đối chiếu và thứ tự thực hiện.', en: 'Define checklists, test points and safe inspection sequence.' } },
      { number: '03', title: { vi: 'Loop Check & xác minh tín hiệu', en: 'Loop Check & Signals' }, description: { vi: 'Kiểm tra thiết bị trường, cực tính, scaling và dữ liệu PLC.', en: 'Verify field loops, polarity, scaling and PLC tags.' } },
      { number: '04', title: { vi: 'I/O Verification & truyền thông', en: 'I/O & Comms Check' }, description: { vi: 'Đối chiếu mapping, quality flag, timestamp và truyền thông.', en: 'Check tag bindings, quality flags, timestamps and links.' } },
      { number: '05', title: { vi: 'Điều tra sự cố & Punch List', en: 'Investigation & Punch List' }, description: { vi: 'Kiểm tra trình tự, liên động, tìm nguyên nhân gốc và ghi punch list.', en: 'Execute functional scripts, isolate root causes and log punch items.' } },
      { number: '06', title: { vi: 'Báo cáo & hoàn thiện hồ sơ', en: 'Reporting & Handover' }, description: { vi: 'Bàn giao báo cáo kỹ thuật, kiến nghị và cập nhật as-built.', en: 'Issue report, recommendations and as-built updates.' } },
    ],
  },
  industries: {
    heading: { vi: 'Hệ thống & nhà máy áp dụng', en: 'Applicable Plants & Systems' },
    intro: { vi: 'Hỗ trợ chạy thử và chẩn đoán cho các hệ thống điện, đo lường và tự động hóa công nghiệp.', en: 'Supporting electrical, I&C and automation commissioning across industrial sites.' },
    items: {
      vi: ['Trạm xử lý nước & nước thải công nghiệp', 'Hệ thống quan trắc CEMS & WQMS', 'Dây chuyền sản xuất & đóng gói', 'Trạm bơm, quạt và hệ thống tiện ích', 'Tủ phân phối MCC & điều khiển động cơ', 'Hệ thống HVAC & năng lượng phụ trợ', 'Dự án mở rộng / nâng cấp PLC cũ', 'Nghiệm thu mô phỏng FAT tại xưởng tủ'],
      en: ['Water & wastewater treatment plants', 'CEMS & WQMS monitoring stations', 'Production & packaging lines', 'Pumping, fan & utility stations', 'MCC switchboards & motor feeders', 'Industrial HVAC & auxiliary energy', 'Legacy PLC upgrade & migration sites', 'Factory Acceptance Testing (FAT) witness'],
    },
  },
  engagement: {
    heading: { vi: 'Hình thức hỗ trợ', en: 'Engagement Options' },
    intro: { vi: 'Phân gói rõ ràng theo CT-01 đến CT-05 — có thể phối hợp từ xa hoặc cử kỹ sư theo lịch thống nhất tại công trường.', en: 'Clear options mapped to CT-01 through CT-05 for remote assistance or scheduled onsite support.' },
    disclaimer: { vi: 'Phạm vi công việc, lịch trình và chi phí được xác nhận cụ thể trước khi triển khai.', en: 'Scope, schedule and commercial terms are confirmed prior to mobilization.' },
    options: [
      { code: 'A', title: { vi: 'Hỗ trợ chẩn đoán & điều tra từ xa (CT-03, CT-04, CT-05)', en: 'Remote Diagnostic Assistance (CT-03, CT-04, CT-05)' }, description: { vi: 'Rà soát bản vẽ, log lỗi, cấu hình truyền thông, scaling và hướng dẫn đối chiếu an toàn từ xa.', en: 'Review logs, drawings, scaling, comms maps and coordinate safe checks remotely.' }, fit: { vi: 'Phù hợp khi cần đánh giá nhanh trước khi đi công trường.', en: 'Fast initial triage prior to any site visit.' } },
      { code: 'B', title: { vi: 'Gói hồ sơ Loop Check, I/O & FAT/SAT (CT-01, CT-02)', en: 'Loop Check, I/O & FAT/SAT Pack (CT-01, CT-02)' }, description: { vi: 'Biên soạn Commissioning Checklist, Loop Check Sheet, I/O Verification Record, FAT/SAT Protocol và Punch List.', en: 'Develop checklists, loop sheets, I/O verification records, FAT/SAT scripts and punch-list trackers.' }, fit: { vi: 'Phù hợp cho nhà thầu EPC và xưởng lắp tủ.', en: 'Ideal for EPCs and panel builders.' } },
      { code: 'C', title: { vi: 'Hỗ trợ kỹ sư hiện trường theo lịch (CT-01 → CT-05)', en: 'Scheduled Onsite Engineering (CT-01 → CT-05)' }, description: { vi: 'Phối hợp Loop Check, xác minh PLC/SCADA, chẩn đoán sự cố, điều tra kỹ thuật và chạy thử chức năng.', en: 'Onsite loop checks, PLC/SCADA verification, troubleshooting, investigation and functional testing.' }, fit: { vi: 'Phù hợp trong giai đoạn SAT hoặc dừng máy bảo dưỡng.', en: 'Ideal during SAT windows or planned shutdowns.' } },
    ],
  },
  whyHailam: {
    heading: { vi: 'Giá trị thực tiễn', en: 'Practical Value' },
    intro: { vi: 'Tập trung xác định đúng tầng xảy ra lỗi và lưu lại đầy đủ hồ sơ kiểm chứng.', en: 'Pinpointing the exact fault layer and leaving complete verification documentation.' },
    items: [
      { title: { vi: 'Bao quát trọn chuỗi từ cảm biến đến SCADA', en: 'End-to-End Layer Fluency' }, description: { vi: 'Kiểm tra xuyên suốt phần điện, thiết bị đo, PLC, truyền thông và màn hình giám sát.', en: 'Checking across electrical, field instruments, PLC, comms and supervisory UI.' } },
      { title: { vi: 'Tuân thủ nghiêm ngặt an toàn hiện trường', en: 'Safety-First Approach' }, description: { vi: 'Không hướng dẫn thao tác nguy hiểm hay bỏ qua hệ thống bảo vệ.', en: 'Zero unsafe live-work shortcuts or interlock bypasses.' } },
      { title: { vi: 'Báo cáo rõ ràng, dễ hành động', en: 'Clear Actionable Reports' }, description: { vi: 'Tổng hợp bằng chứng đo được, nguyên nhân và kiến nghị phòng ngừa tái diễn.', en: 'Delivering evidence-based reports and practical preventive notes.' } },
    ],
  },
  relatedKnowledge: {
    heading: { vi: 'Kiến thức chạy thử & xử lý lỗi liên quan', en: 'Related Diagnostic Knowledge' },
    intro: { vi: 'Tham khảo các chủ đề kỹ thuật về kiểm tra vòng 4–20 mA, PLC scaling và truyền thông công nghiệp.', en: 'Explore guides on 4–20 mA loop checks, PLC scaling and industrial communication troubleshooting.' },
    topics: {
      vi: ['Loop Check', 'PLC I/O & Scaling', 'Modbus / PROFINET', 'Chẩn đoán SCADA', 'FAT / SAT'],
      en: ['Loop Check', 'PLC I/O & Scaling', 'Modbus / PROFINET', 'SCADA Diagnostics', 'FAT / SAT'],
    },
    matchSlugs: ['loop', 'plc', 'scaling', 'hart', 'modbus', 'scada', 'troubleshoot'],
    fallbackLabel: {
      vi: 'Các bài viết chi tiết về chạy thử và chẩn đoán sự cố đang được rà soát trước khi xuất bản. Bạn có thể xem nội dung hiện có tại Thư viện kiến thức.',
      en: 'Detailed commissioning and troubleshooting guides are under editorial review. Visit the Knowledge Hub for published resources.',
    },
    hubLinkLabel: { vi: 'Mở thư viện kiến thức kỹ thuật', en: 'Browse Technical Knowledge Hub' },
  },
  relatedTools: {
    heading: { vi: 'Công cụ tính toán hỗ trợ kiểm tra', en: 'Diagnostic Support Calculators' },
    intro: { vi: 'Đối chiếu nhanh tín hiệu 4–20 mA, scaling analog PLC, dòng định mức động cơ và sụt áp.', en: 'Cross-check 4–20 mA loops, PLC analog scaling, motor rated current and cable voltage drop.' },
    toolSlugs: ['4-20ma-loop-scaling', 'plc-analog-scaling', 'motor-rated-current', 'voltage-drop'],
  },
  faq: {
    heading: { vi: 'Câu hỏi thường gặp về chạy thử & xử lý sự cố', en: 'Commissioning & Troubleshooting FAQs' },
    intro: { vi: 'Thông tin thực tế về Loop Check, I/O Verification, điều tra sự cố, an toàn công trường và cách chuẩn bị dữ liệu lỗi.', en: 'Practical answers on Loop Check, I/O Verification, technical investigation, site safety and preparing fault info.' },
    items: [
      { question: { vi: 'Hải Lam E&C có cam kết thời gian sửa chữa hay trực khẩn cấp 24/7 không?', en: 'Do you guarantee fixed repair times or 24/7 emergency availability?' }, answer: { vi: 'Không. Hải Lam E&C không cung cấp dịch vụ trực khẩn cấp 24/7 và không cam kết thời gian sửa chữa cố định hay xử lý thành công mọi sự cố trước khi đánh giá kỹ thuật. Lịch hỗ trợ từ xa hoặc tại hiện trường được xác nhận dựa trên tình trạng thiết bị, điều kiện an toàn và phạm vi thực tế.', en: 'No. Hải Lam E&C does not provide 24/7 emergency standby or guarantee fixed repair times or resolution of every fault prior to technical assessment. Remote or onsite scheduling is confirmed based on equipment status, safety readiness and project scope.' } },
      { question: { vi: 'Khách hàng có nên tự mở tủ điện đang mang điện để kiểm tra trước không?', en: 'Should site staff open energized panels to inspect faults first?' }, answer: { vi: 'Không. Tuyệt đối tuân thủ quy trình an toàn điện và cô lập năng lượng (LOTO) của nhà máy. Chỉ nên ghi nhận thông báo cảnh báo từ bên ngoài an toàn.', en: 'No. Always follow approved plant electrical safety and LOTO procedures. Only record error displays safely from outside energized enclosures.' } },
      { question: { vi: 'Có thể tạm thời bypass liên động bảo vệ để máy chạy tiếp không?', en: 'Can protective interlocks be bypassed temporarily to keep running?' }, answer: { vi: 'Không. Chúng tôi không hướng dẫn hoặc khuyến nghị vô hiệu hóa hệ thống bảo vệ an toàn. Cần xử lý đúng nguyên nhân lỗi và kiểm tra lại chức năng bảo vệ.', en: 'No. We never prescribe bypassing or disabling protective interlocks. Root causes must be resolved properly with safety functions kept intact.' } },
      { question: { vi: 'Hỗ trợ từ xa có thể giải quyết những loại vấn đề nào?', en: 'What issues can remote engineering assistance review?' }, answer: { vi: 'Có thể rà soát log lỗi, địa chỉ I/O, scaling 4–20 mA, cấu hình Modbus/OPC UA, sai khác tài liệu và hướng dẫn nhân sự đủ năng lực tại chỗ kiểm tra theo từng bước an toàn.', en: 'Remote reviews cover error logs, I/O mapping, 4–20 mA scaling, Modbus/OPC UA configs, drawing discrepancies and guided safe checks with qualified site staff.' } },
      { question: { vi: 'Khác nhau giữa tùy chọn RFQ "Commissioning & Troubleshooting" và "Emergency System Troubleshooting"?', en: 'How do Commissioning & Troubleshooting and Emergency System Troubleshooting differ?' }, answer: { vi: 'Tùy chọn "Commissioning & Troubleshooting" bao quát chạy thử, FAT/SAT, loop check và xử lý sự cố có kế hoạch. Tùy chọn "Emergency System Troubleshooting" hiện có vẫn được giữ nguyên cho các yêu cầu liên hệ khẩn cấp hiện hữu.', en: 'Use "Commissioning & Troubleshooting" for planned FAT/SAT, loop checks and diagnostic packages. The existing "Emergency System Troubleshooting" option remains preserved on the contact form.' } },
      { question: { vi: 'Loop Check Sheet gồm những thông tin chính nào?', en: 'What is included in a typical Loop Check Sheet?' }, answer: { vi: 'Gồm mã tag, dải đo, điểm kiểm tra (ví dụ 0/25/50/75/100%), giá trị tại thiết bị, giá trị trên PLC/HMI, sai lệch ghi nhận, thiết bị thử và chữ ký xác nhận. Đây là hồ sơ QA/QC dự án, không thay thế chứng nhận hiệu chuẩn phòng thí nghiệm.', en: 'Tag ID, calibrated range, check points (e.g. 0/25/50/75/100%), field vs PLC/HMI values, tolerances, test gear ID and sign-off fields. These are project QA/QC records, not accredited calibration certificates.' } },
      { question: { vi: 'Punch List được quản lý như thế nào sau SAT?', en: 'How is a Punch List managed after SAT?' }, answer: { vi: 'Mỗi mục tồn đọng được gán mã, mức độ ưu tiên, bộ môn chịu trách nhiệm, ghi chú xử lý và xác nhận đóng mục kèm ngày kiểm tra lại.', en: 'Each open item receives an ID, severity category, responsible owner, action note and verified closeout date.' } },
      { question: { vi: 'Sau khi điều tra và xử lý lỗi xong có báo cáo kỹ thuật bàn giao không?', en: 'Is a technical report issued after troubleshooting or investigation?' }, answer: { vi: 'Có. Báo cáo tóm tắt hiện tượng ban đầu, các hạng mục đã kiểm tra, phân tích nguyên nhân gốc rễ, kết quả xác minh lại và đề xuất phòng ngừa tái diễn.', en: 'Yes. A concise report records initial symptoms, checks performed, root-cause findings, verification results and preventive recommendations.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Hệ thống đang gặp sự cố hoặc cần hỗ trợ chạy thử?', en: 'Need commissioning or troubleshooting support?' },
    description: { vi: 'Hãy mô tả hiện tượng, thiết bị liên quan và tình trạng vận hành để Hải Lam E&C đánh giá yêu cầu và đề xuất phương án hỗ trợ phù hợp.', en: 'Describe the issue, affected equipment and current operating conditions so our engineering team can assess your requirements and propose the next steps.' },
    primaryCta: { vi: 'Yêu cầu báo giá hỗ trợ', en: 'Request a Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
