import type { ArticleContentBlock, BilingualText } from '../src/knowledge/types';

export interface TopicRichContent {
  keywords: { vi: string[]; en: string[] };
  relatedArticles: string[];
  relatedServices: BilingualText[];
  ctaText: BilingualText;
  reviewNotice?: BilingualText;
  content: {
    vi: ArticleContentBlock[];
    en: ArticleContentBlock[];
  };
}

export const TOPIC_CONTENT_PART1: Record<string, TopicRichContent> = {
  'HLVID-001': {
    keywords: {
      vi: ['PLC', 'truyền thông công nghiệp', 'Modbus', 'Profinet', 'nhiệt độ', 'áp suất', 'địa chỉ thiết bị', 'thanh ghi'],
      en: ['PLC', 'industrial communication', 'Modbus', 'Profinet', 'temperature', 'pressure', 'device addressing', 'registers'],
    },
    relatedArticles: [
      'plc-giao-tiep-voi-cam-bien-nhu-the-nao',
      'cung-cap-rj45-nhung-plc-khong-giao-tiep-duoc',
      'nguyen-ly-truyen-thong-hart',
    ],
    relatedServices: [{ vi: 'Tích hợp PLC / SCADA', en: 'PLC & SCADA Integration' }],
    ctaText: {
      vi: 'Cần hỗ trợ tích hợp mạng truyền thông PLC, chuẩn hóa bảng địa chỉ thanh ghi và ánh xạ tag SCADA?',
      en: 'Need support integrating PLC communication networks, register maps, and SCADA tag structures?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'tong-quan', text: 'Mục đích và bản chất kỹ thuật' },
        { type: 'paragraph', text: 'Khi nhiệt độ và áp suất truyền về PLC trên cùng một tuyến cáp bus công nghiệp (như RS-485 hoặc Ethernet công nghiệp), PLC không phân biệt dữ liệu dựa trên dây dẫn vật lý mà dựa trên địa chỉ thiết bị, vùng nhớ thanh ghi (register/address) và cấu trúc khung bản tin do giao thức quy định.' },
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Cơ chế phân tách dữ liệu trên đường truyền chung' },
        { type: 'list', items: [
          'Địa chỉ nút mạng (Node ID / IP Address): Mỗi bộ truyền tín hiệu hoặc bộ thu thập I/O có một định danh duy nhất trên mạng.',
          'Bản đồ thanh ghi (Register / Tag Map): Quy định rõ ô nhớ nào chứa giá trị nhiệt độ, ô nhớ nào chứa áp suất và kiểu dữ liệu tương ứng.',
          'Đơn vị và hệ số quy đổi (Scaling): Dữ liệu thô phải được ghép đúng số thanh ghi (ví dụ 16-bit hoặc 32-bit float) và hệ số chia trước khi hiển thị lên HMI/SCADA.',
        ] },
        { type: 'table', headers: ['Phương thức', 'Cách phân biệt tín hiệu', 'Điểm dễ nhầm'], rows: [
          ['Analog 4–20 mA riêng biệt', 'Từng kênh vật lý trên module AI', 'Đấu nhầm kênh tại terminal'],
          ['Truyền thông số (Fieldbus/Ethernet)', 'Địa chỉ thiết bị + địa chỉ thanh ghi', 'Lệch offset thanh ghi hoặc sai thứ tự byte'],
        ] },
        { type: 'note', title: 'Lưu ý thực tế', text: 'Khi tích hợp thiết bị đa biến, cần lưu bảng ánh xạ thanh ghi đã xác nhận cùng tài liệu nhà sản xuất vào hồ sơ hoàn công để thuận tiện bảo trì và xử lý sự cố. Đây là nội dung giải thích kỹ thuật độc lập, không phải bản chép lời video.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'overview', text: 'Purpose and Technical Concept' },
        { type: 'paragraph', text: 'When temperature and pressure readings travel to a PLC over a shared industrial bus (such as RS-485 or industrial Ethernet), the PLC does not separate values by physical wire color or pair. Instead, it identifies each variable through device addressing, register or memory offsets, and protocol frame structure.' },
        { type: 'heading', level: 2, id: 'principle', text: 'How Data Is Separated on a Shared Link' },
        { type: 'list', items: [
          'Node or IP addressing: Each transmitter or remote I/O station holds a unique network identifier.',
          'Register or tag map: Defines which register holds temperature versus pressure, along with the expected data type.',
          'Scaling and byte order: Raw values must be decoded with the matching word length (for example 16-bit integer or 32-bit float) and scaling factor before reaching HMI/SCADA displays.',
        ] },
        { type: 'table', headers: ['Signal Method', 'Separation Mechanism', 'Common Pitfall'], rows: [
          ['Dedicated 4–20 mA loops', 'Separate physical channel on AI module', 'Cross-wired terminals in marshalling cabinet'],
          ['Digital bus / Ethernet', 'Device address + register/tag mapping', 'Off-by-one register offset or swapped byte order'],
        ] },
        { type: 'note', title: 'Engineering Note', text: 'Always archive the verified register map alongside OEM manuals inside the as-built package to streamline commissioning and troubleshooting. This is an independent technical explanation, not a verified video transcript.' },
      ],
    },
  },

  'HLVID-002': {
    keywords: {
      vi: ['HART', '4-20 mA', 'FSK', 'truyền thông đo lường', 'transmitter thông minh', 'chẩn đoán thiết bị'],
      en: ['HART', '4-20 mA', 'FSK', 'smart transmitter', 'diagnostics', 'hybrid communication'],
    },
    relatedArticles: [
      'tin-hieu-420-ma-truyen-duoc-bao-xa',
      'so-sanh-tin-hieu-010-v-va-420-ma',
      'plc-nhan-tin-hieu-da-du-de-xac-nhan-loop-dung-chua',
    ],
    relatedServices: [{ vi: 'Đặc tính kỹ thuật và thiết kế đo lường', en: 'Instrumentation Specification and Engineering' }],
    ctaText: {
      vi: 'Cần tư vấn thiết kế vòng đo 4–20 mA/HART, chọn transmitter thông minh hoặc kiểm tra tương thích điện trở vòng?',
      en: 'Need support designing 4–20 mA/HART loops, selecting smart transmitters, or checking loop resistance?',
    },
    reviewNotice: {
      vi: 'Kiểm tra điện trở tải tối thiểu/tối đa và tài liệu chuẩn HART chính thức trước khi chốt thiết kế phần cứng.',
      en: 'Verify minimum/maximum loop resistance and official HART documentation before finalizing hardware design.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'dinh-nghia', text: 'Định nghĩa và mục đích' },
        { type: 'paragraph', text: 'HART (Highway Addressable Remote Transducer) là giao thức truyền thông lai phổ biến trong đo lường công nghiệp, cho phép truyền đồng thời tín hiệu analog 4–20 mA và dữ liệu số hai chiều trên cùng một đôi dây cáp xoắn đôi.' },
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý điều chế FSK trên nền 4–20 mA' },
        { type: 'paragraph', text: 'Dòng điện DC 4–20 mA biểu diễn giá trị biến quá trình chính (PV) phục vụ điều khiển liên tục. Giao thức HART chồng lên đó một tín hiệu số AC biên độ nhỏ theo kỹ thuật điều chế dịch tần (FSK), trong đó giá trị trung bình của sóng AC bằng 0 nên không làm sai lệch giá trị dòng DC đang đo ở điều kiện thiết kế chuẩn.' },
        { type: 'table', headers: ['Tiêu chí', 'Analog 4–20 mA thuần', 'Giao tiếp số trên nền HART'], rows: [
          ['Thông tin truyền', 'Chỉ 1 biến quá trình (PV)', 'PV, biến phụ (SV/TV/QV), tham số cấu hình, chẩn đoán'],
          ['Tính năng điều khiển', 'Liên tục, tốc độ đáp ứng nhanh', 'Phù hợp cấu hình, hiệu chuẩn và giám sát trạng thái'],
          ['Yêu cầu mạch', 'Nguồn vòng và tải phù hợp', 'Cần điện trở vòng tối thiểu để giao tiếp bộ cầm tay/modem'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Lưu ý kỹ thuật khi triển khai' },
        { type: 'list', items: [
          'Đảm bảo tổng điện trở vòng nằm trong giới hạn cho phép của cả transmitter lẫn chuẩn HART (thường kiểm tra tài liệu thiết bị cụ thể).',
          'Khi dùng bộ cách ly (barrier/isolator), chọn loại có hỗ trợ xuyên suốt tín hiệu HART nếu cần cấu hình từ phòng điều khiển.',
          'Dùng tính năng mô phỏng dòng (loop test) có kiểm soát trước khi đưa tín hiệu vào vận hành tự động.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'definition', text: 'Definition and Purpose' },
        { type: 'paragraph', text: 'HART (Highway Addressable Remote Transducer) is a widely adopted hybrid protocol in industrial instrumentation that carries both a 4–20 mA analog signal and two-way digital communication over the same twisted-pair wiring.' },
        { type: 'heading', level: 2, id: 'principle', text: 'FSK Digital Modulation Over 4–20 mA' },
        { type: 'paragraph', text: 'The DC 4–20 mA current continuously represents the primary process variable (PV) for control. HART superimposes a low-amplitude AC digital signal using Frequency Shift Keying (FSK). Because the average value of the AC waveform is zero, it does not disturb the underlying analog process measurement under normal loop design conditions.' },
        { type: 'table', headers: ['Criterion', 'Pure 4–20 mA Analog', 'HART Digital Overlay'], rows: [
          ['Information carried', 'Single primary variable (PV)', 'PV, secondary variables, configuration, and diagnostics'],
          ['Primary use', 'Continuous real-time control', 'Configuration, calibration, and asset diagnostics'],
          ['Loop requirement', 'Suitable supply and load', 'Minimum loop resistance required for communicator/modem'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Engineering Considerations' },
        { type: 'list', items: [
          'Verify total loop resistance satisfies both the transmitter compliance limit and HART communication requirements specified by the OEM.',
          'When signal isolators or intrinsic safety barriers are used, select HART pass-through models if remote access from the control room is required.',
          'Coordinate forced current (loop test) checks safely before placing the loop into automatic control.',
        ] },
      ],
    },
  },

  'HLVID-003': {
    keywords: {
      vi: ['Vortex flowmeter', 'lưu lượng kế Vortex', 'xoáy Karman', 'đo hơi nước', 'lưu lượng khí', 'lắp đặt'],
      en: ['Vortex flowmeter', 'Karman vortex', 'steam flow', 'gas flow', 'flow measurement', 'straight run'],
    },
    relatedArticles: [
      'flowmeter-do-luu-luong-nhu-the-nao',
      'nguyen-ly-luu-luong-ke-dien-tu',
      'sai-so-do-luu-luong-khi-ong-khong-day',
    ],
    relatedServices: [{ vi: 'Đo lường lưu lượng và thiết bị đo', en: 'Flow Measurement and Instrumentation' }],
    ctaText: {
      vi: 'Cần hỗ trợ chọn lưu lượng kế Vortex cho đường hơi, khí nén hoặc chất lỏng sạch và kiểm tra đoạn ống thẳng?',
      en: 'Need support sizing a vortex flowmeter for steam, gas, or clean liquid lines and checking straight-run piping?',
    },
    reviewNotice: {
      vi: 'Thông số đoạn ống thẳng thượng/hạ lưu, số Reynolds tối thiểu và bù áp suất–nhiệt độ cần xác nhận theo tài liệu nhà sản xuất.',
      en: 'Confirm upstream/downstream straight-run lengths, minimum Reynolds number, and P/T compensation requirements against OEM sizing data.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý dãy xoáy Karman' },
        { type: 'paragraph', text: 'Lưu lượng kế Vortex hoạt động dựa trên hiện tượng dãy xoáy Karman: khi lưu chất đi qua một thanh cản (bluff body) đặt trong lòng ống, các xoáy chất lỏng hoặc khí tách ra luân phiên ở hai phía sau thanh cản. Tần số tạo xoáy tỷ lệ thuận với vận tốc dòng chảy trong vùng làm việc ổn định.' },
        { type: 'heading', level: 2, id: 'ung-dung', text: 'Ứng dụng điển hình và ưu điểm' },
        { type: 'list', items: [
          'Phù hợp cho hơi nước bão hòa/quá nhiệt, khí nén, khí công nghiệp và chất lỏng độ nhớt thấp, sạch.',
          'Không có bộ phận chuyển động cơ khí trong dòng chảy, giúp giảm hao mòn bảo trì.',
          'Có thể tích hợp cảm biến nhiệt độ và áp suất (dạng đa biến) khi cần quy đổi lưu lượng khối lượng cho hơi hoặc khí.',
        ] },
        { type: 'table', headers: ['Yếu tố kiểm tra', 'Ý nghĩa đối với Vortex'], rows: [
          ['Rung động đường ống', 'Có thể tạo xung nhiễu giống tần số xoáy nếu không gia cố giá đỡ'],
          ['Lưu lượng rất thấp', 'Dưới ngưỡng Reynolds tối thiểu tín hiệu xoáy yếu hoặc mất'],
          ['Đoạn ống thẳng', 'Cần bố trí đủ khoảng cách sau co, van, bộ giảm chấn để ổn định dòng'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'So sánh nhanh trước khi chọn thiết bị' },
        { type: 'paragraph', text: 'Nếu lưu chất là nước thải dẫn điện có cặn lơ lửng hoặc yêu cầu đo lưu lượng rất thấp, lưu lượng kế điện từ (Magmeter) thường phù hợp hơn. Ngược lại, với hơi nước và khí khô không dẫn điện, Vortex là lựa chọn đáng cân nhắc khi đã tính đủ bù nhiệt độ/áp suất.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'principle', text: 'Karman Vortex Shedding Principle' },
        { type: 'paragraph', text: 'A vortex flowmeter operates on the Karman vortex shedding effect. As fluid passes a bluff body mounted across the pipe, vortices shed alternately from each side. Within the meter operating envelope, the shedding frequency is directly proportional to fluid velocity.' },
        { type: 'heading', level: 2, id: 'applications', text: 'Typical Applications and Strengths' },
        { type: 'list', items: [
          'Well suited for saturated or superheated steam, compressed air, industrial gases, and clean low-viscosity liquids.',
          'Contains no moving mechanical parts inside the flow stream, lowering mechanical wear.',
          'Often paired with temperature and pressure compensation when mass or standard volumetric flow is required for steam or gas.',
        ] },
        { type: 'table', headers: ['Check Item', 'Impact on Vortex Metering'], rows: [
          ['Pipe vibration', 'External vibration can introduce false pulses if piping is poorly supported'],
          ['Low flow rate', 'Below minimum Reynolds number, vortex shedding becomes weak or drops out'],
          ['Straight pipe runs', 'Needed after elbows, reducers, and valves to maintain stable flow profile'],
        ] },
        { type: 'heading', level: 2, id: 'comparison', text: 'Quick Selection Context' },
        { type: 'paragraph', text: 'For conductive slurries or wastewater containing solids, an electromagnetic flowmeter is typically more suitable. For non-conductive gases and steam lines, vortex metering is a strong candidate once operating conditions and P/T compensation are properly engineered.' },
      ],
    },
  },

  'HLVID-004': {
    keywords: {
      vi: ['điện mặt trời', 'hydrogen xanh', 'điện phân', 'pin nhiên liệu', 'lưu trữ năng lượng', 'giám sát EMS'],
      en: ['solar power', 'green hydrogen', 'electrolysis', 'fuel cell', 'energy storage', 'energy monitoring'],
    },
    relatedArticles: [
      'cause-effect-trong-dieu-khien-cong-nghiep',
      'i-o-list-tu-p-id-den-plc-va-dcs',
      'instrument-selection-va-lua-chon-transmitter',
    ],
    relatedServices: [{ vi: 'Kỹ thuật năng lượng và tự động hóa', en: 'Energy & Automation Engineering' }],
    ctaText: {
      vi: 'Cần trao đổi về giải pháp giám sát năng lượng, đo lường và tự động hóa cho hệ thống lưu trữ năng lượng?',
      en: 'Need engineering input on energy monitoring, instrumentation, and automation for energy storage systems?',
    },
    reviewNotice: {
      vi: 'Các hệ thống liên quan đến hydrogen có yêu cầu nghiêm ngặt về phân vùng nguy hiểm cháy nổ và an toàn quá trình; luôn rà soát theo quy chuẩn chuyên ngành áp dụng.',
      en: 'Hydrogen systems involve strict hazardous-area classification and process safety requirements; always verify against applicable codes and standards.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'chu-trinh', text: 'Tổng quan chu trình năng lượng' },
        { type: 'paragraph', text: 'Mô hình chuyển đổi từ điện mặt trời sang hydrogen và phát điện trở lại gồm ba giai đoạn chính: thu nhận điện DC/AC từ hệ PV, sử dụng điện dư để điện phân nước tạo khí hydrogen (kèm nén và lưu trữ), sau đó cấp hydrogen cho pin nhiên liệu (fuel cell) để tạo điện khi phụ tải tăng hoặc thiếu bức xạ.' },
        { type: 'heading', level: 2, id: 'vai-tro-ic', text: 'Vai trò của đo lường và điều khiển' },
        { type: 'list', items: [
          'Giám sát công suất phát PV, phụ tải và trạng thái bộ biến đổi để điều phối năng lượng dư.',
          'Đo áp suất, nhiệt độ, lưu lượng khí và độ tinh khiết/độ ẩm tại cụm điện phân, nén và bình chứa.',
          'Thiết kế liên động an toàn (dò khí rò rỉ, dừng khẩn cấp) tách biệt rõ với lớp điều khiển vận hành thông thường.',
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Lưu ý hiệu suất và an toàn' },
        { type: 'paragraph', text: 'Chuỗi chuyển đổi nhiều tầng luôn đi kèm tổn hao ở từng công đoạn (điện phân, nén khí, pin nhiên liệu), do đó việc đánh giá bài toán kinh tế – kỹ thuật cần dựa trên số liệu thực tế của phụ tải và chi phí thiết bị thay vì chỉ dựa vào khái niệm lý thuyết.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'cycle', text: 'Overview of the Energy Storage Cycle' },
        { type: 'paragraph', text: 'A solar-to-hydrogen-to-power cycle links three stages: generating electricity from a PV array, using surplus power for water electrolysis (with compression and storage), and feeding stored hydrogen into a fuel cell to regenerate electricity when demand rises or solar output drops.' },
        { type: 'heading', level: 2, id: 'ic-role', text: 'Role of Instrumentation and Control' },
        { type: 'list', items: [
          'Monitoring PV generation, load profiles, and power converter states to dispatch surplus energy.',
          'Measuring pressure, temperature, flow, and gas quality across electrolysis, compression, and storage skids.',
          'Implementing dedicated safety interlocks (gas detection, emergency shutdown) segregated from basic process control.',
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Efficiency and Safety Considerations' },
        { type: 'paragraph', text: 'Multi-stage energy conversion introduces losses at electrolysis, compression, and fuel-cell conversion. Feasibility assessments should rely on verified site load profiles and OEM efficiency curves rather than theoretical concepts alone.' },
      ],
    },
  },

  'HLVID-005': {
    keywords: {
      vi: ['kiểm tra loop', 'loop check', 'PLC', '4-20 mA', 'xác nhận tín hiệu', 'chạy thử'],
      en: ['loop check', 'loop verification', 'PLC', '4-20 mA', 'commissioning', 'scaling'],
    },
    relatedArticles: [
      'loop-diagram-va-duong-di-tin-hieu-420-ma',
      'i-o-list-tu-p-id-den-plc-va-dcs',
      'nguyen-ly-truyen-thong-hart',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần xây dựng quy trình Loop Check, danh mục kiểm tra I/O và hồ sơ chạy thử (commissioning) cho dự án?',
      en: 'Need structured loop-check procedures, I/O verification lists, and commissioning documentation?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'phan-biet', text: 'Nhận tín hiệu ở PLC khác gì xác nhận loop đúng?' },
        { type: 'paragraph', text: 'Việc màn hình PLC hiển thị một con số khác 0 hoặc biến thiên nhẹ chỉ chứng minh mạch điện đang thông và module AI đọc được dòng điện. Điều đó chưa đủ để khẳng định cảm biến đúng tag, đúng dải đo, đúng chiều đấu nối hay logic cảnh báo/liên động sẽ kích hoạt chính xác.' },
        { type: 'table', headers: ['Hạng mục', 'Chỉ thấy tín hiệu tại PLC', 'Kiểm tra loop hoàn chỉnh (Loop Check)'], rows: [
          ['Định danh tag', 'Chưa chắc đúng thiết bị hiện trường', 'Xác nhận đúng tag P&ID, đúng hộp nối và terminal'],
          ['Dải đo & Scaling', 'Có thể sai LRV/URV hoặc đơn vị', 'Kiểm tra các điểm chuẩn (ví dụ 0/25/50/75/100% dải)'],
          ['Cảnh báo & lỗi dây', 'Chưa kiểm chứng ngưỡng alarm', 'Xác nhận HH/H/L/LL và phản ứng khi đứt cáp/bão hòa'],
          ['Chấp hành/SCADA', 'Chưa xác nhận giao diện vận hành', 'Đối chiếu giá trị hiển thị, xu hướng và quyền thao tác'],
        ] },
        { type: 'heading', level: 2, id: 'quy-trinh', text: 'Các bước kiểm tra thực tiễn' },
        { type: 'paragraph', text: 'Thực hiện kiểm tra end-to-end từ đầu cực cảm biến hoặc bộ phát dòng mẫu đến màn hình SCADA/HMI, bao gồm đối chiếu chiều tác động Fail-Safe của van điều khiển (nếu có) và ký xác nhận biên bản theo từng loop.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'distinction', text: 'PLC Signal Presence vs Complete Loop Verification' },
        { type: 'paragraph', text: 'Seeing a non-zero or fluctuating reading inside a PLC only proves electrical continuity and basic AI card operation. It does not confirm that the reading belongs to the correct field tag, uses the right engineering range, or triggers alarms and interlocks accurately.' },
        { type: 'table', headers: ['Check Area', 'Signal Presence Only', 'Complete Loop Verification'], rows: [
          ['Tag identity', 'Risk of swapped field signals', 'Confirmed from field tag through JB and marshalling to PLC'],
          ['Range & scaling', 'LRV/URV or unit mismatch possible', 'Verified across test points (e.g., 0/25/50/75/100% span)'],
          ['Alarms & fault states', 'Unverified trip/alarm response', 'Confirmed HH/H/L/LL and open-wire/NAMUR fault behavior'],
          ['HMI / SCADA check', 'Unconfirmed operator view', 'Display units, trends, and operator tags reconciled'],
        ] },
        { type: 'heading', level: 2, id: 'workflow', text: 'Recommended Practice' },
        { type: 'paragraph', text: 'Execute end-to-end checks from the field terminals (or calibrated current source) right up to the operator workstation, including fail-safe action verification for final control elements, and record formal sign-off per loop tag.' },
      ],
    },
  },

  'HLVID-006': {
    keywords: {
      vi: ['P&ID', 'lắp đặt transmitter', 'Hook-up', 'Datasheet', 'Loop Diagram', 'Cable Schedule'],
      en: ['P&ID', 'transmitter installation', 'hook-up drawing', 'datasheet', 'loop diagram', 'cable schedule'],
    },
    relatedArticles: [
      'doc-so-do-p-id',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
      'instrument-datasheet-la-gi',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần triển khai bộ hồ sơ lắp đặt transmitter hoàn chỉnh từ P&ID (Datasheet, Hook-up, Loop Diagram, Cable Schedule)?',
      en: 'Need a complete transmitter installation package developed from your P&ID (datasheets, hook-ups, loop diagrams, cable schedules)?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'van-de', text: 'Vì sao P&ID chưa đủ để thi công hiện trường?' },
        { type: 'paragraph', text: 'P&ID chỉ thể hiện mối liên kết công nghệ và chức năng đo lường – điều khiển. Nó không quy định cụ thể kích thước ren kết nối quá trình, vật liệu làm kín, phụ kiện ống xung, vị trí giá đỡ, tuyến cáp hay sơ đồ đấu dây từng chân terminal.' },
        { type: 'heading', level: 2, id: 'tai-lieu', text: 'Các tài liệu bắt buộc đi kèm' },
        { type: 'table', headers: ['Tài liệu', 'Câu hỏi trả lời khi lắp đặt'], rows: [
          ['Instrument Index', 'Tag nào tồn tại, gắn trên tuyến ống hay bồn nào?'],
          ['Instrument Datasheet', 'Model, dải đo, kết nối quá trình và cấp bảo vệ nào?'],
          ['Instrument Hook-up (Installation Detail)', 'Cần valve manifold, ống xung, phụ kiện lắp đặt gì?'],
          ['Location Layout', 'Đặt thiết bị và hộp nối tại cao độ, tọa độ nào để dễ bảo trì?'],
          ['Loop Diagram & Cable Schedule', 'Kéo cáp loại nào, đi tuyến nào và đấu vào chân nào?'],
        ] },
        { type: 'note', title: 'Kinh nghiệm dự án', text: 'Thiếu bản vẽ hook-up hoặc datasheet rõ ràng là nguyên nhân phổ biến gây đặt sai phụ kiện ren/bích, lắp ngược hướng dòng chảy hoặc đặt transmitter ở vị trí không tiếp cận được khi hiệu chuẩn.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'why', text: 'Why a P&ID Alone Is Not Enough for Installation' },
        { type: 'paragraph', text: 'A P&ID communicates process relationships and functional control intent. It omits physical details required by construction crews such as process connection sizes, wetted materials, manifold valves, mounting elevations, cable routes, and terminal-by-terminal wiring.' },
        { type: 'heading', level: 2, id: 'deliverables', text: 'Essential Supporting Deliverables' },
        { type: 'table', headers: ['Document', 'Installation Question Answered'], rows: [
          ['Instrument Index', 'Which tags exist and on which line or vessel?'],
          ['Instrument Datasheet', 'What range, process connection, material, and enclosure rating?'],
          ['Hook-up / Installation Detail', 'Which manifolds, impulse tubing, syphons, and brackets are needed?'],
          ['Instrument Location Layout', 'Where is the device mounted for safe access and drainage?'],
          ['Loop Diagram & Cable Schedule', 'Which cable type, route, and terminal assignments connect the loop?'],
        ] },
        { type: 'note', title: 'Field Lesson', text: 'Missing datasheets or hook-up details commonly lead to mismatched fittings, improper drain/vent orientation, or instruments mounted out of reach for routine calibration.' },
      ],
    },
  },

  'HLVID-007': {
    keywords: {
      vi: ['Instrument Selection', 'lựa chọn transmitter', 'dải đo', 'môi chất', 'vật liệu tiếp xúc', 'độ chính xác'],
      en: ['Instrument Selection', 'transmitter selection', 'wetted materials', 'process conditions', 'range'],
    },
    relatedArticles: [
      'instrument-datasheet-la-gi',
      'instrument-specification-la-gi',
      'chon-radar-hay-ultrasonic-de-do-muc',
    ],
    relatedServices: [{ vi: 'Lựa chọn và cung cấp thiết bị đo', en: 'Instrumentation Selection and Supply' }],
    ctaText: {
      vi: 'Cần hỗ trợ đánh giá kỹ thuật và lựa chọn transmitter phù hợp với môi chất và điều kiện vận hành thực tế?',
      en: 'Need technical support selecting transmitters suited to your process fluid and operating envelope?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'muc-tieu', text: 'Mục tiêu của Instrument Selection' },
        { type: 'paragraph', text: 'Lựa chọn transmitter đúng ngay từ bước thiết kế giúp tối ưu độ tin cậy đo lường, hạn chế ăn mòn, tránh đầu tư quá mức không cần thiết và đảm bảo tương thích với hệ điều khiển hiện hữu.' },
        { type: 'heading', level: 2, id: 'tieu-chi', text: 'Sáu nhóm thông tin cốt lõi cần rà soát' },
        { type: 'list', items: [
          'Đặc tính môi chất: lỏng/khí/hơi, độ dẫn điện, độ nhớt, tính ăn mòn, cặn rắn hoặc khả năng kết tinh.',
          'Điều kiện làm việc: nhiệt độ và áp suất bình thường, cực đại và thiết kế (kể cả điều kiện vệ sinh CIP/SIP nếu có).',
          'Dải đo và độ chính xác yêu cầu: dải vận hành thực tế cần nằm ở vùng làm việc ổn định của cảm biến.',
          'Vật liệu tiếp xúc (wetted parts) và kết nối cơ khí (bích/ren/clamp).',
          'Tín hiệu đầu ra, nguồn cấp và giao thức (4–20 mA, HART, bus số).',
          'Điều kiện môi trường hiện trường: IP, nhiệt độ môi trường, yêu cầu phòng nổ nếu khu vực có nguy cơ cháy nổ.',
        ] },
        { type: 'heading', level: 2, id: 'sai-lam', text: 'Sai sót thường gặp' },
        { type: 'paragraph', text: 'Chỉ chọn thiết bị theo kích thước đường ống hoặc giá thấp nhất mà bỏ qua áp suất thiết kế, khả năng tương thích hóa chất hay yêu cầu lắp đặt thực tế là lỗi phổ biến khiến cảm biến nhanh hỏng hoặc sai số lớn.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'purpose', text: 'Goal of Instrument Selection' },
        { type: 'paragraph', text: 'Proper transmitter selection during design improves measurement reliability, prevents premature corrosion or fouling, avoids unnecessary overspending, and ensures clean integration with the plant control system.' },
        { type: 'heading', level: 2, id: 'criteria', text: 'Six Core Parameters to Review' },
        { type: 'list', items: [
          'Fluid properties: liquid/gas/steam phase, conductivity, viscosity, corrosiveness, suspended solids, or coating risk.',
          'Operating envelope: normal, maximum, and design temperature/pressure (including washdown or CIP cycles if applicable).',
          'Range and required accuracy: normal operation should sit inside the sensor stable measuring range.',
          'Wetted materials and mechanical process connections (flange, thread, or sanitary clamp).',
          'Output signal, power supply, and communication protocol (4–20 mA, HART, or digital bus).',
          'Ambient environment: ingress protection (IP), ambient temperature, and hazardous-area rating where required.',
        ] },
        { type: 'heading', level: 2, id: 'pitfall', text: 'Common Mistake' },
        { type: 'paragraph', text: 'Selecting instruments solely by line size or lowest unit price—while overlooking chemical compatibility, design pressure, or installation constraints—often drives chronic drift or early failure in service.' },
      ],
    },
  },

  'HLVID-008': {
    keywords: {
      vi: ['Cable Schedule', 'bảng cáp', 'tuyến cáp', 'mã cáp', 'tiết diện cáp', 'Loop Diagram'],
      en: ['Cable Schedule', 'cable routing', 'cable tag', 'conductor size', 'traceability', 'loop diagram'],
    },
    relatedArticles: [
      'loop-diagram-va-duong-di-tin-hieu-420-ma',
      'dau-shield-va-nhieu-tin-hieu',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
    ],
    relatedServices: [{ vi: 'Kỹ thuật điện và đo lường', en: 'Electrical and Instrumentation Engineering' }],
    ctaText: {
      vi: 'Cần lập Cable Schedule, bóc tách khối lượng cáp và kiểm tra sụt áp sơ bộ cho hệ thống điện – đo lường?',
      en: 'Need support preparing a Cable Schedule, material take-offs, and preliminary cable voltage drop checks?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'dinh-nghia', text: 'Vai trò của Cable Schedule' },
        { type: 'paragraph', text: 'Cable Schedule (bảng thống kê cáp) là tài liệu quản lý toàn bộ tuyến cáp trong dự án, phục vụ mua sắm khối lượng cáp, lập danh sách nhãn cáp (cable tag), kéo cáp ngoài công trường và truy tìm sự cố tuyến dây về sau.' },
        { type: 'table', headers: ['Tiêu chí', 'Cable Schedule', 'Loop Diagram'], rows: [
          ['Mục tiêu chính', 'Quản lý danh mục tuyến cáp và khối lượng', 'Hiển thị đường đi tín hiệu từng loop đo/điều khiển'],
          ['Thông tin cốt lõi', 'Mã cáp, điểm đi/đến, loại/tiết diện, chiều dài, máng cáp', 'Số chân terminal, màu dây/số lõi, nguồn cấp, barrier, tag PLC'],
          ['Người sử dụng chính', 'Mua sắm, đội kéo cáp, QA/QC tuyến dây', 'Kỹ sư I&C, đấu nối tủ, chạy thử Loop Check, bảo trì'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Nguyên tắc truy tìm tuyến cáp' },
        { type: 'paragraph', text: 'Mỗi mã cáp cần là duy nhất và liên kết nhất quán với Instrument Index, sơ đồ mặt bằng máng cáp (tray layout) và Loop Diagram. Luôn phân tách rõ nhóm cáp tín hiệu analog/truyền thông với cáp động lực để giảm nhiễu điện từ.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'definition', text: 'Role of the Cable Schedule' },
        { type: 'paragraph', text: 'The Cable Schedule is the master register of project cables, supporting bulk cable procurement, tag printing, field pulling, and long-term routing traceability across plant expansions and maintenance.' },
        { type: 'table', headers: ['Criterion', 'Cable Schedule', 'Loop Diagram'], rows: [
          ['Primary goal', 'Track cable inventory, routing, and quantities', 'Trace signal continuity for one control/measurement loop'],
          ['Core data', 'Cable tag, From/To, type, size, length, tray route', 'Terminal numbers, wire cores, power source, barrier, PLC address'],
          ['Main users', 'Procurement, cable-pulling crews, QA/QC', 'I&C engineers, panel wiremen, commissioning, maintenance'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Traceability Best Practice' },
        { type: 'paragraph', text: 'Assign a unique cable tag cross-referenced to the Instrument Index, cable tray routing drawings, and Loop Diagrams. Maintain clear separation between analog/communication cables and power feeders to minimize electromagnetic interference.' },
      ],
    },
  },

  'HLVID-009': {
    keywords: {
      vi: ['Loop Diagram', 'sơ đồ vòng', '4-20 mA', 'junction box', 'marshalling', 'đấu nối'],
      en: ['Loop Diagram', '4-20 mA loop', 'junction box', 'marshalling cabinet', 'wiring'],
    },
    relatedArticles: [
      'cable-schedule-va-truy-tim-tuyen-cap',
      'plc-nhan-tin-hieu-da-du-de-xac-nhan-loop-dung-chua',
      'tin-hieu-420-ma-truyen-duoc-bao-xa',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần lập Loop Diagram chuẩn hóa cho từng vòng đo 4–20 mA và hỗ trợ kiểm tra chéo đấu nối tủ?',
      en: 'Need standardized Loop Diagrams for your 4–20 mA loops and cabinet cross-wiring verification?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'cau-truc', text: 'Bốn vùng thông tin trên một Loop Diagram' },
        { type: 'paragraph', text: 'Một bản vẽ Loop Diagram (sơ đồ vòng đo) thường mô tả trọn vẹn đường đi tín hiệu của một tag thiết bị từ hiện trường đến hệ điều khiển, giúp kỹ sư đấu nối, chạy thử và bảo trì lần lỗi nhanh mà không phải mở nhiều bản vẽ rời.' },
        { type: 'list', items: [
          'Khu vực hiện trường (Field): tag thiết bị, cực tính (+/-), nguồn cấp loop (2 dây hay 4 dây), điểm nối đất shield.',
          'Hộp nối trung gian (Junction Box): mã JB, thanh đấu dây và số cặp cáp nhánh.',
          'Tủ Marshalling / Interface: thanh đấu dây, cầu chì/tách tuyến, bộ cách ly hoặc barrier (nếu có).',
          'Hệ thống PLC / DCS: tủ, rack/slot/channel, địa chỉ phần mềm và dải quy đổi (LRV/URV).',
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Điểm khác biệt so với Cable Schedule' },
        { type: 'paragraph', text: 'Trong khi Cable Schedule trả lời câu hỏi cáp đi từ đâu đến đâu và dài bao nhiêu, Loop Diagram tập trung vào logic điện của từng vòng tín hiệu cụ thể: cực dương/âm đi qua những chân terminal nào và cấp nguồn ở phía nào.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'structure', text: 'Four Signal Zones on a Loop Diagram' },
        { type: 'paragraph', text: 'A Loop Diagram documents the complete electrical signal path of a single instrument tag from the field device to the control system, allowing technicians to wire, test, and troubleshoot from one consolidated drawing.' },
        { type: 'list', items: [
          'Field zone: instrument tag, polarity (+/-), 2-wire or 4-wire power arrangement, and shield termination.',
          'Junction Box (JB): JB tag, terminal strip numbering, and branch cable pair assignment.',
          'Marshalling / Interface cabinet: terminals, fuses or disconnectors, isolators, or barriers where used.',
          'PLC / DCS zone: cabinet, rack/slot/channel, software tag reference, and configured range (LRV/URV).',
        ] },
        { type: 'heading', level: 2, id: 'distinction', text: 'Distinction from a Cable Schedule' },
        { type: 'paragraph', text: 'Whereas a Cable Schedule tracks cable runs, lengths, and bulk quantities, a Loop Diagram shows the exact electrical continuity of an individual loop—down to terminal numbers, polarity, and power-supply location.' },
      ],
    },
  },

  'HLVID-010': {
    keywords: {
      vi: ['Cause and Effect', 'ma trận C&E', 'liên động', 'interlock', 'dừng khẩn cấp', 'hệ điều khiển'],
      en: ['Cause and Effect', 'C&E matrix', 'interlock logic', 'control system', 'trip logic'],
    },
    relatedArticles: [
      'i-o-list-tu-p-id-den-plc-va-dcs',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
      'vai-tro-cua-control-valve',
    ],
    relatedServices: [{ vi: 'Kỹ thuật hệ thống điều khiển', en: 'Control System Engineering' }],
    ctaText: {
      vi: 'Cần hỗ trợ xây dựng ma trận Cause & Effect, kịch bản liên động và kiểm thử logic FAT/SAT?',
      en: 'Need engineering support drafting Cause & Effect matrices, interlock narratives, and FAT/SAT logic testing?',
    },
    reviewNotice: {
      vi: 'Các liên động liên quan đến an toàn quá trình (SIS/ESD) cần được rà soát độc lập bởi kỹ sư an toàn quá trình theo quy chuẩn dự án.',
      en: 'Safety-related interlocks (SIS/ESD) require independent process safety review in accordance with project standards.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'cau-truc', text: 'Cấu trúc ma trận Cause & Effect (C&E)' },
        { type: 'paragraph', text: 'Ma trận Cause & Effect là bảng liên kết trực quan giữa nguyên nhân kích hoạt (Cause – đặt theo hàng) và hành động đáp ứng (Effect – đặt theo cột). Tài liệu này đóng vai trò cầu nối giữa kỹ sư công nghệ, kỹ sư an toàn và lập trình viên PLC/DCS.' },
        { type: 'table', headers: ['Thành phần', 'Ví dụ điển hình'], rows: [
          ['Cause (Nguyên nhân)', 'Áp suất quá cao (PSHH), mức bồn quá thấp (LSLL), nhấn nút dừng khẩn cấp'],
          ['Effect (Tác động)', 'Đóng van cô lập (XV), dừng bơm, phát cảnh báo còi/đèn tại SCADA'],
          ['Ghi chú logic', 'Thời gian trễ (delay), chế độ chốt (latch), điều kiện reset bằng tay'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Thực hành tốt khi rà soát' },
        { type: 'paragraph', text: 'Cần phân biệt rõ giữa liên động vận hành thông thường và liên động dừng an toàn; đồng thời kiểm chứng từng ô giao điểm giữa hàng và cột trong giai đoạn FAT/SAT để tránh bỏ sót hành động hoặc kích hoạt ngược chiều.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'structure', text: 'Structure of a Cause & Effect (C&E) Matrix' },
        { type: 'paragraph', text: 'A Cause & Effect matrix cross-references initiating conditions (Causes listed as rows) against resulting equipment actions (Effects listed as columns). It aligns process engineers, safety reviewers, and PLC/DCS programmers on a single readable logic sheet.' },
        { type: 'table', headers: ['Element', 'Typical Example'], rows: [
          ['Cause (Initiator)', 'High-high pressure (PSHH), low-low tank level (LSLL), emergency stop push button'],
          ['Effect (Action)', 'Close isolation valve (XV), stop pump, raise HMI/SCADA alarm'],
          ['Logic modifier', 'Time delay, latched trip condition, manual reset requirement'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Review Best Practice' },
        { type: 'paragraph', text: 'Clearly segregate normal process interlocks from safety-critical shutdown functions, and test every active matrix intersection during FAT/SAT to avoid missed actions or inverted output logic.' },
      ],
    },
  },

  'HLVID-011': {
    keywords: {
      vi: ['Instrument Specification', 'đặc tính kỹ thuật', 'datasheet', 'mua sắm', 'tiêu chuẩn thiết bị'],
      en: ['Instrument Specification', 'technical specification', 'datasheet', 'procurement', 'standards'],
    },
    relatedArticles: [
      'instrument-datasheet-la-gi',
      'instrument-index-trong-quan-ly-du-lieu-thiet-bi',
      'instrument-selection-va-lua-chon-transmitter',
    ],
    relatedServices: [{ vi: 'Đặc tính kỹ thuật và thiết kế đo lường', en: 'Instrumentation Specification and Engineering' }],
    ctaText: {
      vi: 'Cần hỗ trợ soạn thảo Instrument Specification và bộ hồ sơ mời thầu thiết bị đo lường rõ ràng, đồng bộ?',
      en: 'Need support preparing Instrument Specifications and clear technical procurement packages?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vai-tro', text: 'Instrument Specification là gì?' },
        { type: 'paragraph', text: 'Instrument Specification (đặc tính kỹ thuật chung) là tài liệu dạng văn bản quy định các yêu cầu kỹ thuật tổng thể áp dụng cho cả nhóm thiết bị đo trong dự án: triết lý thiết kế, vật liệu chuẩn, cấp bảo vệ, phương thức hiệu chuẩn, đóng gói và hồ sơ bàn giao.' },
        { type: 'table', headers: ['Tiêu chí', 'Instrument Specification', 'Instrument Datasheet'], rows: [
          ['Phạm vi áp dụng', 'Áp dụng chung cho cả gói/loại thiết bị', 'Áp dụng riêng cho từng mã tag hoặc nhóm tag giống nhau'],
          ['Định dạng', 'Tài liệu thuyết minh theo mục', 'Bảng thông số điền dữ liệu có cấu trúc'],
          ['Nội dung chính', 'Yêu cầu thiết kế, kiểm tra, tài liệu, thử nghiệm', 'Điều kiện công nghệ, dải đo, ren/bích, nguồn, vật liệu cụ thể'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Tránh mâu thuẫn giữa hai tài liệu' },
        { type: 'paragraph', text: 'Nếu hai tài liệu cùng ghi một thông số nhưng khác giá trị (ví dụ cấp bảo vệ vỏ hoặc giao thức tín hiệu), nhà cung cấp sẽ báo giá sai hoặc phát sinh chi phí điều chỉnh. Luôn rà soát đồng bộ Specification với Datasheet trước khi phát hành.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'role', text: 'What Is an Instrument Specification?' },
        { type: 'paragraph', text: 'An Instrument Specification is a narrative engineering document setting general technical rules for an entire instrument category or project package—covering design philosophy, standard materials, ingress protection, calibration, factory testing, and vendor documentation.' },
        { type: 'table', headers: ['Criterion', 'Instrument Specification', 'Instrument Datasheet'], rows: [
          ['Scope', 'Project-wide rules for an instrument type/package', 'Specific values for an individual tag or identical tag group'],
          ['Format', 'Numbered narrative sections', 'Structured parameter sheet / tabular form'],
          ['Core content', 'Design rules, QA/QC, testing, documentation', 'Process data, range, connection size, power, specific materials'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Avoiding Document Conflicts' },
        { type: 'paragraph', text: 'Conflicting values between the specification and datasheet (such as enclosure rating or communication protocol) cause bid ambiguity and costly variations. Always cross-check both documents prior to issue.' },
      ],
    },
  },

  'HLVID-012': {
    keywords: {
      vi: ['I/O List', 'danh sách I/O', 'DI DO AI AO', 'PLC', 'DCS', 'P&ID'],
      en: ['I/O List', 'DI DO AI AO', 'PLC', 'DCS', 'P&ID', 'spare capacity'],
    },
    relatedArticles: [
      'instrument-index-trong-quan-ly-du-lieu-thiet-bi',
      'cause-effect-trong-dieu-khien-cong-nghiep',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
    ],
    relatedServices: [{ vi: 'Kỹ thuật PLC và đo lường', en: 'PLC and Instrumentation Engineering' }],
    ctaText: {
      vi: 'Cần hỗ trợ bóc tách I/O List từ P&ID và ước tính cấu hình module PLC/DCS kèm dự phòng mở rộng?',
      en: 'Need support extracting an I/O List from P&IDs and estimating PLC/DCS module counts with spare capacity?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'dinh-nghia', text: 'Từ P&ID sang I/O List' },
        { type: 'paragraph', text: 'I/O List là bảng tổng hợp toàn bộ điểm tín hiệu vào/ra kết nối giữa hiện trường và hệ điều khiển PLC/DCS, phân loại rõ theo bốn nhóm chính: DI (Digital Input), DO (Digital Output), AI (Analog Input) và AO (Analog Output).' },
        { type: 'heading', level: 2, id: 'quy-trinh', text: 'Ứng dụng trong thiết kế tủ và phần mềm' },
        { type: 'list', items: [
          'Tính số lượng module I/O, kích thước rack, dung lượng nguồn 24VDC và không gian tủ điều khiển (có tính dự phòng theo yêu cầu dự án).',
          'Định danh tín hiệu thống nhất cho lập trình viên PLC/SCADA (tên tag, đơn vị, dải scaling, ngưỡng cảnh báo).',
          'Làm đầu vào trực tiếp để lập Loop Diagram và kiểm tra chéo với Instrument Index.',
        ] },
        { type: 'note', title: 'Kiểm tra chéo', text: 'Đừng quên các tín hiệu phụ không vẽ rõ trên P&ID như phản hồi chạy/dừng biến tần, cảnh báo nguồn tủ điện hay tín hiệu dừng khẩn cấp. Bạn có thể dùng công cụ Ước tính PLC I/O bên dưới để kiểm tra sơ bộ số module.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'definition', text: 'From P&ID to I/O List' },
        { type: 'paragraph', text: 'An I/O List consolidates every signal wired between field devices and the PLC/DCS, classified into DI (Digital Input), DO (Digital Output), AI (Analog Input), and AO (Analog Output).' },
        { type: 'heading', level: 2, id: 'workflow', text: 'Role in Panel Sizing and Software Engineering' },
        { type: 'list', items: [
          'Sizes I/O modules, racks, 24VDC power supplies, and cabinet space including project-defined spare capacity.',
          'Provides a consistent signal map for PLC/SCADA programming (tag names, units, scaling ranges, and alarm flags).',
          'Feeds Loop Diagram preparation and cross-checks cleanly against the Instrument Index.',
        ] },
        { type: 'note', title: 'Cross-Check Tip', text: 'Do not overlook non-P&ID signals such as motor/VFD status feedback, cabinet power-supply health alarms, or emergency-stop contacts. Use the PLC I/O Estimator tool linked below for preliminary sizing.' },
      ],
    },
  },

  'HLVID-013': {
    keywords: {
      vi: ['Instrument Datasheet', 'phiếu thông số kỹ thuật', 'tag thiết bị', 'mua sắm', 'Instrument Specification'],
      en: ['Instrument Datasheet', 'instrument tag', 'data sheet', 'procurement', 'technical bid evaluation'],
    },
    relatedArticles: [
      'instrument-specification-la-gi',
      'instrument-index-trong-quan-ly-du-lieu-thiet-bi',
      'instrument-selection-va-lua-chon-transmitter',
    ],
    relatedServices: [{ vi: 'Đặc tính kỹ thuật và thiết kế đo lường', en: 'Instrumentation Specification and Engineering' }],
    ctaText: {
      vi: 'Cần lập Instrument Datasheet chi tiết theo từng mã tag thiết bị để gửi yêu cầu báo giá nhà cung cấp?',
      en: 'Need tag-specific Instrument Datasheets prepared accurately for vendor RFQs and technical bid evaluation?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vai-tro', text: 'Chức năng của Instrument Datasheet' },
        { type: 'paragraph', text: 'Instrument Datasheet là phiếu thông số kỹ thuật cụ thể gắn với từng mã tag (ví dụ PIT-101, FT-201). Tài liệu này chuyển yêu cầu công nghệ sang thông số định lượng rõ ràng để nhà cung cấp báo giá đúng và đội lắp đặt kiểm tra hàng về công trường.' },
        { type: 'list', items: [
          'Thông tin nhận diện: mã tag, số P&ID, số tuyến ống/bồn, khu vực lắp đặt.',
          'Điều kiện công nghệ: lưu chất, nhiệt độ, áp suất, lưu lượng/mức min–normal–max.',
          'Thông số thiết bị: nguyên lý đo, vật liệu tiếp xúc, kích thước kết nối, dải hiệu chuẩn, tín hiệu ngõ ra, nguồn cấp, cấp bảo vệ.',
        ] },
        { type: 'heading', level: 2, id: 'phan-biet', text: 'Datasheet khác Specification ở điểm nào?' },
        { type: 'paragraph', text: 'Specification đưa ra luật chơi kỹ thuật chung cho toàn gói thiết bị, còn Datasheet là tờ phiếu thông số riêng cho từng thiết bị cụ thể trong gói đó. Hai tài liệu bổ trợ chặt chẽ cho nhau trong hồ sơ mua sắm.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'role', text: 'Purpose of an Instrument Datasheet' },
        { type: 'paragraph', text: 'An Instrument Datasheet captures concrete, quantitative specifications for an individual tag (such as PIT-101 or FT-201). It translates process requirements into exact parameters vendors quote against and site teams inspect upon delivery.' },
        { type: 'list', items: [
          'Identification: tag number, P&ID reference, line/equipment number, and area classification.',
          'Process conditions: fluid properties and min/normal/max temperature, pressure, flow, or level.',
          'Device details: measuring principle, wetted materials, process connection, calibrated range, signal output, power supply, and enclosure rating.',
        ] },
        { type: 'heading', level: 2, id: 'distinction', text: 'Datasheet vs Technical Specification' },
        { type: 'paragraph', text: 'The Specification establishes project-wide technical rules for an equipment package, whereas the Datasheet records the exact operating and hardware values for each specific tag within that package.' },
      ],
    },
  },

  'HLVID-014': {
    keywords: {
      vi: ['Instrument Index', 'danh mục thiết bị đo', 'tag number', 'quản lý dữ liệu', 'I&C'],
      en: ['Instrument Index', 'tag register', 'equipment data management', 'I&C deliverables'],
    },
    relatedArticles: [
      'instrument-datasheet-la-gi',
      'i-o-list-tu-p-id-den-plc-va-dcs',
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
    ],
    relatedServices: [{ vi: 'Gia công kỹ thuật đo lường (Instrumentation Outsourcing)', en: 'Instrumentation Engineering Outsourcing' }],
    ctaText: {
      vi: 'Cần hỗ trợ lập hoặc chuẩn hóa Instrument Index và liên kết chéo dữ liệu đo lường cho dự án?',
      en: 'Need support preparing or auditing an Instrument Index and cross-referencing instrumentation deliverables?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vai-tro', text: 'Instrument Index là gì?' },
        { type: 'paragraph', text: 'Instrument Index là danh mục tổng quản lý toàn bộ tag thiết bị đo và điều khiển trong dự án. Mỗi dòng tương ứng với một mã tag duy nhất, chứa thông tin định danh và đường dẫn tới các tài liệu kỹ thuật liên quan.' },
        { type: 'table', headers: ['Tiêu chí', 'Instrument Index', 'Instrument Datasheet'], rows: [
          ['Mức độ chi tiết', 'Tóm tắt quản lý theo dòng (1 dòng / 1 tag)', 'Chi tiết kỹ thuật đầy đủ (1–2 trang / tag)'],
          ['Mục đích chính', 'Kiểm soát số lượng tag, trạng thái và liên kết hồ sơ', 'Chốt thông số mua sắm, hiệu chuẩn và kiểm tra vật tư'],
          ['Cập nhật', 'Xuyên suốt dự án từ thiết kế cơ sở đến hoàn công', 'Cập nhật khi điều kiện công nghệ hoặc model thay đổi'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Quản lý nhất quán mã tag' },
        { type: 'paragraph', text: 'Index chuẩn giúp phát hiện sớm tag trùng, tag thiếu trên P&ID, thiết bị chưa có datasheet hoặc chưa có cáp kéo tới tủ PLC. Nên khóa quy tắc đặt mã tag ngay từ đầu dự án.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'role', text: 'What Is an Instrument Index?' },
        { type: 'paragraph', text: 'The Instrument Index is the master database of every measurement and control tag in a project. Each row represents one unique tag, linking its location, signal type, and status directly to downstream engineering documents.' },
        { type: 'table', headers: ['Criterion', 'Instrument Index', 'Instrument Datasheet'], rows: [
          ['Level of detail', 'Summary row (1 row per tag)', 'Full engineering detail (1–2 pages per tag)'],
          ['Primary goal', 'Track tag count, status, and document links', 'Lock procurement specs, calibration, and inspection data'],
          ['Lifecycle', 'Maintained continuously through as-built handover', 'Revised when process data or selected model changes'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Tag Governance' },
        { type: 'paragraph', text: 'A disciplined Index quickly reveals duplicate tags, devices missing datasheets, or signals absent from the I/O List and Cable Schedule. Establish and lock the tagging convention at project kickoff.' },
      ],
    },
  },

  'HLVID-015': {
    keywords: {
      vi: ['P&ID', 'sơ đồ công nghệ', 'ký hiệu thiết bị', 'đọc bản vẽ', 'van điều khiển'],
      en: ['P&ID', 'piping and instrumentation diagram', 'instrument symbols', 'control loops'],
    },
    relatedArticles: [
      'tu-p-id-den-ho-so-thiet-ke-ky-thuat',
      'can-gi-ngoai-p-id-de-lap-transmitter',
      'i-o-list-tu-p-id-den-plc-va-dcs',
    ],
    relatedServices: [{ vi: 'Gia công kỹ thuật đo lường (Instrumentation Outsourcing)', en: 'Instrumentation Engineering Outsourcing' }],
    ctaText: {
      vi: 'Cần kỹ sư rà soát ký hiệu P&ID và chuyển hóa dữ liệu sang danh mục thiết bị đo lường chính xác?',
      en: 'Need engineers to review P&ID instrumentation markup and convert it into clean deliverables?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'cau-truc', text: 'Ba nhóm thông tin chính trên sơ đồ P&ID' },
        { type: 'paragraph', text: 'P&ID (Piping and Instrumentation Diagram) là bản đồ kỹ thuật trung tâm của nhà máy công nghiệp, cho thấy dòng chảy công nghệ, thiết bị chính và mối liên kết đo lường – điều khiển.' },
        { type: 'list', items: [
          'Ký hiệu thiết bị đo (bóng tròn/vuông): chữ cái thể hiện biến đo và chức năng (ví dụ PT, FT, LT, TT, LIC, TIC) cùng số thứ tự loop.',
          'Đường nối tín hiệu: nét liền (ống dẫn hoặc đường quy trình), nét đứt/ký hiệu gạch chéo (tín hiệu điện, khí nén hoặc truyền thông số).',
          'Van và phụ kiện: van tay, van đóng/mở tự động (XV/MOV), van điều khiển (FV/LV/PV) và trạng thái an toàn khi mất nguồn nếu có.',
        ] },
        { type: 'note', title: 'Lưu ý đọc bản vẽ', text: 'Luôn kiểm tra tờ Legend & Symbols (bảng ký hiệu chuẩn) của chính dự án đó trước khi đọc, vì quy ước đường tín hiệu và ký hiệu phụ có thể khác nhau nhẹ giữa các đơn vị tư vấn.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'structure', text: 'Three Core Elements on a P&ID' },
        { type: 'paragraph', text: 'The Piping and Instrumentation Diagram (P&ID) serves as the central functional map of a process plant, linking piping, mechanical equipment, instruments, and control loops.' },
        { type: 'list', items: [
          'Instrument bubbles: letter codes indicate measured variable and function (e.g., PT, FT, LT, TT, LIC, TIC) paired with a loop number.',
          'Signal lines: distinguish process piping from electrical, pneumatic, or software/communication links.',
          'Valves and final elements: manual valves, automated on/off valves (XV/MOV), control valves (FV/LV/PV), and noted fail-safe positions where shown.',
        ] },
        { type: 'note', title: 'Reading Tip', text: 'Always check the project Legend & Symbols sheet first, since line styles and secondary symbols may vary slightly between engineering contractors.' },
      ],
    },
  },

  'HLVID-016': {
    keywords: {
      vi: ['P&ID', 'hồ sơ thiết kế', 'Instrument Index', 'Datasheet', 'I/O List', 'Loop Diagram'],
      en: ['P&ID', 'detailed engineering', 'Instrument Index', 'Datasheet', 'I/O List', 'Loop Diagram'],
    },
    relatedArticles: [
      'doc-so-do-p-id',
      'instrument-index-trong-quan-ly-du-lieu-thiet-bi',
      'i-o-list-tu-p-id-den-plc-va-dcs',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần triển khai trọn gói hồ sơ thiết kế kỹ thuật đo lường – điều khiển từ sơ đồ P&ID hiện có?',
      en: 'Need turnkey instrumentation and control detailed engineering developed from your existing P&IDs?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'luong-thiet-ke', text: 'Chuỗi chuyển hóa từ P&ID sang hồ sơ thi công' },
        { type: 'paragraph', text: 'Một dự án đo lường và tự động hóa triển khai bài bản luôn đi theo chuỗi tài liệu có tính kế thừa dữ liệu chặt chẽ, bắt đầu từ bản vẽ P&ID đã thống nhất công nghệ:' },
        { type: 'ordered_list', items: [
          'Instrument Index: thống kê đầy đủ mọi tag từ P&ID.',
          'Instrument Specification & Datasheet: chốt yêu cầu chung và thông số mua sắm từng tag.',
          'I/O List & Cause and Effect: xác định tín hiệu vào/ra và logic liên động PLC/DCS.',
          'Hook-up, Location Layout, Cable Schedule & Loop Diagram: hoàn thiện bản vẽ lắp đặt và đấu nối.',
        ] },
        { type: 'heading', level: 2, id: 'loi-ich', text: 'Giá trị của sự nhất quán' },
        { type: 'paragraph', text: 'Khi một mã tag hoặc dải đo thay đổi trên P&ID, việc cập nhật đồng bộ qua đúng chuỗi trên giúp giảm thiểu sai lệch giữa bản vẽ, vật tư đặt mua và chương trình PLC khi bước vào giai đoạn lắp đặt, chạy thử.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'workflow', text: 'Deliverable Chain from P&ID to Construction' },
        { type: 'paragraph', text: 'Well-structured instrumentation and control projects follow a traceable document chain starting from an approved P&ID:' },
        { type: 'ordered_list', items: [
          'Instrument Index: register every instrument tag extracted from the P&ID.',
          'Instrument Specification & Datasheets: define general rules and tag-specific procurement data.',
          'I/O List & Cause and Effect Matrix: capture control signals and interlock logic for PLC/DCS.',
          'Hook-ups, Location Layouts, Cable Schedule & Loop Diagrams: complete field mounting and wiring details.',
        ] },
        { type: 'heading', level: 2, id: 'value', text: 'Why Traceability Matters' },
        { type: 'paragraph', text: 'When a tag or process range changes on the P&ID, cascading that update systematically prevents mismatches between drawings, purchased hardware, and PLC logic during construction and commissioning.' },
      ],
    },
  },

  'HLVID-017': {
    keywords: {
      vi: ['Guided Wave Radar', 'GWR', 'TDR', 'đo mức', 'bồn hẹp', 'mức phân cách'],
      en: ['Guided Wave Radar', 'GWR', 'TDR', 'level measurement', 'interface level', 'narrow nozzle'],
    },
    relatedArticles: [
      'nguyen-ly-do-muc-radar-khong-tiep-xuc',
      'chon-radar-hay-ultrasonic-de-do-muc',
      'level-transmitter-do-muc-bang-cach-nao',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần tư vấn chọn Guided Wave Radar hay Radar không tiếp xúc cho bồn áp suất, có bọt hoặc đo phân cách?',
      en: 'Need advice choosing between Guided Wave Radar and non-contact radar for foam, high pressure, or interface tanks?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý phản xạ xung dẫn hướng (TDR)' },
        { type: 'paragraph', text: 'Guided Wave Radar (GWR) phát xung điện từ năng lượng thấp chạy dọc theo một thanh dò hoặc cáp dẫn (probe) nhúng trong bồn. Khi gặp bề mặt môi chất có hằng số điện môi thay đổi, một phần xung phản xạ ngược lại bộ phát; thời gian truyền khứ hồi xác định chính xác khoảng cách tới bề mặt mức.' },
        { type: 'heading', level: 2, id: 'ung-dung', text: 'Khi nào GWR phát huy ưu thế?' },
        { type: 'list', items: [
          'Bồn hẹp, vướng cánh khuấy/ống gia nhiệt hoặc cần lắp trong ống đo phụ (bypass chamber/stilling well).',
          'Đo đồng thời mức bề mặt và lớp phân cách giữa hai chất lỏng có hằng số điện môi khác nhau (ví dụ dầu – nước).',
          'Môi trường có bọt bề mặt hoặc hơi đặc làm suy giảm sóng phản xạ tự do.',
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Lưu ý lắp đặt' },
        { type: 'paragraph', text: 'Do đầu dò tiếp xúc trực tiếp với lưu chất, cần kiểm tra khả năng tương thích hóa chất, lực kéo cơ khí khi khuấy trộn và rủi ro bám dính cặn đặc trên bề mặt cáp/thanh dò.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'principle', text: 'Time-Domain Reflectometry (TDR) Principle' },
        { type: 'paragraph', text: 'Guided Wave Radar (GWR) directs low-power electromagnetic pulses down a physical probe (rod or cable) suspended inside the vessel. At the surface where the dielectric constant changes, part of the pulse reflects back; elapsed transit time determines the exact level.' },
        { type: 'heading', level: 2, id: 'applications', text: 'Where GWR Excels' },
        { type: 'list', items: [
          'Narrow vessels, internal obstructions (agitators/coils), or external bypass chambers and stilling wells.',
          'Interface level measurement between immiscible liquids with distinct dielectric constants (such as oil and water).',
          'Process environments with surface foam or heavy vapors that weaken free-space signals.',
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Installation Precautions' },
        { type: 'paragraph', text: 'Because the probe contacts the process medium directly, verify chemical compatibility, mechanical side-loading from agitation, and buildup risks with sticky or viscous fluids.' },
      ],
    },
  },
};
