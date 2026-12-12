import { SystemInfo, OrganKnowledge, MedicalDisease } from '../types';

export const ANATOMY_SYSTEMS: SystemInfo[] = [
  {
    id: 'nervous',
    name: 'Hệ thần kinh',
    nameEn: 'Nervous System',
    latinName: 'Systema Nervosum',
    iconName: 'Brain',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    shortDescription: 'Trung tâm điều khiển tiếp nhận thông tin, xử lý tư duy và phản xạ tự động toàn cơ thể.',
    groupName: 'Nhóm Điều Khiển & Tiếp Nhận',
    organIds: ['brain', 'spinal_cord', 'peripheral_nerves', 'pituitary']
  },
  {
    id: 'circulatory',
    name: 'Hệ tuần hoàn',
    nameEn: 'Cardiovascular System',
    latinName: 'Systema Cardiovasculare',
    iconName: 'Heart',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    shortDescription: 'Trái tim và mạng lưới mạch máu bơm Oxy, chất dinh dưỡng nuôi dưỡng từng tế bào.',
    groupName: 'Nhóm Vận Chuyển & Duy Trì',
    organIds: ['heart', 'aorta_arteries', 'veins', 'capillaries']
  },
  {
    id: 'respiratory',
    name: 'Hệ hô hấp',
    nameEn: 'Respiratory System',
    latinName: 'Systema Respiratorium',
    iconName: 'Wind',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    shortDescription: 'Khí quản, phế quản và hàng triệu phế nang trao đổi khí Oxy - CO2.',
    groupName: 'Nhóm Vận Chuyển & Duy Trì',
    organIds: ['lungs', 'trachea_bronchi', 'nasal_cavity', 'alveoli']
  },
  {
    id: 'digestive',
    name: 'Hệ tiêu hóa',
    nameEn: 'Digestive System',
    latinName: 'Systema Digestorium',
    iconName: 'Utensils',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    shortDescription: 'Biến đổi thức ăn thành dưỡng chất trao đổi năng lượng, thải bỏ cặn bã qua đường ruột.',
    groupName: 'Nhóm Vận Chuyển & Duy Trì',
    organIds: ['mouth', 'esophagus', 'stomach', 'liver', 'gallbladder', 'pancreas', 'small_intestine', 'large_intestine', 'rectum', 'appendix']
  },
  {
    id: 'urinary',
    name: 'Hệ tiết niệu',
    nameEn: 'Urinary System',
    latinName: 'Systema Urinarium',
    iconName: 'Activity',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    shortDescription: 'Đôi thận, niệu quản và bàng quang lọc máu bài tiết độc tố.',
    groupName: 'Nhóm Bài Tiết & Điều Hòa',
    organIds: ['kidneys', 'ureters', 'bladder']
  },
  {
    id: 'endocrine',
    name: 'Hệ nội tiết',
    nameEn: 'Endocrine System',
    latinName: 'Systema Endocrinum',
    iconName: 'Sparkles',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    shortDescription: 'Tuyến giáp, tuyến yên, thượng thận tiết ra hormone điều hòa toàn thân.',
    groupName: 'Nhóm Điều Khiển & Tiếp Nhận',
    organIds: ['thyroid', 'pituitary', 'adrenal_glands']
  },
  {
    id: 'muscular',
    name: 'Hệ cơ',
    nameEn: 'Muscular System',
    latinName: 'Systema Musculorum',
    iconName: 'Flame',
    color: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.85)',
    shortDescription: 'Hơn 600 cơ vân, cơ ngực, cơ bụng sinh lực vận động và bảo vệ cơ thể.',
    groupName: 'Nhóm Vận Động & Khung Nâng Đỡ',
    organIds: ['skeletal_muscles', 'chest_muscles', 'abdominal_muscles']
  },
  {
    id: 'skeletal',
    name: 'Hệ xương',
    nameEn: 'Skeletal System',
    latinName: 'Systema Sceleti',
    iconName: 'Layers',
    color: '#f8fafc',
    glowColor: 'rgba(248, 250, 252, 0.85)',
    shortDescription: '206 xương gồm hộp sọ, cột sống, lồng ngực và xương chậu nâng đỡ cơ thể.',
    groupName: 'Nhóm Vận Động & Khung Nâng Đỡ',
    organIds: ['skull', 'spine', 'ribcage', 'pelvis']
  },
  {
    id: 'lymphatic',
    name: 'Hệ bạch huyết và miễn dịch',
    nameEn: 'Lymphatic & Immune System',
    latinName: 'Systema Lymphoideum',
    iconName: 'Shield',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    shortDescription: 'Lá lách, hạch bạch huyết và tuyến ức chống nhiễm trùng và bảo vệ miễn dịch.',
    groupName: 'Nhóm Bao Bọc & Bảo Vệ',
    organIds: ['spleen', 'lymph_nodes', 'thymus']
  },
  {
    id: 'reproductive',
    name: 'Hệ sinh sản',
    nameEn: 'Reproductive System',
    latinName: 'Systema Genitale',
    iconName: 'Heart',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.85)',
    shortDescription: 'Duy trì nòi giống, sản xuất giao tử và các hormone sinh dục duy trì đặc tính giới tính.',
    groupName: 'Nhóm Sinh Sản & Duy Trì Nòi Giống',
    organIds: ['reproductive_organs']
  },
  {
    id: 'integumentary',
    name: 'Hệ da',
    nameEn: 'Integumentary System',
    latinName: 'Integumentum Commune',
    iconName: 'ShieldCheck',
    color: '#fda4af',
    glowColor: 'rgba(253, 164, 175, 0.85)',
    shortDescription: 'Lớp bảo vệ ngoài cùng ngăn vi sinh vật, chống mất nước và điều hòa nhiệt độ.',
    groupName: 'Nhóm Bao Bọc & Bảo Vệ',
    organIds: ['skin_layers', 'skin_appendages']
  },
  {
    id: 'sensory',
    name: 'Hệ giác quan',
    nameEn: 'Sensory Organs System',
    latinName: 'Organa Sensuum',
    iconName: 'Eye',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.85)',
    shortDescription: 'Mắt, tai, mũi, lưỡi, da giúp con người cảm nhận và tương tác chính xác với thế giới xung quanh.',
    groupName: 'Nhóm Điều Khiển & Tiếp Nhận',
    organIds: ['eyes', 'ears']
  }
];

