export interface BiologyTopic {
  id: string;
  grade: 6 | 7 | 8 | 9;
  level: 'basic' | 'advanced'; // Căn bản vs Nâng cao
  title: string;
  subtitle: string;
  icon: string; // Lucide icon name or emoji
  tag: string;
  color: {
    bg: string;
    border: string;
    text: string;
    accent: string;
  };
  summary: string;
  keyPoints: string[];
  deepDive: {
    sectionTitle: string;
    content: string;
    bullets?: string[];
  }[];
  practicalApplication: string; // Ứng dụng thực tế học đường
  quickTakeaway: string; // Ghi nhớ cốt lõi
  challengeQuestion: {
    question: string;
    answer: string;
    hint?: string;
  };
}

export const BIOLOGY_CURRICULUM: BiologyTopic[] = [
  // =========================================================================
  // LỚP 6
  // =========================================================================
  {
    id: 'bio6_cell_basis',
    grade: 6,
    level: 'basic',
    title: 'Tế Bào – Đơn Vị Cơ Sở Của Sự Sống',
    subtitle: 'Mọi sinh vật sống từ đơn bào đến con người đều bắt đầu từ một tế bào',
    icon: 'Sparkles',
    tag: 'Tế bào học',
    color: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-300',
      accent: 'emerald'
    },
    summary: 'Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi sinh vật. Dù là một con vi khuẩn nhỏ bé hay cơ thể con người chứa hàng chục nghìn tỷ tế bào, sự sống đều vận hành từ cấp độ này.',
    keyPoints: [
      'Gồm 3 phần chính: Màng sinh chất (bảo vệ & trao đổi chất), Tế bào chất (chứa bào quan) và Nhân/Vùng nhân (chứa vật chất di truyền).',
      'Tế bào nhân sơ (vi khuẩn) chưa có màng nhân bao bọc vật chất di truyền.',
      'Tế bào nhân thực (thực vật, động vật) có màng nhân rõ ràng và hệ thống nội màng phát triển.'
    ],
    deepDive: [
      {
        sectionTitle: '1. Cấu tạo tế bào thực vật vs tế bào động vật',
        content: 'Tế bào thực vật có thêm 3 đặc điểm đặc trưng mà tế bào động vật không có: Thành cellulose cứng cáp giúp cây đứng vững, Lục lạp chứa diệp lục để quang hợp, và Không bào trung tâm lớn để tích trữ nước và duy trì áp suất trương.',
        bullets: [
          'Thành tế bào: Giúp cây đứng thẳng mà không cần bộ xương.',
          'Lục lạp: Bếp ăn năng lượng hấp thu ánh sáng mặt trời.',
          'Không bào lớn: Khi thiếu nước không bào xẹp lại làm cây héo rũ.'
        ]
      },
      {
        sectionTitle: '2. Sự lớn lên và phân chia của tế bào',
        content: 'Từ 1 tế bào ban đầu, sau khi lớn đến kích thước nhất định, nhân phân chia trước rồi tế bào chất phân chia, tạo thành 2 tế bào con. Quá trình này giúp cây cối cao lớn và cơ thể học sinh phát triển thể chất mỗi ngày.'
      }
    ],
    practicalApplication: 'Hiểu được vai trò của nước trong không bào giúp học sinh nhận thức được việc uống đủ nước mỗi ngày để tế bào cơ thể luôn căng mọng, da dẻ khỏe mạnh và tránh kiệt sức.',
    quickTakeaway: 'Tế bào = Màng sinh chất + Tế bào chất + Nhân. Thực vật có thêm thành tế bào, lục lạp và không bào lớn.',
    challengeQuestion: {
      question: 'Tại sao khi tưới nước cho cây bị héo, chỉ sau vài chục phút lá cây lại căng mọng và đứng thẳng trở lại?',
      answer: 'Do hiện tượng thẩm thấu: Nước từ đất ngấm vào rễ rồi dẫn lên lá, lấp đầy không bào trung tâm của các tế bào, tạo nên áp suất trương nước làm tế bào căng ra và giúp lá nâng đỡ thẳng trở lại.'
    }
  },
  {
    id: 'bio6_photosynthesis',
    grade: 6,
    level: 'basic',
    title: 'Quang Hợp & Sự Trao Đổi Khí Ở Thực Vật',
    subtitle: 'Nhà máy năng lượng xanh sản xuất O2 và chất hữu cơ nuôi sống hành tinh',
    icon: 'Leaf',
    tag: 'Sinh lý thực vật',
    color: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      text: 'text-green-300',
      accent: 'green'
    },
    summary: 'Quang hợp là quá trình lá cây sử dụng năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ (glucose) từ CO2 và nước, đồng thời giải phóng khí Oxy cho muôn loài hít thở.',
    keyPoints: [
      'Phương trình chữ: Nước + Carbon dioxide + Ánh sáng mặt trời (nhờ Diệp lục) → Glucose + Khí Oxygen.',
      'Khí khổng ở mặt dưới lá mở ra để hút CO2 và thoát hơi nước, nhả O2 ra ngoài.',
      'Cây cối đóng vai trò như lá phổi xanh của Trái Đất, điều hòa khí hậu và giữ nguồn nước ngầm.'
    ],
    deepDive: [
      {
        sectionTitle: '1. Ý nghĩa to lớn của sự thoát hơi nước',
        content: 'Thoát hơi nước qua khí khổng là động lực hút nước từ rễ lên tận ngọn cây cao hàng chục mét, đồng thời giúp hạ nhiệt cho bề mặt lá cây vào những ngày nắng gắt, tương tự như cơ chế toát mồ hôi ở người.'
      }
    ],
    practicalApplication: 'Trong phòng học đóng kín hoặc phòng ngủ, không nên để quá nhiều cây xanh vào ban đêm vì cây sẽ hô hấp (hút O2 và nhả CO2), có thể gây khó thở khi ngủ.',
    quickTakeaway: 'Ban ngày cây quang hợp tạo O2 và chất hữu cơ; ban đêm cây chủ yếu hô hấp tiêu thụ O2.',
    challengeQuestion: {
      question: 'Tại sao vào buổi trưa hè nắng gắt, tốc độ quang hợp của cây lại giảm thay vì tăng vọt?',
      answer: 'Vì để tránh mất nước quá mức, khí khổng ở lá sẽ chủ động đóng lại. Khi khí khổng đóng, CO2 không thể khuếch tán vào trong lá, dẫn đến nguyên liệu quang hợp bị thiếu hụt làm tốc độ quang hợp giảm.'
    }
  },
  {
    id: 'bio6_adv_stomatal_mechanism',
    grade: 6,
    level: 'advanced',
    title: 'Nâng Cao: Cơ Chế Bơm Ion K+ Đóng Mở Khí Khổng',
    subtitle: 'Giải mã cơ chế sinh lý cấp phân tử điều khiển van đóng mở ở tế bào hạt đậu',
    icon: 'Cpu',
    tag: 'Chuyên sâu Lớp 6',
    color: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      text: 'text-cyan-300',
      accent: 'cyan'
    },
    summary: 'Hai tế bào hình hạt đậu có vách trong dày, vách ngoài mỏng. Việc khí khổng đóng hay mở phụ thuộc hoàn toàn vào nồng độ ion K+ và áp suất thẩm thấu kéo nước vào trong tế bào.',
    keyPoints: [
      'Khi có ánh sáng: Bơm proton H+ hoạt động, hút ion K+ từ tế bào lân cận vào tế bào hạt đậu.',
      'Nồng độ K+ cao làm giảm thế nước → nước thẩm thấu ồ ạt vào → tế bào trương phồng.',
      'Do vách trong dày cứng và vách ngoài mỏng đàn hồi, vách ngoài căng ra kéo theo vách trong uốn cong → Khí khổng mở to.'
    ],
    deepDive: [
      {
        sectionTitle: 'Vai trò của hormone Abscisic Acid (ABA) khi khô hạn',
        content: 'Khi cây gặp hạn, rễ phát tín hiệu tiết ra acid abscisic (ABA). ABA gắn lên thụ thể tế bào khí khổng, làm ion K+ thoát ra ngoài ồ ạt → nước rút ra ngoài → tế bào xẹp xuống và lỗ khí đóng kín để giữ nước cứu sống cây.'
      }
    ],
    practicalApplication: 'Kiến thức này là nền tảng cho công nghệ nông nghiệp thông minh, sử dụng cảm biến độ ẩm để tưới nước chuẩn xác vào thời điểm khí khổng mở tối đa.',
    quickTakeaway: 'K+ đi vào → Nước vào → Trương nước → Khí khổng mở. K+ đi ra → Nước ra → Mất trương → Khí khổng đóng.',
    challengeQuestion: {
      question: 'Nếu cấu tạo vách tế bào hạt đậu đều dày như nhau ở cả mặt trong lẫn mặt ngoài thì khí khổng có thể mở được không?',
      answer: 'Không. Vì tính chất không đồng đều (vách trong dày, vách ngoài mỏng) mới tạo ra lực kéo uốn cong khi tế bào trương nước. Nếu dày đều, tế bào chỉ phồng lên đều mà không uốn cong tạo khe hở.'
    }
  },

  // =========================================================================
  // LỚP 7
  // =========================================================================
  {
    id: 'bio7_animal_diversity',
    grade: 7,
    level: 'basic',
    title: 'Đa Dạng Giới Động Vật & Sự Tiến Hóa Cơ Thể',
    subtitle: 'Hành trình từ động vật không xương sống dưới nước đến các loài có xương sống trên cạn',
    icon: 'Compass',
    tag: 'Động vật học',
    color: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      text: 'text-amber-300',
      accent: 'amber'
    },
    summary: 'Giới Động vật vô cùng đa dạng, phân thành Động vật không xương sống (Ruột khoang, Giun, Thân mềm, Chân khớp) và Động vật có xương sống (Cá, Lưỡng cư, Bò sát, Chim, Thú) với mức độ tổ chức cơ thể ngày càng hoàn thiện.',
    keyPoints: [
      'Động vật biến nhiệt: Thân nhiệt thay đổi theo nhiệt độ môi trường (Cá, Lưỡng cư, Bò sát).',
      'Động vật hằng nhiệt: Thân nhiệt luôn ổn định nhờ cơ chế điều hòa trao đổi chất phát triển (Chim và Thú).',
      'Sự tiến hóa hệ tuần hoàn: Từ tim 2 ngăn (cá) → 3 ngăn (lưỡng cư) → 3 ngăn có vách hụt (bò sát) → 4 ngăn hoàn chỉnh (chim, thú).'
    ],
    deepDive: [
      {
        sectionTitle: '1. Ý nghĩa của tim 4 ngăn ở Chim và Thú',
        content: 'Tim 4 ngăn gồm 2 tâm nhĩ và 2 tâm thất phân tách hoàn toàn máu đỏ tươi giàu O2 và máu đỏ thẫm giàu CO2. Nhờ đó, tế bào luôn nhận được lượng oxy dồi dào, tạo năng lượng cao giúp duy trì thân nhiệt ổn định.'
      }
    ],
    practicalApplication: 'Con người thuộc lớp Thú (hằng nhiệt), cơ thể luôn cần tiêu hao năng lượng liên tục để giữ nhiệt độ 37°C. Vì vậy học sinh cần ăn sáng đầy đủ vào mùa đông để cơ thể sinh nhiệt học tập hiệu quả.',
    quickTakeaway: 'Tiến hóa hệ tuần hoàn: Tim 2 ngăn (1 vòng) → Tim 3 ngăn (2 vòng, máu pha) → Tim 4 ngăn (2 vòng, máu đỏ tươi nuôi cơ thể).',
    challengeQuestion: {
      question: 'Tại sao ếch đồng có thể sống cả trên cạn lẫn dưới nước nhưng không bao giờ sống được ở những vùng sa mạc khô hạn?',
      answer: 'Vì phổi ếch còn đơn giản, diện tích trao đổi khí nhỏ nên ếch phải thở qua da chiếm hơn 50% nhu cầu khí. Da ếch trần, luôn cần độ ẩm để hòa tan khí; nếu ở sa mạc khô cằn da sẽ khô kiệt và ếch bị ngạt thở.'
    }
  },
  {
    id: 'bio7_adv_thermoregulation',
    grade: 7,
    level: 'advanced',
    title: 'Nâng Cao: Cơ Chế Thích Nghi Sinh Thái & Quy Tắc Allen - Bergmann',
    subtitle: 'Quy luật sinh thái học giải thích hình thái động vật vùng lạnh và vùng nhiệt đới',
    icon: 'Activity',
    tag: 'Chuyên sâu Lớp 7',
    color: {
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/30',
      text: 'text-orange-300',
      accent: 'orange'
    },
    summary: 'Hai quy tắc kinh điển của giải phẫu sinh thái: Quy tắc Bergmann (kích thước cơ thể) và Quy tắc Allen (kích thước các phần thò ra như tai, đuôi, mỏ) giúp động vật hằng nhiệt tối ưu hóa việc giữ nhiệt hoặc tản nhiệt.',
    keyPoints: [
      'Quy tắc Bergmann: Động vật cùng loài hoặc họ hàng gần ở xứ lạnh có kích thước cơ thể lớn hơn ở xứ nóng (tỉ lệ Diện tích / Thể tích S/V nhỏ giúp giảm mất nhiệt).',
      'Quy tắc Allen: Động vật xứ lạnh có các phần nhô ra (tai, mỏ, chi, đuôi) nhỏ gọn hơn; ngược lại cáo sa mạc Fennec có đôi tai khổng lồ để tản nhiệt cực nhanh.',
      'Thích nghi hành vi: Ngủ đông ở gấu bắc cực, di cư tránh rét ở chim, liếm lông làm mát ở chuột túi.'
    ],
    deepDive: [
      {
        sectionTitle: 'Tỉ số S/V trong giữ nhiệt sinh học',
        content: 'Khi thể tích (V) tăng theo lũy thừa 3 thì diện tích bề mặt (S) chỉ tăng theo lũy thừa 2. Cơ thể càng to lớn thì tỉ lệ bề mặt tiếp xúc với không khí lạnh càng nhỏ, giúp động vật khổng lồ như gấu trắng Bắc Cực sinh tồn trong băng tuyết.'
      }
    ],
    practicalApplication: 'Khi trời lạnh, con người thường có phản xạ co ro, khép chặt tay chân vào ngực chính là áp dụng bản năng thu nhỏ diện tích bề mặt tiếp xúc (S) để chống mất nhiệt ra môi trường.',
    quickTakeaway: 'Xứ lạnh: Người to lớn (Bergmann) + Tai/chi bé (Allen) để GIỮ NHIỆT. Xứ nóng: Người thanh mảnh + Tai/chi to để TẢN NHIỆT.',
    challengeQuestion: {
      question: 'Tại sao thỏ rừng Bắc Cực lại có đôi tai rất ngắn trong khi thỏ sa mạc Jackrabbit lại có đôi tai dài ngoằng?',
      answer: 'Theo quy tắc Allen, tai ngắn của thỏ Bắc Cực giúp giảm diện tích tỏa nhiệt giữ ấm cơ thể trong giá lạnh. Đôi tai dài của thỏ sa mạc chứa dày đặc mạch máu, hoạt động như tấm lưới tản nhiệt giúp hạ sốt cho cơ thể giữa trưa nắng.'
    }
  },

  // =========================================================================
  // LỚP 8 (TRỌNG TÂM: GIẢI PHẪU & SINH LÝ NGƯỜI)
  // =========================================================================
  {
    id: 'bio8_cardiovascular_system',
    grade: 8,
    level: 'basic',
    title: 'Hệ Tuần Hoàn & Cơ Chế Hoạt Động Của Tim',
    subtitle: 'Máy bơm sinh học đập 100.000 lần mỗi ngày vận chuyển O2 và dưỡng chất',
    icon: 'Heart',
    tag: 'Sinh học người Lớp 8',
    color: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/30',
      text: 'text-rose-300',
      accent: 'rose'
    },
    summary: 'Hệ tuần hoàn gồm Tim (máy bơm 4 ngăn) và Hệ mạch (Động mạch, Mao mạch, Tĩnh mạch). Máu vận chuyển khí O2 từ phổi và chất dinh dưỡng từ ruột non tới từng tế bào, đồng thời thu gom CO2 và chất thải bài tiết ra ngoài.',
    keyPoints: [
      'Chu kỳ tim 0,8 giây: Pha co tâm nhĩ (0,1s), Pha co tâm thất (0,3s), Pha giãn chung (0,4s). Nhờ thời gian nghỉ 0,4s mà cơ tim có thể hoạt động bền bỉ suốt cả đời.',
      'Vòng tuần hoàn lớn: Thất trái → Động mạch chủ → Cơ quan → Tĩnh mạch chủ → Nhĩ phải (nuôi cơ thể).',
      'Vòng tuần hoàn nhỏ: Thất phải → Động mạch phổi → Phổi (trao đổi O2) → Tĩnh mạch phổi → Nhĩ trái.'
    ],
    deepDive: [
      {
        sectionTitle: '1. Nhóm máu hệ ABO và quy tắc truyền máu an toàn',
        content: 'Hồng cầu có thể mang kháng nguyên A, B hoặc không mang (nhóm O). Huyết tương chứa kháng thể α (chống A) và β (chống B). Khi truyền máu cùng nhóm là an toàn nhất. Nhóm O là nhóm chuyên cho (vì hồng cầu không có kháng nguyên), nhóm AB là nhóm chuyên nhận (vì huyết tương không có kháng thể).'
      },
      {
        sectionTitle: '2. Bảo vệ tim mạch học đường',
        content: 'Thói quen thức khuya xem điện thoại và ăn đồ ăn nhanh chiên rán nhiều dầu mỡ làm tim phải đập nhanh bù trừ, tăng nguy cơ xơ vữa động mạch và cao huyết áp sớm từ lứa tuổi học sinh.'
      }
    ],
    practicalApplication: 'Tập thể dục 30 phút mỗi ngày giúp thể tích tâm thu của tim tăng lên (mỗi nhịp bóp được nhiều máu hơn), tim đập chậm lại nhưng hiệu quả cao hơn, duy trì sức bền khi học tập.',
    quickTakeaway: 'Tim có 4 ngăn. Máu đỏ tươi ở nửa trái tim, máu đỏ thẫm ở nửa phải tim. Chu kỳ 0,8s nghỉ ngơi 50% thời gian.',
    challengeQuestion: {
      question: 'Tại sao thành cơ của tâm thất trái lại dày gấp 3 lần thành cơ của tâm thất phải?',
      answer: 'Vì tâm thất trái phải tạo ra một áp lực co bóp cực lớn để đẩy máu đi qua động mạch chủ đến khắp mọi cơ quan trong toàn cơ thể (vòng tuần hoàn lớn), trong khi tâm thất phải chỉ cần đẩy máu lên 2 lá phổi ở ngay bên cạnh (vòng tuần hoàn nhỏ).'
    }
  },
  {
    id: 'bio8_nervous_reflex',
    grade: 8,
    level: 'basic',
    title: 'Hệ Thần Kinh & Cung Phản Xạ Sinh Học',
    subtitle: 'Mạng lưới vi xử lý tối tân tiếp nhận kích thích và bảo vệ an toàn cho cơ thể',
    icon: 'Brain',
    tag: 'Sinh học người Lớp 8',
    color: {
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/30',
      text: 'text-indigo-300',
      accent: 'indigo'
    },
    summary: 'Hệ thần kinh điều khiển, điều hòa và phối hợp mọi hoạt động của cơ thể. Đơn vị cấu tạo là nơron thần kinh. Mọi phản ứng của cơ thể đối với kích thích từ môi trường được gọi là phản xạ, thực hiện qua cung phản xạ.',
    keyPoints: [
      'Một cung phản xạ đầy đủ gồm 5 thành phần: Cơ quan thụ cảm → Nơron hướng tâm (cảm giác) → Nơron trung gian (tủy sống/não) → Nơron ly tâm (vận động) → Cơ quan phản ứng (cơ/tuyến).',
      'Phản xạ không điều kiện: Sinh ra đã có, mang tính bẩm sinh, bền vững (chạm tay vào vật nóng tự rụt lại).',
      'Phản xạ có điều kiện: Hình thành trong đời sống nhờ học tập và rèn luyện, dễ mất đi nếu không củng cố (nghe tiếng chuông vào lớp, biết dừng xe khi đèn đỏ).'
    ],
    deepDive: [
      {
        sectionTitle: 'Bảo vệ não bộ và giấc ngủ học sinh',
        content: 'Bộ não chiếm 2% trọng lượng nhưng tiêu thụ 20% năng lượng toàn thân. Trong giấc ngủ sâu trước 23h, hệ thống glymphatic trong não kích hoạt để đào thải các độc tố tích tụ ban ngày, giúp củng cố trí nhớ dài hạn cho việc thi cử.'
      }
    ],
    practicalApplication: 'Xây dựng thói quen học tập đúng giờ là quá trình củng cố đường liên hệ thần kinh tạm thời ở vỏ não, giúp học sinh tập trung nhanh chóng mà không cảm thấy mệt mỏi hay lười biếng.',
    quickTakeaway: 'Cung phản xạ: Thụ cảm → Cảm giác → Trung gian → Vận động → Cơ quan đáp ứng.',
    challengeQuestion: {
      question: 'Khi bạn lỡ giẫm phải đinh nhọn, chân co giật rụt lên trước hay bạn cảm nhận thấy đau trước? Tại sao?',
      answer: 'Chân co rụt lên trước! Vì phản xạ rụt chân là phản xạ không điều kiện do tủy sống điều khiển trực tiếp với đường đi ngắn nhất để bảo vệ mô cơ thể. Cảm giác đau chỉ xuất hiện sau đó khoảng vài mili-giây khi xung thần kinh tiếp tục truyền lên vỏ não phân tích.'
    }
  },
  {
    id: 'bio8_adv_homeostasis_endocrine',
    grade: 8,
    level: 'advanced',
    title: 'Nâng Cao: Điều Hòa Đường Huyết & Cân Bằng Nội Môi',
    subtitle: 'Cặp bài trùng Insulin - Glucagon tuyến tụy giữ đường huyết ổn định 4-6 mmol/L',
    icon: 'ShieldCheck',
    tag: 'Chuyên sâu Lớp 8',
    color: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-300',
      accent: 'emerald'
    },
    summary: 'Nội môi là môi trường bên trong cơ thể (máu, bạch huyết, dịch mô). Tuyến tụy là tuyến pha, vừa tiết dịch tiêu hóa vừa tiết 2 hormone nội tiết đối nghịch: Insulin và Glucagon để giữ nồng độ glucose trong máu luôn ổn định.',
    keyPoints: [
      'Sau bữa ăn (đường huyết tăng): Tế bào Beta tụy tiết Insulin → biến glucose thành glycogen dự trữ ở gan và cơ bắp → đưa đường huyết về mức chuẩn.',
      'Khi đói / xa bữa ăn (đường huyết giảm): Tế bào Alpha tụy tiết Glucagon → phân giải glycogen từ gan thành glucose giải phóng vào máu → cứu cơ thể khỏi hạ đường huyết.',
      'Rối loạn: Ăn quá nhiều trà sữa, nước ngọt khiến tuyến tụy làm việc quá tải, dẫn đến kháng insulin và nguy cơ tiểu đường tuýp 2 ở trẻ vị thành niên.'
    ],
    deepDive: [
      {
        sectionTitle: 'Cơ chế Feedback âm tính (Negative Feedback)',
        content: 'Khi đường huyết trở về mức bình thường, chính nồng độ đường chuẩn đó sẽ ức chế ngược lại tế bào tuyến tụy ngừng tiết hormone. Cơ chế này đảm bảo cơ thể không bao giờ bị thừa hay thiếu hormone vô kiểm soát.'
      }
    ],
    practicalApplication: 'Không nên bỏ bữa sáng! Khi nhịn đói buổi sáng, lượng glucose cung cấp cho não suy giảm nghiêm trọng làm học sinh hoa mắt, run tay, giảm 40% khả năng tính toán và ghi nhớ.',
    quickTakeaway: 'Đường cao → Insulin hạ xuống. Đường thấp → Glucagon nâng lên. Tuyến tụy bảo vệ sự sống cân bằng.',
    challengeQuestion: {
      question: 'Tại sao sau khi uống một ly trà sữa nhiều đường, một số bạn học sinh cảm thấy rất tỉnh táo trong 20 phút đầu nhưng sau đó lại nhanh chóng cảm thấy buồn ngủ và uể oải hơn cả trước khi uống?',
      answer: 'Do hiện tượng tụt đường huyết phản ứng: Lượng đường tự do hấp thu ồ ạt kích thích tuyến tụy xả ồ ạt Insulin, dọn sạch glucose khỏi máu quá nhanh làm nồng độ đường tụt dốc đột ngột, khiến não thiếu năng lượng tạm thời gây buồn ngủ.'
    }
  },

  // =========================================================================
  // LỚP 9 (DI TRUYỀN, BIẾN DỊ & SINH THÁI HỌC)
  // =========================================================================
  {
    id: 'bio9_mendel_genetics',
    grade: 9,
    level: 'basic',
    title: 'Di Truyền Học Mendel & Bản Chất Phân Tử ADN',
    subtitle: 'Nền tảng mã di truyền 4 chữ cái A - T - G - C giải mã tính trạng con người',
    icon: 'Dna',
    tag: 'Di truyền học Lớp 9',
    color: {
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/30',
      text: 'text-violet-300',
      accent: 'violet'
    },
    summary: 'Gregor Mendel – Cha đẻ của Di truyền học đã khám phá ra các quy luật di truyền tính trạng thông qua thực nghiệm đậu Hà Lan. Ở cấp độ phân tử, thông tin di truyền được lưu trữ trong phân tử ADN dạng xoắn kép theo nguyên tắc bổ sung.',
    keyPoints: [
      'Quy luật phân ly: Mỗi tính trạng do 1 cặp alen quy định; khi giảm phân tạo giao tử, mỗi giao tử chỉ nhận 1 alen của cặp.',
      'Cấu trúc ADN theo Watson - Crick: 2 chuỗi xoắn kép ngược chiều, liên kết hydro theo NTBS (A liên kết với T bằng 2 liên kết, G liên kết với C bằng 3 liên kết).',
      'Đột biến gen: Những biến đổi trong cấu trúc gen liên quan đến 1 hoặc một số cặp nucleotide (mất, thêm, thay thế cặp).'
    ],
    deepDive: [
      {
        sectionTitle: 'Mối quan hệ Gen → mARN → Protein → Tính trạng',
        content: 'Trình tự nucleotide trên gen ADN được phiên mã thành phân tử mARN, sau đó mARN được dịch mã tại ribosome để tạo chuỗi acid amin tạo nên protein. Protein biểu hiện ra các đặc điểm bên ngoài (mắt 1 mí hay 2 mí, tóc xoăn hay thẳng).'
      }
    ],
    practicalApplication: 'Xét nghiệm ADN giúp xác định huyết thống với độ chính xác trên 99,99%, đồng thời tầm soát các gen đột biến gây bệnh di truyền tiền hôn nhân để sinh con an toàn.',
    quickTakeaway: 'Nguyên tắc bổ sung ADN: A - T, G - C. Thông điệp di truyền: ADN → ARN → Protein → Tính trạng.',
    challengeQuestion: {
      question: 'Nếu một mạch đơn của phân tử ADN có trình tự: 3\'... A-T-G-G-C-A ...5\' thì trình tự mạch bổ sung với nó sẽ là gì?',
      answer: 'Theo nguyên tắc bổ sung (A liên kết T, G liên kết C), mạch bổ sung có chiều ngược lại là: 5\'... T-A-C-C-G-T ...3\'.'
    }
  },
  {
    id: 'bio9_human_genetic_diseases',
    grade: 9,
    level: 'basic',
    title: 'Di Truyền Y Học Người & Bảo Vệ Sức Khỏe Gia Đình',
    subtitle: 'Hiểu rõ các bệnh tật di truyền: Mù màu, máu khó đông, hội chứng Down',
    icon: 'Stethoscope',
    tag: 'Y học học đường Lớp 9',
    color: {
      bg: 'bg-pink-500/10',
      border: 'border-pink-500/30',
      text: 'text-pink-300',
      accent: 'pink'
    },
    summary: 'Di truyền học người nghiên cứu cơ chế xuất hiện và di truyền của các dị tật bẩm sinh và bệnh lý di truyền do đột biến gen hoặc đột biến nhiễm sắc thể gây nên, từ đó định hướng biện pháp phòng tránh và tư vấn hôn nhân.',
    keyPoints: [
      'Hội chứng Down: Thừa 1 nhiễm sắc thể ở cặp số 21 (3 nhiễm sắc thể 21), người bệnh có mắt xếch, cổ ngắn, chậm phát triển trí tuệ.',
      'Bệnh máu khó đông & mù màu đỏ - xanh lục: Do gen lặn nằm trên nhiễm sắc thể giới tính X (không có alen trên Y), do đó nam giới (XY) có tỉ lệ mắc bệnh cao hơn nhiều so với nữ giới (XX).',
      'Luật Hôn nhân và Gia đình Việt Nam nghiêm cấm kết hôn giữa những người có họ trong phạm vi 3 đời vì làm tăng nguy cơ gặp nhau của các gen lặn có hại ở đời con.'
    ],
    deepDive: [
      {
        sectionTitle: 'Tác hại của chất độc hóa học (Dioxin) và ô nhiễm môi trường',
        content: 'Các tác nhân phóng xạ, khói thuốc lá và thuốc trừ sâu hóa học có khả năng phá vỡ cấu trúc NST hoặc gây đột biến gen trong quá trình tạo trứng và tinh trùng, dẫn đến quái thai và dị tật bẩm sinh.'
      }
    ],
    practicalApplication: 'Học sinh hiểu được cơ chế di truyền sẽ không kỳ thị người khuyết tật di truyền, đồng thời rèn luyện lối sống lành mạnh, không hút thuốc lá và tránh tiếp xúc hóa chất độc hại.',
    quickTakeaway: 'Hội chứng Down = 3 NST 21. Bệnh mù màu/máu khó đông = gen lặn trên NST X. Cấm kết hôn cận huyết để tránh gen lặn có hại.',
    challengeQuestion: {
      question: 'Tại sao phụ nữ sinh con khi tuổi đời trên 35 tuổi lại có nguy cơ sinh con mắc hội chứng Down cao hơn đáng kể so với lứa tuổi 20-30?',
      answer: 'Vì các tế bào noãn (trứng) của người phụ nữ đã được hình thành từ khi còn là phôi thai trong bụng mẹ. Khi tuổi mẹ càng cao, tế bào trứng bị lão hóa và chịu tác động lâu dài của môi trường, làm thoi vô sắc dễ bị tổn thương trong quá trình giảm phân dẫn đến sự không phân ly của cặp NST số 21.'
    }
  },
  {
    id: 'bio9_adv_ecosystem_biotechnology',
    grade: 9,
    level: 'advanced',
    title: 'Nâng Cao: Công Nghệ Sinh Học Tương Lai & Hệ Sinh Thái Bền Vững',
    subtitle: 'Công nghệ chỉnh sửa gen CRISPR, kỹ thuật chuyển gen & bảo tồn đa dạng sinh học',
    icon: 'Award',
    tag: 'Chuyên sâu Lớp 9',
    color: {
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/30',
      text: 'text-teal-300',
      accent: 'teal'
    },
    summary: 'Công nghệ sinh học hiện đại đang cách mạng hóa y học và nông nghiệp với kỹ thuật ADN tái tổ hợp (sản xuất insulin người nhờ vi khuẩn E.coli) và kéo cắt phân tử CRISPR-Cas9. Song song đó, sinh thái học nhấn mạnh trách nhiệm bảo vệ lưới thức ăn và cân bằng sinh thái Trái Đất.',
    keyPoints: [
      'Kỹ thuật di truyền: Tách ADN thể truyền (plasmid) + Cắt nối gen mục tiêu bằng enzyme giới hạn (EcoRI) và ligase → Chuyển vào tế bào nhận E.coli để nhân bản hàng triệu bản sao.',
      'Sản xuất Insulin y tế: Trước đây phải chiết xuất từ tuyến tụy bò/lợn dễ gây dị ứng; nay vi khuẩn mang gen người sản xuất insulin 100% tương thích với cơ thể con người.',
      'Tháp sinh thái: Năng lượng chỉ truyền lên bậc dinh dưỡng kế tiếp khoảng 10%, 90% thất thoát dưới dạng nhiệt và bài tiết (Quy luật hiệu suất sinh thái).'
    ],
    deepDive: [
      {
        sectionTitle: 'Kỷ nguyên chỉnh sửa gen CRISPR-Cas9',
        content: 'Được vinh danh giải Nobel Hóa học 2020, CRISPR hoạt động như thanh tìm kiếm và thay thế trong văn bản: dẫn đường bằng ARN định vị để cắt chính xác đoạn gen lỗi và kích hoạt cơ chế tự sửa chữa tế bào, mở ra cơ hội chữa dứt điểm bệnh tan máu bẩm sinh Thalassemia.'
      }
    ],
    practicalApplication: 'Hiểu về tháp năng lượng sinh thái (chỉ 10% năng lượng được truyền qua mỗi bậc), học sinh hiểu được vì sao chế độ ăn tăng cường rau xanh, hạt dinh dưỡng lại thân thiện với môi trường và tiết kiệm tài nguyên hành tinh hơn rất nhiều so với ăn thịt động vật.',
    quickTakeaway: 'ADN tái tổ hợp = Plasmid + Gen mong muốn. CRISPR = Kéo phân tử sửa mã ADN. Hiệu suất sinh thái ~10%.',
    challengeQuestion: {
      question: 'Tại sao chuỗi thức ăn trong tự nhiên hiếm khi kéo dài quá 5 đến 6 bậc dinh dưỡng?',
      answer: 'Do hiệu suất năng lượng giữa các bậc dinh dưỡng rất thấp (khoảng 10%). Đến bậc thứ 5 hoặc 6, lượng năng lượng tích lũy còn lại đã quá nhỏ, không đủ để duy trì chuyển hóa và sinh sản cho một quần thể sinh vật tiêu thụ tiếp theo.'
    }
  }
];
