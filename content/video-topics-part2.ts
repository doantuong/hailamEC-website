import type { TopicRichContent } from './video-topics-part1';

export const TOPIC_CONTENT_PART2: Record<string, TopicRichContent> = {
  'HLVID-018': {
    keywords: {
      vi: ['PLC', 'cảm biến', 'analog', 'digital', 'bus công nghiệp', 'tín hiệu vào ra'],
      en: ['PLC', 'sensors', 'analog signal', 'discrete I/O', 'industrial fieldbus'],
    },
    relatedArticles: [
      'plc-phan-biet-du-lieu-nhiet-do-va-ap-suat-tren-cung-duong-truyen',
      'so-sanh-tin-hieu-010-v-va-420-ma',
      'cung-cap-rj45-nhung-plc-khong-giao-tiep-duoc',
    ],
    relatedServices: [{ vi: 'Tích hợp PLC / SCADA', en: 'PLC & SCADA Integration' }],
    ctaText: {
      vi: 'Cần tư vấn kiến trúc kết nối cảm biến – PLC và chọn chuẩn tín hiệu tối ưu cho nhà máy?',
      en: 'Need advice on sensor-to-PLC interfacing architecture and optimal signal standards for your plant?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nhom-tin-hieu', text: 'Ba phương thức kết nối chính giữa cảm biến và PLC' },
        { type: 'paragraph', text: 'PLC không hiểu trực tiếp đại lượng vật lý như nhiệt độ hay áp suất. Cảm biến có nhiệm vụ chuyển đổi đại lượng đó sang tín hiệu điện hoặc bản tin số tương thích với module ngõ vào của PLC.' },
        { type: 'table', headers: ['Phương thức', 'Ví dụ điển hình', 'Phạm vi ứng dụng'], rows: [
          ['Số (Discrete / Digital)', 'Công tắc hành trình, cảm biến tiệm cận, phao mức', 'Trạng thái ON/OFF, báo mức cao/thấp, phản hồi chạy/dừng'],
          ['Tương tự (Analog)', '4–20 mA, 0–10 V, tín hiệu RTD/TC trực tiếp', 'Đo liên tục lưu lượng, áp suất, nhiệt độ, mức'],
          ['Truyền thông số (Fieldbus/Ethernet)', 'Modbus RTU/TCP, Profinet, Ethernet/IP, IO-Link', 'Thiết bị đa biến, dữ liệu chẩn đoán, giảm số cáp đơn'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Lưu ý phối hợp tín hiệu' },
        { type: 'paragraph', text: 'Khi chọn module PLC, cần xác nhận rõ loại đấu nối (Sourcing/Sinking đối với DI, 2 dây hay 4 dây đối với AI 4–20 mA) để tránh lệch chuẩn đấu dây khi lắp tủ điện.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'methods', text: 'Three Core Ways Sensors Connect to a PLC' },
        { type: 'paragraph', text: 'A PLC cannot read physical quantities like pressure or temperature directly. Field sensors convert those variables into electrical signals or digital telegrams matched to the PLC input module.' },
        { type: 'table', headers: ['Method', 'Typical Examples', 'Best Suited For'], rows: [
          ['Discrete (Digital)', 'Limit switches, proximity sensors, level switches', 'ON/OFF states, high/low alarms, running feedback'],
          ['Analog', '4–20 mA, 0–10 V, direct RTD/thermocouple inputs', 'Continuous flow, pressure, temperature, or level'],
          ['Digital Bus / Ethernet', 'Modbus RTU/TCP, Profinet, EtherNet/IP, IO-Link', 'Multi-variable devices, diagnostics, reduced point-to-point wiring'],
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Interface Compatibility Check' },
        { type: 'paragraph', text: 'When specifying PLC I/O modules, confirm wiring topology early (PNP/NPN sourcing vs sinking for discrete inputs; 2-wire vs 4-wire loop power for 4–20 mA analog channels).' },
      ],
    },
  },

  'HLVID-019': {
    keywords: {
      vi: ['Control Valve', 'positioner', 'độ chính xác', 'van điều khiển', 'khí nén', 'độ trễ'],
      en: ['Control Valve', 'positioner', 'positioning accuracy', 'hysteresis', 'deadband'],
    },
    relatedArticles: [
      'cau-tao-ben-trong-control-valve',
      'vai-tro-cua-control-valve',
      'loop-diagram-va-duong-di-tin-hieu-420-ma',
    ],
    relatedServices: [{ vi: 'Lựa chọn và cung cấp thiết bị đo', en: 'Instrumentation Selection and Supply' }],
    ctaText: {
      vi: 'Cần hỗ trợ đánh giá positioner, bộ cấp khí và tối ưu độ chính xác đóng mở cho cụm van điều khiển?',
      en: 'Need support specifying positioners, air sets, and troubleshooting control valve positioning accuracy?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'yeu-to', text: 'Điều gì quyết định độ chính xác của Control Valve?' },
        { type: 'paragraph', text: 'Khác với van tay hay van đóng/mở đơn thuần, van điều khiển cần di chuyển mượt và dừng chính xác tại mọi độ mở theo lệnh từ PLC/DCS. Độ chính xác đó không chỉ nằm ở thân van mà phụ thuộc đồng thời vào cả cụm điều khiển – truyền động.' },
        { type: 'list', items: [
          'Valve Positioner: so sánh vị trí thực tế của trục van với tín hiệu đặt (ví dụ 4–20 mA) để bù sai lệch do ma sát packing hoặc thay đổi áp suất lưu chất.',
          'Chất lượng nguồn khí nén: khí sạch, khô, áp suất ổn định giúp tránh kẹt kim/màng trong positioner khí nén – điện.',
          'Tình trạng cơ khí: ma sát packing quá chặt, độ rơ khớp nối hoặc hiện tượng mài mòn trim đều làm tăng deadband và gây dao động vòng điều khiển.',
          'Kích cỡ van hợp lý (valve sizing): van quá lớn khiến phần lớn thời gian chỉ mở ở góc rất nhỏ, khó kiểm soát ổn định.',
        ] },
        { type: 'note', title: 'Kiểm tra bảo trì', text: 'Khi vòng điều khiển dao động bất thường, nên kiểm tra cả tín hiệu đặt, áp suất cấp khí và chuyển động cơ khí của ty van trước khi vội chỉnh lại tham số PID.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'factors', text: 'What Drives Control Valve Positioning Accuracy?' },
        { type: 'paragraph', text: 'Unlike isolation valves, a modulating control valve must move smoothly and hold repeatable stem positions commanded by the PLC/DCS. Achieving tight control depends on the entire valve assembly, not just the body.' },
        { type: 'list', items: [
          'Valve positioner: closes a local feedback loop between stem position and the input setpoint (e.g., 4–20 mA), compensating for packing friction and fluid forces.',
          'Clean, stable supply air: dry, filtered, regulated instrument air prevents spool sticking and sluggish response.',
          'Mechanical integrity: over-tightened packing, linkage play, or trim wear introduce deadband and loop hunting.',
          'Proper valve sizing: an oversized valve operates nearly closed most of the time, degrading resolution and stability.',
        ] },
        { type: 'note', title: 'Troubleshooting Tip', text: 'Before retuning PID parameters on an oscillating loop, verify the command signal, air-supply stability, and physical stem travel for stick-slip behavior.' },
      ],
    },
  },

  'HLVID-020': {
    keywords: {
      vi: ['Control Valve', 'cấu tạo van điều khiển', 'trim', 'packing', 'actuator', 'positioner'],
      en: ['Control Valve', 'valve construction', 'trim', 'packing', 'actuator', 'positioner'],
    },
    relatedArticles: [
      'dieu-gi-giup-control-valve-hoat-dong-chinh-xac',
      'vai-tro-cua-control-valve',
      'instrument-datasheet-la-gi',
    ],
    relatedServices: [{ vi: 'Lựa chọn và cung cấp thiết bị đo', en: 'Instrumentation Selection and Supply' }],
    ctaText: {
      vi: 'Cần tư vấn cấu hình vật liệu thân van, trim, packing và kiểu actuator cho điều kiện công nghệ cụ thể?',
      en: 'Need guidance specifying body material, trim, packing, and actuator selection for your service?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'cau-tao', text: 'Năm cụm bộ phận chính bên trong Control Valve' },
        { type: 'paragraph', text: 'Hiểu đúng cấu tạo bên trong giúp kỹ sư đọc datasheet chính xác hơn, đánh giá đúng nguyên nhân rò rỉ hoặc kẹt van và phối hợp bảo trì hiệu quả.' },
        { type: 'table', headers: ['Bộ phận', 'Chức năng kỹ thuật chính'], rows: [
          ['Thân van (Valve Body)', 'Chịu áp suất dòng chảy và tạo không gian dẫn hướng lưu chất'],
          ['Trim (Plug / Seat / Cage)', 'Phần tiếp xúc trực tiếp điều tiết tiết diện dòng chảy và chịu mài mòn'],
          ['Packing / Bộ làm kín trục', 'Ngăn lưu chất rò rỉ ra môi trường quanh trục chuyển động'],
          ['Actuator (Bộ truyền động)', 'Tạo lực cơ khí (khí nén, điện hoặc thủy lực) để đóng/mở van'],
          ['Positioner & phụ kiện', 'Đảm bảo hành trình thực tế bám sát tín hiệu điều khiển và trạng thái fail-safe'],
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Ghi chú lựa chọn vật liệu' },
        { type: 'paragraph', text: 'Trim và packing cần được chọn theo đặc tính ăn mòn, nhiệt độ và áp suất chênh qua van. Thiết kế chi tiết vật liệu luôn phải kiểm tra lại với bảng tương thích của nhà sản xuất.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'assemblies', text: 'Five Primary Assemblies Inside a Control Valve' },
        { type: 'paragraph', text: 'Understanding internal construction helps engineers interpret datasheets accurately, diagnose leakage or sticking quickly, and plan effective maintenance.' },
        { type: 'table', headers: ['Assembly', 'Primary Engineering Function'], rows: [
          ['Valve Body', 'Contains line pressure and guides process fluid through the valve'],
          ['Trim (Plug / Seat / Cage)', 'Varies the flow orifice and withstands fluid erosion and pressure drop'],
          ['Stem Packing', 'Seals process fluid around the moving stem to prevent external leakage'],
          ['Actuator', 'Provides pneumatic, electric, or hydraulic force to stroke the valve'],
          ['Positioner & Accessories', 'Matches actual stem position to the control signal and fail-safe action'],
        ] },
        { type: 'heading', level: 2, id: 'materials', text: 'Material Selection Note' },
        { type: 'paragraph', text: 'Trim and packing selections depend on corrosion, temperature, flashing/cavitation risk, and pressure drop. Always confirm material ratings against OEM engineering guides.' },
      ],
    },
  },

  'HLVID-021': {
    keywords: {
      vi: ['Control Valve', 'phần tử chấp hành cuối', 'vòng điều khiển kín', 'PID', 'điều tiết lưu lượng'],
      en: ['Control Valve', 'final control element', 'closed-loop control', 'flow modulation'],
    },
    relatedArticles: [
      'cau-tao-ben-trong-control-valve',
      'dieu-gi-giup-control-valve-hoat-dong-chinh-xac',
      'cause-effect-trong-dieu-khien-cong-nghiep',
    ],
    relatedServices: [{ vi: 'Lựa chọn và cung cấp thiết bị đo', en: 'Instrumentation Selection and Supply' }],
    ctaText: {
      vi: 'Cần hỗ trợ tích hợp van điều khiển vào vòng kín lưu lượng, áp suất, mức hoặc nhiệt độ cho dây chuyền?',
      en: 'Need help integrating control valves into closed-loop flow, pressure, level, or temperature circuits?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vi-tri', text: 'Phần tử chấp hành cuối trong vòng điều khiển' },
        { type: 'paragraph', text: 'Một vòng điều khiển quá trình kín (feedback loop) thường gồm ba mắt xích: cảm biến đo biến quá trình (PV), bộ điều khiển PLC/DCS so sánh PV với giá trị đặt (SP), và phần tử chấp hành cuối (Final Control Element) trực tiếp tác động lên dây chuyền—trong rất nhiều nhà máy đó chính là Control Valve.' },
        { type: 'heading', level: 2, id: 'tac-dong', text: 'Các biến công nghệ điều tiết phổ biến' },
        { type: 'list', items: [
          'Điều khiển lưu lượng: thay đổi độ mở để giữ lưu lượng ổn định bất chấp biến động áp suất.',
          'Điều khiển áp suất: xả hoặc tiết lưu dòng khí/hơi/lỏng để duy trì áp suất bồn hoặc đường ống.',
          'Điều khiển nhiệt độ: điều tiết lưu lượng hơi nóng hoặc nước làm mát vào bộ trao đổi nhiệt.',
          'Điều khiển mức: phối hợp với tín hiệu Level Transmitter để cân bằng dòng vào và dòng ra của bồn.',
        ] },
        { type: 'note', title: 'Trạng thái Fail-Safe', text: 'Khi chọn van, cần xác định rõ vị trí an toàn khi mất nguồn khí hoặc tín hiệu điện (Fail Open, Fail Close hoặc Fail Last) dựa trên đánh giá công nghệ và an toàn.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'position', text: 'The Final Control Element in a Process Loop' },
        { type: 'paragraph', text: 'A closed-loop feedback circuit links three core elements: a sensor measuring the process variable (PV), a PLC/DCS controller comparing PV to setpoint (SP), and a final control element that physically manipulates the process—most commonly a control valve.' },
        { type: 'heading', level: 2, id: 'applications', text: 'Typical Regulated Variables' },
        { type: 'list', items: [
          'Flow control: modulates opening to hold target flow despite upstream or downstream pressure shifts.',
          'Pressure control: throttles or vents gas, steam, or liquid to maintain vessel or header pressure.',
          'Temperature control: regulates heating steam or cooling water supplied to heat exchangers.',
          'Level control: pairs with level transmitters to balance vessel inflow and outflow.',
        ] },
        { type: 'note', title: 'Fail-Safe Action', text: 'Specify the required loss-of-power or loss-of-air position (Fail Open, Fail Closed, or Fail Last) strictly from process hazard and operability analysis.' },
      ],
    },
  },

  'HLVID-022': {
    keywords: {
      vi: ['chênh áp DP', 'differential pressure', 'đo mức bồn kín', 'đo lưu lượng', 'nghẹt lọc'],
      en: ['differential pressure', 'DP transmitter', 'pressurized tank level', 'filter DP'],
    },
    relatedArticles: [
      'level-transmitter-do-muc-bang-cach-nao',
      'flowmeter-do-luu-luong-nhu-the-nao',
      'instrument-selection-va-lua-chon-transmitter',
    ],
    relatedServices: [{ vi: 'Lựa chọn và cung cấp thiết bị đo', en: 'Instrumentation Selection and Supply' }],
    ctaText: {
      vi: 'Cần hỗ trợ chọn transmitter chênh áp DP và cấu hình phụ kiện manifold/seal cho bồn kín hoặc lọc?',
      en: 'Need support specifying DP transmitters and manifold or diaphragm-seal assemblies for vessels or filters?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Khi nào nên dùng đo chênh áp DP?' },
        { type: 'paragraph', text: 'Cảm biến chênh áp (Differential Pressure – DP) đo hiệu số áp suất giữa hai cổng áp cao (HP) và áp thấp (LP). Nhờ tính linh hoạt cao, DP transmitter là một trong những thiết bị đo đa năng nhất trong công nghiệp.' },
        { type: 'list', items: [
          'Đo mức bồn kín hoặc có áp: cổng HP nối đáy bồn, cổng LP nối vùng hơi phía trên để triệt tiêu ảnh hưởng của áp suất tĩnh thay đổi.',
          'Đo lưu lượng qua phần tử sơ cấp (orifice plate, venturi): chênh áp tỷ lệ với bình phương vận tốc dòng chảy (cần khai căn tại transmitter hoặc PLC).',
          'Giám sát độ nghẹt lọc/trao đổi nhiệt: theo dõi mức tăng chênh áp giữa đầu vào và đầu ra thiết bị để lập kế hoạch bảo trì.',
        ] },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Điểm cần lưu ý về ống xung' },
        { type: 'paragraph', text: 'Do dùng ống xung hoặc màng ngăn (diaphragm seal), cần chú ý hiện tượng ngưng tụ, đóng cặn, kẹt bọt khí và nhiệt độ môi chất; đồng thời bảo đảm vị trí van xả khí/xả cặn thuận tiện.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'applications', text: 'When Differential Pressure (DP) Shines' },
        { type: 'paragraph', text: 'A differential pressure (DP) transmitter measures the pressure difference between a high-pressure (HP) port and a low-pressure (LP) port, making it one of the most versatile instruments in process plants.' },
        { type: 'list', items: [
          'Pressurized tank level: HP connects near the bottom while LP references the vapor space above to cancel changing static pressure.',
          'Head-class flow metering: paired with an orifice plate or venturi where flow is proportional to the square root of DP.',
          'Filter or strainer monitoring: rising differential pressure across a filter indicates fouling and signals maintenance timing.',
        ] },
        { type: 'heading', level: 2, id: 'considerations', text: 'Impulse-Line Considerations' },
        { type: 'paragraph', text: 'Because DP loops rely on wet/dry legs, impulse tubing, or diaphragm seals, evaluate condensation, plugging, trapped gas, and chemical compatibility during installation design.' },
      ],
    },
  },

  'HLVID-023': {
    keywords: {
      vi: ['Radar', 'Ultrasonic', 'siêu âm', 'so sánh đo mức', 'hơi nước', 'nhiệt độ'],
      en: ['Radar vs Ultrasonic', 'level measurement', 'vapor', 'pressure', 'selection'],
    },
    relatedArticles: [
      'nguyen-ly-do-muc-radar-khong-tiep-xuc',
      'nguyen-ly-do-muc-sieu-am-khong-tiep-xuc',
      'do-muc-sieu-am-khi-bon-gan-day',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần so sánh chi tiết và chọn Radar hay Ultrasonic phù hợp với điều kiện bồn chứa thực tế?',
      en: 'Need help comparing Radar and Ultrasonic level transmitters for your specific tank conditions?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'so-sanh', text: 'Bảng so sánh kỹ thuật Radar và Ultrasonic' },
        { type: 'paragraph', text: 'Cả hai đều là công nghệ đo mức không tiếp xúc phổ biến, nhưng dùng cơ chế vật lý hoàn toàn khác nhau nên phản ứng rất khác trước điều kiện hơi, nhiệt độ và áp suất trong bồn.' },
        { type: 'table', headers: ['Tiêu chí', 'Radar không tiếp xúc', 'Siêu âm (Ultrasonic)'], rows: [
          ['Bản chất sóng', 'Sóng điện từ (không cần môi trường truyền)', 'Sóng âm học (cần không khí/khí truyền sóng)'],
          ['Ảnh hưởng nhiệt độ/áp suất', 'Ít chịu ảnh hưởng, dùng tốt bồn kín/áp cao', 'Nhạy với nhiệt độ, hơi nước, thay đổi thành phần khí'],
          ['Hơi ẩm / Bụi / Bọt', 'Ổn định hơn trong hơi đặc và chân không', 'Dễ suy hao hoặc mất phản xạ nếu hơi dày đặc'],
          ['Ứng dụng điển hình', 'Bồn hóa chất, bồn kín, nhiệt độ/áp suất biến thiên', 'Bồn hở, hố thu nước thải, bể xử lý nước ở áp suất khí quyển'],
        ] },
        { type: 'note', title: 'Nguyên tắc lựa chọn', text: 'Ưu tiên kiểm tra điều kiện bồn (kín/hở, hơi nóng, áp suất, khoảng trống gần miệng bồn) trước khi so sánh đơn giá thiết bị.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'comparison', text: 'Radar vs Ultrasonic Technical Comparison' },
        { type: 'paragraph', text: 'Both technologies offer non-contact level measurement, yet they rely on fundamentally different wave physics and behave differently under vapor, temperature, and pressure variations.' },
        { type: 'table', headers: ['Criterion', 'Non-Contact Radar', 'Ultrasonic'], rows: [
          ['Wave physics', 'Electromagnetic wave (propagates through vacuum)', 'Acoustic wave (requires gas/air medium)'],
          ['Temperature & pressure', 'Minimally affected; suitable for pressurized vessels', 'Sensitive to temperature, vapor density, and gas composition'],
          ['Vapor / steam / dust', 'More reliable under heavy vapor or vacuum', 'Susceptible to attenuation or false echoes in thick vapor'],
          ['Typical service', 'Chemical tanks, closed vessels, varying P/T', 'Open sumps, water/wastewater basins near atmospheric pressure'],
        ] },
        { type: 'note', title: 'Selection Rule', text: 'Evaluate vessel atmosphere, pressure, vapor, and top dead-band constraints before comparing unit hardware cost.' },
      ],
    },
  },

  'HLVID-024': {
    keywords: {
      vi: ['đo mức siêu âm', 'vùng mù', 'blocking distance', 'bồn gần đầy', 'lắp đặt'],
      en: ['ultrasonic level', 'blocking distance', 'dead band', 'high level tank'],
    },
    relatedArticles: [
      'nguyen-ly-do-muc-sieu-am-khong-tiep-xuc',
      'chon-radar-hay-ultrasonic-de-do-muc',
      'level-transmitter-do-muc-bang-cach-nao',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần kiểm tra cao độ lắp đặt cảm biến mức và loại trừ rủi ro vùng mù trên bồn chứa?',
      en: 'Need support verifying sensor mounting height and eliminating dead-band risks on storage tanks?',
    },
    reviewNotice: {
      vi: 'Giá trị vùng mù (blocking distance) khác nhau tùy model và tần số đầu dò; luôn tra datasheet nhà sản xuất.',
      en: 'Exact blocking distance varies by sensor model and frequency; always verify against the OEM datasheet.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vung-mu', text: 'Vì sao cảm biến siêu âm dễ lỗi khi bồn gần đầy?' },
        { type: 'paragraph', text: 'Mỗi cảm biến siêu âm đều có một khoảng vùng mù (blocking distance / dead band) ngay phía dưới mặt phát sóng. Trong vùng này, màng loa chưa kịp ngắt rung động phát xung để chuyển sang chế độ thu sóng phản xạ, dẫn đến tín hiệu đọc sai hoặc nhảy bất thường khi mức chất lỏng dâng cao.' },
        { type: 'heading', level: 2, id: 'bien-phap', text: 'Biện pháp xử lý khi thiết kế lắp đặt' },
        { type: 'list', items: [
          'Nâng cao độ đầu dò (dùng cổ ống đứng/standpipe phù hợp) sao cho mức chất lỏng cực đại luôn nằm ngoài vùng mù theo datasheet thiết bị.',
          'Kiểm tra đường kính cổ ống để chùm sóng không va chạm vào thành ống gây phản xạ giả.',
          'Bố trí thêm công tắc báo mức cao độc lập (high-level switch) nếu có rủi ro tràn bồn.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'deadband', text: 'Why Ultrasonic Sensors Struggle Near Full Level' },
        { type: 'paragraph', text: 'Every ultrasonic transducer has a blocking distance (dead band) directly beneath its face. Inside this zone, residual transducer ringing prevents the sensor from accurately detecting the returning echo, causing erroneous or erratic readings if liquid rises too close.' },
        { type: 'heading', level: 2, id: 'mitigation', text: 'Practical Installation Precautions' },
        { type: 'list', items: [
          'Mount the sensor high enough (using a properly sized nozzle or riser) so maximum tank level stays safely below the OEM blocking distance.',
          'Check riser diameter so the acoustic beam clears the pipe wall without producing false echoes.',
          'Consider an independent high-level switch for overfill protection where overflow carries safety or environmental risk.',
        ] },
      ],
    },
  },

  'HLVID-025': {
    keywords: {
      vi: ['siêu âm không tiếp xúc', 'Time-of-Flight', 'đo mức', 'tốc độ âm thanh', 'bù nhiệt độ'],
      en: ['ultrasonic level', 'time-of-flight', 'non-contact level', 'speed of sound'],
    },
    relatedArticles: [
      'do-muc-sieu-am-khi-bon-gan-day',
      'chon-radar-hay-ultrasonic-de-do-muc',
      'nguyen-ly-do-muc-radar-khong-tiep-xuc',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần tư vấn giải pháp đo mức siêu âm cho bể nước, hố thu hoặc hệ thống xử lý nước thải?',
      en: 'Need guidance selecting ultrasonic level measurement for water basins, sumps, or wastewater tanks?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý đo thời gian bay (Time-of-Flight)' },
        { type: 'paragraph', text: 'Cảm biến siêu âm phát ra xung sóng âm tần số cao hướng xuống bề mặt chất lỏng hoặc vật rắn. Xung chạm bề mặt sẽ phản xạ trở lại đầu dò. Bằng cách đo thời gian truyền khứ hồi và biết vận tốc âm thanh trong môi trường khí, thiết bị tính ra khoảng cách từ cảm biến tới mặt thoáng, từ đó suy ra chiều cao mức.' },
        { type: 'heading', level: 2, id: 'yeu-to-anh-huong', text: 'Các yếu tố môi trường cần chú ý' },
        { type: 'list', items: [
          'Nhiệt độ không khí làm thay đổi tốc độ âm thanh (cảm biến thường có cảm biến nhiệt để bù trong giới hạn thiết kế).',
          'Bọt dày hoặc bề mặt khuấy động mạnh có thể hấp thụ hoặc tán xạ sóng âm.',
          'Vật cản trong bồn như thang leo, ống xả, cánh khuấy tạo tiếng vọng giả (false echo) nếu đặt sai vị trí.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'principle', text: 'Acoustic Time-of-Flight Principle' },
        { type: 'paragraph', text: 'A non-contact ultrasonic transmitter emits a high-frequency acoustic pulse toward the process surface. Part of the pulse reflects back to the transducer. Knowing the speed of sound in the air/gas space and measuring round-trip transit time yields the distance to the surface and the resulting tank level.' },
        { type: 'heading', level: 2, id: 'factors', text: 'Environmental Factors to Check' },
        { type: 'list', items: [
          'Air temperature alters sound velocity (most transmitters incorporate internal temperature compensation within specified limits).',
          'Thick foam or turbulent surfaces can absorb or scatter acoustic waves.',
          'Internal ladders, agitators, or inlet streams generate false echoes if the mounting location is poorly chosen.',
        ] },
      ],
    },
  },

  'HLVID-026': {
    keywords: {
      vi: ['Radar không tiếp xúc', 'sóng điện từ', 'đo mức', 'FMCW', 'bồn kín'],
      en: ['non-contact radar', 'electromagnetic wave', 'level transmitter', 'closed vessel'],
    },
    relatedArticles: [
      'nguyen-ly-guided-wave-radar',
      'chon-radar-hay-ultrasonic-de-do-muc',
      'level-transmitter-do-muc-bang-cach-nao',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần chọn transmitter radar không tiếp xúc cho bồn hóa chất, bồn kín hoặc khu vực hơi ẩm đặc?',
      en: 'Need support specifying non-contact radar level transmitters for chemical, closed, or steamy vessels?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý đo mức bằng sóng điện từ' },
        { type: 'paragraph', text: 'Radar không tiếp xúc phát sóng điện từ từ ăng-ten xuống bề mặt môi chất. Khi sóng gặp bề mặt có sự thay đổi hằng số điện môi (so với vùng khí phía trên), năng lượng sóng phản xạ về ăng-ten. Bộ xử lý tín hiệu tính toán khoảng cách dựa trên độ trễ thời gian hoặc dịch tần của sóng phản xạ.' },
        { type: 'heading', level: 2, id: 'uu-diem', text: 'Ưu thế nổi bật trong công nghiệp' },
        { type: 'list', items: [
          'Không cần môi trường khí để lan truyền sóng, do đó làm việc ổn định trong bồn chân không, bồn áp suất cao và môi trường hơi nóng.',
          'Không tiếp xúc trực tiếp với hóa chất ăn mòn hoặc lưu chất bẩn.',
          'Ít cần bảo trì cơ khí định kỳ khi đã cấu hình tốt bản đồ nhiễu nền (false echo suppression).',
        ] },
        { type: 'note', title: 'Lưu ý dielectric', text: 'Các chất lỏng có hằng số điện môi rất thấp cho tín hiệu phản xạ yếu hơn, cần xác nhận rõ loại ăng-ten và tần số phù hợp với nhà sản xuất.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'principle', text: 'Electromagnetic Wave Level Principle' },
        { type: 'paragraph', text: 'A non-contact radar transmitter radiates electromagnetic waves from an antenna down to the product surface. At the boundary where dielectric constant changes relative to the gas space above, energy reflects back. Signal processing determines distance from transit time or frequency shift.' },
        { type: 'heading', level: 2, id: 'strengths', text: 'Key Industrial Strengths' },
        { type: 'list', items: [
          'Requires no gas medium to propagate, remaining stable under vacuum, high pressure, and vapor-rich conditions.',
          'Eliminates direct sensor contact with corrosive or coating fluids.',
          'Low mechanical maintenance once mounted cleanly and tuned with false-echo suppression.',
        ] },
        { type: 'note', title: 'Dielectric Consideration', text: 'Very low-dielectric fluids produce weaker reflections; confirm antenna design and frequency suitability with the vendor.' },
      ],
    },
  },

  'HLVID-027': {
    keywords: {
      vi: ['Level Transmitter', 'đo mức công nghiệp', 'DP', 'radar', 'siêu âm', 'GWR'],
      en: ['Level Transmitter', 'industrial level', 'hydrostatic DP', 'radar', 'ultrasonic'],
    },
    relatedArticles: [
      'chon-radar-hay-ultrasonic-de-do-muc',
      'nguyen-ly-guided-wave-radar',
      'khi-nao-nen-dung-do-chenh-ap-dp',
    ],
    relatedServices: [{ vi: 'Giải pháp đo mức công nghiệp', en: 'Level Measurement Solutions' }],
    ctaText: {
      vi: 'Cần rà soát toàn bộ danh mục cảm biến đo mức và đề xuất công nghệ phù hợp cho từng bồn chứa?',
      en: 'Need an engineering review to select the right level measurement technology for each vessel?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'tong-quan', text: 'Bốn công nghệ Level Transmitter phổ biến nhất' },
        { type: 'paragraph', text: 'Không có một công nghệ đo mức nào phù hợp cho mọi bồn chứa. Việc chọn đúng thiết bị phụ thuộc vào hình dạng bồn, áp suất, hơi ẩm, bọt và đặc tính hóa lý của lưu chất.' },
        { type: 'table', headers: ['Công nghệ', 'Tiếp xúc lưu chất', 'Ứng dụng tiêu biểu'], rows: [
          ['Thủy tĩnh / DP', 'Có', 'Bồn nước, bồn kín chịu áp, lưu chất sạch hoặc dùng màng ngăn'],
          ['Siêu âm (Ultrasonic)', 'Không', 'Hố thu nước thải, bể hở áp suất khí quyển'],
          ['Radar không tiếp xúc', 'Không', 'Bồn hóa chất, hơi nóng, áp suất hoặc chân không'],
          ['Guided Wave Radar (GWR)', 'Có', 'Bồn hẹp, đo phân cách dầu–nước, ống đo phụ bypass'],
        ] },
        { type: 'heading', level: 2, id: 'loi-khuyen', text: 'Quy đổi chính xác sang PLC' },
        { type: 'paragraph', text: 'Sau khi chọn công nghệ, hãy xác định rõ điểm tham chiếu 0% (LRV) và 100% (URV) trên bản vẽ cơ khí của bồn để đồng bộ dải đo giữa transmitter và chương trình PLC/SCADA.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'overview', text: 'Four Common Level Transmitter Technologies' },
        { type: 'paragraph', text: 'No single level technology fits every tank. Selection depends on vessel geometry, pressure, vapor, foam, and fluid properties.' },
        { type: 'table', headers: ['Technology', 'Wetted', 'Typical Application'], rows: [
          ['Hydrostatic / DP', 'Yes', 'Water tanks, pressurized closed vessels, diaphragm-seal services'],
          ['Ultrasonic', 'No', 'Open sumps, basins, atmospheric water/wastewater tanks'],
          ['Non-Contact Radar', 'No', 'Chemicals, vapors, elevated pressure or vacuum vessels'],
          ['Guided Wave Radar', 'Yes', 'Narrow nozzles, interface level, bypass chambers'],
        ] },
        { type: 'heading', level: 2, id: 'scaling', text: 'Aligning Zero and Span References' },
        { type: 'paragraph', text: 'Once the technology is chosen, anchor the 0% (LRV) and 100% (URV) datum points against vessel mechanical drawings so transmitter calibration matches PLC/SCADA scaling.' },
      ],
    },
  },

  'HLVID-028': {
    keywords: {
      vi: ['lưu lượng kế điện từ', 'Magmeter', 'Faraday', 'nước thải', 'nối đất', 'chất lỏng dẫn điện'],
      en: ['electromagnetic flowmeter', 'magmeter', 'Faraday law', 'conductive liquid', 'grounding'],
    },
    relatedArticles: [
      'sai-so-do-luu-luong-khi-ong-khong-day',
      'flowmeter-do-luu-luong-nhu-the-nao',
      'vortex-flowmeter-do-luu-luong-bang-cach-nao',
    ],
    relatedServices: [{ vi: 'Đo lường lưu lượng và thiết bị đo', en: 'Flow Measurement and Instrumentation' }],
    ctaText: {
      vi: 'Cần hỗ trợ chọn lưu lượng kế điện từ (Magmeter), vật liệu lớp lót và phương án vòng nối đất?',
      en: 'Need support specifying magnetic flowmeters, liner/electrode materials, and grounding rings?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-ly', text: 'Nguyên lý cảm ứng điện từ Faraday' },
        { type: 'paragraph', text: 'Lưu lượng kế điện từ (Magmeter) tạo ra một từ trường vuông góc với dòng chảy bên trong ống lót cách điện. Khi chất lỏng dẫn điện chảy qua từ trường này, một điện áp nhỏ tỷ lệ thuận với vận tốc dòng chảy được sinh ra và thu nhận qua cặp điện cực lắp đối diện nhau.' },
        { type: 'heading', level: 2, id: 'dieu-kien', text: 'Điều kiện bắt buộc để đo chính xác' },
        { type: 'list', items: [
          'Chất lỏng phải có độ dẫn điện đạt ngưỡng tối thiểu do nhà sản xuất quy định (không dùng được cho dầu khoáng, khí hoặc hơi).',
          'Đường ống đi qua cảm biến phải luôn điền đầy hoàn toàn chất lỏng.',
          'Nối đất đẳng thế đúng kỹ thuật (đặc biệt với ống nhựa/ống có lớp lót cách điện cần vòng tiếp địa – grounding ring phù hợp).',
          'Chọn vật liệu lớp lót (liner) và điện cực tương thích hóa chất và nhiệt độ.',
        ] },
        { type: 'note', title: 'Ưu điểm lớn', text: 'Lòng ống hoàn toàn thông thoáng không gây cản trở dòng chảy, rất phù hợp cho nước sạch, nước thải, bùn loãng và hóa chất dẫn điện.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'principle', text: 'Faraday Electromagnetic Induction Principle' },
        { type: 'paragraph', text: 'A magnetic flowmeter (magmeter) applies a controlled magnetic field across an insulated flow tube. When a conductive liquid moves through the field, a small voltage proportional to flow velocity is induced and sensed by opposing electrodes.' },
        { type: 'heading', level: 2, id: 'requirements', text: 'Essential Conditions for Accurate Metering' },
        { type: 'list', items: [
          'Fluid conductivity must exceed the OEM minimum threshold (unsuitable for oils, gases, or steam).',
          'The meter tube must remain completely flooded at all times.',
          'Proper equipotential grounding is critical—use grounding rings when installed in plastic or lined piping.',
          'Match liner and electrode materials to chemical compatibility and process temperature.',
        ] },
        { type: 'note', title: 'Key Benefit', text: 'Its unobstructed bore introduces negligible pressure drop, making it ideal for water, wastewater, slurries, and conductive chemicals.' },
      ],
    },
  },

  'HLVID-029': {
    keywords: {
      vi: ['ống không đầy', 'sai số lưu lượng', 'tụ khí', 'bố trí ống', 'Magmeter'],
      en: ['partially filled pipe', 'flow error', 'entrained air', 'piping layout'],
    },
    relatedArticles: [
      'nguyen-ly-luu-luong-ke-dien-tu',
      'flowmeter-do-luu-luong-nhu-the-nao',
      'vortex-flowmeter-do-luu-luong-bang-cach-nao',
    ],
    relatedServices: [{ vi: 'Đo lường lưu lượng và thiết bị đo', en: 'Flow Measurement and Instrumentation' }],
    ctaText: {
      vi: 'Cần rà soát bố trí đường ống lắp đặt lưu lượng kế để tránh sai số do ống không đầy hoặc bọt khí?',
      en: 'Need a piping layout review to avoid partially filled pipe and entrained-air metering errors?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-nhan', text: 'Vì sao ống không đầy gây sai số lớn?' },
        { type: 'paragraph', text: 'Hầu hết lưu lượng kế dạng ống kín (như điện từ, Vortex, siêu âm kẹp ngoài) tính lưu lượng thể tích theo công thức Q = V × A, với giả định diện tích tiết diện A luôn bằng 100% lòng ống. Nếu ống chỉ đầy một phần hoặc chứa túi khí, kết quả đo sẽ sai lệch nghiêm trọng dù cảm biến vẫn hoàn toàn bình thường.' },
        { type: 'heading', level: 2, id: 'bo-tri', text: 'Các biện pháp lắp đặt phổ biến' },
        { type: 'list', items: [
          'Lắp lưu lượng kế trên đoạn ống đứng hướng dòng chảy từ dưới lên (vertical upward flow).',
          'Với ống ngang, đặt thiết bị ở vị trí thấp hơn mực thoát (tạo đoạn bẫy chữ U nhẹ) để duy trì ống luôn ngập nước.',
          'Tránh đặt sát đỉnh cao nhất của tuyến ống hoặc ngay đầu ống xả tự do ra khí quyển.',
          'Xoay trục điện cực Magmeter theo phương ngang để tránh bọt khí bám phía trên hoặc cặn lắng phía dưới.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'cause', text: 'Why Partially Filled Pipes Cause Major Errors' },
        { type: 'paragraph', text: 'Most full-bore velocity meters (magnetic, vortex, clamp-on ultrasonic) compute volumetric flow as Q = V × A assuming the full pipe cross-section is flooded. If air pockets or partial fill are present, calculated flow is badly skewed even when the transmitter electronics are healthy.' },
        { type: 'heading', level: 2, id: 'layout', text: 'Recommended Piping Practices' },
        { type: 'list', items: [
          'Mount the meter in a vertical upward-flow section whenever practical.',
          'On horizontal runs, place the meter in a low flooded section (shallow U-trap arrangement) rather than near a high point.',
          'Avoid mounting directly ahead of free-draining gravity discharges.',
          'Orient magmeter electrodes horizontally so top air bubbles and bottom sediment avoid covering them.',
        ] },
      ],
    },
  },

  'HLVID-030': {
    keywords: {
      vi: ['đấu shield', 'chống nhiễu', 'cáp tín hiệu', 'ground loop', 'nối đất', 'EMI'],
      en: ['cable shield', 'shield termination', 'signal noise', 'ground loop', 'EMI'],
    },
    relatedArticles: [
      'cable-schedule-va-truy-tim-tuyen-cap',
      'loop-diagram-va-duong-di-tin-hieu-420-ma',
      'tin-hieu-420-ma-truyen-duoc-bao-xa',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần rà soát phương án đi tuyến cáp tín hiệu, nối đất shield và giảm nhiễu EMI cho tủ PLC/biến tần?',
      en: 'Need support reviewing signal cable routing, shield termination, and EMI mitigation around PLC/VFD panels?',
    },
    reviewNotice: {
      vi: 'Yêu cầu nối đất shield tần số cao (truyền thông công nghiệp) và mạch an toàn nội tại (IS) cần tuân thủ cụ thể tài liệu nhà sản xuất và quy chuẩn nối đất dự án.',
      en: 'High-frequency fieldbus and intrinsic safety (IS) shield grounding must follow OEM guidelines and project earthing specifications.',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'vai-tro', text: 'Mục đích của lớp shield và nguồn gốc nhiễu' },
        { type: 'paragraph', text: 'Trong nhà máy có nhiều biến tần, động cơ lớn và thiết bị đóng cắt, cáp tín hiệu analog nhỏ (như 4–20 mA hoặc mV) rất dễ bị nhiễu điện từ xâm nhập làm dao động giá trị đo. Lớp vỏ chống nhiễu (shield) kết hợp dây xoắn đôi giúp che chắn nhiễu điện trường và giảm sai lệch đọc tại PLC.' },
        { type: 'list', items: [
          'Với tín hiệu analog tần số thấp thông thường: thực hành phổ biến là nối đất shield tại một đầu duy nhất (thường ở phía tủ điều khiển) để tránh tạo vòng lặp dòng đất (ground loop), đầu hiện trường bọc cách điện gọn.',
          'Duy trì tính liên tục của shield khi đi qua hộp nối trung gian (JB).',
          'Đi riêng máng cáp tín hiệu và cáp động lực/cáp biến tần; nếu bắt buộc giao cắt thì giao cắt vuông góc.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'purpose', text: 'Role of Cable Shielding and Noise Sources' },
        { type: 'paragraph', text: 'Industrial plants packed with VFDs, large motors, and contactors expose low-level signal loops (4–20 mA, RTD, thermocouple) to electromagnetic interference that causes unstable readings. Twisted pairs combined with shielding reduce electrostatic and inductive coupling.' },
        { type: 'list', items: [
          'For conventional low-frequency analog loops, common practice terminates the shield to instrument earth at one end only (typically the control cabinet) to avoid ground loops, leaving the field end neatly insulated.',
          'Maintain shield continuity cleanly through intermediate junction boxes.',
          'Separate signal cable trays from power and VFD feeders; cross perpendicular if unavoidable.',
        ] },
      ],
    },
  },

  'HLVID-031': {
    keywords: {
      vi: ['Flowmeter', 'đo lưu lượng', 'Magmeter', 'Vortex', 'Coriolis', 'siêu âm', 'DP'],
      en: ['Flowmeter', 'flow measurement', 'magmeter', 'vortex', 'Coriolis', 'ultrasonic'],
    },
    relatedArticles: [
      'nguyen-ly-luu-luong-ke-dien-tu',
      'vortex-flowmeter-do-luu-luong-bang-cach-nao',
      'sai-so-do-luu-luong-khi-ong-khong-day',
    ],
    relatedServices: [{ vi: 'Đo lường lưu lượng và thiết bị đo', en: 'Flow Measurement and Instrumentation' }],
    ctaText: {
      vi: 'Cần hỗ trợ so sánh và lựa chọn công nghệ lưu lượng kế phù hợp cho nước, hóa chất, khí hoặc hơi nước?',
      en: 'Need engineering help comparing and selecting flowmeter technologies for water, chemicals, gas, or steam?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'phan-loai', text: 'So sánh nhanh năm công nghệ Flowmeter phổ biến' },
        { type: 'paragraph', text: 'Lựa chọn lưu lượng kế bắt đầu từ việc xác định pha của lưu chất (lỏng, khí, hơi), độ dẫn điện, độ sạch, độ nhớt và yêu cầu lưu lượng thể tích hay khối lượng.' },
        { type: 'table', headers: ['Công nghệ', 'Lưu chất phù hợp', 'Đặc điểm nổi bật'], rows: [
          ['Điện từ (Magmeter)', 'Nước sạch, nước thải, hóa chất dẫn điện', 'Không cản dòng, yêu cầu độ dẫn điện và ống đầy'],
          ['Vortex', 'Hơi nước, khí, chất lỏng sạch', 'Không có bộ phận chuyển động, cần bù P/T cho hơi/khí'],
          ['Chênh áp (Orifice / DP)', 'Lỏng, khí, hơi nhiệt độ/áp suất cao', 'Ứng dụng rộng, có tổn hao áp suất qua tấm lỗ'],
          ['Coriolis', 'Dầu, hóa chất, định lượng chính xác', 'Đo trực tiếp lưu lượng khối lượng và tỷ trọng'],
          ['Siêu âm', 'Nước sạch, ống lớn, lắp kẹp ngoài', 'Ít hoặc không cần cắt ống (dạng clamp-on)'],
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'comparison', text: 'Quick Guide to Five Common Flowmeter Technologies' },
        { type: 'paragraph', text: 'Selecting a flowmeter starts with fluid phase (liquid, gas, or steam), electrical conductivity, cleanliness, viscosity, and whether volumetric or mass flow is required.' },
        { type: 'table', headers: ['Technology', 'Best Fluid Fit', 'Key Characteristic'], rows: [
          ['Electromagnetic (Mag)', 'Water, wastewater, conductive chemicals', 'Unobstructed bore; needs conductivity and full pipe'],
          ['Vortex', 'Steam, gas, clean low-viscosity liquids', 'No moving parts; P/T compensation often required'],
          ['Differential Pressure', 'High-P/T liquid, gas, and steam', 'Versatile; introduces permanent pressure drop'],
          ['Coriolis', 'Oils, chemicals, precision batching', 'Direct mass flow and density measurement'],
          ['Ultrasonic', 'Clean water, large pipes, clamp-on', 'Non-intrusive mounting options available'],
        ] },
      ],
    },
  },

  'HLVID-032': {
    keywords: {
      vi: ['4-20 mA', 'khoảng cách truyền', 'điện trở vòng', 'sụt áp cáp', 'nguồn 24VDC'],
      en: ['4-20 mA distance', 'loop resistance', 'voltage drop', '24VDC loop power'],
    },
    relatedArticles: [
      'so-sanh-tin-hieu-010-v-va-420-ma',
      'nguyen-ly-truyen-thong-hart',
      'loop-diagram-va-duong-di-tin-hieu-420-ma',
    ],
    relatedServices: [{ vi: 'Thiết kế chi tiết đo lường', en: 'Instrumentation Detailed Engineering' }],
    ctaText: {
      vi: 'Cần kiểm tra sụt áp đường dây, điện trở vòng tải tối đa và chọn tiết diện cáp tín hiệu 4–20 mA?',
      en: 'Need support checking cable resistance, maximum loop load, and conductor sizing for long 4–20 mA runs?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'ban-chat', text: 'Khoảng cách truyền 4–20 mA do đâu quyết định?' },
        { type: 'paragraph', text: 'Không có một con số khoảng cách cố định cho mọi vòng 4–20 mA. Nhờ truyền bằng dòng điện không đổi, giá trị tín hiệu không bị sai bởi sụt áp trên dây miễn là nguồn cấp vòng vẫn đủ điện áp để duy trì dòng cực đại (bao gồm cả mức báo lỗi trên 20 mA nếu dùng).' },
        { type: 'formula', expression: 'R_loop_max = (V_supply - V_tx_min) / I_max', caption: 'Trong đó R_loop gồm tổng điện trở cáp đi + về, điện trở đầu vào module AI và thiết bị nối tiếp (nếu có).' },
        { type: 'heading', level: 2, id: 'luu-y', text: 'Cách kiểm tra thực tế' },
        { type: 'list', items: [
          'Lấy điện áp tối thiểu cần cho transmitter (V_tx_min) từ datasheet nhà sản xuất.',
          'Tính điện trở vòng đi và về dựa trên tiết diện dây và chiều dài tuyến cáp thực tế.',
          'Đảm bảo còn biên dự phòng điện áp khi có barrier cách ly, đèn hiển thị vòng hoặc bộ giao tiếp HART.',
        ] },
      ],
      en: [
        { type: 'heading', level: 2, id: 'governing', text: 'What Limits 4–20 mA Transmission Distance?' },
        { type: 'paragraph', text: 'There is no single universal distance limit for 4–20 mA loops. Current-loop signaling remains accurate despite wire voltage drop as long as the loop supply can push maximum loop current (including fault levels above 20 mA where configured) through total loop resistance.' },
        { type: 'formula', expression: 'R_loop_max = (V_supply - V_tx_min) / I_max', caption: 'Total R_loop sums out-and-back cable resistance, PLC AI shunt resistance, and any series indicators or barriers.' },
        { type: 'heading', level: 2, id: 'checks', text: 'Practical Verification Steps' },
        { type: 'list', items: [
          'Confirm minimum operating terminal voltage (V_tx_min) from the transmitter datasheet.',
          'Calculate round-trip wire resistance using conductor gauge and actual cable route length.',
          'Leave voltage margin if isolators, loop indicators, or HART resistors are added in series.',
        ] },
      ],
    },
  },

  'HLVID-033': {
    keywords: {
      vi: ['0-10 V', '4-20 mA', 'so sánh tín hiệu analog', 'live zero', 'chống nhiễu'],
      en: ['0-10 V vs 4-20 mA', 'analog signal', 'live zero', 'noise immunity'],
    },
    relatedArticles: [
      'tin-hieu-420-ma-truyen-duoc-bao-xa',
      'nguyen-ly-truyen-thong-hart',
      'plc-giao-tiep-voi-cam-bien-nhu-the-nao',
    ],
    relatedServices: [{ vi: 'Kỹ thuật PLC và đo lường', en: 'PLC and Instrumentation Engineering' }],
    ctaText: {
      vi: 'Cần tư vấn chuẩn hóa tín hiệu analog 4–20 mA/0–10 V và cấu hình module AI trên tủ điều khiển?',
      en: 'Need advice standardizing 4–20 mA vs 0–10 V signals and AI module selection for control cabinets?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'so-sanh', text: 'So sánh kỹ thuật 0–10 V và 4–20 mA' },
        { type: 'paragraph', text: 'Cả hai đều là tín hiệu analog thông dụng trong tự động hóa, nhưng 4–20 mA thường được ưu tiên cho khoảng cách xa ngoài hiện trường còn 0–10 V hay gặp trong tủ điện hoặc ứng dụng HVAC cự ly ngắn.' },
        { type: 'table', headers: ['Tiêu chí', '0–10 V (Điện áp)', '4–20 mA (Dòng điện)'], rows: [
          ['Ảnh hưởng sụt áp dây', 'Dễ sai lệch khi cáp dài do điện trở dây', 'Gần như miễn nhiễm trong giới hạn tải nguồn'],
          ['Phát hiện đứt dây', 'Không phân biệt được 0 V (mức 0%) với đứt dây', 'Có live-zero: 0 mA báo đứt dây/mất nguồn'],
          ['Chống nhiễu điện từ', 'Nhạy hơn trong môi trường công nghiệp nặng', 'Tốt hơn nhờ trở kháng thấp của mạch dòng'],
          ['Khả năng dùng chung', 'Có thể nối song song nhiều đầu vào trở kháng cao', 'Nối nối tiếp, cần chú ý tổng điện trở tải'],
        ] },
        { type: 'note', title: 'Kiểm chứng scaling', text: 'Bạn có thể dùng công cụ PLC Analog Scaling và 4–20 mA Loop Scaling (hỗ trợ 7 vùng NAMUR NE 43) ngay trong thư viện công cụ HAILAM E&C.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'comparison', text: 'Technical Comparison: 0–10 V vs 4–20 mA' },
        { type: 'paragraph', text: 'Both standards are common in industrial automation. Current loops (4–20 mA) dominate long field runs in harsh plants, while voltage loops (0–10 V) appear frequently inside cabinets or short-run HVAC equipment.' },
        { type: 'table', headers: ['Criterion', '0–10 V (Voltage)', '4–20 mA (Current)'], rows: [
          ['Wire voltage drop', 'Causes direct reading error over long cable runs', 'Immune to drop while within loop compliance voltage'],
          ['Broken-wire detection', 'Cannot distinguish 0% reading from broken wire', 'Live-zero: 0 mA flags open loop or power loss'],
          ['EMI noise immunity', 'More susceptible in noisy industrial areas', 'Superior immunity in harsh plant environments'],
          ['Multi-drop wiring', 'Easy parallel connection to high-Z inputs', 'Series loop; total load resistance must be checked'],
        ] },
        { type: 'note', title: 'Scaling Tools', text: 'Verify scaling counts and 7-band NAMUR NE 43 diagnostics directly using the PLC Analog Scaling and 4–20 mA Loop Scaling calculators.' },
      ],
    },
  },

  'HLVID-034': {
    keywords: {
      vi: ['RJ45', 'PLC không giao tiếp', 'Ethernet công nghiệp', 'Modbus TCP', 'Profinet', 'địa chỉ IP'],
      en: ['RJ45 cable', 'PLC communication fault', 'industrial Ethernet', 'Modbus TCP', 'Profinet', 'IP subnet'],
    },
    relatedArticles: [
      'plc-phan-biet-du-lieu-nhiet-do-va-ap-suat-tren-cung-duong-truyen',
      'plc-giao-tiep-voi-cam-bien-nhu-the-nao',
      'nguyen-ly-truyen-thong-hart',
    ],
    relatedServices: [{ vi: 'Tích hợp PLC / SCADA', en: 'PLC & SCADA Integration' }],
    ctaText: {
      vi: 'Cần hỗ trợ xử lý sự cố truyền thông PLC/HMI/SCADA và chuẩn hóa kiến trúc mạng công nghiệp?',
      en: 'Need troubleshooting or design support for PLC/HMI/SCADA industrial network communications?',
    },
    content: {
      vi: [
        { type: 'heading', level: 2, id: 'nguyen-nhan', text: 'Vì sao cắm đúng cáp RJ45 nhưng PLC vẫn mất kết nối?' },
        { type: 'paragraph', text: 'Đầu nối RJ45 và cáp xoắn đôi chỉ là lớp vật lý. Việc hai thiết bị có cùng cổng RJ45 không đảm bảo chúng dùng chung giao thức, cùng sơ đồ chân tín hiệu hay cùng lớp mạng để trao đổi dữ liệu.' },
        { type: 'table', headers: ['Lớp kiểm tra', 'Lỗi thường gặp thực tế'], rows: [
          ['Vật lý / Đấu chân', 'Cáp chuẩn Ethernet nhưng cổng dùng RS-485/MPI trên đầu RJ45 khác sơ đồ chân'],
          ['Mạng IP / Subnet', 'Hai thiết bị khác dải subnet mask hoặc trùng địa chỉ IP trên mạng'],
          ['Giao thức ứng dụng', 'Một bên bật Profinet, bên kia chạy Modbus TCP hoặc EtherNet/IP'],
          ['Cấu hình phiên / Bảo mật', 'Sai Port, Unit ID, tên thiết bị (Device Name) hoặc tường lửa chặn kết nối'],
        ] },
        { type: 'heading', level: 2, id: 'cach-xu-ly', text: 'Thứ tự khoanh vùng lỗi nhanh' },
        { type: 'paragraph', text: 'Kiểm tra tuần tự từ dưới lên trên: đèn Link/Act vật lý → kiểm tra ping/IP cùng subnet → xác nhận đúng giao thức và vai trò Master/Slave (Client/Server) → đối chiếu bảng thanh ghi/tag.' },
      ],
      en: [
        { type: 'heading', level: 2, id: 'causes', text: 'Why Identical RJ45 Connectors Still Fail to Communicate' },
        { type: 'paragraph', text: 'An RJ45 plug and twisted-pair cable only provide a physical connector. Sharing the same jack does not guarantee matching electrical pinouts, IP addressing, or application-layer protocols.' },
        { type: 'table', headers: ['Layer', 'Common Real-World Issue'], rows: [
          ['Physical / Pinout', 'Ethernet patch cable plugged into an RS-485/serial RJ45 port with custom pinout'],
          ['IP / Subnet', 'Mismatched subnet masks or duplicate IP addresses on the plant network'],
          ['Protocol mismatch', 'One device speaks Profinet while the other expects Modbus TCP or EtherNet/IP'],
          ['Session / Security', 'Wrong port number, Unit ID, Profinet device name, or firewall blocking'],
        ] },
        { type: 'heading', level: 2, id: 'workflow', text: 'Step-by-Step Isolation' },
        { type: 'paragraph', text: 'Troubleshoot from bottom to top: physical Link/Act LEDs → IP/subnet reachability → matching protocol and Client/Server roles → verified tag/register map.' },
      ],
    },
  },
};