export const ORGAN_KNOWLEDGE_BASE: Record<string, OrganKnowledge> = {
  // ==========================================
  // DẠ DÀY (STOMACH) - HỆ TIÊU HÓA
  // ==========================================
  stomach: {
    id: 'stomach',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Dạ Dày',
    nameEn: 'Stomach',
    latinName: 'Gaster',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Cơ quan rỗng hình chữ J nối giữa thực quản và ruột non, có dung tích từ 1 - 1.5 lít, đóng vai trò nghiền nát và nhào trộn thức ăn bằng Axit HCl và Enzim Pepsin.',

    section01_Overview: 'Dạ dày nằm ở phần thượng vị ổ bụng trái, phía dưới vòm hoành. Đây là đoạn phình to nhất của ống tiêu hóa, vừa làm nhiệm vụ chứa đựng vừa phân hủy thức ăn thành dạng dưỡng chất lỏng (chyme) trước khi chuyển xuống ruột non.',
    section02_Structure: {
      overview: 'Dạ dày gồm 4 vùng giải phẫu chính và lớp thành cơ 3 chiều chắc chắn:',
      parts: [
        { name: 'Tâm vị (Cardia)', desc: 'Vùng nối tiếp thực quản với van thắt chống trào ngược thức ăn.' },
        { name: 'Đáy vị & Thân vị (Fundus & Body)', desc: 'Phần chứa đựng chính, nơi các tuyến vị tiết ra Axit HCl và Pepsinogen.' },
        { name: 'Hang vị & Môn vị (Antrum & Pylorus)', desc: 'Cơ thắt vòng môn vị điều tiết từng đợt thức ăn đã nhào trộn xuống tá tràng.' },
        { name: 'Lớp cơ 3 tầng (Co dọc, cơ vòng, cơ chéo)', desc: 'Tạo lực co bóp cơ học mạnh mẽ giúp nghiền xé thức ăn nhuyễn mịn.' }
      ]
    },
    section03_Function: {
      main: 'Nghiền nát cơ học, diệt khuẩn bằng axit đậm đặc và tiêu hóa hóa học protein.',
      details: [
        'Co bóp nhào trộn thức ăn với dịch vị 3 - 4 tiếng mỗi bữa.',
        'Tiết Axit HCl (pH 1.5 - 2.0) diệt hầu hết vi khuẩn có trong thức ăn.',
        'Enzim Pepsin phân giải protein chuỗi dài thành các chuỗi peptide ngắn.',
        'Tiết yếu tố nội (Intrinsic Factor) giúp ruột hấp thụ Vitamin B12.'
      ]
    },
    section04_Mechanism: 'Khi thức ăn chạm niêm mạc lưỡi và dạ dày, não bộ phát tín hiệu thần kinh phế vị kích thích các tuyến vị tiết dịch. Cơ dạ dày bắt đầu làn sóng nhu động từ đáy vị xuống môn vị, ép thức ăn va đập vào thành dạ dày để nghiền nhỏ, tạo hỗn hợp nhuyễn mịn lỏng để đẩy dần xuống ruột.',
    section05_RelatedOrgans: [
      { name: 'Thực quản', relationship: 'Dẫn thức ăn từ miệng xuống dạ dày qua van tâm vị.' },
      { name: 'Gan & Túi mật', relationship: 'Cung cấp mật trung hòa axit khi thức ăn xuống tá tràng.' },
      { name: 'Tuyến tụy', relationship: 'Tiết dịch tụy giàu Bicarbonate trung hòa bớt độ axit của dưỡng chất từ dạ dày.' },
      { name: 'Ruột non', relationship: 'Tiếp nhận dưỡng chất từ dạ dày để tiếp tục hấp thụ.' }
    ],
    section06_Diseases: [
      {
        id: 'gastritis',
        organId: 'stomach',
        organName: 'Dạ Dày',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Viêm Bờ Cột / Viêm Loét Dạ Dày',
        nameEn: 'Gastritis & Peptic Ulcer Disease',
        shortDesc: 'Tình trạng tổn thương sưng viêm hoặc trợt loét lớp niêm mạc bảo vệ dạ dày do vi khuẩn H.pylori hoặc lạm dụng thuốc giảm đau NSAID.',
        howItAffects: 'Axit dạ dày ăn sâu vào màng niêm mạc bị tổn thương gây đau rát, chảy máu loét ổ dạ dày và rối loạn co bóp.',
        affectedStructure: 'Lớp niêm mạc và dưới niêm mạc thân vị, hang vị dạ dày.',
        symptoms: ['Đau rát vùng thượng vị sau khi ăn', 'Ợ hơi, ợ chua, buồn nôn', 'Cảm giác đầy bụng nhanh', 'Nôn ra máu hoặc đi ngoài phân đen khi ổ loét chảy máu'],
        riskFactors: ['Nhiễm vi khuẩn Helicobacter pylori (H.pylori)', 'Dùng thuốc giảm đau aspirin/ibuprofen kéo dài', 'Căng thẳng stress quá độ', 'Uống rượu bia, hút thuốc lá'],
        prevention: ['Ăn đúng giờ, không để quá đói hoặc quá no', 'Hạn chế rượu bia, đồ cay nóng', 'Không tự ý uống thuốc giảm đau kéo dài', 'Ăn chín uống sôi để tránh vi khuẩn H.pylori'],
        whenToSeekMedicalAdvice: ['Đau dữ dội vùng bụng trên không giảm', 'Nôn ra máu tươi hoặc chất màu cà phê', 'Đi ngoài phân đen tanh nồng', 'Sút cân không rõ nguyên nhân'],
        comparison: {
          normalTitle: 'NIÊM MẠC DẠ DÀY KHỎE MẠNH',
          normalDesc: 'Niêm mạc hồng hào, có lớp chất nhầy Mucin dày dặn bảo vệ thành dạ dày khỏi axit xói mòn.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI VIÊM LOÉT',
          diseasedDesc: 'Mất lớp chất nhầy bảo vệ, niêm mạc nổi mẩn đỏ xung huyết, xuất hiện các hố loét xói mòn sâu vào lớp cơ gây chảy máu.',
          keyDifferences: [
            'Niêm mạc hồng nhạt láng mịn vs Niêm mạc đỏ rực, phù nề xung huyết.',
            'Bề mặt nguyên vẹn vs Xuất hiện vết lõm loét có vệt xơ hoại tử hoặc tơ máu.',
            'Lớp màng nhầy Mucin liên tục vs Lớp màng nhầy bị bào mòn nứt vỡ.'
          ]
        },
        illustrations: [
          { id: 'stomach_ulcer_comp', title: 'So Sánh Giải Phẫu Niêm Mạc Dạ Dày', caption: 'Khác biệt cấu trúc trực quan giữa niêm mạc bình thường và vết loét ăn sâu lớp cơ.', type: 'pathological' }
        ]
      },
      {
        id: 'gerd',
        organId: 'stomach',
        organName: 'Dạ Dày',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Trào Ngược Dạ Dày Thực Quản (GERD)',
        nameEn: 'Gastroesophageal Reflux Disease',
        shortDesc: 'Hiện tượng dịch axit dạ dày dội ngược lên thực quản do van cơ thắt tâm vị bị suy yếu.',
        howItAffects: 'Axit HCl làm bỏng rát niêm mạc thực quản - vốn không có lớp nhầy chống axit như dạ dày.',
        affectedStructure: 'Van cơ thắt tâm vị và đoạn dưới thực quản.',
        symptoms: ['Ợ nóng từ ngực lên cổ', 'Đau đè nén sau xương ức', 'Vướng nghẹn ở cổ họng', 'Ho kéo dài về đêm'],
        riskFactors: ['Béo phì bụng', 'Nằm ngay sau khi ăn no', 'Thói quen ăn đêm, uống cà phê, trà đậm'],
        prevention: ['Không nằm ngay trong 3 tiếng sau ăn', 'Kê cao đầu giường 10-15cm', 'Giảm cân dư thừa', 'Tránh mặc quần áo quá bó bụng'],
        whenToSeekMedicalAdvice: ['Nghẹn thức ăn liên tục', 'Đau ngực dữ dội lan ra sau lưng', 'Khàn tiếng đờm kéo dài trên 3 tuần'],
        comparison: {
          normalTitle: 'CƠ THẮT TÂM VỊ KHÉP KÍN',
          normalDesc: 'Van tâm vị đóng kín sau khi thức ăn xuống dạ dày, ngăn dịch vị dội ngược.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI MẮC GERD',
          diseasedDesc: 'Van tâm vị giãn hở lỏng lẻo, dịch vị axit phun ngược lên làm viêm loét trợt niêm mạc thực quản.',
          keyDifferences: [
            'Van đóng kín khít vs Van hở rộng lỏng lẻo.',
            'Thực quản hồng nhạt vs Niêm mạc thực quản trợt đỏ bị bỏng axit.'
          ]
        },
        illustrations: [
          { id: 'gerd_comp', title: 'Cơ Chế Trào Ngược Dịch Vị', caption: 'Hình ảnh van cơ thắt tâm vị hở dội axit ngược lên niêm mạc thực quản.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: [
      'Cảm giác đau âm ỉ hoặc nhói buốt vùng thượng vị kéo dài.',
      'Sự thay đổi đột ngột về thói quen tiêu hóa, nôn mửa liên tục.',
      'Sút cân nhanh chóng dù không ăn kiêng.',
      'Phân có màu đen như nhựa đường.'
    ],
    section08_Prevention: [
      'Ăn chậm, nhai kỹ để giảm áp lực co bóp cơ học lên dạ dày.',
      'Giữ tinh thần thoải mái, thiền định giảm hormone stress Cortisol.',
      'Tránh lạm dụng rượu, bia, thuốc lá và thực phẩm chế biến sẵn.',
      'Tầm soát vi khuẩn H.pylori định kỳ khi có dấu hiệu đau bụng.'
    ],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Nghệ & Mật tịnh', benefit: 'Curcumin hỗ trợ làm lành vết loét niêm mạc.', icon: 'Sparkles' },
        { name: 'Cải bắp & Bông cải', benefit: 'Chứa Vitamin U duy trì màng nhầy khỏe mạnh.', icon: 'Salad' },
        { name: 'Chuối chín', benefit: 'Bảo vệ niêm mạc và trung hòa axit tự nhiên.', icon: 'Apple' }
      ],
      habits: [
        'Chia nhỏ bữa ăn đối với người có tiền sử đau dạ dày.',
        'Uống đủ 1.5 - 2 lít nước ấm mỗi ngày.'
      ]
    },
    anatomicalIllustrations: [
      { id: 'stomach_2d_ext', title: 'Cấu Tạo Giải Phẫu Bên Ngoài Dạ Dày', caption: 'Hình ảnh giải phẫu dạ dày gồm tâm vị, đáy vị, thân vị và môn vị.', type: 'external' },
      { id: 'stomach_cross', title: 'Cắt Lớp Cấu Trúc Lớp Cơ & Niêm Mạc', caption: 'Chi tiết 3 tầng cơ co bóp và nếp gấp niêm mạc bên trong.', type: 'cross_section' }
    ],
    references: [
      { title: 'NIH Medical Imaging Dataset - Gastric Anatomy Model #2D-082', source: 'U.S. National Institutes of Health (NIH Biomedical Repository)', url: 'https://www.nih.gov/' },
      { title: 'Gross Anatomy of the Stomach & Peptic Ulcer Disease Pathology', source: 'Mayo Clinic Medical Atlas & NLM', url: 'https://www.ncbi.nlm.nih.gov/books/' }
    ]
  },

  // ==========================================
  // TRÁI TIM (HEART) - HỆ TUẦN HOÀN
  // ==========================================
  heart: {
    id: 'heart',
    systemId: 'circulatory',
    systemName: 'Hệ Tuần Hoàn',
    name: 'Trái Tim',
    nameEn: 'Heart',
    latinName: 'Cor',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    iconName: 'Heart',
    summary: 'Cơ quan cơ rỗng kích thước bằng nắm tay nằm ở lồng ngực trái, đập trung bình 100.000 lần mỗi ngày để bơm 7.200 lít máu đi khắp cơ thể.',

    section01_Overview: 'Tim nằm trong khoang trung thất giữa hai lá phổi, nghiêng nhẹ sang bên trái. Tim hoạt động như một máy bơm kép liên tục: nửa phải bơm máu nghèo Oxy lên phổi, nửa trái bơm máu giàu Oxy đi nuôi toàn bộ các cơ quan.',
    section02_Structure: {
      overview: 'Tim gồm 4 buồng cơ và hệ thống van một chiều hoàn chỉnh:',
      parts: [
        { name: 'Tâm nhĩ trái & phải (Left & Right Atria)', desc: 'Các buồng phía trên tiếp nhận máu trở về tim.' },
        { name: 'Tâm thất trái & phải (Left & Right Ventricles)', desc: 'Các buồng phía dưới có thành cơ dày bơm máu ra động mạch.' },
        { name: 'Hệ thống van tim (Van 2 lá, 3 lá, van ĐM chủ, van ĐM phổi)', desc: 'Đảm bảo máu lưu thông theo một chiều duy nhất.' },
        { name: 'Động mạch vành (Coronary Arteries)', desc: 'Mạng lưới mạch máu chạy trên bề mặt tim để nuôi dưỡng cơ tim.' }
      ]
    },
    section03_Function: {
      main: 'Tạo áp lực đẩy dòng máu lưu thông liên tục duy trì sự sống.',
      details: [
        'Bơm Oxy và chất dinh dưỡng đến từng tế bào.',
        'Thu gom khí CO2 và chất thải chuyển tới phổi và thận xử lý.',
        'Điều chỉnh nhịp đập linh hoạt theo nhu cầu vận động của cơ thể.'
      ]
    },
    section04_Mechanism: 'Hệ thống nút xoang phát ra xung điện tự động làm co thắt tâm nhĩ đẩy máu xuống tâm thất, sau đó lan truyền qua nút nhĩ thất làm tâm thất co mạnh đẩy máu vào Động mạch chủ và Động mạch phổi. Chu kỳ co tim (tâm thu) và giãn tim (tâm trương) diễn ra liên tục.',
    section05_RelatedOrgans: [
      { name: 'Hai lá phổi', relationship: 'Nơi trao đổi khí Oxy tươi cho máu.' },
      { name: 'Hệ động tĩnh mạch', relationship: 'Mạng lưới đường ống dẫn máu toàn thân.' },
      { name: 'Bộ não', relationship: 'Nhận 15-20% lượng máu từ tim và điều hòa nhịp tim qua thần kinh giao cảm.' }
    ],
    section06_Diseases: [
      {
        id: 'cad',
        organId: 'heart',
        organName: 'Trái Tim',
        systemId: 'circulatory',
        systemName: 'Hệ Tuần Hoàn',
        name: 'Bệnh Mạch Vành & Nhồi Máu Cơ Tim',
        nameEn: 'Coronary Artery Disease & Myocardial Infarction',
        shortDesc: 'Các mảng xơ vữa Cholesterol làm hẹp hoặc tắc nghẽn động mạch vành khiến tế bào cơ tim bị thiếu máu và hoại tử.',
        howItAffects: 'Dòng máu nuôi tim bị đứt gãy gây đau thắt ngực dữ dội, nếu tắc hoàn toàn sẽ dẫn tới hoại tử cơ tim cấp tính.',
        affectedStructure: 'Động mạch vành trái/phải và khối cơ tim.',
        symptoms: ['Đau đè nén ngực trái lan ra vai, hàm, tay trái', 'Khó thở đầm đìa mồ hôi lạnh', 'Chóng mặt, ngất xỉu'],
        riskFactors: ['Mỡ máu cao (LDL-C)', 'Huyết áp cao', 'Hút thuốc lá lâu năm', 'Béo phì, đái tháo đường'],
        prevention: ['Ăn giảm muối, giảm chất béo bão hòa', 'Tập thể dục aerobic 150 phút/tuần', 'Bỏ hút thuốc lá', 'Kiểm soát huyết áp & đường huyết'],
        whenToSeekMedicalAdvice: ['Đau ngực kéo dài trên 10 phút không đỡ khi nghỉ ngơi', 'Cơn đau kèm vã mồ hôi, vã lạnh'],
        comparison: {
          normalTitle: 'ĐỘNG MẠCH VÀNH THÔNG THOÁNG',
          normalDesc: 'Lòng mạch rộng rãi, mềm mại, máu lưu thông thông suốt nuôi cơ tim.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI TẮC MẠCH VÀNH',
          diseasedDesc: 'Tích tụ mảng mỡ xơ vữa vàng xơ cứng, xuất hiện cục máu đông gây chèn ép tắc nghẽn dòng máu nuôi vùng cơ tim.',
          keyDifferences: [
            'Lòng mạch thông thoáng 100% vs Lòng mạch bị hẹp >70% hoặc tắc nghẽn hoàn toàn.',
            'Cơ tim hồng tươi dồi dào Oxy vs Vùng cơ tim thẫm màu hoại tử do thiếu máu.',
            'Bề mặt màng nội mạc nhẵn bóng vs Màng nội mạc bị sần sùi đóng vôi.'
          ]
        },
        illustrations: [
          { id: 'cad_comp', title: 'Mảng Xơ Vữa Động Mạch Vành', caption: 'Hình ảnh chi tiết mảng mỡ tích tụ làm hẹp lòng mạch nuôi tim.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: [
      'Nặng ngực, có cảm giác như bị đá đè lên lồng ngực.',
      'Nhịp tim dồn dập bất thường khi nghỉ ngơi.',
      'Sưng phù hai bàn chân hoặc cổ chân.',
      'Hụt hơi khi leo cầu thang ngắn.'
    ],
    section08_Prevention: [
      'Duy trì chế độ ăn Địa Trung Hải giàu Omega-3.',
      'Kiểm tra mỡ máu và đo huyết áp định kỳ.',
      'Hạn chế căng thẳng thần kinh kích động mạnh.'
    ],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Cá hồi & Cá ngừ', benefit: 'Omega-3 hạ Triglyceride và chống loạn nhịp.', icon: 'Fish' },
        { name: 'Dầu Oliu', benefit: 'Chất béo đơn không bão hòa bảo vệ mạch máu.', icon: 'Sparkles' },
        { name: 'Tỏi tươi', benefit: 'Hỗ trợ giãn mạch và giảm Cholesterol xấu.', icon: 'Apple' }
      ],
      habits: [
        'Đi bộ nhanh 30 phút mỗi ngày.',
        'Ngủ đủ 7 - 8 tiếng mỗi đêm.'
      ]
    },
    anatomicalIllustrations: [
      { id: 'heart_3d_ext', title: 'Hình Thể Giải Phẫu Bên Ngoài Trái Tim', caption: 'Trái tim với hệ động mạch vành và các gốc mạch lớn.', type: 'external' },
      { id: 'heart_cross', title: 'Cắt Lớp Buồng Tim & Hệ Thống Van Tim', caption: 'Chi tiết 4 buồng tim và hệ thống van 2 lá, 3 lá.', type: 'cross_section' }
    ],
    references: [
      { title: 'NIH 3D Heart & Vascular Dataset #NIH-CARDIO-102', source: 'U.S. NIH 3D Biomedical Repository', url: 'https://3d.nih.gov/' },
      { title: 'Human Heart Anatomy Atlas & Pathology', source: 'American Heart Association & NLM', url: 'https://www.heart.org/' }
    ]
  },

  // ==========================================
  // BỘ NÃO (BRAIN) - HỆ THẦN KINH
  // ==========================================
  brain: {
    id: 'brain',
    systemId: 'nervous',
    systemName: 'Hệ Thần Kinh',
    name: 'Bộ Não',
    nameEn: 'Brain',
    latinName: 'Encephalon',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Brain',
    summary: 'Cơ quan phức tạp nhất chứa 86 tỷ Nơ-ron, điều phối toàn bộ suy nghĩ, cảm xúc, hành vi và chức năng sống.',

    section01_Overview: 'Bộ não nằm trong hộp sọ, được bao bọc bởi 3 lớp màng não và dịch não tủy. Bộ não nhận 20% lượng Oxy và Glucose của cơ thể để duy trì mạng lưới điện hóa thần kinh cực kỳ dày đặc.',
    section02_Structure: {
      overview: 'Bộ não chia làm 3 phần chính:',
      parts: [
        { name: 'Đại não (Cerebrum)', desc: 'Bán cầu trái và phải với vỏ não nhăn nheo đảm nhiệm tư duy, cảm giác và ngôn ngữ.' },
        { name: 'Tiểu não (Cerebellum)', desc: 'Phía sau dưới đại não, chịu trách nhiệm thăng bằng và chính xác chuyển động.' },
        { name: 'Thân não (Brainstem)', desc: 'Nối với tủy sống, điều khiển nhịp thở, nhịp tim và chu kỳ ngủ-thức.' }
      ]
    },
    section03_Function: {
      main: 'Trung tâm xử lý thông tin trung ương chỉ đạo mọi hoạt động.',
      details: [
        'Hình thành trí nhớ ngắn hạn và dài hạn.',
        'Xử lý tín hiệu 5 giác quan.',
        'Điều hòa hormone qua trục Hạ đồi - Tuyến yên.'
      ]
    },
    section04_Mechanism: 'Các nơ-ron giao tiếp với nhau bằng các xung điện axon và các chất dẫn truyền thần kinh (Dopamine, Serotonin, Acetylcholine) qua khe Synapse.',
    section05_RelatedOrgans: [
      { name: 'Tủy sống', relationship: 'Cầu nối truyền tín hiệu thần kinh xuống cơ thể.' },
      { name: 'Đôi mắt & Giác quan', relationship: 'Cung cấp dữ liệu đầu vào liên tục.' }
    ],
    section06_Diseases: [
      {
        id: 'stroke',
        organId: 'brain',
        organName: 'Bộ Não',
        systemId: 'nervous',
        systemName: 'Hệ Thần Kinh',
        name: 'Đột Quỵ Nào (Tai Biến Mạch Máu Não)',
        nameEn: 'Stroke / Cerebrovascular Accident',
        shortDesc: 'Dòng máu nuôi não bị gián đoạn đột ngột do tắc nghẽn mạch (Nhồi máu não) hoặc vỡ mạch (Xuất huyết não).',
        howItAffects: 'Các tế bào thần kinh bị thiếu Oxy bắt đầu chết chỉ sau vài phút gây liệt, mất ngôn ngữ hoặc tử vong.',
        affectedStructure: 'Các động mạch não và nhu mô tế bào thần kinh.',
        symptoms: ['Méo miệng, nụ cười lệch', 'Yếu hoặc liệt một bên tay/chân', 'Nói ngọng, không nói được', 'Đau đầu dữ dội đột ngột'],
        riskFactors: ['Huyết áp cao không kiểm soát', 'Rung nhĩ, bệnh tim', 'Đái tháo đường, mỡ máu', 'Hút thuốc lá'],
        prevention: ['Cấp cứu FAST ngay lập tức', 'Kiểm soát huyết áp < 130/80 mmHg', 'Tập thể dục đều đặn', 'Không hút thuốc'],
        whenToSeekMedicalAdvice: ['Xuất hiện bất kỳ dấu hiệu FAST nào (Mặt méo, Tay yếu, Nói ngọng) - Gọi 115 ngay!'],
        comparison: {
          normalTitle: 'NHU MÔ NÃO TƯỚI MÁU BÌNH THƯỜNG',
          normalDesc: 'Nhu mô não hồng hào, tưới máu dồi dào thông suốt qua các nhánh mạch.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI BỊ ĐỘT QUỴ',
          diseasedDesc: 'Xung quanh mạch máu bị tắc xuất hiện vùng mô não tái nhạt hoại tử và phù nề.',
          keyDifferences: [
            'Tế bào thần kinh sống khỏe mạnh vs Tế bào bị chết hoại tử hỏng cấu trúc.',
            'Mạch máu thông suốt vs Cục máu đông chèn nghẽn lòng mạch.'
          ]
        },
        illustrations: [
          { id: 'stroke_comp', title: 'Tắc Mạch Máu Nhu Mô Não', caption: 'Hình ảnh cục máu đông chặn đứng dòng máu nuôi tế bào não.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: [
      'Đau đầu dữ dội chưa từng có.',
      'Suy giảm trí nhớ nghiêm trọng ngắn hạn.',
      'Mất thăng bằng ngã quỵ đột ngột.'
    ],
    section08_Prevention: [
      'Học tập kích thích tư duy rèn luyện brain.',
      'Đội mũ bảo hiểm bảo vệ đầu.',
      'Ngủ đủ 7-8 tiếng để dọn dẹp chất độc beta-amyloid.'
    ],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Quả óc chó', benefit: 'Giàu Omega-3 ALA bảo vệ màng nơ-ron.', icon: 'Nut' },
        { name: 'Việt quất', benefit: 'Anthocyanin chống lão hóa tế bào não.', icon: 'Apple' }
      ],
      habits: [
        'Đọc sách và chơi đố vui trí tuệ.',
        'Ngủ sớm trước 11 giờ đêm.'
      ]
    },
    anatomicalIllustrations: [
      { id: 'brain_3d_ext', title: 'Hình Thể Ngoài Bán Cầu Đại Não', caption: 'Bán cầu não với các thùy trán, đỉnh, thái dương và chẩm.', type: 'external' }
    ],
    references: [
      { title: 'NIH 3D Brain Anatomy Dataset #NIH-NEURO-501', source: 'U.S. NIH 3D Biomedical Repository', url: 'https://3d.nih.gov/' },
      { title: 'NINDS Brain Structure & Neuroanatomy Atlas', source: 'National Institute of Neurological Disorders and Stroke', url: 'https://www.ninds.nih.gov/' }
    ]
  },

  // ==========================================
  // HAI LÁ PHỔI (LUNGS) - HỆ HÔ HẤP
  // ==========================================
  lungs: {
    id: 'lungs',
    systemId: 'respiratory',
    systemName: 'Hệ Hô Hấp',
    name: 'Hai Lá Phổi',
    nameEn: 'Lungs',
    latinName: 'Pulmones',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    iconName: 'Wind',
    summary: 'Cơ quan xốp đàn hồi chứa 500 triệu phế nang, thực hiện trao đổi không khí giúp cơ thể nhận Oxy và thải CO2.',

    section01_Overview: 'Phổi nằm trong lồng ngực hai bên tim, bao bọc bởi màng phổi. Phổi phải có 3 thùy, phổi trái có 2 thùy nhường chỗ cho tim.',
    section02_Structure: {
      overview: 'Hệ thống đường dẫn khí phân nhánh cây phế quản:',
      parts: [
        { name: 'Cây phế quản & tiểu phế quản', desc: 'Đường dẫn khí phân nhánh nhỏ dần.' },
        { name: 'Túi phế nang (Alveoli)', desc: 'Chùm bóng khí tí hon nơi xảy ra trao đổi khí trực tiếp với mao mạch.' }
      ]
    },
    section03_Function: {
      main: 'Hấp thụ Oxy không khí vào máu và thải CO2 ra ngoài.',
      details: ['Lọc các bọt khí nhỏ trong máu', 'Cân bằng độ pH máu']
    },
    section04_Mechanism: 'Cơ hoành hạ xuống làm lồng ngực giãn ra tạo áp suất âm hút khí vào phổi. Khi cơ hoành thả lỏng, không khí bị ép ra ngoài.',
    section05_RelatedOrgans: [
      { name: 'Trái tim', relationship: 'Nhận máu giàu Oxy từ phổi để bơm đi toàn thân.' },
      { name: 'Khí quản', relationship: 'Ống dẫn không khí nối từ họng xuống phổi.' }
    ],
    section06_Diseases: [
      {
        id: 'asthma',
        organId: 'lungs',
        organName: 'Hai Lá Phổi',
        systemId: 'respiratory',
        systemName: 'Hệ Hô Hấp',
        name: 'Hen Suyễn (Asthma)',
        nameEn: 'Asthma',
        shortDesc: 'Bệnh mãn tính làm đường phế quản bị mẫn cảm, co thắt, sưng phù và tiết đầy dịch nhầy.',
        howItAffects: 'Lòng phế quản bị hẹp nghẽn khiến người bệnh hít thở vô cùng khó khăn, phát ra tiếng khò khè.',
        affectedStructure: 'Các tiểu phế quản trong phổi.',
        symptoms: ['Cơn khó thở khò khè về đêm', 'Nặng ngực nghẹt thở', 'Ho kéo dài khi gặp lạnh hoặc dị nguyên'],
        riskFactors: ['Cơ địa dị ứng', 'Bụi mịn, phấn hoa, lông thú', 'Khói thuốc lá'],
        prevention: ['Tránh tiếp xúc dị nguyên', 'Dùng thuốc xịt dự phòng theo chỉ định', 'Giữ ấm cổ ngực khi lạnh'],
        whenToSeekMedicalAdvice: ['Khó thở môi tím tái', 'Thuốc xịt cắt cơn không còn tác dụng'],
        comparison: {
          normalTitle: 'ĐƯỜNG THỞ PHẾ QUẢN THÔNG THOÁNG',
          normalDesc: 'Lòng ống phế quản rộng rãi, thành ống mỏng, không có dịch nhầy cản trở.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI PHẾ QUẢN CO THẮT',
          diseasedDesc: 'Lớp cơ phế quản siết chặt, niêm mạc sưng đỏ phù nề và tích tụ dịch nhầy đặc dính làm hẹp lòng ống.',
          keyDifferences: [
            'Lòng đường thở thông thoáng vs Lòng đường thở bị bóp nghẹt.',
            'Dịch nhầy tối thiểu vs Dịch nhầy đặc bít tắc.'
          ]
        },
        illustrations: [
          { id: 'asthma_comp', title: 'Co Thắt Phế Quản Khi Hen', caption: 'Hình ảnh so sánh đường phế quản bình thường và khi bị co thắt.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: ['Ho ra máu', 'Khó thở dồn dập khi đứng yên', 'Đau nhói ngực khi hít sâu.'],
    section08_Prevention: ['Không hút thuốc lá', 'Đeo khẩu trang chống bụi mịn', 'Tập hít thở sâu bụng.'],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Táo tươi', benefit: 'Flavonoid Quercetin cải thiện chức năng phổi.', icon: 'Apple' },
        { name: 'Gừng & Tỏi', benefit: 'Kháng viêm tự nhiên cho đường hô hấp.', icon: 'Sparkles' }
      ],
      habits: ['Tập thể dục ngoài trời không khí sạch.', 'Trồng cây xanh quanh nhà.']
    },
    anatomicalIllustrations: [
      { id: 'lungs_3d_ext', title: 'Giải Phẫu Phổi & Cây Phế Quản', caption: 'Hình ảnh 3D hai lá phổi cùng hệ thống phân nhánh khí phế quản.', type: 'external' }
    ],
    references: [
      { title: 'NIH 3D Pulmonary Anatomy Dataset #NIH-RESP-204', source: 'U.S. NIH 3D Biomedical Repository', url: 'https://3d.nih.gov/' },
      { title: 'American Lung Association Anatomy Atlas', source: 'American Lung Association', url: 'https://www.lung.org/' }
    ]
  },

  // ==========================================
  // ĐÔI THẬN (KIDNEYS) - HỆ TIẾT NIỆU
  // ==========================================
  kidneys: {
    id: 'kidneys',
    systemId: 'urinary',
    systemName: 'Hệ Tiết Niệu',
    name: 'Đôi Thận',
    nameEn: 'Kidneys',
    latinName: 'Renes',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    iconName: 'Activity',
    summary: 'Hai cơ quan hình hạt đậu lọc 180 lít máu mỗi ngày để thải bỏ chất độc, duy trì cân bằng muối khoáng và nước.',

    section01_Overview: 'Thận nằm phía sau phúc mạc hai bên cột sống thắt lưng. Mỗi thận chứa khoảng 1 triệu đơn vị lọc Nephron.',
    section02_Structure: {
      overview: 'Cấu tạo từ vỏ thận, tủy thận và bể thận:',
      parts: [
        { name: 'Cầu thận & Ống thận (Nephron)', desc: 'Bộ lọc vi mô lọc sạch chất cặn bã.' },
        { name: 'Bể thận (Renal Pelvis)', desc: 'Phễu hứng nước tiểu tập trung dẫn xuống niệu quản.' }
      ]
    },
    section03_Function: {
      main: 'Lọc máu tạo nước tiểu, thải Ure và chất độc.',
      details: ['Tiết hormone Erythropoietin kích thích tạo hồng cầu', 'Cân bằng huyết áp']
    },
    section04_Mechanism: 'Máu áp lực cao đi qua cầu thận đẩy chất lỏng vào ống thận, tại đây 99% nước và khoáng chất có lợi được tái hấp thu, chỉ 1% chất thải đọng lại thành nước tiểu.',
    section05_RelatedOrgans: [
      { name: 'Bàng quang', relationship: 'Nơi chứa nước tiểu do thận chuyển xuống.' },
      { name: 'Mạch máu', relationship: 'Thận nhận 25% lưu lượng tim để lọc.' }
    ],
    section06_Diseases: [
      {
        id: 'kidney_stones',
        organId: 'kidneys',
        organName: 'Đôi Thận',
        systemId: 'urinary',
        systemName: 'Hệ Tiết Niệu',
        name: 'Sỏi Thận (Renal Calculi)',
        nameEn: 'Kidney Stones',
        shortDesc: 'Sự lắng đọng kết tinh của Canxi, Oxalate hoặc Axit Uric tạo thành các viên sỏi cứng trong đài bể thận.',
        howItAffects: 'Sỏi di chuyển gây cọ xát cản trở dòng chảy nước tiểu gây đau quặn thận dữ dội và nhiễm trùng.',
        affectedStructure: 'Đài bể thận và niệu quản.',
        symptoms: ['Đau quặn thắt lưng lan xuống bẹn', 'Đi tiểu ra máu', 'Tiểu dắt, tiểu buốt'],
        riskFactors: ['Uống quá ít nước', 'Ăn mặn, ăn nhiều đạm động vật', 'Tiền sử gia đình'],
        prevention: ['Uống đủ 2 - 2.5 lít nước mỗi ngày', 'Giảm muối ăn dưới 5g/ngày', 'Hạn chế nước ngọt có ga'],
        whenToSeekMedicalAdvice: ['Đau quặn không chịu nổi kèm sốt cao rét run', 'Tiểu ra máu tươi kéo dài'],
        comparison: {
          normalTitle: 'BỂ THẬN THÔNG THOÁNG',
          normalDesc: 'Đài bể thận thông thoáng, nước tiểu chảy tự do xuống niệu quản.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI CÓ SỎI THẬN',
          diseasedDesc: 'Viên sỏi thô ráp nghẽn ở cổ bể thận làm ứ nước giãn nở nhu mô thận.',
          keyDifferences: [
            'Lòng bể thận sạch sẽ vs Tích tụ tinh thể sỏi xù xì.',
            'Nhu mô thận dày khỏe vs Nhu mô thận bị ứ nước mỏng đi.'
          ]
        },
        illustrations: [
          { id: 'stone_comp', title: 'Sỏi Trong Đài Bể Thận', caption: 'Hình ảnh sỏi thận gây tắc nghẽn đường dẫn nước tiểu.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: ['Nước tiểu có màu trà đậm hoặc sủi bọt lâu tan', 'Sưng phù mí mắt và bàn chân.'],
    section08_Prevention: ['Uống đủ nước', 'Tránh thói quen nhịn tiểu', 'Không tự ý dùng thuốc kháng sinh bãi bọ.'],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Dưa hấu & Dưa chuột', benefit: 'Món ăn tự nhiên thanh nhiệt lợi tiểu.', icon: 'Apple' },
        { name: 'Chanh tươi', benefit: 'Axit Citric ngăn sỏi Canxi kết tinh.', icon: 'Sparkles' }
      ],
      habits: ['Uống 1 ly nước ấm ngay sau khi ngủ dậy.', 'Hạn chế thói quen ăn quá mặn.']
    },
    anatomicalIllustrations: [
      { id: 'kidney_3d_ext', title: 'Hình Thể & Cắt Lớp Thận', caption: 'Cấu tạo cắt dọc quả thận thể hiện vỏ, tủy và bể thận.', type: 'cross_section' }
    ],
    references: [
      { title: 'NIH 3D Renal System Dataset #NIH-URIN-303', source: 'U.S. NIH 3D Repository', url: 'https://3d.nih.gov/' },
      { title: 'National Kidney Foundation Anatomy Atlas', source: 'NKF & National Library of Medicine', url: 'https://www.kidney.org/' }
    ]
  },

  // ==========================================
  // GAN (LIVER) - HỆ TIÊU HÓA
  // ==========================================
  liver: {
    id: 'liver',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Gan',
    nameEn: 'Liver',
    latinName: 'Hepar',
    color: '#b45309',
    glowColor: 'rgba(180, 83, 9, 0.85)',
    iconName: 'Activity',
    summary: 'Nội tạng lớn nhất cơ thể nặng 1.4kg, đóng vai trò nhà máy hóa chất thực hiện hơn 500 chức năng sinh học sỏi mật và giải độc.',

    section01_Overview: 'Gan nằm ở hạ sườn phải ngay dưới vòm hoành. Gan có khả năng tái tạo kỳ diệu, có thể mọc lại kích thước ban đầu ngay cả khi bị cắt bỏ 70%.',
    section02_Structure: {
      overview: 'Gồm thùy phải và thùy trái với hàng triệu tiểu thùy gan hình lục giác.',
      parts: [
        { name: 'Tế bào gan (Hepatocytes)', desc: 'Xử lý chất dinh dưỡng, khử độc và tiết mật.' },
        { name: 'Mạch tĩnh mạch cửa', desc: 'Đưa toàn bộ dưỡng chất hấp thụ từ ruột về gan xử lý.' }
      ]
    },
    section03_Function: {
      main: 'Chuyển hóa chất, giải độc máu và tiết mật tiêu hóa mỡ.',
      details: ['Dự trữ Glycogen, Vitamin A, D, B12', 'Tổng hợp yếu tố đông máu']
    },
    section04_Mechanism: 'Máu chứa chất dinh dưỡng và độc tố từ ruột chảy qua tĩnh mạch cửa vào gan, các tế bào gan lọc bóc tách chất độc biến thành chất vô hại thải ra ngoài.',
    section05_RelatedOrgans: [
      { name: 'Túi mật', relationship: 'Nơi dự trữ dịch mật do gan tiết ra.' },
      { name: 'Dạ dày & Ruột', relationship: 'Chuyển thức ăn đã tiêu hóa về gan xử lý.' }
    ],
    section06_Diseases: [
      {
        id: 'fatty_liver',
        organId: 'liver',
        organName: 'Gan',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Gan Nhiễm Mỡ & Xơ Gan',
        nameEn: 'Fatty Liver & Cirrhosis',
        shortDesc: 'Sự tích tụ mỡ quá mức trong tế bào gan dẫn đến viêm lâu ngày thay thế bằng các màng xơ sẹo không hồi phục.',
        howItAffects: 'Các dải xơ phá hủy cấu trúc gan làm suy giảm chức năng giải độc và cản trở dòng máu tĩnh mạch cửa.',
        affectedStructure: 'Nhu mô tế bào gan.',
        symptoms: ['Mệt mỏi mãn tính', 'Vàng da, vàng mắt', 'Bụng trướng to (Cổ trướng)', 'Mẩn ngứa ngực nhện'],
        riskFactors: ['Rượu bia quá độ', 'Béo phì, đái tháo đường', 'Viêm gan B, C'],
        prevention: ['Hạn chế tối đa rượu bia', 'Tiêm vắc xin viêm gan B', 'Giảm cân lành mạnh'],
        whenToSeekMedicalAdvice: ['Vàng mắt vàng da rõ rệt', 'Bụng to nhanh bất thường'],
        comparison: {
          normalTitle: 'NHU MÔ GAN BÌNH THƯỜNG',
          normalDesc: 'Nhu mô gan màu nâu đỏ mịn màng, đàn hồi tốt.',
          diseasedTitle: 'THAY ĐỔI GIẢI PHẪU KHI GAN BỊ XƠ HÓA',
          diseasedDesc: 'Bề mặt gan biến dạng nổi nốt sần xơ cứng, biến đổi màu vàng xám nhạt do tích tụ mỡ và sẹo xơ.',
          keyDifferences: [
            'Bề mặt láng mịn vs Bề mặt gồ gồ nốt xơ cứng.',
            'Mô gan mềm dẻo vs Mô gan xơ chai co quắp.'
          ]
        },
        illustrations: [
          { id: 'cirrhosis_comp', title: 'Xơ Gan Sần Sùi', caption: 'Hình ảnh so sánh nhu mô gan bình thường và xơ gan xơ cứng.', type: 'pathological' }
        ]
      }
    ],
    section07_WarningSigns: ['Mắt và da ngả vàng', 'Nước tiểu sẫm màu sẫm', 'Sức khỏe mệt mỏi buông xuôi.'],
    section08_Prevention: ['Hạn chế đồ uống có cồn', 'Không uống thuốc quá liều chỉ định', 'Tiêm phòng viêm gan.'],
    section09_BeneficialHabits: {
      foods: [
        { name: 'Trà xanh', benefit: 'EGCG chống oxy hóa bảo vệ tế bào gan.', icon: 'Sparkles' },
        { name: 'A-ti-sô', benefit: 'Kích thích tiết dịch mật giải độc gan.', icon: 'Salad' }
      ],
      habits: ['Không thức quá 11h đêm.', 'Tập thể dục giảm mỡ nội tạng.']
    },
    anatomicalIllustrations: [
      { id: 'liver_2d_ext', title: 'Giải Phẫu Cấu Trúc Gan 2D', caption: 'Hình ảnh giải phẫu gan gồm thùy phải, thùy trái và túi mật.', type: 'external' }
    ],
    references: [
      { title: 'NIH Hepatic Medical Dataset #2D-DIGEST-402', source: 'U.S. National Institutes of Health (NIH Repository)', url: 'https://www.nih.gov/' },
      { title: 'American Liver Foundation Anatomy Atlas', source: 'American Liver Foundation', url: 'https://liverfoundation.org/' }
    ]
  },

  // ==========================================
  // TỦY SỐNG (SPINAL CORD) - HỆ THẦN KINH
  // ==========================================
  spinal_cord: {
    id: 'spinal_cord',
    systemId: 'nervous',
    systemName: 'Hệ Thần Kinh',
    name: 'Tủy Sống',
    nameEn: 'Spinal Cord',
    latinName: 'Medulla Spinalis',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Brain',
    summary: 'Cột mô thần kinh dài 45cm nằm trong ống sống, truyền dẫn thông tin hai chiều giữa não bộ và toàn bộ cơ thể.',
    section01_Overview: 'Tủy sống kéo dài từ lỗ chẩm xương chẩm xuống đến đốt sống thắt lưng L1-L2. Là đường truyền tín hiệu vận động và cảm giác trung ương.',
    section02_Structure: {
      overview: 'Gồm chất xám hình chữ H ở trong và chất trắng ở ngoài:',
      parts: [
        { name: 'Chất xám (Grey Matter)', desc: 'Chứa thân nơ-ron điều khiển các phản xạ tủy không qua não.' },
        { name: 'Chất trắng (White Matter)', desc: 'Chứa các dải sợi dây thần kinh dẫn truyền xung điện lên não và xuống cơ.' }
      ]
    },
    section03_Function: {
      main: 'Truyền dẫn cảm giác, vận động và thực hiện các phản xạ tự nhiên.',
      details: ['Đáp ứng phản xạ rút tay khi chạm vật nóng', 'Truyền lệnh vận động cơ bắp']
    },
    section04_Mechanism: 'Tín hiệu cảm giác từ da và cơ truyền theo rễ sau vào tủy sống, qua các dải cảm giác lên vỏ não. Lệnh vận động từ vỏ não đi xuống rễ trước điều khiển cơ co bóp.',
    section05_RelatedOrgans: [
      { name: 'Bộ não', relationship: 'Nối trực tiếp với thân brain.' },
      { name: 'Cột sống', relationship: 'Khung xương bảo vệ tủy sống khỏi chấn thương.' }
    ],
    section06_Diseases: [
      {
        id: 'spinal_cord_injury',
        organId: 'spinal_cord',
        organName: 'Tủy Sống',
        systemId: 'nervous',
        systemName: 'Hệ Thần Kinh',
        name: 'Thoát Vị Đĩa Đệm Chèn Tủy Sống',
        nameEn: 'Spinal Cord Compression',
        shortDesc: 'Đĩa đệm chèn ép vào tủy hoặc rễ thần kinh gây đau thắt lưng, tê bì chân tay.',
        howItAffects: 'Gây gián đoạn tín hiệu thần kinh dẫn đến yếu cơ và mất cảm giác.',
        affectedStructure: 'Dây thần kinh tủy sống.',
        symptoms: ['Tê chân tay', 'Đau dọc sống lưng lan xuống mông', 'Mất thăng bằng'],
        riskFactors: ['Khuân vác nặng sai tư thế', 'Ngồi lâu một chỗ'],
        prevention: ['Ngồi thẳng lưng', 'Tập thể dục củng cố cơ lưng'],
        whenToSeekMedicalAdvice: ['Liệt hoặc mất cảm giác đột ngột'],
        comparison: {
          normalTitle: 'ỐNG SỐNG THÔNG THOÁNG',
          normalDesc: 'Tủy sống và rễ thần kinh không bị chèn ép.',
          diseasedTitle: 'TỦY SỐNG BỊ CHÈN ÉP',
          diseasedDesc: 'Khối thoát vị lồi vào lòng ống sống ép hẹp rễ thần kinh.',
          keyDifferences: ['Đường dẫn thần kinh rộng rãi vs Đường dẫn bị ép chèn hẹp.']
        },
        illustrations: [{ id: 'spine_comp', title: 'Chèn Ống Sống', caption: 'Hình ảnh đĩa đệm lồi chèn ép tủy.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Tê bì lan dọc chân tay', 'Yếu cơ ngón chân ngón tay.'],
    section08_Prevention: ['Tập yoga kéo giãn', 'Tránh cúi gập lưng vác nặng.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Trứng & Sữa', benefit: 'Vitamin B12 bổ thần kinh.', icon: 'Egg' }],
      habits: ['Bơi lội giải phóng áp lực cột sống.']
    },
    anatomicalIllustrations: [{ id: 'spinal_cord_2d', title: 'Sơ Đồ Tủy Sống 2D', caption: 'Lớp chất xám và chất trắng tủy sống.', type: 'cross_section' }],
    references: [{ title: 'Spinal Cord Medical Imaging Atlas', source: 'NIH & NLM', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // ĐỘNG MẠCH CHỦ (AORTA) - HỆ TUẦN HOÀN
  // ==========================================
  aorta_arteries: {
    id: 'aorta_arteries',
    systemId: 'circulatory',
    systemName: 'Hệ Tuần Hoàn',
    name: 'Động Mạch Chủ & Hệ Động Mạch',
    nameEn: 'Aorta & Arteries',
    latinName: 'Aorta et Arteriae',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    iconName: 'Heart',
    summary: 'Mạng lưới ống dẫn máu đỏ giàu Oxy chịu áp lực cao từ tim phân phối nuôi dưỡng từng mô quan trọng.',
    section01_Overview: 'Động mạch chủ xuất phát từ thất trái tim, uốn thành quai động mạch chủ xuống ngực và bụng phân nhánh nuôi toàn bộ mô.',
    section02_Structure: {
      overview: 'Cấu tạo thành mạch 3 lớp đàn hồi:',
      parts: [
        { name: 'Lớp trong (Tunica Intima)', desc: 'Lớp nội mô trơn láng giảm ma sát dòng máu.' },
        { name: 'Lớp giữa (Tunica Media)', desc: 'Lớp cơ trơn và sợi đàn hồi chịu áp lực co bóp.' },
        { name: 'Lớp ngoài (Tunica Adventitia)', desc: 'Mô liên kết bảo vệ thành mạch.' }
      ]
    },
    section03_Function: {
      main: 'Vận chuyển máu giàu Oxy từ tim đến khắp các cơ quan.',
      details: ['Duy trì huyết áp động mạch', 'Điều hòa lượng máu đến từng mô']
    },
    section04_Mechanism: 'Mỗi nhịp tim đập đẩy máu phồng thành động mạch, sau đó độ đàn hồi của thành mạch co lại đẩy dòng máu liên tục đi xa.',
    section05_RelatedOrgans: [
      { name: 'Trái tim', relationship: 'Nguồn bơm đẩy máu vào động mạch chủ.' },
      { name: 'Mao mạch', relationship: 'Nơi nối tiếp giao thoa giữa động mạch và tĩnh mạch.' }
    ],
    section06_Diseases: [
      {
        id: 'atherosclerosis',
        organId: 'aorta_arteries',
        organName: 'Hệ Động Mạch',
        systemId: 'circulatory',
        systemName: 'Hệ Tuần Hoàn',
        name: 'Xơ Vữa Động Mạch',
        nameEn: 'Atherosclerosis',
        shortDesc: 'Các mảng Mỡ Cholesterol bám lắng vào lòng động mạch làm xơ cứng và hẹp lòng mạch.',
        howItAffects: 'Cản trở dòng máu giàu Oxy nuôi tim, não và cơ quan.',
        affectedStructure: 'Lớp nội mô động mạch.',
        symptoms: ['Đau thắt ngực', 'Tê lạnh tay chân', 'Chóng mặt'],
        riskFactors: ['Ăn nhiều mỡ động vật', 'Ít vận động', 'Hút thuốc'],
        prevention: ['Ăn nhiều rau xanh', 'Tập thể dục 30 phút mỗi ngày'],
        whenToSeekMedicalAdvice: ['Đau đè nén lồng ngực'],
        comparison: {
          normalTitle: 'LÒNG MẠCH TRƠN LÁNG',
          normalDesc: 'Dòng máu chảy tự do không cản trở.',
          diseasedTitle: 'MẢNG XƠ VỮA NGHẼN LÒNG MẠCH',
          diseasedDesc: 'Mảng Mỡ tích tụ thu hẹp lòng mạch tới 70%.',
          keyDifferences: ['Thành mạch dẻo dai vs Thành mạch xơ cứng dòn.']
        },
        illustrations: [{ id: 'athero_comp', title: 'Mảng Xơ Vữa 2D', caption: 'Lòng mạch bị tích mỡ xơ vữa.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Huyết áp cao thường xuyên', 'Tay chân lạnh buốt.'],
    section08_Prevention: ['Giảm mỡ xấu LDL-C', 'Tránh thức ăn nhanh chiên rán.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Cá ngừ & Hạt óc chó', benefit: 'Omega-3 bảo vệ lòng mạch.', icon: 'Fish' }],
      habits: ['Chạy bộ đi bộ đều đặn.']
    },
    anatomicalIllustrations: [{ id: 'aorta_2d', title: 'Sơ Đồ Động Mạch 2D', caption: 'Cấu tạo 3 lớp thành động mạch.', type: 'external' }],
    references: [{ title: 'Cardiovascular Vascular Atlas', source: 'AHA & NIH', url: 'https://www.heart.org/' }]
  },

  // ==========================================
  // KHÍ PHẾ QUẢN (TRACHEA & BRONCHI) - HỆ HÔ HẤP
  // ==========================================
  trachea_bronchi: {
    id: 'trachea_bronchi',
    systemId: 'respiratory',
    systemName: 'Hệ Hô Hấp',
    name: 'Khí Quản & Cây Phế Quản',
    nameEn: 'Trachea & Bronchi',
    latinName: 'Trachea et Bronchi',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    iconName: 'Wind',
    summary: 'Hệ thống ống dẫn khí từ họng vào sâu hai lá phổi, được bảo vệ bởi các vòng sụn C chắc chắn.',
    section01_Overview: 'Khí quản dài 11-12cm bắt đầu từ thanh quản xuống ngực chia đôi thành phế quản chính trái và phải.',
    section02_Structure: {
      overview: 'Gồm 16-20 vòng sụn hình chữ C và lớp niêm mạc có lông chuyển:',
      parts: [
        { name: 'Vòng sụn khí quản', desc: 'Giữ đường thở luôn mở không bị xẹp khi hít vào.' },
        { name: 'Tế bào lông chuyển & Tuyến nhầy', desc: 'Bẫy vi khuẩn, bụi bẩn và quét ngược lên họng.' }
      ]
    },
    section03_Function: {
      main: 'Dẫn khí, sưởi ấm, làm ẩm và lọc sạch không khí trước khi vào phổi.',
      details: ['Phản xạ ho tống dị vật', 'Lọc bụi bẩn bằng thảm nhầy']
    },
    section04_Mechanism: 'Lông chuyển rung động liên tục đẩy lớp chất nhầy chứa bụi bẩn từ phổi lên phía thanh quản để nuốt hoặc khạc ra ngoài.',
    section05_RelatedOrgans: [
      { name: 'Mũi & Thanh quản', relationship: 'Nối đường hít khí từ bên ngoài.' },
      { name: 'Hai lá phổi', relationship: 'Nơi phế quản phân nhánh thành hàng triệu phế nang.' }
    ],
    section06_Diseases: [
      {
        id: 'bronchitis',
        organId: 'trachea_bronchi',
        organName: 'Khí Phế Quản',
        systemId: 'respiratory',
        systemName: 'Hệ Hô Hấp',
        name: 'Viêm Phế Quản',
        nameEn: 'Bronchitis',
        shortDesc: 'Lớp niêm mạc phế quản bị viêm nhiễm sưng tấy và tăng tiết đờm nhầy.',
        howItAffects: 'Gây hẹp đường thở, ho dai dẳng và khó thở.',
        affectedStructure: 'Niêm mạc phế quản.',
        symptoms: ['Ho có đờm đặc', 'Đau rát ngực khi ho', 'Sốt nhẹ'],
        riskFactors: ['Hít khói thuốc lá', 'Bụi mịn môi trường'],
        prevention: ['Đeo khẩu trang', 'Giữ ấm cổ khi lạnh'],
        whenToSeekMedicalAdvice: ['Ho kéo dài quá 3 tuần kèm ho ra máu'],
        comparison: {
          normalTitle: 'ĐƯỜNG THỞ SẠCH THÔNG THOÁNG',
          normalDesc: 'Niêm mạc mỏng hồng, đường dẫn khí rộng rãi.',
          diseasedTitle: 'NIÊM MẠC SƯNG ĐỜM DÀY',
          diseasedDesc: 'Lòng phế quản hẹp lại do phù nề và lấp đầy đờm.',
          keyDifferences: ['Lòng dẫn khí rộng vs Lòng dẫn khí hẹp do đờm nhầy.']
        },
        illustrations: [{ id: 'bronch_comp', title: 'Viêm Phế Quản 2D', caption: 'Lòng phế quản bị phù nề sưng đỏ.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Ho rát ngực dai dẳng', 'Khò khè khi thở.'],
    section08_Prevention: ['Không hút thuốc', 'Tiêm vắc xin cúm hàng năm.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Mật ong & Tắc', benefit: 'Dịu niêm mạc hô hấp.', icon: 'Sparkles' }],
      habits: ['Súc họng nước muối sinh lý hàng ngày.']
    },
    anatomicalIllustrations: [{ id: 'trachea_2d', title: 'Cây Phế Quản 2D', caption: 'Sơ đồ phân nhánh cây phế quản.', type: 'external' }],
    references: [{ title: 'Respiratory Tract Imaging Atlas', source: 'ALA & NIH', url: 'https://www.lung.org/' }]
  },

  // ==========================================
  // TUYẾN TỤY (PANCREAS) - HỆ TIÊU HÓA & NỘI TIẾT
  // ==========================================
  pancreas: {
    id: 'pancreas',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Tuyến Tụy',
    nameEn: 'Pancreas',
    latinName: 'Pancreas',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Tuyến kép vừa tiết enzim tiêu hóa mỡ đạm bột vào tá tràng vừa tiết Insulin điều hòa đường huyết.',
    section01_Overview: 'Tụy dài 15cm nằm vắt ngang sau dạ dày, gồm đầu tụy, thân tụy và đuôi tụy.',
    section02_Structure: {
      overview: 'Gồm mô tụy ngoại tiết và các đảo tụy Langerhans nội tiết:',
      parts: [
        { name: 'Ngoại tiết (Nang tuyến)', desc: 'Tiết Amylase, Lipase, Trypsin tiêu hóa thức ăn.' },
        { name: 'Nội tiết (Đảo Langerhans)', desc: 'Tế bào Beta tiết Insulin, Tế bào Alpha tiết Glucagon.' }
      ]
    },
    section03_Function: {
      main: 'Tiêu hóa chất dinh dưỡng và hạ đường huyết máu.',
      details: ['Hạ đường huyết bằng Insulin', 'Phân giải Lipid và Protein']
    },
    section04_Mechanism: 'Khi ăn, tinh bột và đường tăng lên kích thích tế bào Beta đảo tụy tiết Insulin đưa Glucose vào tế bào dự trữ.',
    section05_RelatedOrgans: [
      { name: 'Dạ dày & Tá tràng', relationship: 'Nối ống tụy dẫn dịch tụy vào tiêu hóa.' },
      { name: 'Gan', relationship: 'Phối hợp chuyển hóa Glucose thành Glycogen.' }
    ],
    section06_Diseases: [
      {
        id: 'diabetes_type2',
        organId: 'pancreas',
        organName: 'Tuyến Tụy',
        systemId: 'endocrine',
        systemName: 'Hệ Nội Tiết',
        name: 'Đái Tháo Đường Tuýp 2 (Đường Trong Máu Cao)',
        nameEn: 'Type 2 Diabetes Mellitus',
        shortDesc: 'Tế bào kháng Insulin hoặc tụy suy giảm khả năng tiết Insulin làm Glucose tích tụ trong máu.',
        howItAffects: 'Gây tổn thương mạch máu nhỏ ở mắt, thận, tim và thần kinh.',
        affectedStructure: 'Tế bào Beta đảo tụy và thụ thể tế bào.',
        symptoms: ['Khát nước liên tục', 'Đi tiểu đêm nhiều lần', 'Sút cân không rõ nguyên nhân', 'Vết thương lâu lành'],
        riskFactors: ['Thừa cân béo phì', 'Ít vận động', 'Ăn nhiều đường ngọt'],
        prevention: ['Giảm tiêu thụ đường và tinh bột chế biến', 'Tập thể dục 150 phút/tuần'],
        whenToSeekMedicalAdvice: ['Chỉ số đường huyết lúc đói > 126 mg/dL'],
        comparison: {
          normalTitle: 'TẾ BÀO HẤP THU GLUCOSE TỐT',
          normalDesc: 'Insulin gắn thụ thể mở đường cho Glucose vào tế bào sinh năng lượng.',
          diseasedTitle: 'ĐƯỜNG TÍCH TỤ ĐỘC HẠI TRONG MÁU',
          diseasedDesc: 'Thụ thể bị đề kháng, Glucose bị kẹt lại ngoài mạch máu.',
          keyDifferences: ['Máu sạch đường vs Máu đặc quánh đường cao.']
        },
        illustrations: [{ id: 'pancreas_comp', title: 'Đề Kháng Insulin 2D', caption: 'Cơ chế đề kháng Insulin tại tế bào.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Khát nước tiểu nhiều', 'Thèm ngọt dữ dội mệt mỏi.'],
    section08_Prevention: ['Hạn chế trà sữa bánh ngọt', 'Duy trì BMI từ 18.5 - 22.9.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Rau cần tây & Mướp đắng', benefit: 'Kích thích tụy tiết Insulin tự nhiên.', icon: 'Salad' }],
      habits: ['Sau ăn 30 phút đi bộ nhẹ nhàng.']
    },
    anatomicalIllustrations: [{ id: 'pancreas_2d', title: 'Giải Phẫu Tuyến Tụy 2D', caption: 'Cấu tạo tuyến tụy và ống dẫn dịch tụy.', type: 'external' }],
    references: [{ title: 'Diabetes & Pancreatic Health Atlas', source: 'ADA & NIH', url: 'https://www.diabetes.org/' }]
  },

  // ==========================================
  // BÀNG QUANG (BLADDER) - HỆ TIẾT NIỆU
  // ==========================================
  bladder: {
    id: 'bladder',
    systemId: 'urinary',
    systemName: 'Hệ Tiết Niệu',
    name: 'Bàng Quang',
    nameEn: 'Urinary Bladder',
    latinName: 'Vesica Urinaria',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    iconName: 'Activity',
    summary: 'Cơ quan cơ rỗng co giãn chứa đựng từ 300 - 500ml nước tiểu trước khi xả ra ngoài.',
    section01_Overview: 'Bàng quang nằm ở vùng tiểu khung sau xương mu. Có thành cơ dày đàn hồi linh hoạt.',
    section02_Structure: {
      overview: 'Gồm lớp cơ chèn Detrusor và lớp niêm mạc xếp nếp:',
      parts: [
        { name: 'Cơ Detrusor', desc: 'Co bóp mạnh tống nước tiểu ra ngoài khi đi tiểu.' },
        { name: 'Cổ bàng quang & Cơ thắt niệu đạo', desc: 'Giữ kín không cho nước tiểu rò rỉ.' }
      ]
    },
    section03_Function: {
      main: 'Chứa đựng và xả nước tiểu chủ động.',
      details: ['Báo tín hiệu mót tiểu lên não khi chứa > 200ml', 'Co bóp tống sạch nước tiểu']
    },
    section04_Mechanism: 'Khi bàng quang đầy, các thụ thể áp lực gửi tín hiệu lên tủy sống và vỏ não. Tín hiệu phản hồi thả lỏng cơ thắt và co cơ Detrusor tống nước tiểu.',
    section05_RelatedOrgans: [
      { name: 'Đôi thận & Niệu quản', relationship: 'Nhận nước tiểu liên tục nhỏ xuống.' },
      { name: 'Niệu đạo', relationship: 'Ống dẫn nước tiểu ra ngoài cơ thể.' }
    ],
    section06_Diseases: [
      {
        id: 'cystitis',
        organId: 'bladder',
        organName: 'Bàng Quang',
        systemId: 'urinary',
        systemName: 'Hệ Tiết Niệu',
        name: 'Viêm Bàng Quang (Nhiễm Trùng Đường Tiết Niệu)',
        nameEn: 'Cystitis / Urinary Tract Infection',
        shortDesc: 'Vi khuẩn E. coli ngược dòng gây viêm sưng đỏ niêm mạc bàng quang.',
        howItAffects: 'Gây cảm giác buốt rát khi tiểu và mót tiểu liên tục.',
        affectedStructure: 'Niêm mạc bàng quang.',
        symptoms: ['Tiểu buốt, tiểu rắt', 'Nước tiểu đục hoặc có mùi hôi', 'Đau gò vùng hạ vị'],
        riskFactors: ['Nhịn tiểu lâu', 'Uống ít nước', 'Vệ sinh kém'],
        prevention: ['Uống đủ nước', 'Không nhịn tiểu', 'Đi tiểu sau khi quan hệ'],
        whenToSeekMedicalAdvice: ['Tiểu ra máu tươi kèm sốt cao thắt lưng'],
        comparison: {
          normalTitle: 'NIÊM MẠC HỒNG LÁNG',
          normalDesc: 'Bàng quang co giãn mượt mà chứa nước tiểu trong.',
          diseasedTitle: 'NIÊM MẠC VIÊM ĐỎ XUNG HUYẾT',
          diseasedDesc: 'Thành bàng quang bị phù nề nhạy cảm đau đớn.',
          keyDifferences: ['Chứa nước tiểu êm ái vs Nhạy cảm buồn tiểu liên tục.']
        },
        illustrations: [{ id: 'bladder_comp', title: 'Viêm Bàng Quang 2D', caption: 'Lòng bàng quang bị sưng đỏ viêm.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đi tiểu đau rát buốt', 'Tiểu dắt nhiều lần.'],
    section08_Prevention: ['Tránh nhịn tiểu quá 4 tiếng', 'Uống đủ 2L nước mỗi ngày.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Nước ép Việt quất', benefit: 'Ngăn vi khuẩn E.coli bám thành bàng quang.', icon: 'Apple' }],
      habits: ['Tránh mặc đồ lót quá bó sát ẩm ướt.']
    },
    anatomicalIllustrations: [{ id: 'bladder_2d', title: 'Giải Phẫu Bàng Quang 2D', caption: 'Cấu tạo lớp cơ bàng quang.', type: 'external' }],
    references: [{ title: 'Urology Health Bladder Atlas', source: 'AUA & NIH', url: 'https://www.urologyhealth.org/' }]
  },

  // ==========================================
  // ĐÔI MẮT (EYES) - HỆ GIÁC QUAN
  // ==========================================
  eyes: {
    id: 'eyes',
    systemId: 'sensory',
    systemName: 'Hệ Giác Quan',
    name: 'Đôi Mắt & Thị Giác',
    nameEn: 'Eyes & Vision System',
    latinName: 'Oculi',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.85)',
    iconName: 'Eye',
    summary: 'Cửa sổ tâm hồn tiếp nhận 80% thông tin hình ảnh bên ngoài, với thể thủy tinh tụ quang vào võng mạc.',
    section01_Overview: 'Nằm trong 2 hốc mắt xương sọ, nhãn cầu được điều khiển bởi 6 cơ vận nhãn chuyển động linh hoạt.',
    section02_Structure: {
      overview: 'Gồm giác mạc, thể thủy tinh, võng mạc và dây thần kinh thị giác:',
      parts: [
        { name: 'Giác mạc & Thể thủy tinh', desc: 'Thấu kính trong suốt hội tụ ánh sáng.' },
        { name: 'Võng mạc (Retina)', desc: 'Chứa tế bào que và nón cảm nhận màu sắc ánh sáng.' },
        { name: 'Dây thần kinh thị giác (CN II)', desc: 'Truyền tín hiệu hình ảnh về thùy chẩm não bộ.' }
      ]
    },
    section03_Function: {
      main: 'Thu nhận ánh sáng biến thành tín hiệu thần kinh tạo hình ảnh 3D có chiều sâu.',
      details: ['Thấu kính điều tiết xa gần', 'Phân biệt hàng triệu màu sắc']
    },
    section04_Mechanism: 'Ánh sáng qua giác mạc và thể thủy tinh khúc xạ hội tụ lên điểm vàng võng mạc, kích thích các tế bào quang cảm phát xung điện theo dây thần kinh thị giác về vỏ não chẩm.',
    section05_RelatedOrgans: [
      { name: 'Đại não (Thùy chẩm)', relationship: 'Xử lý dựng lại hình ảnh thực tế.' },
      { name: 'Tuyến lệ', relationship: 'Tiết nước mắt bôi trơn diệt khuẩn.' }
    ],
    section06_Diseases: [
      {
        id: 'myopia_eyestrain',
        organId: 'eyes',
        organName: 'Đôi Mắt',
        systemId: 'sensory',
        systemName: 'Hệ Giác Quan',
        name: 'Cận Thị & Hội Chứng Mỏi Mắt Màn Hình',
        nameEn: 'Myopia & Digital Eye Strain',
        shortDesc: 'Nhãn cầu bị dài ra hoặc thể thủy tinh quá phồng khiến hình ảnh hội tụ trước võng mạc.',
        howItAffects: 'Khó nhìn rõ vật ở xa, mắt khô nhức mỏi.',
        affectedStructure: 'Trục nhãn cầu và cơ điều tiết.',
        symptoms: ['Nhìn xa bị mờ', 'Nheo mắt, mỏi mắt, khô mắt', 'Đau đầu sau khi dùng máy tính'],
        riskFactors: ['Nhìn màn hình quá gần', 'Thiếu ánh sáng tự nhiên', 'Thức khuya'],
        prevention: ['Quy tắc 20-20-20 (Mỗi 20 phút nhìn xa 20 feet trong 20 giây)', 'Chớp mắt thường xuyên'],
        whenToSeekMedicalAdvice: ['Thấy chớp sáng hoặc hiện tượng ruồi bay dày đặc'],
        comparison: {
          normalTitle: 'HÌNH ẢNH HỘI TỤ ĐÚNG VÕNG MẠC',
          normalDesc: 'Nhìn rõ nét vật thể ở mọi khoảng cách.',
          diseasedTitle: 'HÌNH ẢNH RƠI TRƯỚC VÕNG MẠC',
          diseasedDesc: 'Nhãn cầu bị dài làm hình ảnh mờ nhòe.',
          keyDifferences: ['Nhãn cầu tròn chuẩn vs Trục nhãn cầu bị dài ra.']
        },
        illustrations: [{ id: 'eye_comp', title: 'Cận Thị 2D', caption: 'Khúc xạ ánh sáng bị lệch ở mắt cận.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Mờ mắt nhức mắt sau học tập', 'Cảm giác khô rát mắt.'],
    section08_Prevention: ['Đảm bảo ánh sáng học tập > 300 lux', 'Ra ngoài trời chơi 1-2 tiếng mỗi ngày.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Cà rốt & Đu đủ', benefit: 'Beta-carotene tốt cho võng mạc.', icon: 'Apple' }],
      habits: ['Thực hiện quy tắc 20-20-20 khi ngồi máy tính.']
    },
    anatomicalIllustrations: [{ id: 'eye_2d', title: 'Giải Phẫu Cấu Tạo Mắt 2D', caption: 'Cấu tạo cắt ngang nhãn cầu.', type: 'cross_section' }],
    references: [{ title: 'Ophthalmology Eye Atlas', source: 'AAO & NIH', url: 'https://www.aao.org/' }]
  },

  // ==========================================
  // CỘT SỐNG (SPINE) - HỆ XƯƠNG
  // ==========================================
  spine: {
    id: 'spine',
    systemId: 'skeletal',
    systemName: 'Hệ Xương',
    name: 'Cột Sống',
    nameEn: 'Vertebral Column / Spine',
    latinName: 'Columna Vertebralis',
    color: '#f8fafc',
    glowColor: 'rgba(248, 250, 252, 0.85)',
    iconName: 'Layers',
    summary: 'Trụ cột nâng đỡ toàn bộ thân người gồm 33 đốt sống xếp chồng lên nhau với đĩa đệm giảm chấn.',
    section01_Overview: 'Cột sống uốn cong hình chữ S tự nhiên gồm 7 đốt sống cổ, 12 đốt sống ngực, 5 đốt sống thắt lưng, 5 đốt sống cùng và 4 đốt sống cụt.',
    section02_Structure: {
      overview: 'Gồm thân đốt sống, đĩa đệm và các quai đốt:',
      parts: [
        { name: 'Thân đốt sống', desc: 'Chịu lực nén trọng lượng cơ thể.' },
        { name: 'Đĩa đệm (Intervertebral Disc)', desc: 'Lớp nhân nhầy đệm giảm xóc đàn hồi.' },
        { name: 'Ống sống', desc: 'Khung xương rỗng chứa tủy sống.' }
      ]
    },
    section03_Function: {
      main: 'Trục nâng đỡ cơ thể, bảo vệ tủy sống và tạo độ dẻo dai linh hoạt.',
      details: ['Phân tán lực va đập khi đi lại', 'Nối xương sọ với xương chậu']
    },
    section04_Mechanism: 'Các đĩa đệm biến dạng dẹt lại khi chịu lực nén và đàn hồi trở lại, kết hợp các diện khớp đốt sống giúp lưng cúi, ngửa, xoay linh hoạt.',
    section05_RelatedOrgans: [
      { name: 'Tủy sống', relationship: 'Nằm bên trong ống sống.' },
      { name: 'Hệ cơ lưng', relationship: 'Cơ bắp giữ cố định tư thế cột sống.' }
    ],
    section06_Diseases: [
      {
        id: 'scoliosis_herniation',
        organId: 'spine',
        organName: 'Cột Sống',
        systemId: 'skeletal',
        systemName: 'Hệ Xương',
        name: 'Cong Tẹo Cột Sống & Thoái Hóa Đốt Sống Học Đường',
        nameEn: 'Scoliosis & Spinal Degeneration',
        shortDesc: 'Cột sống bị cong lệch sang bên hoặc mất độ uốn cong tự nhiên do tư thế ngồi sai.',
        howItAffects: 'Gây đau mỏi vai găm, chèn ép dây thần kinh và lồng ngực.',
        affectedStructure: 'Đốt sống cổ và thắt lưng.',
        symptoms: ['Hai vai không cân bằng', 'Đau mỏi thắt lưng, vai cổ', 'Lưng gù rụt cổ'],
        riskFactors: ['Đeo cặp quá nặng một bên', 'Ngồi gục đầu trên bàn học'],
        prevention: ['Mang balo 2 quai cân đối', 'Bàn ghế học tập đúng kích thước'],
        whenToSeekMedicalAdvice: ['Thấy sống lưng bị vẹo rõ rệt khi cúi người'],
        comparison: {
          normalTitle: 'CỘT SỐNG THẲNG CÂN ĐỐI',
          normalDesc: 'Độ uốn cong chữ S tự nhiên chuẩn xác.',
          diseasedTitle: 'CỘT SỐNG VẸO LỆCH SANG BÊN',
          diseasedDesc: 'Trục cột sống bị vặn xoắn gây mất cân đối thân người.',
          keyDifferences: ['Hai vai bằng phẳng vs Một bên vai bị xệ thấp.']
        },
        illustrations: [{ id: 'spine_path', title: 'Cong Vẹo Cột Sống 2D', caption: 'Sơ đồ so sánh cột sống thẳng và vẹo.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau mỏi vai gáy thắt lưng', 'Xương vai lệch nhau.'],
    section08_Prevention: ['Ngồi thẳng lưng vuông góc', 'Balo không nặng quá 10% trọng lượng cơ thể.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Sữa & Tôm nhỏ', benefit: 'Canxi & Vitamin D3 giúp xương chắc khỏe.', icon: 'Egg' }],
      habits: ['Tập đu xà đơn và bơi lội kéo giãn sống lưng.']
    },
    anatomicalIllustrations: [{ id: 'spine_2d', title: 'Giải Phẫu Cột Sống 2D', caption: 'Các đoạn đốt sống cổ, ngực, thắt lưng.', type: 'external' }],
    references: [{ title: 'Spine Anatomy & Scoliosis Atlas', source: 'SRS & NIH', url: 'https://www.srs.org/' }]
  },

  // ==========================================
  // LÁ LÁCH (SPLEEN) - HỆ BẠCH HUYẾT
  // ==========================================
  spleen: {
    id: 'spleen',
    systemId: 'lymphatic',
    systemName: 'Hệ Bạch Huyết',
    name: 'Lá Lách',
    nameEn: 'Spleen',
    latinName: 'Lien / Splen',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    iconName: 'Shield',
    summary: 'Nội tạng màu đỏ thẫm lớn nhất hệ bạch huyết, hoạt động như bộ lọc máu dọn dẹp hồng cầu già cỗi và sản xuất kháng thể.',
    section01_Overview: 'Lá lách nằm ở hạ sườn trái dưới cơ hoành, sau dạ dày. Nặng khoảng 150g, chứa nhiều mạch máu.',
    section02_Structure: {
      overview: 'Gồm tủy đỏ và tủy trắng bao bọc bởi vỏ xơ:',
      parts: [
        { name: 'Tủy đỏ (Red Pulp)', desc: 'Lọc bỏ các tế bào hồng cầu già hư hỏng.' },
        { name: 'Tủy trắng (White Pulp)', desc: 'Mô bạch huyết sản xuất lympho T và B chống nhiễm trùng.' }
      ]
    },
    section03_Function: {
      main: 'Lọc máu, lưu trữ tiểu cầu và phản ứng miễn dịch.',
      details: ['Tiêu hủy hồng cầu hết hạn (120 ngày)', 'Dự trữ 1/3 lượng tiểu cầu cơ thể']
    },
    section04_Mechanism: 'Máu chảy qua các xoang tủy lá lách, các đại thực bào nhận diện hồng cầu méo xệch già cỗi để tái chế sắt, đồng thời đại thực bào tóm bắt vi khuẩn.',
    section05_RelatedOrgans: [
      { name: 'Dạ dày & Tĩnh mạch cửa', relationship: 'Nằm sát dạ dày, dẫn máu về tĩnh mạch cửa gan.' },
      { name: 'Hạch bạch huyết', relationship: 'Phối hợp tạo láng chắn miễn dịch.' }
    ],
    section06_Diseases: [
      {
        id: 'splenomegaly',
        organId: 'spleen',
        organName: 'Lá Lách',
        systemId: 'lymphatic',
        systemName: 'Hệ Bạch Huyết',
        name: 'Lách Sưng To (Splenomegaly)',
        nameEn: 'Splenomegaly',
        shortDesc: 'Lách bị phì đại kích thước do phản ứng nhiễm trùng, bệnh máu hoặc tăng áp tĩnh mạch cửa.',
        howItAffects: 'Bắt giữ quá nhiều tế bào máu gây thiếu máu và giảm tiểu cầu.',
        affectedStructure: 'Nhu mô tủy lá lách.',
        symptoms: ['Cảm giác đầy bụng nhanh dù ăn ít', 'Đau hạ sườn trái', 'Dễ bị bầm tím'],
        riskFactors: ['Sốt xuất huyết, sốt rét', 'Bệnh xơ gan'],
        prevention: ['Tránh chấn thương vùng bụng trái', 'Điều trị bệnh lý gan'],
        whenToSeekMedicalAdvice: ['Đau nhói hạ sườn trái dữ dội sau va chạm'],
        comparison: {
          normalTitle: 'LÁ LÁCH NẰM GỌN DƯỚI SƯỜN',
          normalDesc: 'Kích thước nhỏ gọn không sờ thấy.',
          diseasedTitle: 'LÁ LÁCH SƯNG TO VƯỢT KHỎI BỜ SƯỜN',
          diseasedDesc: 'Lách phình to đè ép dạ dày.',
          keyDifferences: ['Lách bình thường vs Lách phì đại gấp 2-3 lần.']
        },
        illustrations: [{ id: 'spleen_comp', title: 'Lách Phình To 2D', caption: 'Sơ đồ lá lách bị sưng phồng.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau tức hạ sườn trái', 'Dễ bị xuất huyết bầm tím.'],
    section08_Prevention: ['Tiêm phòng vắc xin', 'Tránh thức uống có cồn gây tổn thương gan lách.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Nghệ & Tỏi', benefit: 'Kháng viêm tăng cường miễn dịch.', icon: 'Sparkles' }],
      habits: ['Uống đủ nước, tập luyện nhẹ nhàng.']
    },
    anatomicalIllustrations: [{ id: 'spleen_2d', title: 'Giải Phẫu Lá Lách 2D', caption: 'Cấu tạo tủy đỏ và tủy trắng lá lách.', type: 'external' }],
    references: [{ title: 'Spleen Lymphatic Anatomy Atlas', source: 'Hematology Society & NIH', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // THỰC QUẢN (ESOPHAGUS) - HỆ TIÊU HÓA
  // ==========================================
  esophagus: {
    id: 'esophagus',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Thực Quản',
    nameEn: 'Esophagus',
    latinName: 'Oesophagus',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Ống cơ dài 25cm vận chuyển viên thức ăn từ họng xuống dạ dày nhờ các làn sóng nhu động.',
    section01_Overview: 'Nằm sau khí quản và trước cột sống, xuyên qua cơ hoành để nối vào tâm vị dạ dày.',
    section02_Structure: {
      overview: 'Gồm 2 cơ thắt và lớp niêm mạc trôi chảy:',
      parts: [
        { name: 'Cơ thắt thực quản trên (UES)', desc: 'Mở ra khi nuốt thức ăn.' },
        { name: 'Cơ thắt thực quản dưới (LES)', desc: 'Van chống trào ngược axit từ dạ dày vọt lên.' }
      ]
    },
    section03_Function: {
      main: 'Vận chuyển thức ăn an toàn xuống dạ dày.',
      details: ['Sóng nhu động đẩy thức ăn bất chấp trọng lực', 'Tiết chất nhầy bôi trơn']
    },
    section04_Mechanism: 'Sóng co bóp cơ vòng phía trên viên thức ăn ép đẩy dần xuống, đồng thời cơ phía dưới giãn ra đón viên thức ăn.',
    section05_RelatedOrgans: [
      { name: 'Khí quản', relationship: 'Nằm ngay phía trước thực quản.' },
      { name: 'Dạ dày', relationship: 'Nơi tiếp nhận thức ăn ở van tâm vị.' }
    ],
    section06_Diseases: [
      {
        id: 'gerd',
        organId: 'esophagus',
        organName: 'Thực Quản',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Trào Ngược Dạ Dày Thực Quản (GERD)',
        nameEn: 'Gastroesophageal Reflux Disease',
        shortDesc: 'Axit HCl và dịch vị trào ngược lên thực quản do suy yếu van cơ thắt dưới (LES).',
        howItAffects: 'Gây bỏng rát niêm mạc thực quản, viêm loét và khàn tiếng.',
        affectedStructure: 'Cơ thắt thực quản dưới.',
        symptoms: ['Ợ nóng, ợ chua', 'Cảm giác vướng đờm ở cổ họng', 'Đau tức sau xương ức'],
        riskFactors: ['Ăn quá no trước khi nằm', 'Uống cà phê, chất kích thích', 'Béo phì'],
        prevention: ['Không nằm ngay sau khi ăn 3 tiếng', 'Tránh ăn đồ chua cay béo'],
        whenToSeekMedicalAdvice: ['Nuốt nghẹn, nuốt đau kéo dài'],
        comparison: {
          normalTitle: 'VAN THẮT ĐÓNG KÍN',
          normalDesc: 'Axit nằm gọn trong dạ dày.',
          diseasedTitle: 'VAN THẮT MỞ HỞ TRÀO NGƯỢC',
          diseasedDesc: 'Axit trào vọt lên làm bỏng rát niêm mạc thực quản.',
          keyDifferences: ['Van đóng khít vs Van bị hở yếu.']
        },
        illustrations: [{ id: 'gerd_comp', title: 'Trào Ngược GERD 2D', caption: 'Sơ đồ axit trào ngược bít van.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Ợ chua đắng miệng', 'Cảm giác nóng rát ngực.'],
    section08_Prevention: ['Nâng cao đầu giường 15cm', 'Tránh ăn đêm sau 8h.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Chuối chín & Yến mạch', benefit: 'Bọc tráng niêm mạc giảm xót axit.', icon: 'Apple' }],
      habits: ['Ăn chậm nhai kỹ, không ăn quá no.']
    },
    anatomicalIllustrations: [{ id: 'eso_2d', title: 'Cấu Tạo Thực Quản 2D', caption: 'Hình ảnh ống thực quản và van LES.', type: 'external' }],
    references: [{ title: 'Esophageal Diseases Atlas', source: 'ACG & NIH', url: 'https://gi.org/' }]
  },

  // ==========================================
  // RUỘT NON (SMALL INTESTINE) - HỆ TIÊU HÓA
  // ==========================================
  small_intestine: {
    id: 'small_intestine',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Ruột Non',
    nameEn: 'Small Intestine',
    latinName: 'Intestinum Tenue',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Đoạn ruột dài 6 mét xếp gấp nếp trong ổ bụng, trung tâm hấp thụ 90% dưỡng chất vào máu nhờ thảm nhung mao dày đặc.',
    section01_Overview: 'Gồm 3 đoạn: Tá tràng (Duodenum), Hỗng tràng (Jejunum) và Hồi tràng (Ileum). Tăng diện tích bề mặt lên 250m2 nhờ vi nhung mao.',
    section02_Structure: {
      overview: 'Gồm lớp nhung mao (Villi) và tuyến ruột:',
      parts: [
        { name: 'Nhung mao & Vi nhung mao', desc: 'Tăng diện tích tiếp xúc hấp thu chất dinh dưỡng.' },
        { name: 'Mạch máu & Mạch bạch huyết', desc: 'Vận chuyển Đường, Axit amin và Chất béo về tuần hoàn.' }
      ]
    },
    section03_Function: {
      main: 'Tiêu hóa hoàn toàn và hấp thụ chất dinh dưỡng.',
      details: ['Hấp thụ Axit amin, Đường đơn, Axit béo', 'Tiết dịch ruột tiêu hóa']
    },
    section04_Mechanism: 'Dịch mật và dịch tụy đổ vào tá tràng cắt nhỏ chất dinh dưỡng, nhung mao chủ động vận chuyển các phân tử siêu nhỏ qua màng tế bào vào máu.',
    section05_RelatedOrgans: [
      { name: 'Dạ dày', relationship: 'Nhận dưỡng trắc từ dạ dày.' },
      { name: 'Gan & Tụy', relationship: 'Nhận dịch mật và dịch tụy hỗ trợ tiêu hóa.' }
    ],
    section06_Diseases: [
      {
        id: 'enteritis_celiac',
        organId: 'small_intestine',
        organName: 'Ruột Non',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Viêm Ruột & Hội Chứng Mất Hấp Thu',
        nameEn: 'Enteritis & Malabsorption',
        shortDesc: 'Viêm niêm mạc ruột non làm teo rụng thảm nhung mao hấp thu.',
        howItAffects: 'Cơ thể không hấp thụ được dinh dưỡng gây suy dinh dưỡng gầy còm.',
        affectedStructure: 'Thảm nhung mao ruột non.',
        symptoms: ['Tiêu chảy kéo dài', 'Phân sống có mỡ', 'Chướng bụng, sút cân'],
        riskFactors: ['Nhiễm khuẩn thức ăn ôi thiu', 'Dị ứng Gluten'],
        prevention: ['Ăn chín uống sôi', 'Rửa tay trước khi ăn'],
        whenToSeekMedicalAdvice: ['Tiêu chảy kèm mất nước sốt cao'],
        comparison: {
          normalTitle: 'NHUNG MAO DÀY ĐẶC VƯƠNG CAO',
          normalDesc: 'Hấp thụ dinh dưỡng tối đa.',
          diseasedTitle: 'NHUNG MAO BỊ TEO RỤNG MẰN CỎ',
          diseasedDesc: 'Bề mặt phẳng lì không thể hấp thu chất.',
          keyDifferences: ['Tế bào hấp thu khỏe vs Tế bào bị teo bằng phẳng.']
        },
        illustrations: [{ id: 'small_comp', title: 'Teo Nhung Mao 2D', caption: 'Sơ đồ nhung mao ruột bị tổn thương.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Tiêu chảy phân sống', 'Bụng sôi ùng ục sau ăn.'],
    section08_Prevention: ['Không ăn thực phẩm hết hạn', 'Bổ sung Probiotics men vi sinh.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Sữa chua & Kim chi', benefit: 'Cung cấp lợi khuẩn L. acidophilus.', icon: 'Apple' }],
      habits: ['Tránh uống nhiều kháng sinh làm loạn khuẩn ruột.']
    },
    anatomicalIllustrations: [{ id: 'small_2d', title: 'Cấu Tạo Ruột Non 2D', caption: 'Sơ đồ nhung mao vi nhung mao ruột.', type: 'cross_section' }],
    references: [{ title: 'Small Intestine Medical Atlas', source: 'AGA & NIH', url: 'https://gastro.org/' }]
  },

  // ==========================================
  // RUỘT GIÀ (LARGE INTESTINE) - HỆ TIÊU HÓA
  // ==========================================
  large_intestine: {
    id: 'large_intestine',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Ruột Già & Đại Tràng',
    nameEn: 'Large Intestine / Colon',
    latinName: 'Intestinum Crassum',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Đoạn ruột khung dài 1.5m tái hấp thu nước, chất điện giải và tạo khuôn phân thải bỏ cặn bã.',
    section01_Overview: 'Gồm Manh tràng, Đại tràng lên, Đại tràng ngang, Đại tràng xuống, Đại tràng sig-ma và Trực tràng.',
    section02_Structure: {
      overview: 'Gồm hệ vi sinh vật ruột khổng lồ và các bướu đại tràng:',
      parts: [
        { name: 'Hệ vi sinh đại tràng (Microbiome)', desc: 'Hàng trăm nghìn tỷ vi khuẩn tổng hợp Vitamin K và B.' },
        { name: 'Niêm mạc đại tràng', desc: 'Hấp thụ nước biến phân lỏng thành phân đóng khuôn.' }
      ]
    },
    section03_Function: {
      main: 'Hấp thụ nước, muối khoáng và đóng khuôn chất thải.',
      details: ['Tạo Vitamin K, B12 nhờ vi khuẩn', 'Lên men chất xơ tạo axit béo chuỗi ngắn']
    },
    section04_Mechanism: 'Chất thải lỏng từ ruột non vào đại tràng, qua sóng nhu động chậm nước được rút cạn dần, vi khuẩn lên men chất xơ tạo khuôn phân.',
    section05_RelatedOrgans: [
      { name: 'Ruột non', relationship: 'Nối qua van manh hồi tràng.' },
      { name: 'Trực tràng', relationship: 'Đoạn cuối chứa phân xả ra ngoài.' }
    ],
    section06_Diseases: [
      {
        id: 'ibs_polyp',
        organId: 'large_intestine',
        organName: 'Ruột Già',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Hội Chứng Ruột Kích Thích (IBS) & Polyp Đại Tràng',
        nameEn: 'Irritable Bowel Syndrome & Colon Polyps',
        shortDesc: 'Rối loạn co bóp nhu động đại tràng hoặc sự phát triển nốt thịt lồi Polyp trên niêm mạc.',
        howItAffects: 'Gây đau bụng đi ngoài bất thường táo bón xen kẽ tiêu chảy.',
        affectedStructure: 'Lớp cơ trơn và niêm mạc đại tràng.',
        symptoms: ['Đau bụng co thắt sau ăn', 'Phân lúc lỏng lúc táo', 'Chướng hơi bụng'],
        riskFactors: ['Căng thẳng stress học tập', 'Ăn ít chất xơ'],
        prevention: ['Ăn nhiều rau xanh hoa quả', 'Giữ tinh thần thoải mái'],
        whenToSeekMedicalAdvice: ['Đi ngoài ra máu tươi hoặc phân đen nhầy'],
        comparison: {
          normalTitle: 'LÒNG ĐẠI TRÀNG HỒNG LÁNG',
          normalDesc: 'Nhu động co bóp êm ái đúng nhịp.',
          diseasedTitle: 'LÒNG ĐẠI TRÀNG BỊ CO THẮT POLYP',
          diseasedDesc: 'Nhu động hỗn loạn kèm mọc polyp lồi.',
          keyDifferences: ['Phân đóng khuôn đẹp vs Táo bón tiêu chảy thất thường.']
        },
        illustrations: [{ id: 'colon_comp', title: 'Polyp Đại Tràng 2D', caption: 'Sơ đồ polyp mọc trên đại tràng.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đi ngoài thay đổi bất thường', 'Phân dính máu.'],
    section08_Prevention: ['Ăn 25-30g chất xơ mỗi ngày', 'Tránh thức khuya căng thẳng.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Khoai lang & Táo', benefit: 'Giàu chất xơ hòa tan giúp phân xốp.', icon: 'Apple' }],
      habits: ['Tập thói quen đi tiêu cố định vào buổi sáng.']
    },
    anatomicalIllustrations: [{ id: 'colon_2d', title: 'Khung Đại Tràng 2D', caption: 'Hình ảnh giải phẫu khung đại tràng.', type: 'external' }],
    references: [{ title: 'Colon Health & Gastroenterology Atlas', source: 'ACG & NIH', url: 'https://gi.org/' }]
  },

  // ==========================================
  // TUYẾN GIÁP (THYROID) - HỆ NỘI TIẾT
  // ==========================================
  thyroid: {
    id: 'thyroid',
    systemId: 'endocrine',
    systemName: 'Hệ Nội Tiết',
    name: 'Tuyến Giáp',
    nameEn: 'Thyroid Gland',
    latinName: 'Glandula Thyroidea',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Sparkles',
    summary: 'Tuyến nội tiết hình con bướm ở cổ điều hòa tốc độ trao đổi chất, nhịp tim và năng lượng toàn cơ thể.',
    section01_Overview: 'Nằm ở trước cổ ngay dưới sụn giáp, gồm thùy trái và thùy phải nối nhau qua eo tuyến giáp.',
    section02_Structure: {
      overview: 'Gồm các nang tuyến giáp chứa chất keo nhầy:',
      parts: [
        { name: 'Tế bào nang giáp', desc: 'Sử dụng Iod tổng hợp Hormone T3 (Triiodothyronine) và T4 (Thyroxine).' },
        { name: 'Tế bào C (Parafollicular)', desc: 'Tiết Calcitonin giúp hạ Canxi máu.' }
      ]
    },
    section03_Function: {
      main: 'Đốt cháy năng lượng, điều hòa thân nhiệt và phát triển não bộ.',
      details: ['Tăng tốc độ chuyển hóa cơ bản', 'Điều hòa nhịp tim']
    },
    section04_Mechanism: 'Khi T3/T4 giảm, tuyến yên tiết TSH kích thích tuyến giáp bắt lấy Iod sản xuất thêm hormone đưa vào máu.',
    section05_RelatedOrgans: [
      { name: 'Tuyến yên', relationship: 'Chỉ huy tiết hormone TSH điều khiển tuyến giáp.' },
      { name: 'Trái tim', relationship: 'T3/T4 tăng làm tăng nhịp tim.' }
    ],
    section06_Diseases: [
      {
        id: 'hypo_hyper_thyroid',
        organId: 'thyroid',
        organName: 'Tuyến Giáp',
        systemId: 'endocrine',
        systemName: 'Hệ Nội Tiết',
        name: 'Suy Giáp & Cường Giáp (Bướu Cổ)',
        nameEn: 'Hypothyroidism & Hyperthyroidism',
        shortDesc: 'Tuyến giáp tiết quá ít hormone (Suy giáp) hoặc quá nhiều hormone (Cường giáp).',
        howItAffects: 'Gây xáo trộn tốc độ chuyển hóa, làm gầy rộc hoặc béo trệ.',
        affectedStructure: 'Nang tuyến giáp.',
        symptoms: ['Sợ lạnh hoặc sợ nóng', 'Tim đập nhanh gầy rộc (Cường giáp)', 'Mệt mỏi béo trệ (Suy giáp)', 'Cổ phình to (Bướu cổ)'],
        riskFactors: ['Thiếu Iod trong khẩu phần ăn', 'Bệnh tự miễn Graves/Hashimoto'],
        prevention: ['Sử dụng muối Iod hợp lý', 'Khám sức khỏe định kỳ'],
        whenToSeekMedicalAdvice: ['Thấy vùng cổ bị sưng phồng hoặc mắt lồi'],
        comparison: {
          normalTitle: 'TUYẾN GIÁP KÍCH THƯỚC NHO GỌN',
          normalDesc: 'Tiết hormone T3 T4 cân bằng chuẩn.',
          diseasedTitle: 'TUYẾN GIÁP BỊ PHÌ ĐẠI NỔI NHÂN',
          diseasedDesc: 'Tuyến giáp phình to cổ bướu chèn ép.',
          keyDifferences: ['Kích thước chuẩn 15-20g vs Phình to bướu cổ.']
        },
        illustrations: [{ id: 'thyroid_comp', title: 'Bướu Cổ 2D', caption: 'Sơ đồ tuyến giáp bị phình to.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Cổ sưng to bất thường', 'Mệt mỏi hồi hộp gầy rộc.'],
    section08_Prevention: ['Dùng muối Iod vừa đủ', 'Tránh tiếp xúc bức xạ vùng cổ.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Rong biển & Hải sản', benefit: 'Cung cấp Iod tự nhiên cho tuyến giáp.', icon: 'Fish' }],
      habits: ['Giữ tinh thần vui vẻ tránh stress kéo dài.']
    },
    anatomicalIllustrations: [{ id: 'thyroid_2d', title: 'Giải Phẫu Tuyến Giáp 2D', caption: 'Hình bướm tuyến giáp trước cổ.', type: 'external' }],
    references: [{ title: 'Thyroid Health Atlas', source: 'ATA & NIH', url: 'https://www.thyroid.org/' }]
  },

  // ==========================================
  // HỆ CƠ VÂN (SKELETAL MUSCLES) - HỆ CƠ
  // ==========================================
  skeletal_muscles: {
    id: 'skeletal_muscles',
    systemId: 'muscular',
    systemName: 'Hệ Cơ',
    name: 'Hệ Cơ Vân Toàn Thân',
    nameEn: 'Skeletal Muscular System',
    latinName: 'Musculi Sceleti',
    color: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.85)',
    iconName: 'Flame',
    summary: 'Hơn 600 bắp cơ co rút chủ động gắn vào xương giúp cơ thể đi lại, cầm nắm và sinh nhiệt giữ ấm.',
    section01_Overview: 'Cơ vân chiếm 40% trọng lượng cơ thể, nối với xương qua các gân cơ vững chắc.',
    section02_Structure: {
      overview: 'Gồm các bó cơ chứa sợi cơ chứa Actin và Myosin:',
      parts: [
        { name: 'Sợi cơ & Đơn vị co cơ Sarcomere', desc: 'Các tơ cơ trượt lên nhau sinh lực co rút.' },
        { name: 'Gân cơ (Tendon)', desc: 'Mô liên kết dai gắn bắp cơ vào xương.' }
      ]
    },
    section03_Function: {
      main: 'Sinh lực vận động, giữ tư thế và tạo nhiệt lượng.',
      details: ['Co rút chủ động theo ý muốn', 'Duy trì thân nhiệt 37 độ C']
    },
    section04_Mechanism: 'Xung điện thần kinh giải phóng Ca2+ vào tơ cơ, làm tơ cơ Actin trượt vào Myosin rút ngắn độ dài bắp cơ.',
    section05_RelatedOrgans: [
      { name: 'Bộ xương', relationship: 'Tạo đòn bẩy cho cơ kéo vận động.' },
      { name: 'Dây thần kinh', relationship: 'Truyền lệnh co bóp cơ.' }
    ],
    section06_Diseases: [
      {
        id: 'cramp_atrophy',
        organId: 'skeletal_muscles',
        organName: 'Hệ Cơ Vân',
        systemId: 'muscular',
        systemName: 'Hệ Cơ',
        name: 'Chuột Rút & Teo Cơ Do Ít Vận Động',
        nameEn: 'Muscle Cramp & Atrophy',
        shortDesc: 'Cơ co thắt thắt chặt đột ngột gây đau đớn hoặc bị teo nhỏ do thiếu vận động.',
        howItAffects: 'Gây đau nhức mất khả năng di chuyển tạm thời.',
        affectedStructure: 'Bó cơ bắp chân, đùi.',
        symptoms: ['Cơ co cứng nổi cục đau điếng', 'Bắp chân nhỏ đi rõ rệt'],
        riskFactors: ['Mất nước, thiếu Magnesium, Calcium', 'Khởi động không kỹ'],
        prevention: ['Uống đủ nước bù điện giải', 'Khởi động kỹ trước khi tập'],
        whenToSeekMedicalAdvice: ['Chuột rút liên tục hàng ngày không đỡ'],
        comparison: {
          normalTitle: 'BẮP CƠ SẮC CHẮC ĐÀN HỒI',
          normalDesc: 'Bó cơ dầy dặn dồi dào ATP.',
          diseasedTitle: 'BẮP CƠ TEO NHỎ CO CỨNG',
          diseasedDesc: 'Sợi cơ bị teo nhỏ thiếu dưỡng chất.',
          keyDifferences: ['Cơ bắp săn chắc vs Cơ bị nhẽo teo nhỏ.']
        },
        illustrations: [{ id: 'muscle_comp', title: 'Co Cơ Chuột Rút 2D', caption: 'Sơ đồ sợi cơ co thắt quá mức.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau mỏi cơ kéo dài', 'Yếu cơ khi leo cầu thang.'],
    section08_Prevention: ['Khởi động ep dẻo cơ 10 phút', 'Bổ sung Chuối giàu Kali.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Ức gà & Trứng', benefit: 'Cung cấp Protein tái tạo cơ.', icon: 'Egg' }],
      habits: ['Tập kháng lực gym/calisthenics 3 buổi/tuần.']
    },
    anatomicalIllustrations: [{ id: 'muscles_2d', title: 'Sơ Đồ Hệ Cơ Vân 2D', caption: 'Toàn bộ các nhóm cơ vân cơ thể.', type: 'external' }],
    references: [{ title: 'Skeletal Muscle Anatomy Atlas', source: 'ACS & NIH', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // LỚP DA (SKIN LAYERS) - HỆ DA
  // ==========================================
  skin_layers: {
    id: 'skin_layers',
    systemId: 'integumentary',
    systemName: 'Hệ Da',
    name: 'Lớp Da & Thượng Bì',
    nameEn: 'Skin Layers',
    latinName: 'Cutis',
    color: '#fda4af',
    glowColor: 'rgba(253, 164, 175, 0.85)',
    iconName: 'ShieldCheck',
    summary: 'Cơ quan rộng nhất cơ thể diện tích 2m2, hàng rào sinh học chống tia UV, vi khuẩn và điều hòa thân nhiệt.',
    section01_Overview: 'Da gồm 3 lớp chính: Thượng bì (Epidermis), Chân bì (Dermis) and Hạ bì (Hypodermis).',
    section02_Structure: {
      overview: '3 tầng da bảo vệ chuyên biệt:',
      parts: [
        { name: 'Thượng bì (Epidermis)', desc: 'Chứa tế bào sừng Keratin và sắc tố Melanocyte.' },
        { name: 'Chân bì (Dermis)', desc: 'Chứa sợi Collagen, Elastin, mạch máu và đầu dây thần kinh.' },
        { name: 'Hạ bì (Hypodermis)', desc: 'Mô mỡ đệm cách nhiệt chống va đập.' }
      ]
    },
    section03_Function: {
      main: 'Bảo vệ, cảm giác xúc giác và tổng hợp Vitamin D.',
      details: ['Ngăn vi khuẩn xâm nhập', 'Tổng hợp Vitamin D3 từ ánh nắng']
    },
    section04_Mechanism: 'Khi gặp nóng, tuyến mồ hôi tiết nước ra bề mặt da bốc hơi làm mát cơ thể. Khi gặp lạnh, mạch máu chân bì co lại giữ nhiệt.',
    section05_RelatedOrgans: [
      { name: 'Tuyến mồ hôi', relationship: 'Nằm trong lớp chân bì giúp làm mát.' },
      { name: 'Thần kinh xúc giác', relationship: 'Cảm nhận đau, nóng, lạnh.' }
    ],
    section06_Diseases: [
      {
        id: 'acne_dermatitis',
        organId: 'skin_layers',
        organName: 'Lớp Da',
        systemId: 'integumentary',
        systemName: 'Hệ Da',
        name: 'Mụn Trứng Cá & Viêm Da Cơ Địa Học Đường',
        nameEn: 'Acne Vulgaris & Atopic Dermatitis',
        shortDesc: 'Tuyến bã nhờn tăng tiết tắc nghẽn lỗ bít lỗ chân lông tạo mụn viêm sưng.',
        howItAffects: 'Gây đau ngứa tổn thương niêm mạc da.',
        affectedStructure: 'Lỗ chân lông và tuyến bã.',
        symptoms: ['Mụn bọc đỏ đau', 'Da khô nứt nẻ ngứa ngáy', 'Thâm sẹo'],
        riskFactors: ['Thay đổi hormone tuổi dậy thì', 'Thức khuya ăn đồ dầu mỡ'],
        prevention: ['Rửa mặt bằng sữa rửa mặt dịu nhẹ 2 lần/ngày', 'Không thức khuya'],
        whenToSeekMedicalAdvice: ['Mụn viêm mủ lan rộng nhiễm trùng'],
        comparison: {
          normalTitle: 'BỀ MẶT DA SẠCH LÁNG',
          normalDesc: 'Lỗ chân lông thông thoáng tiết dầu vừa đủ.',
          diseasedTitle: 'LỖ CHÂN LÔNG BỊ NGHẼN VIÊM',
          diseasedDesc: 'Bã nhờn kết hợp vi khuẩn C.acnes gây mụn mủ.',
          keyDifferences: ['Da mịn màng vs Da nổi mụn đỏ sưng.']
        },
        illustrations: [{ id: 'skin_comp', title: 'Mụn Viêm 2D', caption: 'Sơ đồ nang lông bị tắc nghẽn.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Da nổi mụn đỏ sưng ngứa', 'Khô nứt nẻ chảy máu.'],
    section08_Prevention: ['Uống đủ 2L nước', 'Bôi kem chống nắng bảo vệ da.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Cam & Cà chua', benefit: 'Vitamin C tổng hợp Collagen.', icon: 'Apple' }],
      habits: ['Giặt vỏ gối thường xuyên, không sờ tay lên mặt.']
    },
    anatomicalIllustrations: [{ id: 'skin_2d', title: 'Cắt Lớp Da 2D', caption: 'Sơ đồ 3 lớp thượng bì, chân bì, hạ bì.', type: 'cross_section' }],
    references: [{ title: 'Dermatology Skin Anatomy Atlas', source: 'AAD & NIH', url: 'https://www.aad.org/' }]
  },

  // ==========================================
  // DÂY THẦN KINH NGOẠI BIÊN (PERIPHERAL NERVES)
  // ==========================================
  peripheral_nerves: {
    id: 'peripheral_nerves',
    systemId: 'nervous',
    systemName: 'Hệ Thần Kinh',
    name: 'Dây Thần Kinh Ngoại Biên',
    nameEn: 'Peripheral Nerves',
    latinName: 'Nervi Peripherici',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Brain',
    summary: 'Mạng lưới hàng triệu sợi dây thần kinh tỏa khắp cơ thể truyền tín hiệu cảm giác và lệnh vận động.',
    section01_Overview: 'Bao gồm 12 đôi dây thần kinh sọ và 31 đôi dây thần kinh tủy sống.',
    section02_Structure: {
      overview: 'Gồm vỏ myelin bao bọc các sợi trục axon:',
      parts: [
        { name: 'Sợi trục Axon', desc: 'Dẫn truyền xung điện thần kinh.' },
        { name: 'Bao Myelin', desc: 'Lớp mỡ cách điện giúp xung thần kinh truyền siêu tốc 120m/s.' }
      ]
    },
    section03_Function: {
      main: 'Truyền tín hiệu cảm giác về trung ương và truyền lệnh co cơ.',
      details: ['Cảm nhận đau, nóng, lạnh, va chạm', 'Điều khiển vận động tinh']
    },
    section04_Mechanism: 'Điện thế hoạt động lan truyền nhảy vọt qua các eo Ranvier trên bao Myelin đến tận cùng thần kinh giải phóng chất dẫn truyền hóa học.',
    section05_RelatedOrgans: [
      { name: 'Tủy sống & Não bộ', relationship: 'Nối vào hệ thần kinh trung ương.' }
    ],
    section06_Diseases: [
      {
        id: 'neuropathy',
        organId: 'peripheral_nerves',
        organName: 'Dây Thần Kinh Ngoại Biên',
        systemId: 'nervous',
        systemName: 'Hệ Thần Kinh',
        name: 'Viêm Dây Thần Kinh Ngoại Biên',
        nameEn: 'Peripheral Neuropathy',
        shortDesc: 'Tổn thương bao Myelin hoặc sợi trục dây thần kinh làm tê bì châm chích tay chân.',
        howItAffects: 'Mất cảm giác hoặc đau rát tay chân như kim châm.',
        affectedStructure: 'Bao Myelin dây thần kinh.',
        symptoms: ['Tê bì đầu ngón tay ngón chân', 'Cảm giác châm chích đau rát'],
        riskFactors: ['Thiếu Vitamin B1, B6, B12', 'Đường huyết cao'],
        prevention: ['Bổ sung Vitamin nhóm B', 'Tránh ngâm tay chân nước đá lạnh'],
        whenToSeekMedicalAdvice: ['Yếu cơ cầm nắm hay rơi đồ vật'],
        comparison: {
          normalTitle: 'BAO MYELIN NGUYÊN VẸN',
          normalDesc: 'Tín hiệu truyền đi cực nhanh mượt mà.',
          diseasedTitle: 'BAO MYELIN BỊ BONG TRÓC',
          diseasedDesc: 'Xung điện bị rò rỉ gây tê châm chích.',
          keyDifferences: ['Truyền tin chuẩn vs Rò rỉ xung điện gây tê.']
        },
        illustrations: [{ id: 'nerve_comp', title: 'Viêm Dây Thần Kinh 2D', caption: 'Sơ đồ bao Myelin bị tổn thương.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Tê ngứa các ngón tay ngón chân.'],
    section08_Prevention: ['Ăn ngũ cốc nguyên hạt giàu Vitamin B.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Trứng & Đậu xị', benefit: 'Dồi dào Vitamin B12 nuôi dưỡng myelin.', icon: 'Egg' }],
      habits: ['Thường xuyên vận động ngón tay ngón chân.']
    },
    anatomicalIllustrations: [{ id: 'nerve_2d', title: 'Dây Thần Kinh 2D', caption: 'Cấu tạo sợi trục và bao Myelin.', type: 'cross_section' }],
    references: [{ title: 'Peripheral Nerve Imaging Atlas', source: 'NIH', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // HỆ TĨNH MẠCH (VEINS)
  // ==========================================
  veins: {
    id: 'veins',
    systemId: 'circulatory',
    systemName: 'Hệ Tuần Hoàn',
    name: 'Hệ Tĩnh Mạch',
    nameEn: 'Veins System',
    latinName: 'Venae',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    iconName: 'Heart',
    summary: 'Hệ thống ống dẫn máu sẫm màu ngèo Oxy từ các mô trở về tim, trang bị các van một chiều chống chảy ngược.',
    section01_Overview: 'Máu tĩnh mạch chứa CO2 và chất thải từ mô đưa về tâm nhĩ phải của tim.',
    section02_Structure: {
      overview: 'Thành mạch mỏng hơn động mạch và có van tĩnh mạch:',
      parts: [
        { name: 'Van tĩnh mạch 1 chiều', desc: 'Cho phép máu chỉ chảy theo hướng về tim, không bị chảy dội ngược.' },
        { name: 'Lớp cơ trơn tĩnh mạch', desc: 'Hỗ trợ ép đẩy máu chảy.' }
      ]
    },
    section03_Function: {
      main: 'Thu gom máu nghèo Oxy từ toàn bộ tế bào đưa về tim.',
      details: ['Dự trữ 65% tổng lượng máu cơ thể', 'Điều hòa nhiệt độ qua da']
    },
    section04_Mechanism: 'Sự co bóp của các cơ vân xung quanh ép vào tĩnh mạch kết hợp đóng mở các van 1 chiều đẩy máu ngược chiều trọng lực về tim.',
    section05_RelatedOrgans: [{ name: 'Trái tim', relationship: 'Điểm đến của toàn bộ hệ tĩnh mạch.' }],
    section06_Diseases: [
      {
        id: 'varicose_veins',
        organId: 'veins',
        organName: 'Hệ Tĩnh Mạch',
        systemId: 'circulatory',
        systemName: 'Hệ Tuần Hoàn',
        name: 'Suy Giãn Tĩnh Mạch Chi Dưới',
        nameEn: 'Varicose Veins',
        shortDesc: 'Van tĩnh mạch bị suy yếu làm máu ứ đọng phình to các đường tĩnh mạch ngoằn ngoèo ở chân.',
        howItAffects: 'Gây nặng chân, sưng phù cổ chân và đau nhức.',
        affectedStructure: 'Van tĩnh mạch 1 chiều.',
        symptoms: ['Tĩnh mạch nổi ngoằn ngoèo màu xanh tím', 'Nặng chân về chiều', 'Sưng phù cổ chân'],
        riskFactors: ['Đứng hoặc ngồi liên tục lâu giờ', 'Béo phì'],
        prevention: ['Tránh đứng yên một chỗ quá lâu', 'Gác cao chân khi nằm'],
        whenToSeekMedicalAdvice: ['Da chân bị xơ cứng loét bầm'],
        comparison: {
          normalTitle: 'VAN ĐÓNG KÍN MÁU CHẢY LÊN',
          normalDesc: 'Van ngăn không cho máu chảy tụt xuống.',
          diseasedTitle: 'VAN HỞ MÁU Ứ ĐỘNG PHÌNH MẠCH',
          diseasedDesc: 'Máu chảy dội ngược gây phình giãn tĩnh mạch.',
          keyDifferences: ['Van đóng khít vs Van bị hở suy yếu.']
        },
        illustrations: [{ id: 'vein_comp', title: 'Suy Giãn Tĩnh Mạch 2D', caption: 'Sơ đồ van tĩnh mạch bị hở.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Chân mỏi nặng về chiều', 'Nổi gân xanh ngoằn ngoèo.'],
    section08_Prevention: ['Tập nhón gót chân thường xuyên.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Cam quýt & Việt quất', benefit: 'Flavonoid làm bền thành tĩnh mạch.', icon: 'Apple' }],
      habits: ['Nằm gác chân cao hơn tim 15 phút mỗi ngày.']
    },
    anatomicalIllustrations: [{ id: 'vein_2d', title: 'Sơ Đồ Tĩnh Mạch 2D', caption: 'Cấu tạo van tĩnh mạch 1 chiều.', type: 'external' }],
    references: [{ title: 'Venous System Atlas', source: 'AVF & NIH', url: 'https://www.heart.org/' }]
  },

  // ==========================================
  // MAO MẠCH (CAPILLARIES)
  // ==========================================
  capillaries: {
    id: 'capillaries',
    systemId: 'circulatory',
    systemName: 'Hệ Tuần Hoàn',
    name: 'Mạng Lưới Mao Mạch',
    nameEn: 'Capillaries Network',
    latinName: 'Vasa Capillaria',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    iconName: 'Heart',
    summary: 'Mạng lưới vi mạch máu siêu nhỏ đường kính chỉ bằng 1/10 sợi tóc, nơi thực sự diễn ra trao đổi chất và khí giữa máu và tế bào.',
    section01_Overview: 'Có tổng chiều dài khoảng 100.000km nối giữa tiểu động mạch và tiểu tĩnh mạch.',
    section02_Structure: {
      overview: 'Thành mao mạch cực mỏng chỉ có 1 lớp tế bào nội mô:',
      parts: [{ name: 'Tế bào nội mô mỏng', desc: 'Cho phép Oxy, Glucose và CO2 khuếch tán qua lại dễ dàng.' }]
    },
    section03_Function: {
      main: 'Trao đổi khí Oxy, chất dinh dưỡng và chất thải với từng tế bào.',
      details: ['Giao Oxy trao CO2 tại mô', 'Giao Glucose nhận chất thải Ure']
    },
    section04_Mechanism: 'Hồng cầu xếp hàng đơn chui qua mao mạch, chênh lệch nồng độ đẩy Oxy và dưỡng chất ra khoảng kẽ tế bào.',
    section05_RelatedOrgans: [{ name: 'Mô & Tế bào', relationship: 'Tiếp xúc trực tiếp từng tế bào.' }],
    section06_Diseases: [
      {
        id: 'capillary_fragility',
        organId: 'capillaries',
        organName: 'Mạng Lưới Mao Mạch',
        systemId: 'circulatory',
        systemName: 'Hệ Tuần Hoàn',
        name: 'Giòn Bẽ Gãy Mao Mạch (Dễ Bầm Tím)',
        nameEn: 'Capillary Fragility',
        shortDesc: 'Thành mao mạch mỏng manh dễ vỡ gây các chấm xuất huyết bầm tím dưới da.',
        howItAffects: 'Gây mảng bầm tím dưới da khi va chạm nhẹ.',
        affectedStructure: 'Thành tế bào nội mô mao mạch.',
        symptoms: ['Chảy máu cam thường xuyên', 'Các vệt bầm tím không rõ nguyên nhân'],
        riskFactors: ['Thiếu Vitamin C', 'Dùng Aspirin lâu dài'],
        prevention: ['Bổ sung Vitamin C va Rutin'],
        whenToSeekMedicalAdvice: ['Bầm tím tự nhiên lan rộng khắp thân'],
        comparison: {
          normalTitle: 'MAO MẠCH DẺO DẠI KÍN MẠCH',
          normalDesc: 'Thành mạch đàn hồi giữ máu chảy an toàn.',
          diseasedTitle: 'MAO MẠCH GIÒN DỄ VỠ',
          diseasedDesc: 'Máu thoát ra ngoài khoảng kẽ gây bầm tím.',
          keyDifferences: ['Thành mạch chắc vs Thành mạch giòn vỡ.']
        },
        illustrations: [{ id: 'cap_comp', title: 'Xuất Huyết Mao Mạch 2D', caption: 'Sơ đồ mao mạch bị vỡ rò máu.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Dễ bị bầm tím dưới da.'],
    section08_Prevention: ['Ăn nhiều rau quả tươi giàu Vitamin C.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Ớt chuông & Bưởi', benefit: 'Vitamin C củng cố thành mao mạch.', icon: 'Apple' }],
      habits: ['Tránh va đập mạnh vung tay chân.']
    },
    anatomicalIllustrations: [{ id: 'cap_2d', title: 'Mao Mạch Vi Mạch 2D', caption: 'Sơ đồ trao đổi chất tại mao mạch.', type: 'microscopic' }],
    references: [{ title: 'Capillary Microcirculation Atlas', source: 'NIH', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // KHOANG MŨI (NASAL CAVITY)
  // ==========================================
  nasal_cavity: {
    id: 'nasal_cavity',
    systemId: 'respiratory',
    systemName: 'Hệ Hô Hấp',
    name: 'Mũi & Khoang Mũi',
    nameEn: 'Nasal Cavity',
    latinName: 'Cavitas Nasi',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    iconName: 'Wind',
    summary: 'Cửa ngõ đầu tiên của đường hô hấp, làm ấm, ẩm và lọc bụi bẩn không khí đồng thời chứa các tế bào khứu giác cảm nhận mùi.',
    section01_Overview: 'Nằm ở trung tâm khuôn mặt, gồm 2 hốc mũi ngăn cách bởi vách ngăn mũi.',
    section02_Structure: {
      overview: 'Gồm lông mũi, các xoăn mũi và niêm mạc khứu giác:',
      parts: [
        { name: 'Xoăn mũi (Conchae)', desc: 'Tăng diện tích tiếp xúc sưởi ấm không khí.' },
        { name: 'Niêm mạc khứu giác', desc: 'Chứa thụ thể nhận biết hàng ngàn mùi vị.' }
      ]
    },
    section03_Function: {
      main: 'Lọc sạch bụi, sưởi ấm không khí và ngửi mùi.',
      details: ['Sưởi ấm khí lên 37 độ C', 'Cảm nhận mùi hương']
    },
    section04_Mechanism: 'Mạch máu chằng chịt tỏa nhiệt sưởi ấm luồng khí hít vào, thảm nhầy cuộn bẫy vi khuẩn quét về phía sau.',
    section05_RelatedOrgans: [{ name: 'Khí quản', relationship: 'Nối tiếp đường khí xuống phổi.' }],
    section06_Diseases: [
      {
        id: 'rhinitis_sinusitis',
        organId: 'nasal_cavity',
        organName: 'Khoang Mũi',
        systemId: 'respiratory',
        systemName: 'Hệ Hô Hấp',
        name: 'Viêm Mũi Dị Ứng & Viêm Xoang',
        nameEn: 'Allergic Rhinitis & Sinusitis',
        shortDesc: 'Niêm mạc mũi xoang bị kích ứng sưng nề tiết dịch khi gặp phấn hoa, bụi mịn.',
        howItAffects: 'Gây nghẹt mũi, hắt hơi liên tục và đau tức trán trán.',
        affectedStructure: 'Niêm mạc khoang mũi xoang.',
        symptoms: ['Hắt hơi liên tục thành tràng', 'Sổ mũi trong hoặc dịch đặc', 'Nghẹt thở bằng mũi'],
        riskFactors: ['Thời tiết thay đổi đột ngột', 'Bụi bẩn khói xe'],
        prevention: ['Rửa mũi bằng nước muối sinh lý', 'Đeo khẩu trang khi ra đường'],
        whenToSeekMedicalAdvice: ['Đau nhức vùng trán má kèm sốt cao'],
        comparison: {
          normalTitle: 'KHOANG MŨI THÔNG THOÁNG',
          normalDesc: 'Niêm mạc hồng hào không phù nề.',
          diseasedTitle: 'NIÊM MẠC MŨI SƯNG NỀ DỊCH ĐỌC',
          diseasedDesc: 'Xoăn mũi phình to bít tắc đường thở.',
          keyDifferences: ['Thở êm nhẹ vs Nghẹt thở hắt hơi liên tục.']
        },
        illustrations: [{ id: 'nasal_comp', title: 'Viêm Mũi Dị Ứng 2D', caption: 'Sơ đồ xoăn mũi bị sưng nề.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Hắt hơi ngứa mũi liên tục.', 'Nghẹt mũi khó thở đêm.'],
    section08_Prevention: ['Đeo khẩu trang vải hoặc N95 ngoài đường.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Gừng & Tỏi', benefit: 'Ấm niêm mạc kháng dị ứng.', icon: 'Sparkles' }],
      habits: ['Rửa xịt mũi bằng nước muối 0.9% hàng ngày.']
    },
    anatomicalIllustrations: [{ id: 'nasal_2d', title: 'Sơ Đồ Khoang Mũi 2D', caption: 'Cấu tạo xoăn mũi và các hốc xoang.', type: 'cross_section' }],
    references: [{ title: 'Nasal Cavity Anatomy Atlas', source: 'AAO-HNS & NIH', url: 'https://www.enthealth.org/' }]
  },

  // ==========================================
  // KHOANG MIỆNG (MOUTH & TEETH)
  // ==========================================
  mouth: {
    id: 'mouth',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Khoang Miệng & Răng',
    nameEn: 'Mouth & Oral Cavity',
    latinName: 'Cavitas Oris',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Cửa ngõ hệ tiêu hóa thực hiện nhai nát thức ăn, tiết nước bọt cắt nhỏ tinh bột và nếm vị.',
    section01_Overview: 'Gồm răng, lưỡi, tuyến nước bọt và niêm mạc má môi.',
    section02_Structure: {
      overview: 'Gồm 32 chiếc răng, lưỡi cơ và các tuyến nước bọt:',
      parts: [
        { name: 'Răng (Teeth)', desc: 'Nhai nghiền cắt nhỏ thức ăn.' },
        { name: 'Lưỡi (Tongue)', desc: 'Đảo trộn thức ăn và chứa chồi vị giác.' },
        { name: 'Tuyến nước bọt', desc: 'Tiết Enzim Amylase tiêu hóa sơ bộ tinh bột.' }
      ]
    },
    section03_Function: {
      main: 'Nhai, nếm vị, bắt đầu tiêu hóa tinh bột và phát âm.',
      details: ['Nghiền nhỏ thức ăn', 'Nhận biết 5 vị cơ bản']
    },
    section04_Mechanism: 'Răng xé nghiền thức ăn, nước bọt bôi trơn và Enzim Amylase thủy phân Tinh bột thành Đường Đôi Maltose.',
    section05_RelatedOrgans: [{ name: 'Thực quản', relationship: 'Nối viên thức ăn xuống dạ dày.' }],
    section06_Diseases: [
      {
        id: 'caries_gingivitis',
        organId: 'mouth',
        organName: 'Khoang Miệng',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Sâu Răng & Viêm Nướu Lợi',
        nameEn: 'Dental Caries & Gingivitis',
        shortDesc: 'Vi khuẩn Streptococcus mutans ăn đường tạo axit phá hủy men răng tạo lỗ sâu.',
        howItAffects: 'Gây đau nhức răng, hôi miệng và rụng răng.',
        affectedStructure: 'Men răng và nướu.',
        symptoms: ['Đau buốt răng khi ăn đồ nóng lạnh', 'Lỗ sâu màu đen trên răng', 'Nướu chảy máu khi đánh răng'],
        riskFactors: ['Ăn nhiều bánh kẹo ngọt', 'Không chải răng sau ăn'],
        prevention: ['Chải răng 2 lần/ngày bằng kem Fluoride', 'Dùng chỉ nha khoa'],
        whenToSeekMedicalAdvice: ['Đau nhức răng dữ dội phát sốt'],
        comparison: {
          normalTitle: 'MEN RĂNG TRẮNG CHẮC KHỎE',
          normalDesc: 'Nướu ôm sát chân răng màu hồng.',
          diseasedTitle: 'LỖ SÂU ĂN SÂU VÀO TỦY',
          diseasedDesc: 'Axit đục thủng men răng gây viêm tủy.',
          keyDifferences: ['Răng nguyên vẹn vs Răng bị thủng lỗ đen.']
        },
        illustrations: [{ id: 'mouth_comp', title: 'Sâu Răng 2D', caption: 'Sơ đồ sâu ăn thủng men răng.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau buốt răng khi ăn ngọt lạnh.'],
    section08_Prevention: ['Hạn chế nước ngọt có ga và bánh kẹo.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Sữa tươi & Phô mai', benefit: 'Cung cấp Canxi gia cố men răng.', icon: 'Egg' }],
      habits: ['Chải răng đúng cách 2 phút mỗi lần.']
    },
    anatomicalIllustrations: [{ id: 'mouth_2d', title: 'Giải Phẫu Răng Miệng 2D', caption: 'Cấu tạo răng gồm men, ngà và tủy.', type: 'cross_section' }],
    references: [{ title: 'Dental & Oral Health Atlas', source: 'ADA & NIH', url: 'https://www.mouthhealthy.org/' }]
  },

  // ==========================================
  // TÚI MẬT (GALLBLADDER)
  // ==========================================
  gallbladder: {
    id: 'gallbladder',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Túi Mật',
    nameEn: 'Gallbladder',
    latinName: 'Vesica Biliaris',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Túi nhỏ hình quả lê nằm dưới gan, cô đặc và dự trữ dịch mật để tống vào ruột nhũ tương hóa mỡ.',
    section01_Overview: 'Dung tích 30-50ml, cô đặc dịch mật gấp 10 lần trước khi xả ra.',
    section02_Structure: {
      overview: 'Thành cơ túi mật đàn hồi nối với ống túi mật:',
      parts: [{ name: 'Lớp cơ túi mật', desc: 'Co bóp tống dịch mật qua ống mật chủ vào tá tràng.' }]
    },
    section03_Function: {
      main: 'Dự trữ, cô đặc và bài tiết dịch mật tiêu hóa chất béo.',
      details: ['Cô đặc muối mật', 'Nhũ tương hóa mỡ thức ăn']
    },
    section04_Mechanism: 'Khi thức ăn béo vào tá tràng kích thích tiết hormone CCK làm túi mật co bóp tống dịch mật tiêu hóa mỡ.',
    section05_RelatedOrgans: [{ name: 'Gan & Tá tràng', relationship: 'Nhận mật từ gan và xả vào tá tràng.' }],
    section06_Diseases: [
      {
        id: 'gallstones',
        organId: 'gallbladder',
        organName: 'Túi Mật',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Sỏi Túi Mật',
        nameEn: 'Gallstones',
        shortDesc: 'Cholesterol hoặc Bilirubin kết tủa thành các viên sỏi cứng trong túi mật.',
        howItAffects: 'Gây đau quặn hạ sườn phải và viêm túi mật.',
        affectedStructure: 'Lòng túi mật và ống dẫn mật.',
        symptoms: ['Đau quặn hạ sườn phải sau bữa ăn béo', 'Sốt, đầy bụng'],
        riskFactors: ['Ăn quá nhiều Cholesterol', 'Béo phì, bỏ bữa'],
        prevention: ['Ăn giảm mỡ động vật', 'Không bỏ bữa sáng'],
        whenToSeekMedicalAdvice: ['Đau quặn dữ dội kèm vàng mắt sốt'],
        comparison: {
          normalTitle: 'DỊCH MẬT TRONG LỎNG',
          normalDesc: 'Túi mật co bóp xả mật trôi chảy.',
          diseasedTitle: 'LÒNG TÚI MẬT ĐẦY SỎI CỨNG',
          diseasedDesc: 'Sỏi cọ xát gây viêm cản trở dòng chảy.',
          keyDifferences: ['Dịch mật lỏng vs Sỏi viên cứng kẹt ống.']
        },
        illustrations: [{ id: 'gall_comp', title: 'Sỏi Túi Mật 2D', caption: 'Sơ đồ sỏi kết tủa trong túi mật.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau nhói hạ sườn phải sau ăn béo.'],
    section08_Prevention: ['Ăn vừa phải đồ mỡ màng.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Dầu Olein Ô-liu', benefit: 'Kích thích xả mật đều đặn không ứ đọng.', icon: 'Salad' }],
      habits: ['Ăn đúng giờ giấc không nhịn ăn kéo dài.']
    },
    anatomicalIllustrations: [{ id: 'gall_2d', title: 'Giải Phẫu Túi Mật 2D', caption: 'Hình ảnh túi mật và hệ ống dẫn mật.', type: 'external' }],
    references: [{ title: 'Gallbladder Health Atlas', source: 'NIH', url: 'https://www.nih.gov/' }]
  },

  // ==========================================
  // CƠ QUAN SINH SẢN (REPRODUCTIVE ORGANS)
  // ==========================================
  reproductive_organs: {
    id: 'reproductive_organs',
    systemId: 'reproductive',
    systemName: 'Hệ Sinh Sản',
    name: 'Cơ Quan Sinh Sản',
    nameEn: 'Reproductive System',
    latinName: 'Organa Genitalia',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.85)',
    iconName: 'Heart',
    summary: 'Hệ thống cơ quan đảm nhiệm chức năng sản xuất giao tử, tiết hormone sinh dục và duy trì nòi giống.',
    section01_Overview: 'Bao gồm tinh hoàn, buồng trứng, tử cung và các tuyến phụ thuộc.',
    section02_Structure: {
      overview: 'Gồm tuyến sinh dục và đường dẫn giao tử:',
      parts: [
        { name: 'Tuyến sinh dục (Buồng trứng / Tinh hoàn)', desc: 'Sản xuất trứng, tinh trùng và Testosterone/Estrogen.' },
        { name: 'Tử cung & Đường dẫn', desc: 'Nơi thụ tinh và nuôi dưỡng thai nhi.' }
      ]
    },
    section03_Function: {
      main: 'Duy trì nòi giống và tiết hormone đặc trưng giới tính.',
      details: ['Tạo giao tử duy trì nòi giống', 'Tiết Estrogen, Progesterone, Testosterone']
    },
    section04_Mechanism: 'Tuyến yên tiết FSH và LH điều khiển buồng trứng/tinh hoàn phát triển giao tử và hormone sinh dục theo chu kỳ.',
    section05_RelatedOrgans: [{ name: 'Tuyến yên', relationship: 'Chỉ huy nội tiết sinh dục.' }],
    section06_Diseases: [
      {
        id: 'reproductive_health',
        organId: 'reproductive_organs',
        organName: 'Cơ Quan Sinh Sản',
        systemId: 'reproductive',
        systemName: 'Hệ Sinh Sản',
        name: 'Rối Lạn Kinh Nguyệt & Viêm Nhiễm Sinh Dục Tuổi Dậy Thì',
        nameEn: 'Menstrual Disorders & Reproductive Infections',
        shortDesc: 'Chu kỳ kinh nguyệt không đều hoặc viêm nhiễm do vệ sinh không đúng cách.',
        howItAffects: 'Gây đau bụng kinh, mệt mỏi và ảnh hưởng sức khỏe sinh sản.',
        affectedStructure: 'Tử cung và niêm mạc sinh dục.',
        symptoms: ['Đau bụng kinh dữ dội', 'Kinh nguyệt thất thường', 'Ngứa ngáy dịch bất thường'],
        riskFactors: ['Thức khuya căng thẳng', 'Vệ sinh kém'],
        prevention: ['Vệ sinh sạch sẻ khô thoáng hàng ngày', 'Giữ ấm bụng'],
        whenToSeekMedicalAdvice: ['Đau bụng dữ dội kèm sốt bẩn'],
        comparison: {
          normalTitle: 'NIÊM MẠC TỬ CUNG KHỎE MẠNH',
          normalDesc: 'Chu kỳ kinh đều đặn 28-30 ngày.',
          diseasedTitle: 'NIÊM MẠC BỊ VIÊM RỐI LOẠN',
          diseasedDesc: 'Kinh nguyệt không đều gây đau thắt.',
          keyDifferences: ['Kinh đều nhẹ nhàng vs Đau bụng rối loạn.']
        },
        illustrations: [{ id: 'repro_comp', title: 'Hệ Sinh Sản 2D', caption: 'Sơ đồ cơ quan sinh sản.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau bụng kinh quá mức.', 'Dịch bất thường ngứa.'],
    section08_Prevention: ['Vệ sinh sạch sẽ, thay đồ lót hàng ngày.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Đậu nành & Hạt ngô', benefit: 'Isoflavone cân bằng hormone.', icon: 'Apple' }],
      habits: ['Ngủ đủ giấc giữ tinh thần vui vẻ.']
    },
    anatomicalIllustrations: [{ id: 'repro_2d', title: 'Sơ Đồ Hệ Sinh Sản 2D', caption: 'Giải phẫu cơ quan sinh sản.', type: 'external' }],
    references: [{ title: 'Reproductive Health Atlas', source: 'WHO & NIH', url: 'https://www.who.int/' }]
  },

  // ==========================================
  // ĐÔI TAI (EARS) - HỆ GIÁC QUAN
  // ==========================================
  ears: {
    id: 'ears',
    systemId: 'sensory',
    systemName: 'Hệ Giác Quan',
    name: 'Đôi Tai & Thính Giác',
    nameEn: 'Ears & Hearing System',
    latinName: 'Aures',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.85)',
    iconName: 'Eye',
    summary: 'Cơ quan thu nhận sóng âm thanh giúp giao tiếp và giữ thăng bằng cơ thể trong không gian 3 chiều.',
    section01_Overview: 'Gồm Tai ngoài, Tai giữa và Tai trong (Ốc tai & Ống bán thân).',
    section02_Structure: {
      overview: '3 phần chuyển đổi sóng âm thành xung điện:',
      parts: [
        { name: 'Màng nhĩ & Chuỗi xương con', desc: 'Khuếch đại độ rung sóng âm.' },
        { name: 'Ốc tai (Cochlea)', desc: 'Chứa tế bào lông cảm nhận tần số âm thanh.' },
        { name: 'Ống bán thân thăng bằng', desc: 'Duy trì tư thế thăng bằng cơ thể.' }
      ]
    },
    section03_Function: {
      main: 'Nghe âm thanh và giữ thăng bằng cho cơ thể.',
      details: ['Phân biệt tần số trầm bổng', 'Cảm nhận gia tốc xoay người']
    },
    section04_Mechanism: 'Sóng âm làm rung màng nhĩ, qua chuỗi xương con truyền vào dịch ốc tai làm chuyên động các tế bào lông phát xung điện về não.',
    section05_RelatedOrgans: [{ name: 'Vỏ não thùy thái dương', relationship: 'Giải mã âm thanh tiếng nói.' }],
    section06_Diseases: [
      {
        id: 'otitis_noise_loss',
        organId: 'ears',
        organName: 'Đôi Tai',
        systemId: 'sensory',
        systemName: 'Hệ Giác Quan',
        name: 'Viêm Tai Giữa & Suy Giảm Thính Lực Do Tai Nghe',
        nameEn: 'Otitis Media & Noise-Induced Hearing Loss',
        shortDesc: 'Tế bào lông ốc tai bị tổn thương chết vĩnh viễn do nghe tai nghe quá to lâu giờ.',
        howItAffects: 'Gây ù tai, nghe kém và điếc sớm.',
        affectedStructure: 'Tế bào lông ốc tai.',
        symptoms: ['Ù tai kêu tiếng ve ve', 'Nghe không rõ lời nói', 'Đau nhức tai chảy dịch'],
        riskFactors: ['Đeo tai nghe volume > 60% quá 1 tiếng', 'Ngoáy tai bằng vật cứng'],
        prevention: ['Quy tắc 60/60 (Âm lượng < 60%, nghe < 60 phút)', 'Tránh ngoáy tai bằng tăm bông cứng'],
        whenToSeekMedicalAdvice: ['Chảy mủ tai hoặc điếc đột ngột'],
        comparison: {
          normalTitle: 'TẾ BÀO LÔNG ỐC TAI DỰNG ĐỨNG',
          normalDesc: 'Cảm nhận âm thanh tinh xảo.',
          diseasedTitle: 'TẾ BÀO LÔNG BỊ GÃY RỤP',
          diseasedDesc: 'Tế bào lông gãy chết không thể phục hồi.',
          keyDifferences: ['Thính giác tinh nhạy vs Ù tai điếc nặng.']
        },
        illustrations: [{ id: 'ear_comp', title: 'Tổn Thương Ốc Tai 2D', caption: 'Sơ đồ tế bào lông tai bị gãy.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Ù tai Ve ve trong tai.', 'Nghe hỏi lại nhiều lần.'],
    section08_Prevention: ['Không bật tai nghe quá to.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Chuối & Bơ', benefit: 'Magnesium bảo vệ tế bào thần kinh thính giác.', icon: 'Apple' }],
      habits: ['Tháo tai nghe nghỉ ngơi 10 phút sau mỗi 45 phút.']
    },
    anatomicalIllustrations: [{ id: 'ear_2d', title: 'Cấu Tạo Đôi Tai 2D', caption: 'Sơ đồ cắt ngang tai ngoài, giữa, trong.', type: 'cross_section' }],
    references: [{ title: 'Ear & Hearing Anatomy Atlas', source: 'NIDCD & NIH', url: 'https://www.nidcd.nih.gov/' }]
  },

  // ==========================================
  // TUYẾN YÊN (PITUITARY GLAND)
  // ==========================================
  pituitary: {
    id: 'pituitary',
    systemId: 'endocrine',
    systemName: 'Hệ Nội Tiết',
    name: 'Tuyến Yên (Master Gland)',
    nameEn: 'Pituitary Gland',
    latinName: 'Hypophysis',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Sparkles',
    summary: 'Tuyến nội tiết nhạc trưởng chỉ kích thước bằng hạt đậu nằm ở đáy não, tiết ra hormone chỉ huy toàn bộ các tuyến khác.',
    section01_Overview: 'Nằm trong hố yên của xương bướm ở đáy não, nặng chỉ khoảng 0.5 gram.',
    section02_Structure: {
      overview: 'Gồm 2 thùy chính với chức năng tiết hormone riêng biệt:',
      parts: [
        { name: 'Thùy trước (Adenohypophysis)', desc: 'Tiết GH (tăng trưởng), TSH (kích giáp), ACTH (kích thượng thận), FSH/LH.' },
        { name: 'Thùy sau (Neurohypophysis)', desc: 'Dự trữ và tiết Oxytocin (gắn kết tình cảm) và Vasopressin/ADH (chống bài niệu).' }
      ]
    },
    section03_Function: {
      main: 'Điều hòa sự phát triển chiều cao, chuyển hóa, sinh sản và đáp ứng stress.',
      details: ['Kích thích tăng trưởng xương cơ', 'Điều hòa hoạt động tuyến giáp & thượng thận']
    },
    section04_Mechanism: 'Vùng dưới đồi (Hypothalamus) tiết hormone giải phóng kích thích tuyến yên sản xuất hormone đi khắp cơ thể theo đường máu.',
    section05_RelatedOrgans: [{ name: 'Vùng dưới đồi & Tuyến giáp', relationship: 'Tạo chuỗi phản hồi nội tiết duy trì cân bằng nội môi.' }],
    section06_Diseases: [
      {
        id: 'pituitary_adenoma',
        organId: 'pituitary',
        organName: 'Tuyến Yên',
        systemId: 'endocrine',
        systemName: 'Hệ Nội Tiết',
        name: 'U Tuyến Yên & Rối Loạn Hormone Tăng Trưởng',
        nameEn: 'Pituitary Adenoma & Growth Hormone Disorders',
        shortDesc: 'Khối u lành tính tuyến yên làm tiết thừa hoặc thiếu hormone tăng trưởng GH.',
        howItAffects: 'Gây bệnh khổng lồ (Gigantism) hoặc bệnh đầu chi (Acromegaly), giảm thị lực.',
        affectedStructure: 'Thùy trước tuyến yên.',
        symptoms: ['Bàn tay bàn chân phình to bất thường', 'Mắt mờ nhức đầu', 'Mệt mỏi rối loạn kinh nguyệt'],
        riskFactors: ['Đột biến di truyền'],
        prevention: ['Khám sức khỏe định kỳ phát hiện sớm u nội tiết'],
        whenToSeekMedicalAdvice: ['Bàn tay chân to nhanh kèm mờ mắt'],
        comparison: {
          normalTitle: 'TUYẾN YÊN KÍCH THƯỚC HẠT ĐẬU',
          normalDesc: 'Tiết hormone nhịp nhàng chuẩn xác.',
          diseasedTitle: 'U TUYẾN YÊN CHÈN ÉP DÂY THỊ GIÁC',
          diseasedDesc: 'Khối u phình to tiết rối loạn hormone.',
          keyDifferences: ['Hormone cân bằng vs Khối u chèn ép thần kinh thị giác.']
        },
        illustrations: [{ id: 'pitu_comp', title: 'U Tuyến Yên 2D', caption: 'Sơ đồ khối u tuyến yên chèn ép hố yên.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Thị lực suy giảm bán phần.', 'Đầu ngón tay chân sưng to.'],
    section08_Prevention: ['Giữ lối sống lành mạnh, tránh căng thẳng kéo dài.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Hạt óc chó & Bơ', benefit: 'Chất béo Omega-3 nuôi dưỡng tuyến nội tiết não.', icon: 'Nut' }],
      habits: ['Ngủ trước 23h để tuyến yên tiết hormone GH tối đa.']
    },
    anatomicalIllustrations: [{ id: 'pitu_2d', title: 'Tuyến Yên Đáy Não 2D', caption: 'Cấu tạo thùy trước và thùy sau tuyến yên.', type: 'microscopic' }],
    references: [{ title: 'Pituitary Gland Anatomy', source: 'Endocrine Society & NIH', url: 'https://www.endocrine.org/' }]
  },

  // ==========================================
  // TUYẾN THƯỢNG THẬN (ADRENAL GLANDS)
  // ==========================================
  adrenal_glands: {
    id: 'adrenal_glands',
    systemId: 'endocrine',
    systemName: 'Hệ Nội Tiết',
    name: 'Tuyến Thượng Thận',
    nameEn: 'Adrenal Glands',
    latinName: 'Glandulae Suprarenales',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    iconName: 'Sparkles',
    summary: 'Hai tuyến nhỏ hình mũ nằm úp trên đỉnh hai quả thận, sản xuất hormone chống stress Adrenaline và Cortisol.',
    section01_Overview: 'Nặng khoảng 4-5 gram mỗi bên, gồm vỏ thượng thận và tủy thượng thận.',
    section02_Structure: {
      overview: 'Cấu tạo 2 phần sinh lý khác biệt hoàn toàn:',
      parts: [
        { name: 'Vỏ thượng thận (Adrenal Cortex)', desc: 'Tiết Cortisol (chống viêm, chuyển hóa) và Aldosterone (giữ muối nước).' },
        { name: 'Tủy thượng thận (Adrenal Medulla)', desc: 'Tiết Adrenaline & Noradrenaline phục vụ phản ứng Chiến-hay-Biến (Fight-or-Flight).' }
      ]
    },
    section03_Function: {
      main: 'Huy động năng lượng tức thì khi gặp nguy hiểm và cân bằng huyết áp.',
      details: ['Tăng nhịp tim khi căng thẳng', 'Chống viêm và điều hòa đường huyết']
    },
    section04_Mechanism: 'Khi gặp mối đe dọa, hệ thần kinh giao cảm kích thích tủy thượng thận bắn Adrenaline vào máu làm tim đập nhanh, giãn phế quản.',
    section05_RelatedOrgans: [{ name: 'Đôi thận & Tim', relationship: 'Điều hòa huyết áp và lượng máu đến thận.' }],
    section06_Diseases: [
      {
        id: 'adrenal_fatigue_cushing',
        organId: 'adrenal_glands',
        organName: 'Tuyến Thượng Thận',
        systemId: 'endocrine',
        systemName: 'Hệ Nội Tiết',
        name: 'Hội Chứng Cushing & Suy Tuyến Thượng Thận',
        nameEn: 'Cushing Syndrome & Adrenal Insufficiency',
        shortDesc: 'Rối loạn tiết Cortisol do lạm dụng thuốc Corticoid hoặc stress kéo dài.',
        howItAffects: 'Gây mặt tròn như mặt trăng, tích mỡ gáy, kiệt sức suy giảm miễn dịch.',
        affectedStructure: 'Vỏ thượng thận.',
        symptoms: ['Mặt tròn đỏ tích mỡ gáy', 'Tăng huyết áp', 'Kiệt sức thèm ăn mặn'],
        riskFactors: ['Tự ý uống thuốc khớp thuốc đông y có corticoid', 'Stress kéo dài'],
        prevention: ['Không tự mua thuốc giảm đau chống viêm uống', 'Nghỉ ngơi giảm áp lực'],
        whenToSeekMedicalAdvice: ['Tụt huyết áp kiệt sức cấp tính'],
        comparison: {
          normalTitle: 'TUYẾN THƯỢNG THẬN TIẾT CORTISOL CHUẨN',
          normalDesc: 'Cortisol cao vào sáng sớm, giảm dần về đêm.',
          diseasedTitle: 'CORTISOL DƯ THỪA TÍCH MỠ',
          diseasedDesc: 'Lượng Cortisol dư thừa làm teo cơ tích mỡ.',
          keyDifferences: ['Nhịp sinh học chuẩn vs Dư thừa Cortisol độc hại.']
        },
        illustrations: [{ id: 'adrenal_comp', title: 'Hội Chứng Cushing 2D', caption: 'Sơ đồ vỏ thượng thận tăng tiết Cortisol.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Tích mỡ vai gáy mặt tròn.', 'Huyết áp thất thường.'],
    section08_Prevention: ['Tránh thức khuya và dùng thuốc giảm đau bừa bãi.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Trà hoa cúc & Bơ', benefit: 'Hạ hormone stress Cortisol.', icon: 'Sparkles' }],
      habits: ['Tập thiền hít thở sâu 15 phút mỗi ngày.']
    },
    anatomicalIllustrations: [{ id: 'adrenal_2d', title: 'Giải Phẫu Thượng Thận 2D', caption: 'Hình ảnh tuyến thượng thận nằm trên quả thận.', type: 'external' }],
    references: [{ title: 'Adrenal Glands Atlas', source: 'NIH & Endocrine Society', url: 'https://www.endocrine.org/' }]
  },

  // ==========================================
  // PHẾ NANG (ALVEOLI)
  // ==========================================
  alveoli: {
    id: 'alveoli',
    systemId: 'respiratory',
    systemName: 'Hệ Hô Hấp',
    name: 'Mạng Lưới Phế Nang',
    nameEn: 'Alveoli Network',
    latinName: 'Alveoli Pulmonis',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    iconName: 'Wind',
    summary: 'Hơn 500 triệu túi khí siêu nhỏ đỉnh tận cùng phế quản, nơi thực sự diễn ra trao đổi khí Oxy và CO2 với máu.',
    section01_Overview: 'Tổng diện tích bề mặt trao đổi khí của phế nang rộng tới 70-100m² (bằng một sân tennis).',
    section02_Structure: {
      overview: 'Thành phế nang mỏng chỉ 1 lớp tế bào bao bọc bởi mạng mao mạch chằng chịt:',
      parts: [
        { name: 'Phế bào II (Type II)', desc: 'Tiết chất Surfactant chống xẹp phế nang.' },
        { name: 'Màng hô hấp (Respiratory Membrane)', desc: 'Cực mỏng (0.5 micromet) giúp Oxy khuếch tán tức thì.' }
      ]
    },
    section03_Function: {
      main: 'Trao đổi khí Oxy từ không khí vào máu và đẩy CO2 từ máu ra ngoài.',
      details: ['Khuếch tán Oxy siêu tốc', 'Duy trì sức căng bề mặt phổi']
    },
    section04_Mechanism: 'Chênh lệch phân áp Oxy giữa phế nang và máu đẩy Oxy chui qua màng hô hấp gắn vào Hemoglobin hồng cầu.',
    section05_RelatedOrgans: [{ name: 'Mao mạch phổi', relationship: 'Tiếp xúc trực tiếp trao đổi khí.' }],
    section06_Diseases: [
      {
        id: 'emphysema_pneumonia',
        organId: 'alveoli',
        organName: 'Phế Nang',
        systemId: 'respiratory',
        systemName: 'Hệ Hô Hấp',
        name: 'Khí Phế Thũng & Viêm Phế Nang Đầy Mủ',
        nameEn: 'Emphysema & Alveolar Pneumonia',
        shortDesc: 'Thành phế nang bị phá hủy vỡ vụn do khói thuốc lá hoặc bít tắc dịch mủ do vi trùng.',
        howItAffects: 'Gây thiếu Oxy trầm trọng, thở khò khè gắng sức.',
        affectedStructure: 'Thành phế nang.',
        symptoms: ['Khó thở dữ dội khi vận động', 'Ho đờm xanh vàng', 'Sốt cao rên ngực'],
        riskFactors: ['Hút thuốc lá, hít khói thuốc thụ động', 'Bụi mịn PM2.5'],
        prevention: ['Tuyệt đối không hút thuốc', 'Tiêm vắc-xin Phế cầu khuẩn'],
        whenToSeekMedicalAdvice: ['Tím tái môi ngón tay thở gấp'],
        comparison: {
          normalTitle: 'PHẾ NANG ĐÀN HỒI NGUYÊN VẸN',
          normalDesc: 'Túi khí căng mọng trao đổi khí tối đa.',
          diseasedTitle: 'PHẾ NANG BỊ VỠ RÁCH PHÁ HỦY',
          diseasedDesc: 'Thành phế nang thủng mất diện tích trao đổi Oxy.',
          keyDifferences: ['Trao đổi Oxy dồi dào vs Thiếu Oxy nghẹt thở.']
        },
        illustrations: [{ id: 'alveoli_comp', title: 'Khí Phế Thũng 2D', caption: 'Sơ đồ vách phế nang bị rách vỡ.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Khó thở hụt hơi khi leo cầu thang.', 'Thở khò khè.'],
    section08_Prevention: ['Tránh xa khói thuốc lá và khói xe bụi mịn.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Táo & Cà chua', benefit: 'Antioxidant bảo vệ màng phế nang.', icon: 'Apple' }],
      habits: ['Thực hành bài tập hít thở cơ hoành bụng sâu.']
    },
    anatomicalIllustrations: [{ id: 'alveoli_2d', title: 'Cấu Tạo Phế Nang 2D', caption: 'Sơ đồ vi phế nang và màng trao đổi khí.', type: 'microscopic' }],
    references: [{ title: 'Alveolar Physiology Atlas', source: 'ATS & NIH', url: 'https://www.thoracic.org/' }]
  },

  // ==========================================
  // RUỘT THỪA (APPENDIX)
  // ==========================================
  appendix: {
    id: 'appendix',
    systemId: 'digestive',
    systemName: 'Hệ Tiêu Hóa',
    name: 'Ruột Thừa (Appendix)',
    nameEn: 'Vermiform Appendix',
    latinName: 'Appendix Vermiformis',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    iconName: 'Utensils',
    summary: 'Túi nhỏ hình con giun dài 6-9cm đính vào manh tràng ở hố chậu phải, nơi kho lưu trữ lợi khuẩn ruột.',
    section01_Overview: 'Nằm ở hố chậu phải, chứa nhiều mô bạch huyết hỗ trợ miễn dịch ruột.',
    section02_Structure: {
      overview: 'Ống ruột tịt nhỏ hẹp có lớp bạch huyết dày đặc:',
      parts: [
        { name: 'Nang bạch huyết ruột thừa', desc: 'Sản xuất kháng thể IgA.' },
        { name: 'Lòng ruột thừa hẹp', desc: 'Nơi dự trữ hệ vi sinh lợi khuẩn.' }
      ]
    },
    section03_Function: {
      main: 'Kho dự trữ lợi khuẩn khởi động lại hệ vi sinh sau khi tiêu chảy.',
      details: ['Bảo vệ miễn dịch đường ruột', 'Dự trữ vi khuẩn có lợi']
    },
    section04_Mechanism: 'Khi bị tiêu chảy cấp quét sạch vi khuẩn ruột, ruột thừa giải phóng lợi khuẩn tái tạo hệ tiêu hóa.',
    section05_RelatedOrgans: [{ name: 'Manh tràng & Ruột già', relationship: 'Nối trực tiếp vào đầu ruột già.' }],
    section06_Diseases: [
      {
        id: 'appendicitis',
        organId: 'appendix',
        organName: 'Ruột Thừa',
        systemId: 'digestive',
        systemName: 'Hệ Tiêu Hóa',
        name: 'Viêm Ruột Thừa Cấp Tính',
        nameEn: 'Acute Appendicitis',
        shortDesc: 'Sỏi phân hoặc phì đại mô bạch huyết bít tắc lòng ruột thừa gây nhiễm trùng sưng mủ.',
        howItAffects: 'Gây đau quặn nhói hố chậu phải, nguy cơ vỡ ruột thừa gây viêm màng bụng cấp.',
        affectedStructure: 'Thành ruột thừa.',
        symptoms: ['Đau âm ỉ quanh rốn chuyển sang hố chậu phải', 'Sốt nhẹ, buồn nôn, chán ăn'],
        riskFactors: ['Sỏi phân bít tắc lòng ruột thừa'],
        prevention: ['Ăn nhiều chất xơ tránh sỏi phân'],
        whenToSeekMedicalAdvice: ['Đau nhói dữ dội hố chậu phải cần mổ cấp cứu khẩn'],
        comparison: {
          normalTitle: 'RUỘT THỪA NHỎ HỒNG HÀO',
          normalDesc: 'Lòng ruột thông thoáng không tắc.',
          diseasedTitle: 'RUỘT THỪA SƯNG MỦ CĂNG TO',
          diseasedDesc: 'Vi khuẩn nhân lên gây căng mủ dọa vỡ.',
          keyDifferences: ['Lòng ruột thông vs Bít tắc sưng mủ dọa vỡ.']
        },
        illustrations: [{ id: 'app_comp', title: 'Viêm Ruột Thừa 2D', caption: 'Sơ đồ ruột thừa sưng mủ bít tắc.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau nhói hố chậu phải tăng lên khi ho hay bước đi.'],
    section08_Prevention: ['Ăn nhiều rau xanh hoa quả bổ sung xơ.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Yến mạch & Bột mì nguyên cám', benefit: 'Ngăn ngừa sỏi phân tắc ruột thừa.', icon: 'Wheat' }],
      habits: ['Khám ngay khi có triệu chứng đau bụng hố chậu phải.']
    },
    anatomicalIllustrations: [{ id: 'app_2d', title: 'Giải Phẫu Ruột Thừa 2D', caption: 'Vị trí ruột thừa đính vào manh tràng.', type: 'cross_section' }],
    references: [{ title: 'Appendicitis Diagnosis & Surgery', source: 'ACS & NIH', url: 'https://www.facs.org/' }]
  },

  // ==========================================
  // HẠCH BẠCH HUYẾT (LYMPH NODES)
  // ==========================================
  lymph_nodes: {
    id: 'lymph_nodes',
    systemId: 'lymphatic',
    systemName: 'Hệ Bạch Huyết',
    name: 'Mạng Lưới Hạch Bạch Huyết',
    nameEn: 'Lymph Nodes Network',
    latinName: 'Nodi Lymphoidei',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    iconName: 'Shield',
    summary: 'Hơn 600 hạt nhỏ tập trung ở cổ, nách, bẹn đóng vai trò đồn bốt lọc vi trùng và huấn luyện tế bào bạch cầu.',
    section01_Overview: 'Kích thước từ vài milimet đến 1-2cm, chứa đầy tế bào Lympho T và B.',
    section02_Structure: {
      overview: 'Gồm vỏ xơ, vùng vỏ và vùng tủy chứa tế bào miễn dịch:',
      parts: [
        { name: 'Xoang bạch huyết', desc: 'Dịch bạch huyết chảy qua để tế bào đại thực bào dọn vi khuẩn.' },
        { name: 'Trung tâm sinh sản Lympho B', desc: 'Sản xuất kháng thể chống lại mầm bệnh.' }
      ]
    },
    section03_Function: {
      main: 'Lọc sạch dịch bạch huyết, bẫy vi sinh vật và kích hoạt phản ứng miễn dịch.',
      details: ['Tiêu diệt vi khuẩn vi-rút', 'Sản xuất kháng thể đặc hiệu']
    },
    section04_Mechanism: 'Khi có vi trùng xâm nhập mô, dịch bạch huyết dẫn vi trùng về hạch, hạch sưng to sản xuất bạch cầu tiêu diệt.',
    section05_RelatedOrgans: [{ name: 'Lá lách & Mạch bạch huyết', relationship: 'Tạo thành mạng lưới phòng ngự tuần hoàn.' }],
    section06_Diseases: [
      {
        id: 'lymphadenitis_lymphoma',
        organId: 'lymph_nodes',
        organName: 'Hạch Bạch Huyết',
        systemId: 'lymphatic',
        systemName: 'Hệ Bạch Huyết',
        name: 'Viêm Hạch Nổi Hạch & Ung Thư Lympho',
        nameEn: 'Lymphadenitis & Lymphoma',
        shortDesc: 'Hạch sưng đau do phản ứng viêm nhiễm hoặc đột biến tế bào Lympho ác tính.',
        howItAffects: 'Gây nổi cục sờ thấy ở cổ, nách, bẹn kèm sốt sút cân.',
        affectedStructure: 'Nhu mô hạch bạch huyết.',
        symptoms: ['Hạch cổ nách sưng to đau hoặc không đau', 'Sốt về chiều', 'Đổ mồ hôi đêm'],
        riskFactors: ['Nhiễm trùng vi khuẩn vi-rút', 'Suy giảm miễn dịch'],
        prevention: ['Giữ vệ sinh răng miệng vòm họng', 'Tăng cường sức đề kháng'],
        whenToSeekMedicalAdvice: ['Hạch to > 2cm cứng không đau tồn tại > 3 tuần'],
        comparison: {
          normalTitle: 'HẠCH MỀM KÍCH THƯỚC < 1CM',
          normalDesc: 'Lọc dịch bạch huyết êm ái.',
          diseasedTitle: 'HẠCH SƯNG TO DÍNH CHẶT MÔ',
          diseasedDesc: 'Tế bào bạch cầu vi trùng nhân lên gây sưng to.',
          keyDifferences: ['Hạch nhỏ mềm vs Hạch sưng to cứng dính.']
        },
        illustrations: [{ id: 'node_comp', title: 'Hạch Viêm Sưng 2D', caption: 'Sơ đồ hạch bạch huyết sưng phồng.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Nổi cục sờ thấy ở cổ nách bẹn.'],
    section08_Prevention: ['Ăn uống đầy đủ dưỡng chất tăng đề kháng.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Nấm Lĩnh Chi & Tỏi', benefit: 'Kích thích Lympho T phát triển.', icon: 'Sparkles' }],
      habits: ['Tập thể dục massage kích thích lưu thông bạch huyết.']
    },
    anatomicalIllustrations: [{ id: 'node_2d', title: 'Sơ Đồ Hạch Bạch Huyết 2D', caption: 'Cấu tạo lõi hạch và mạch vào ra.', type: 'cross_section' }],
    references: [{ title: 'Lymphatic System Atlas', source: 'NIH & NCI', url: 'https://www.cancer.gov/' }]
  },

  // ==========================================
  // NIỆU QUẢN (URETERS)
  // ==========================================
  ureters: {
    id: 'ureters',
    systemId: 'urinary',
    systemName: 'Hệ Tiết Niệu',
    name: 'Ống Niệu Quản',
    nameEn: 'Ureters',
    latinName: 'Ureteres',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    iconName: 'Activity',
    summary: 'Hai ống cơ dài 25-30cm nối bể thận xuống bàng quang, co bóp đẩy từng giọt nước tiểu đi xuống.',
    section01_Overview: 'Nằm sau phúc mạc, có 3 điểm hẹp sinh lý dễ kẹt sỏi thận.',
    section02_Structure: {
      overview: 'Thành niệu quản gồm 3 lớp cơ trơn co bóp nhu động:',
      parts: [
        { name: 'Lớp cơ trơn nhu động', desc: 'Co bóp 2-3 lần/phút đẩy nước tiểu.' },
        { name: 'Van niệu quản - bàng quang', desc: 'Ngăn nước tiểu chảy ngược lên thận.' }
      ]
    },
    section03_Function: {
      main: 'Vận chuyển nước tiểu từ thận xuống bàng quang an toàn.',
      details: ['Đẩy nước tiểu ngược chiều trọng lực khi nằm', 'Chống dội ngược nước tiểu']
    },
    section04_Mechanism: 'Sóng co bóp nhu động cơ trơn niệu quản đẩy nước tiểu di chuyển từng đợt xuống bàng quang.',
    section05_RelatedOrgans: [{ name: 'Thận & Bàng quang', relationship: 'Cầu nối giữa 2 cơ quan tiết niệu.' }],
    section06_Diseases: [
      {
        id: 'ureteral_stone',
        organId: 'ureters',
        organName: 'Niệu Quản',
        systemId: 'urinary',
        systemName: 'Hệ Tiết Niệu',
        name: 'Sỏi Niệu Quản & Cơn Đau Quặn Thận',
        nameEn: 'Ureteral Stone & Renal Colic',
        shortDesc: 'Sỏi từ thận rơi xuống cọ xát kẹt lại ở chỗ hẹp niệu quản gây tắc nghẽn giãn thận.',
        howItAffects: 'Gây cơn đau quặn thận dữ dội vật vã, đái ra máu.',
        affectedStructure: 'Lòng ống niệu quản.',
        symptoms: ['Đau quặn nhói từ hông lưng lan xuống bẹn', 'Đái buốt đái ra máu', 'Buồn nôn nôn mửa'],
        riskFactors: ['Uống quá ít nước', 'Ăn nhiều muối mặn'],
        prevention: ['Uống đủ 2-2.5 lít nước/ngày'],
        whenToSeekMedicalAdvice: ['Đau quặn lưng dữ dội kèm đái máu sốt'],
        comparison: {
          normalTitle: 'LÒNG NIỆU QUẢN THÔNG THOÁNG',
          normalDesc: 'Nước tiểu chảy xuống dễ dàng.',
          diseasedTitle: 'SỎI KẸT GÂY TẮC NGHẼN GIÃN THẬN',
          diseasedDesc: 'Sỏi cọ xát niêm mạc gây ứ nước thận.',
          keyDifferences: ['Ống thông suôn sẻ vs Sỏi kẹt gây đau quặn.']
        },
        illustrations: [{ id: 'ureter_comp', title: 'Sỏi Niệu Quản 2D', caption: 'Sơ đồ sỏi kẹt tại vị trí hẹp niệu quản.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau nhói thắt lưng lan xuống bẹn.'],
    section08_Prevention: ['Uống nước đều đặn suốt cả ngày.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Nước chanh tươi', benefit: 'Citrate ngăn hình thành sỏi canxi.', icon: 'Apple' }],
      habits: ['Vận động nhảy dây giúp sỏi nhỏ rơi ra ngoài.']
    },
    anatomicalIllustrations: [{ id: 'ureter_2d', title: 'Giải Phẫu Niệu Quản 2D', caption: 'Đường đi của 2 ống niệu quản xuống bàng quang.', type: 'external' }],
    references: [{ title: 'Urology Health Atlas', source: 'AUA & NIH', url: 'https://www.urologyhealth.org/' }]
  },

  // ==========================================
  // HỘP SỌ (SKULL BONES)
  // ==========================================
  skull: {
    id: 'skull',
    systemId: 'skeletal',
    systemName: 'Hệ Xương',
    name: 'Hộp Sọ & Khung Xương Mặt',
    nameEn: 'Skull & Facial Bones',
    latinName: 'Cranium',
    color: '#f8fafc',
    glowColor: 'rgba(248, 250, 252, 0.85)',
    iconName: 'Layers',
    summary: 'Cấu trúc 22 xương gắn kết bằng khớp răng cưa kiên cố, tạo vòm bảo vệ bộ não và hốc mắt mũi miệng.',
    section01_Overview: 'Gồm 8 xương sọ chỏm bảo vệ não và 14 xương mặt.',
    section02_Structure: {
      overview: 'Gồm xương trán, đỉnh, thái dương, chẩm và xương hàm:',
      parts: [
        { name: 'Khớp khớp răng cưa (Sutures)', desc: 'Gắn chặt các mảnh xương sọ không di chuyển.' },
        { name: 'Xương hàm dưới (Mandible)', desc: 'Xương duy nhất cử động được để nhai nói.' }
      ]
    },
    section03_Function: {
      main: 'Bảo vệ bộ não khỏi chấn thương ngoại lực và nâng đỡ khuôn mặt.',
      details: ['Che chở mắt, tai, mũi', 'Chịu lực tác động bên ngoài']
    },
    section04_Mechanism: 'Cấu trúc vòm cong giúp phân tán lực va đập giảm chấn chấn thương mô não bên trong.',
    section05_RelatedOrgans: [{ name: 'Bộ não & Các giác quan', relationship: 'Nằm trọn trong lòng hộp sọ.' }],
    section06_Diseases: [
      {
        id: 'skull_fracture_tmj',
        organId: 'skull',
        organName: 'Hộp Sọ',
        systemId: 'skeletal',
        systemName: 'Hệ Xương',
        name: 'Nứt Xương Sọ & Viêm Khớp Thái Dương Hàm',
        nameEn: 'Skull Fracture & TMJ Disorder',
        shortDesc: 'Vỡ nứt xương sọ do va đập hoặc lệch khớp hàm gây đau khi nhai.',
        howItAffects: 'Nguy cơ chảy máu não hoặc đau buốt khớp hàm tai.',
        affectedStructure: 'Xương sọ và khớp thái dương hàm.',
        symptoms: ['Chảy dịch trong tai mũi sau va đập', 'Đau nhức lách cách khớp hàm khi ngáp nhai'],
        riskFactors: ['Tài nạn giao thông', 'Thói quen nghiến răng đêm'],
        prevention: ['Đội mũ bảo hiểm đạt chuẩn khi đi xe máy'],
        whenToSeekMedicalAdvice: ['Chấn thương đầu nôn mửa bất tỉnh'],
        comparison: {
          normalTitle: 'VÒM SỌ NGUYÊN VẸN KHÔNG NỨT',
          normalDesc: 'Bảo vệ bộ não an toàn.',
          diseasedTitle: 'ĐƯỜNG NỨT VỠ XƯƠNG SỌ',
          diseasedDesc: 'Đường vỡ gây rò dịch não tủy.',
          keyDifferences: ['Vòm sọ kín vs Đường nứt vỡ nguy hiểm.']
        },
        illustrations: [{ id: 'skull_comp', title: 'Nứt Xương Sọ 2D', caption: 'Sơ đồ vòm sọ bị nứt va đập.', type: 'pathological' }]
      }
    ],
    section07_WarningSigns: ['Đau đầu dữ dội nôn mửa sau té ngã.'],
    section08_Prevention: ['Luôn cài quai mũ bảo hiểm chắc chắn.'],
    section09_BeneficialHabits: {
      foods: [{ name: 'Sữa Canxi & D3', benefit: 'Tăng độ chắc khỏe cho xương sọ.', icon: 'Egg' }],
      habits: ['Máng chống nghiến răng khi ngủ nếu bị đau hàm.']
    },
    anatomicalIllustrations: [{ id: 'skull_2d', title: 'Sơ Đồ Hộp Sọ 2D', caption: 'Hình ảnh các mảnh xương sọ và khớp.', type: 'cross_section' }],
    references: [{ title: 'Cranial Anatomy Atlas', source: 'NIH & AAOS', url: 'https://www.orthoinfo.org/' }]
  }
};



