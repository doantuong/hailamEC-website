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
    vi: 'Hỗ trợ tiền chạy thử, loop check, xác minh PLC I/O & HMI/SCADA, FAT/SAT, punch list và chẩn đoán sự cố có hệ thống.',
    en: 'Pre-commissioning, loop checks, PLC I/O & SCADA verification, FAT/SAT, punch lists and systematic troubleshooting.',
  },
  rfqOptionValue: 'Commissioning & Troubleshooting',
  relatedServiceSlugs: [
    'instrumentation-control',
    'industrial-automation',
    'industrial-electrical',
  ],
  seo: {
    title: {
      vi: 'Chạy thử, kiểm tra và xử lý sự cố hệ thống công nghiệp | HAILAM E&C',
      en: 'Industrial Commissioning & Troubleshooting Services | HAILAM E&C',
    },
    description: {
      vi: 'Dịch vụ chạy thử và xử lý sự cố công nghiệp: tiền chạy thử, kiểm tra vòng đo, xác minh PLC I/O, HMI/SCADA, rà soát scaling, chẩn đoán truyền thông, FAT/SAT và punch list.',
      en: 'Industrial commissioning and troubleshooting: pre-commissioning, loop checks, PLC I/O and HMI/SCADA verification, scaling checks, comms diagnostics, FAT/SAT and punch list support.',
    },
    serviceType: {
      vi: 'Chạy thử, kiểm tra và xử lý sự cố hệ thống công nghiệp',
      en: 'Industrial Commissioning and Troubleshooting Services',
    },
  },
  breadcrumbLabel: {
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  hero: {
    eyebrow: { vi: 'CHẠY THỬ & CHẨN ĐOÁN HỆ THỐNG', en: 'COMMISSIONING & TROUBLESHOOTING' },
    h1: {
      vi: 'Chạy thử, kiểm tra và xử lý sự cố hệ thống công nghiệp',
      en: 'Industrial Commissioning & Troubleshooting Services',
    },
    description: {
      vi: 'Hỗ trợ kiểm tra tín hiệu vòng đo, xác minh PLC I/O và HMI/SCADA, chẩn đoán truyền thông công nghiệp, phối hợp FAT/SAT, quản lý punch list và hoàn thiện hồ sơ bàn giao theo quy trình an toàn.',
      en: 'Structured pre-commissioning, instrument loop checks, PLC I/O and SCADA verification, communication diagnostics, FAT/SAT support, punch-list tracking and safe systematic troubleshooting.',
    },
    primaryCta: { vi: 'Yêu cầu hỗ trợ chạy thử', en: 'Request Support Quote' },
    secondaryCta: { vi: 'Xem hồ sơ bàn giao', en: 'Explore Deliverables' },
    diagramCaption: {
      vi: 'Sơ đồ kiểm tra minh họa luồng tín hiệu PT 5.00 bar khớp giữa hiện trường và PLC nhưng cần rà soát khi SCADA hiển thị giá trị cũ.',
      en: 'Illustrative verification trace: field and PLC match at 5.00 bar while SCADA requires review for outdated display.',
    },
    audienceNote: {
      vi: 'Hỗ trợ từ xa và tại công trường theo lịch trình thỏa thuận trước; không cam kết thời gian sửa chữa cố định hay trực 24/7.',
      en: 'Remote and onsite engineering support scheduled by agreement; no fixed repair-time guarantees or 24/7 standby claims.',
    },
  },
  capabilities: {
    heading: { vi: 'Năng lực chạy thử & chẩn đoán', en: 'Commissioning & Diagnostic Capabilities' },
    intro: {
      vi: 'Quy trình kiểm chứng có hồ sơ rõ ràng, ưu tiên an toàn điện – cơ khí và giữ nguyên toàn vẹn các liên động bảo vệ.',
      en: 'Documented verification workflows prioritizing site safety and keeping protective interlocks intact.',
    },
    items: [
      { number: '01', title: { vi: 'Hỗ trợ tiền chạy thử (Pre-commissioning)', en: 'Pre-commissioning Support' }, items: { vi: ['Kiểm tra đối chiếu lắp đặt thực tế với bản vẽ', 'Xác nhận nhãn thiết bị, mã dây và tài liệu đấu nối', 'Tổng hợp điều kiện sẵn sàng trước khi cấp nguồn', 'Lập checklist theo dõi các hạng mục tồn đọng'], en: ['Installation check against approved drawings', 'Tagging, wire-label and termination verification', 'Readiness review prior to energization approval', 'Tracked checklist of pre-start prerequisites'] } },
      { number: '02', title: { vi: 'Kiểm tra vòng đo (Loop Checking)', en: 'Instrument Loop Checking' }, items: { vi: ['Xác nhận thông mạch và đúng cực tính vòng 4–20 mA', 'Đối chiếu điểm đo thực tế với giá trị trên PLC/DCS', 'Kiểm tra trạng thái tiếp điểm công tắc và tín hiệu van', 'Ghi biên bản Loop Check Sheet cho từng mã tag'], en: ['Continuity and polarity verification on 4–20 mA loops', 'Field reading comparison against PLC/DCS input', 'Switch contacts and valve feedback checks', 'Individual Loop Check Sheet documentation'] } },
      { number: '03', title: { vi: 'Hỗ trợ kiểm tra điện & tủ bảng', en: 'Electrical Inspection Support' }, items: { vi: ['Rà soát đấu nối, siết lực và nhãn mạch theo sơ đồ', 'Hỗ trợ kiểm tra cách điện và thông mạch theo quy trình cô lập an toàn', 'Xác nhận tín hiệu trạng thái/bảo vệ từ MCC về PLC', 'Ghi nhận sai lệch cần xử lý trước nghiệm thu'], en: ['Visual termination and labeling review against drawings', 'Continuity/IR inspection support under safe isolation procedures', 'MCC status and trip-feedback check to PLC', 'Clear discrepancy logging prior to witness tests'] } },
      { number: '04', title: { vi: 'Xác minh PLC I/O & Scaling', en: 'PLC I/O & Scaling Verification' }, items: { vi: ['Kiểm tra từng kênh DI/DO/AI/AO khớp với I/O List', 'Rà soát dải LRV/URV, kiểu dữ liệu và công thức quy đổi', 'Phát hiện kênh đấu nhầm địa chỉ hoặc đảo tín hiệu', 'Cập nhật lại bảng I/O sau khi xác minh'], en: ['Channel-by-channel DI/DO/AI/AO check vs I/O List', 'LRV/URV range, data type and scaling formula review', 'Identification of swapped addresses or inverted states', 'Updated I/O verification record sheets'] } },
      { number: '05', title: { vi: 'Xác minh HMI / SCADA', en: 'HMI / SCADA Verification' }, items: { vi: ['Đối chiếu hiển thị đơn vị đo, màu trạng thái và faceplate', 'Kiểm tra đúng ngưỡng cảnh báo và nhật ký sự kiện', 'Xác nhận dữ liệu trend Historian được ghi nhận đúng', 'Phát hiện tag mất cập nhật hoặc sai liên kết màn hình'], en: ['Display unit, status indicator and faceplate checks', 'Alarm threshold, text and event-log verification', 'Historian trend archive confirmation', 'Stale tag and broken binding identification'] } },
      { number: '06', title: { vi: 'Chẩn đoán truyền thông công nghiệp', en: 'Communication Diagnostics' }, items: { vi: ['Kiểm tra kết nối Modbus RTU/TCP, PROFINET, EtherNet/IP, OPC UA', 'Rà soát xung đột địa chỉ IP, tốc độ baud và register offset', 'Đánh giá chất lượng gói tin và trạng thái timeout', 'Đề xuất phương án xử lý và tài liệu hóa lại sơ đồ mạng'], en: ['Link diagnostics for Modbus, PROFINET, EtherNet/IP, OPC UA', 'IP conflicts, baud-rate and register offset checks', 'Packet health and driver timeout inspection', 'Documented remediation notes and network updates'] } },
      { number: '07', title: { vi: 'Hỗ trợ FAT, SAT & kiểm thử chức năng', en: 'FAT, SAT & Functional Testing' }, items: { vi: ['Lập và thực thi kịch bản kiểm thử chức năng theo FDS', 'Kiểm tra trình tự vận hành và liên động bảo vệ theo quy trình an toàn', 'Ghi nhận kết quả đạt/chưa đạt minh bạch cùng chủ đầu tư', 'Phối hợp kiểm tra lại sau khi khắc phục'], en: ['Functional test script execution aligned with FDS', 'Sequence and interlock checks keeping safety intact', 'Transparent pass/fail witness records', 'Retesting support after approved corrective actions'] } },
      { number: '08', title: { vi: 'Quản lý Punch List, đào tạo & bàn giao', en: 'Punch List, Training & Handover' }, items: { vi: ['Phân loại tồn đọng theo mức độ ưu tiên và bộ môn phụ trách', 'Rà soát hồ sơ hoàn công (As-built) đồng bộ với hiện trường', 'Hướng dẫn đội vận hành theo tài liệu đã bàn giao', 'Hỗ trợ kỹ thuật từ xa và tại công trường theo lịch thỏa thuận'], en: ['Punch list classification by severity and discipline', 'As-built document review matching site conditions', 'Operator orientation using handed-over documentation', 'Remote and scheduled onsite engineering assistance'] } },
    ],
  },
  deliverables: {
    heading: { vi: 'Danh mục hồ sơ bàn giao chạy thử & xử lý sự cố', en: 'Commissioning & Troubleshooting Deliverables' },
    intro: { vi: 'Mọi hoạt động kiểm tra và chẩn đoán đều được ghi nhận thành tài liệu có cấu trúc phục vụ truy xuất sau này.', en: 'Every inspection and diagnostic engagement produces traceable engineering records.' },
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
      { deliverable: { vi: 'Technical Recommendations', en: 'Technical Recommendations' }, input: { vi: 'Kết quả chẩn đoán', en: 'Diagnostic findings' }, output: { vi: 'Đề xuất cải thiện độ ổn định và phòng ngừa tái diễn', en: 'Actionable preventive and reliability recommendations' }, format: 'PDF / DOCX' },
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
  customerInputs: {
    heading: { vi: 'Thông tin cần chuẩn bị trước khi yêu cầu hỗ trợ sự cố', en: 'What to Prepare Before Requesting Troubleshooting Support' },
    intro: { vi: 'Chuẩn bị trước các dữ liệu nền giúp kỹ sư đánh giá nhanh bối cảnh lỗi ngay từ lần trao đổi đầu tiên.', en: 'Having these details ready speeds up initial assessment and avoids unnecessary back-and-forth.' },
    items: {
      vi: ['Mô tả ngắn hiện tượng lỗi, thời điểm xảy ra và thay đổi gần đây (nếu có)', 'Mã thiết bị, hãng/model PLC, biến tần, cảm biến hoặc SCADA liên quan', 'Ảnh chụp thông báo cảnh báo / mã lỗi hiển thị (an toàn, không mở tủ khi đang có điện)', 'Sơ đồ đấu nối, I/O List, Register Map hoặc bản sao lưu chương trình hiện có', 'Các bước kiểm tra cơ bản nhóm vận hành đã thực hiện trước đó', 'Yêu cầu an toàn công trường và hình thức hỗ trợ (từ xa hay theo lịch tại chỗ)'],
      en: ['Brief description of fault symptoms, timing and any recent changes', 'Affected tag, PLC/VFD/analyzer/SCADA brand and model details', 'Photos of error codes or alarm banners taken safely from outside live enclosures', 'Available wiring diagrams, I/O Lists, register maps or backups', 'Basic checks already completed by site personnel', 'Site safety requirements and preferred mode (remote vs scheduled onsite)'],
    },
    note: {
      vi: 'Cảnh báo an toàn: Tuyệt đối không tự ý thao tác trên thiết bị đang mang điện hoặc vô hiệu hóa/bypass hệ thống liên động bảo vệ.',
      en: 'Safety notice: Never perform unsafe work on live energized equipment and never bypass or disable protective interlock systems.',
    },
  },
  review: {
    eyebrow: { vi: 'NGUYÊN TẮC AN TOÀN & CHẤT LƯỢNG', en: 'SAFETY & VERIFICATION PRINCIPLES' },
    heading: { vi: 'Chẩn đoán có hệ thống — không phỏng đoán, không bỏ qua an toàn', en: 'Systematic Diagnostics Without Shortcuts' },
    description: { vi: 'Mọi bước kiểm tra đều bám sát tài liệu thiết kế, quy trình cô lập năng lượng (LOTO) của nhà máy và bảo toàn chức năng bảo vệ.', en: 'All inspections respect approved site isolation (LOTO) rules, OEM safety limits and intact protective systems.' },
    checksHeading: { vi: 'Cam kết quy trình kỹ thuật', en: 'Technical Discipline' },
    checks: {
      vi: ['Không hướng dẫn thao tác nguy hiểm trên thiết bị đang mang điện', 'Không khuyến nghị bỏ qua (bypass) rơ-le bảo vệ hoặc liên động an toàn', 'Ghi rõ giả thiết và tách biệt bằng chứng đo được với nhận định ban đầu', 'Thực hiện thay đổi cấu hình theo phê duyệt thay đổi (MOC) của nhà máy'],
      en: ['No instructions for unsafe work on energized equipment', 'No bypassing of protective relays or safety interlocks', 'Separating measured evidence from preliminary hypotheses', 'Executing changes under approved site change-control'],
    },
    outputsHeading: { vi: 'Hồ sơ đảm bảo minh bạch', en: 'Transparent Records' },
    outputs: {
      vi: ['Nhật ký triệu chứng, thông số kiểm tra và trạng thái sau khắc phục', 'Danh sách punch list phân rõ mức ưu tiên an toàn/vận hành', 'Cập nhật lại hồ sơ tag và bản vẽ khi có điều chỉnh hợp lệ', 'Lưu ý phòng ngừa lỗi lặp lại cho đội ngũ bảo trì'],
      en: ['Logged symptoms, measured checks and post-action status', 'Severity-ranked punch list for transparent closeout', 'Updated tag/drawing references after authorized changes', 'Preventive notes supporting ongoing maintenance'],
    },
    scopeNote: {
      vi: 'HAILAM E&C không cam kết thời gian sửa chữa cố định hoặc dịch vụ trực khẩn cấp 24/7. Lịch hỗ trợ tại chỗ được thống nhất tùy điều kiện công trường.',
      en: 'HAILAM E&C does not guarantee fixed repair times or 24/7 emergency availability. Onsite schedules are confirmed per engagement.',
    },
  },
  workflow: {
    heading: { vi: 'Quy trình chạy thử & xử lý sự cố', en: 'Commissioning & Diagnostic Workflow' },
    intro: { vi: 'Sáu bước đảm bảo mọi hạng mục được kiểm chứng đúng trình tự và bàn giao minh bạch.', en: 'Six disciplined steps keeping verification safe, orderly and traceable.' },
    steps: [
      { number: '01', title: { vi: 'Tiếp nhận thông tin & hồ sơ', en: 'Intake & Doc Review' }, description: { vi: 'Thu thập hiện tượng lỗi, bản vẽ, I/O List và điều kiện an toàn.', en: 'Gather symptoms, drawings, I/O lists and safety rules.' } },
      { number: '02', title: { vi: 'Lập kế hoạch / kịch bản kiểm tra', en: 'Test Planning' }, description: { vi: 'Xác định checklist, điểm đo cần đối chiếu và thứ tự thực hiện.', en: 'Define checklists, test points and safe inspection sequence.' } },
      { number: '03', title: { vi: 'Xác minh tín hiệu & vòng đo', en: 'Signal Verification' }, description: { vi: 'Kiểm tra thiết bị trường, cực tính, scaling và dữ liệu PLC.', en: 'Verify field loops, polarity, scaling and PLC tags.' } },
      { number: '04', title: { vi: 'Xác minh HMI / SCADA & mạng', en: 'SCADA & Comms Check' }, description: { vi: 'Đối chiếu mapping, quality flag, timestamp và truyền thông.', en: 'Check tag bindings, quality flags, timestamps and links.' } },
      { number: '05', title: { vi: 'Kiểm thử chức năng & xử lý tồn đọng', en: 'Functional Tests & Punch List' }, description: { vi: 'Kiểm tra trình tự, liên động và ghi nhận punch list.', en: 'Execute functional scripts and record open punch items.' } },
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
    intro: { vi: 'Có thể phối hợp từ xa hoặc cử kỹ sư theo lịch thống nhất tại công trường.', en: 'Available as remote engineering assistance or scheduled onsite support.' },
    disclaimer: { vi: 'Phạm vi công việc, lịch trình và chi phí được xác nhận cụ thể trước khi triển khai.', en: 'Scope, schedule and commercial terms are confirmed prior to mobilization.' },
    options: [
      { code: 'A', title: { vi: 'Hỗ trợ chẩn đoán từ xa', en: 'Remote Diagnostic Assistance' }, description: { vi: 'Rà soát bản vẽ, log lỗi, cấu hình truyền thông, scaling và hướng dẫn đối chiếu từ xa.', en: 'Review logs, drawings, scaling, comms maps and coordinate checks remotely.' }, fit: { vi: 'Phù hợp khi cần đánh giá nhanh trước khi đi công trường.', en: 'Fast initial triage prior to any site visit.' } },
      { code: 'B', title: { vi: 'Gói chuẩn bị hồ sơ FAT / SAT & Loop Check', en: 'FAT/SAT & Test-Pack Prep' }, description: { vi: 'Biên soạn Commissioning Checklist, Loop Check Sheet, FAT/SAT Protocol và Punch List.', en: 'Develop checklists, loop sheets, FAT/SAT scripts and punch-list trackers.' }, fit: { vi: 'Phù hợp cho nhà thầu EPC và xưởng lắp tủ.', en: 'Ideal for EPCs and panel builders.' } },
      { code: 'C', title: { vi: 'Hỗ trợ kỹ thuật tại công trường theo lịch', en: 'Scheduled Onsite Engineering' }, description: { vi: 'Phối hợp kiểm tra vòng đo, xác minh PLC/SCADA, chạy thử chức năng và đào tạo vận hành.', en: 'Onsite loop checks, PLC/SCADA verification, functional testing and handover.' }, fit: { vi: 'Phù hợp trong giai đoạn SAT hoặc dừng máy bảo dưỡng.', en: 'Ideal during SAT windows or planned shutdowns.' } },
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
    intro: { vi: 'Thông tin thực tế về phạm vi hỗ trợ, an toàn công trường và cách chuẩn bị dữ liệu lỗi.', en: 'Practical answers on scope, site safety and preparing diagnostic information.' },
    items: [
      { question: { vi: 'HAILAM E&C có cam kết thời gian sửa chữa hay trực khẩn cấp 24/7 không?', en: 'Do you guarantee fixed repair times or 24/7 emergency availability?' }, answer: { vi: 'Không. Thời gian kiểm tra và hỗ trợ phụ thuộc vào lịch kỹ sư, điều kiện an toàn và phạm vi sự cố. Chúng tôi luôn xác nhận lịch trình thực tế trước khi triển khai.', en: 'No. Support scheduling depends on engineer availability, site safety readiness and fault complexity. Realistic timelines are confirmed before mobilization.' } },
      { question: { vi: 'Khách hàng có nên tự mở tủ điện đang mang điện để kiểm tra trước không?', en: 'Should site staff open energized panels to inspect faults first?' }, answer: { vi: 'Không. Tuyệt đối tuân thủ quy trình an toàn điện và cô lập năng lượng (LOTO) của nhà máy. Chỉ nên ghi nhận thông báo cảnh báo từ bên ngoài an toàn.', en: 'No. Always follow approved plant electrical safety and LOTO procedures. Only record error displays safely from outside energized enclosures.' } },
      { question: { vi: 'Có thể tạm thời bypass liên động bảo vệ để máy chạy tiếp không?', en: 'Can protective interlocks be bypassed temporarily to keep running?' }, answer: { vi: 'Không. Chúng tôi không hướng dẫn hoặc khuyến nghị vô hiệu hóa hệ thống bảo vệ an toàn. Cần xử lý đúng nguyên nhân lỗi và kiểm tra lại chức năng bảo vệ.', en: 'No. We never prescribe bypassing or disabling protective interlocks. Root causes must be resolved properly with safety functions kept intact.' } },
      { question: { vi: 'Hỗ trợ từ xa có thể giải quyết những loại vấn đề nào?', en: 'What issues can remote engineering assistance review?' }, answer: { vi: 'Có thể rà soát log lỗi, địa chỉ I/O, scaling 4–20 mA, cấu hình Modbus/OPC UA, sai khác tài liệu và hướng dẫn nhân sự đủ năng lực tại chỗ kiểm tra theo từng bước an toàn.', en: 'Remote reviews cover error logs, I/O mapping, 4–20 mA scaling, Modbus/OPC UA configs, drawing discrepancies and guided safe checks with qualified site staff.' } },
      { question: { vi: 'Khác nhau giữa tùy chọn RFQ "Commissioning & Troubleshooting" và "Emergency System Troubleshooting"?', en: 'How do Commissioning & Troubleshooting and Emergency System Troubleshooting differ?' }, answer: { vi: 'Tùy chọn "Commissioning & Troubleshooting" bao quát chạy thử, FAT/SAT, loop check và xử lý sự cố có kế hoạch. Tùy chọn "Emergency System Troubleshooting" hiện có vẫn được giữ nguyên cho các yêu cầu liên hệ khẩn cấp hiện hữu.', en: 'Use "Commissioning & Troubleshooting" for planned FAT/SAT, loop checks and diagnostic packages. The existing "Emergency System Troubleshooting" option remains preserved on the contact form.' } },
      { question: { vi: 'Loop Check Sheet gồm những thông tin chính nào?', en: 'What is included in a typical Loop Check Sheet?' }, answer: { vi: 'Gồm mã tag, dải đo, điểm kiểm tra (ví dụ 0/25/50/75/100%), giá trị tại thiết bị, giá trị trên PLC/HMI, sai lệch ghi nhận, thiết bị thử và chữ ký xác nhận.', en: 'Tag ID, calibrated range, check points (e.g. 0/25/50/75/100%), field vs PLC/HMI values, tolerances, test gear ID and sign-off fields.' } },
      { question: { vi: 'Punch List được quản lý như thế nào sau SAT?', en: 'How is a Punch List managed after SAT?' }, answer: { vi: 'Mỗi mục tồn đọng được gán mã, mức độ ưu tiên, bộ môn chịu trách nhiệm, ghi chú xử lý và xác nhận đóng mục kèm ngày kiểm tra lại.', en: 'Each open item receives an ID, severity category, responsible owner, action note and verified closeout date.' } },
      { question: { vi: 'Sau khi xử lý lỗi xong có báo cáo kỹ thuật bàn giao không?', en: 'Is a technical report issued after troubleshooting?' }, answer: { vi: 'Có. Báo cáo tóm tắt hiện tượng ban đầu, các hạng mục đã kiểm tra, kết quả xác minh lại và đề xuất phòng ngừa tái diễn.', en: 'Yes. A concise report records initial symptoms, checks performed, verification results and preventive recommendations.' } },
    ],
  },
  finalCta: {
    heading: { vi: 'Cần hỗ trợ chạy thử hoặc rà soát sự cố?', en: 'Need Commissioning or Troubleshooting Support?' },
    description: { vi: 'Gửi mô tả hệ thống, hiện tượng lỗi hoặc kế hoạch FAT/SAT để HAILAM E&C trao đổi lịch hỗ trợ phù hợp.', en: 'Share your system overview, fault symptoms or FAT/SAT schedule to discuss an appropriate support plan.' },
    primaryCta: { vi: 'Yêu cầu báo giá hỗ trợ', en: 'Request Support Quote' },
    secondaryCta: { vi: 'Trao đổi kỹ thuật', en: 'Request Consultation' },
  },
};
