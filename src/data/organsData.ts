import { OrganData, AnatomyLayer } from '../types';

export const ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    id: 'skin',
    name: 'Lớp Da (Skin & Integumentary)',
    color: '#fda4af',
    icon: 'Shield',
    visible: true,
    opacity: 0.25,
    description: 'Lớp bảo vệ ngoài cùng, điều hòa thân nhiệt và cảm giác xúc giác.'
  },
  {
    id: 'muscle',
    name: 'Hệ Cơ (Muscular System)',
    color: '#fb7185',
    icon: 'Flame',
    visible: true,
    opacity: 0.45,
    description: 'Hơn 600 cơ vân và cơ trơn chịu trách nhiệm vận động và tư thế.'
  },
  {
    id: 'skeleton',
    name: 'Hệ Xương (Skeletal System)',
    color: '#f8fafc',
    icon: 'Layers',
    visible: true,
    opacity: 0.9,
    description: '206 xương, cột sống và lồng ngực bảo vệ nội tạng trọng yếu.'
  },
  {
    id: 'nervous',
    name: 'Hệ Thần Kinh (Nervous System)',
    color: '#c084fc',
    icon: 'Brain',
    visible: true,
    opacity: 1.0,
    description: 'Não bộ, tủy sống và mạng lưới dây thần kinh điều khiển toàn thân.'
  },
  {
    id: 'circulatory',
    name: 'Hệ Tuần Hoàn (Cardiovascular)',
    color: '#ef4444',
    icon: 'Heart',
    visible: true,
    opacity: 1.0,
    description: 'Trái tim bơm máu lưu thông khắp hệ thống mạch máu.'
  },
  {
    id: 'respiratory',
    name: 'Hệ Hô Hấp (Respiratory System)',
    color: '#06b6d4',
    icon: 'Wind',
    visible: true,
    opacity: 1.0,
    description: 'Khí quản, phế quản và hai lá phổi trao đổi khí Oxy - CO2.'
  },
  {
    id: 'digestive',
    name: 'Hệ Tiêu Hóa (Digestive System)',
    color: '#f59e0b',
    icon: 'Utensils',
    visible: true,
    opacity: 1.0,
    description: 'Gan, dạ dày, tụy, lách và hệ thống ruột xử lý dinh dưỡng.'
  },
  {
    id: 'urinary',
    name: 'Hệ Tiết Niệu (Urinary System)',
    color: '#eab308',
    icon: 'Activity',
    visible: true,
    opacity: 1.0,
    description: 'Thận trái/phải và bàng quang lọc máu và bài tiết chất cặn bã.'
  },
  {
    id: 'endocrine',
    name: 'Hệ Nội Tiết (Endocrine System)',
    color: '#a855f7',
    icon: 'Sparkles',
    visible: true,
    opacity: 1.0,
    description: 'Tuyến tụy và các tuyến nội tiết điều hòa hormone chuyển hóa.'
  },
  {
    id: 'reproductive',
    name: 'Hệ Sinh Dục (Reproductive System)',
    color: '#ec4899',
    icon: 'Shield',
    visible: true,
    opacity: 0.8,
    description: 'Cơ quan sinh sản duy trì nòi giống.'
  },
  {
    id: 'lymphatic',
    name: 'Hệ Bạch Huyết & Miễn Dịch (Lymphatic)',
    color: '#10b981',
    icon: 'Shield',
    visible: true,
    opacity: 0.8,
    description: 'Bạch huyết và lách bảo vệ cơ thể chống nhiễm trùng.'
  },
  {
    id: 'sensory',
    name: 'Hệ Giác Quan (Sensory Organs)',
    color: '#3b82f6',
    icon: 'Eye',
    visible: true,
    opacity: 1.0,
    description: 'Đôi mắt trái/phải và các giác quan tiếp nhận thông tin thế giới.'
  }
];

export const ORGANS_DATA: OrganData[] = [
  {
    id: 'brain',
    name: 'Bộ Não',
    nameEn: 'Brain',
    latinName: 'Encephalon',
    region: 'HEAD',
    side: 'center',
    system: 'nervous',
    systemName: 'Hệ Thần Kinh (Nervous System)',
    aliases: ['não', 'nao', 'bo nao', 'bộ não', 'brain', 'encephalon', 'thần kinh', 'than kinh', 'vo nao'],
    position3D: [0, 1.45, 0.05],
    color: '#c084fc',
    glowColor: 'rgba(192, 132, 252, 0.85)',
    icon: 'Brain',
    summary: 'Trung tâm điều khiển tối cao chứa khoảng 86 tỷ tế bào thần kinh, xử lý thông tin, cảm xúc, tư duy và trí nhớ.',
    structure: {
      overview: 'Gồm đại não, tiểu não và thân não, nằm gọn trong hộp sọ bảo vệ.',
      parts: [
        { name: 'Đại não (Bán cầu trái & phải)', desc: 'Chủ trì tư duy logic, ngôn ngữ, sáng tạo và cảm xúc.' },
        { name: 'Tiểu não', desc: 'Phối hợp thăng bằng và vận động tinh tế.' },
        { name: 'Thân não', desc: 'Điều khiển nhịp thở, huyết áp và phản xạ sinh tồn tự động.' }
      ]
    },
    function: {
      main: 'Thu nhận tín hiệu từ các giác quan, phân tích, ra quyết định và điều phối hoạt động toàn cơ thể.',
      details: ['Lưu trữ trí nhớ', 'Điều hòa tâm trạng', 'Tiêu thụ 20% năng lượng toàn thân']
    },
    nutrition: {
      keyNutrients: ['DHA', 'Choline', 'Vitamin nhóm B'],
      recommendedFoods: [
        { name: 'Trứng gà', benefit: 'Cung cấp Choline giúp ghi nhớ tốt.', icon: 'Egg' },
        { name: 'Quả óc chó', benefit: 'DHA bảo vệ màng tế bào thần kinh.', icon: 'Nut' }
      ],
      harmfulHabits: ['Thức khuya quá đà', 'Bỏ bữa sáng']
    },
    diseases: [],
    funFact: 'Bộ não sản sinh ra công suất điện khoảng 20-25 Watt khi bạn thức.',
    references: [{ title: 'Brain Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'eye_left',
    name: 'Mắt Trái',
    nameEn: 'Left Eye',
    latinName: 'Oculus Sinister',
    region: 'HEAD',
    side: 'left',
    system: 'sensory',
    systemName: 'Hệ Giác Quan (Sensory System)',
    aliases: ['mắt trái', 'mat trai', 'left eye', 'oculus sinister', 'nhãn cầu trái'],
    position3D: [-0.09, 1.48, 0.28],
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.85)',
    icon: 'Eye',
    summary: 'Cơ quan thị giác bên trái thu nhận ánh sáng và truyền hình ảnh qua dây thần kinh thị giác về bán cầu não phải.',
    structure: {
      overview: 'Gồm giác mạc, đồng tử, thủy tinh thể và võng mạc bên trái.',
      parts: [
        { name: 'Giác mạc & Thủy tinh thể', desc: 'Hội tụ tia sáng lên võng mạc.' },
        { name: 'Võng mạc', desc: 'Chứa tế bào que và nón nhạy sáng.' }
      ]
    },
    function: {
      main: 'Thu nhận hình ảnh không gian bên trái và phối hợp cùng mắt phải tạo thị giác 3D có chiều sâu.',
      details: ['Điều tiết tiêu cự', 'Cân bằng thị giác hai bên']
    },
    nutrition: {
      keyNutrients: ['Lutein', 'Zeaxanthin', 'Vitamin A'],
      recommendedFoods: [
        { name: 'Cà rốt', benefit: 'Beta-carotene bảo vệ võng mạc.', icon: 'Apple' },
        { name: 'Bông cải xanh', benefit: 'Lutein chống oxy hóa điểm vàng.', icon: 'Salad' }
      ],
      harmfulHabits: ['Dán mắt vào điện thoại trong tối', 'Ít chớp mắt']
    },
    diseases: [],
    funFact: 'Mỗi mắt có các cơ vận động nhanh nhất trong cơ thể người.',
    references: [{ title: 'Eye Anatomy', source: 'NIH National Eye Institute' }]
  },
  {
    id: 'eye_right',
    name: 'Mắt Phải',
    nameEn: 'Right Eye',
    latinName: 'Oculus Dexter',
    region: 'HEAD',
    side: 'right',
    system: 'sensory',
    systemName: 'Hệ Giác Quan (Sensory System)',
    aliases: ['mắt phải', 'mat phai', 'right eye', 'oculus dexter', 'nhãn cầu phải'],
    position3D: [0.09, 1.48, 0.28],
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.85)',
    icon: 'Eye',
    summary: 'Cơ quan thị giác bên phải thu nhận ánh sáng và truyền hình ảnh qua dây thần kinh thị giác về bán cầu não trái.',
    structure: {
      overview: 'Gồm giác mạc, đồng tử, thủy tinh thể và võng mạc bên phải.',
      parts: [
        { name: 'Giác mạc & Thủy tinh thể', desc: 'Hội tụ tia sáng lên võng mạc.' },
        { name: 'Võng mạc', desc: 'Chứa tế bào que và nón nhạy sáng.' }
      ]
    },
    function: {
      main: 'Thu nhận hình ảnh không gian bên phải và phối hợp tạo thị giác 3D chính xác.',
      details: ['Điều tiết tiêu cự', 'Định hướng không gian']
    },
    nutrition: {
      keyNutrients: ['Lutein', 'Zeaxanthin', 'Vitamin A'],
      recommendedFoods: [
        { name: 'Cà rốt', benefit: 'Beta-carotene bảo vệ võng mạc.', icon: 'Apple' },
        { name: 'Cá hồi', benefit: 'DHA nuôi dưỡng tế bào thị giác.', icon: 'Fish' }
      ],
      harmfulHabits: ['Đọc sách thiếu ánh sáng', 'Khoảng cách nhìn quá gần']
    },
    diseases: [],
    funFact: 'Đôi mắt phối hợp nhịp nhàng với não để nhận diện hơn 10 triệu màu sắc.',
    references: [{ title: 'Vision Health', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'trachea',
    name: 'Khí Quản',
    nameEn: 'Trachea',
    latinName: 'Trachea',
    region: 'NECK',
    side: 'center',
    system: 'respiratory',
    systemName: 'Hệ Hô Hấp (Respiratory System)',
    aliases: ['khí quản', 'khi quan', 'trachea', 'windpipe', 'ống dẫn khí'],
    position3D: [0, 0.85, 0.05],
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    icon: 'Wind',
    summary: 'Ống dẫn khí hình trụ nối từ thanh quản xuống ngực, phân nhánh thành hai phế quản vào phổi.',
    structure: {
      overview: 'Cấu tạo từ các vòng sụn hình chữ C chồng khít lên nhau giúp khí quản luôn mở rộng không bị xẹp.',
      parts: [
        { name: 'Vòng sụn chữ C', desc: 'Giữ khí quản luôn thông thoáng.' },
        { name: 'Biểu mô lông chuyển', desc: 'Đẩy bụi bẩn và dịch nhầy ngược lên trên.' }
      ]
    },
    function: {
      main: 'Dẫn khí lưu thông hai chiều từ mũi/họng vào phổi và ngược lại.',
      details: ['Lọc và làm ấm không khí', 'Phản xạ ho tống vật lạ']
    },
    nutrition: {
      keyNutrients: ['Vitamin C', 'Gingerol'],
      recommendedFoods: [
        { name: 'Gừng ấm', benefit: 'Làm ấm và dịu cổ họng.', icon: 'Coffee' },
        { name: 'Mật ong chanh', benefit: 'Kháng khuẩn đường thở.', icon: 'Apple' }
      ],
      harmfulHabits: ['Hít khói thuốc lá', 'Hít bụi mịn không đeo khẩu trang']
    },
    diseases: [],
    funFact: 'Khí quản có các vòng sụn đàn hồi giúp cổ uốn dẻo linh hoạt mà không làm nghẹt đường thở.',
    references: [{ title: 'Respiratory Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'bronchi',
    name: 'Phế Quản',
    nameEn: 'Bronchi',
    latinName: 'Bronchi',
    region: 'THORAX',
    side: 'center',
    system: 'respiratory',
    systemName: 'Hệ Hô Hấp (Respiratory System)',
    aliases: ['phế quản', 'phe quan', 'bronchi', 'bronchus', 'cây phế quản'],
    position3D: [0, 0.62, 0.05],
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    icon: 'Wind',
    summary: 'Hệ thống ống phân nhánh từ khí quản đi sâu vào bên trong hai lá phổi.',
    structure: {
      overview: 'Chia thành phế quản gốc trái và phải, tiếp tục phân nhánh nhỏ dần thành tiểu phế quản tận cùng.',
      parts: [
        { name: 'Phế quản gốc trái & phải', desc: 'Dẫn khí vào từng bên phổi tương ứng.' },
        { name: 'Tiểu phế quản', desc: 'Nhánh tận cùng dẫn khí đến các túi phế nang.' }
      ]
    },
    function: {
      main: 'Phân phối đều không khí giàu oxy đến hàng triệu phế nang trong hai lá phổi.',
      details: ['Lọc khí sạch', 'Điều hòa lưu lượng khí']
    },
    nutrition: {
      keyNutrients: ['Quercetin', 'Vitamin C'],
      recommendedFoods: [
        { name: 'Táo tây', benefit: 'Bảo vệ đường thở khỏi co thắt.', icon: 'Apple' },
        { name: 'Cam quýt', benefit: 'Tăng sức đề kháng hô hấp.', icon: 'Apple' }
      ],
      harmfulHabits: ['Hút thuốc lá điện tử', 'Sống trong môi trường ô nhiễm']
    },
    diseases: [],
    funFact: 'Cây phế quản phân nhánh phức tạp giống như cành của một cái cây ngược bên trong lồng ngực.',
    references: [{ title: 'Bronchial Tree Anatomy', source: 'Johns Hopkins Medicine' }]
  },
  {
    id: 'heart',
    name: 'Trái Tim',
    nameEn: 'Heart',
    latinName: 'Cor',
    region: 'THORAX',
    side: 'center',
    system: 'circulatory',
    systemName: 'Hệ Tuần Hoàn (Cardiovascular System)',
    aliases: ['tim', 'heart', 'cor', 'quả tim', 'tim mạch', 'cardio'],
    position3D: [0.04, 0.42, 0.12],
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.85)',
    icon: 'Heart',
    summary: 'Máy bơm sinh học trung tâm đập khoảng 100.000 lần mỗi ngày để vận chuyển oxy và dưỡng chất đi khắp cơ thể.',
    structure: {
      overview: 'Gồm 4 ngăn (2 tâm nhĩ, 2 tâm thất) và hệ thống van tim 1 chiều tinh vi.',
      parts: [
        { name: 'Tâm nhĩ & Tâm thất phải', desc: 'Bơm máu nghèo oxy lên phổi.' },
        { name: 'Tâm nhĩ & Tâm thất trái', desc: 'Bơm máu giàu oxy đi nuôi toàn thân.' },
        { name: 'Van tim', desc: 'Đảm bảo máu chảy một chiều.' }
      ]
    },
    function: {
      main: 'Bơm máu liên tục nuôi dưỡng toàn bộ các tế bào và cơ quan trong cơ thể.',
      details: ['Duy trì huyết áp', 'Vận chuyển kháng thể miễn dịch']
    },
    nutrition: {
      keyNutrients: ['Omega-3', 'Magie', 'Kali'],
      recommendedFoods: [
        { name: 'Cá hồi', benefit: 'Omega-3 bảo vệ thành mạch.', icon: 'Fish' },
        { name: 'Hạt óc chó', benefit: 'Ổn định huyết áp.', icon: 'Nut' }
      ],
      harmfulHabits: ['Ăn mặn', 'Thức khuya', 'Ăn nhiều dầu mỡ']
    },
    diseases: [],
    funFact: 'Tim bơm khoảng 1,5 triệu thùng máu trong suốt cuộc đời một người.',
    references: [{ title: 'Cardiovascular Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'lung_left',
    name: 'Phổi Trái',
    nameEn: 'Left Lung',
    latinName: 'Pulmo Sinister',
    region: 'THORAX',
    side: 'left',
    system: 'respiratory',
    systemName: 'Hệ Hô Hấp (Respiratory System)',
    aliases: ['phổi trái', 'phoi trai', 'left lung', 'pulmo sinister'],
    position3D: [-0.22, 0.45, 0.05],
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    icon: 'Wind',
    summary: 'Lá phổi bên trái gồm 2 thùy, được thiết kế khuyết lõm ở trung tâm (khuyết tim) để nhường chỗ cho trái tim.',
    structure: {
      overview: 'Gồm thùy trên và thùy dưới, chứa hàng triệu phế nang trao đổi khí.',
      parts: [
        { name: 'Thùy trên & Thùy dưới', desc: 'Phần chính chứa mô xốp trao đổi khí.' },
        { name: 'Khuyết tim (Cardiac notch)', desc: 'Khoảng lõm để tim nằm sát bên.' }
      ]
    },
    function: {
      main: 'Trao đổi khí oxygen từ không khí vào hồng cầu và thải khí carbon dioxide ở nửa ngực trái.',
      details: ['Lọc bụi mịn', 'Cân bằng kiềm toan máu']
    },
    nutrition: {
      keyNutrients: ['Vitamin C', 'Beta-carotene'],
      recommendedFoods: [
        { name: 'Cam quýt', benefit: 'Vitamin C kháng viêm.', icon: 'Apple' },
        { name: 'Cà rốt', benefit: 'Phục hồi niêm mạc phổi.', icon: 'Salad' }
      ],
      harmfulHabits: ['Hít khói thuốc', 'Ngồi gù lưng ép ngực']
    },
    diseases: [],
    funFact: 'Phổi trái nhỏ hơn phổi phải một chút vì phải nhường không gian cho trái tim.',
    references: [{ title: 'Lung Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'lung_right',
    name: 'Phổi Phải',
    nameEn: 'Right Lung',
    latinName: 'Pulmo Dexter',
    region: 'THORAX',
    side: 'right',
    system: 'respiratory',
    systemName: 'Hệ Hô Hấp (Respiratory System)',
    aliases: ['phổi phải', 'phoi phai', 'right lung', 'pulmo dexter'],
    position3D: [0.22, 0.45, 0.05],
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    icon: 'Wind',
    summary: 'Lá phổi bên phải lớn hơn phổi trái và được chia thành 3 thùy riêng biệt.',
    structure: {
      overview: 'Gồm thùy trên, thùy giữa và thùy dưới.',
      parts: [
        { name: '3 thùy phổi', desc: 'Chứa hệ thống phế nang phong phú hơn bên trái.' },
        { name: 'Màng phổi kép', desc: 'Bôi trơn giúp phổi nở co nhịp nhàng.' }
      ]
    },
    function: {
      main: 'Đảm nhiệm phần lớn dung tích trao đổi khí oxy và CO2 cho cơ thể.',
      details: ['Trao đổi khí tối ưu', 'Lọc không khí']
    },
    nutrition: {
      keyNutrients: ['Vitamin C', 'Magie'],
      recommendedFoods: [
        { name: 'Bông cải xanh', benefit: 'Thanh lọc đường thở.', icon: 'Salad' },
        { name: 'Táo', benefit: 'Bảo vệ phế nang.', icon: 'Apple' }
      ],
      harmfulHabits: ['Sống nơi ô nhiễm', 'Hút thuốc lá']
    },
    diseases: [],
    funFact: 'Tổng diện tích bề mặt phế nang hai lá phổi tương đương một sân tennis.',
    references: [{ title: 'Respiratory System', source: 'Johns Hopkins Medicine' }]
  },
  {
    id: 'liver',
    name: 'Lá Gan',
    nameEn: 'Liver',
    latinName: 'Hepar',
    region: 'ABDOMEN',
    side: 'right',
    system: 'digestive',
    systemName: 'Hệ Tiêu Hóa & Chuyển Hóa (Hepatobiliary)',
    aliases: ['gan', 'liver', 'hepar', 'lá gan', 'la gan', 'mật', 'mat', 'thải độc'],
    position3D: [-0.18, 0.24, 0.14],
    color: '#b45309',
    glowColor: 'rgba(180, 83, 9, 0.85)',
    icon: 'Shield',
    summary: 'Nhà máy hóa chất lớn nhất cơ thể thực hiện hơn 500 chức năng chuyển hóa, khử độc và sản xuất dịch mật.',
    structure: {
      overview: 'Cơ quan nội tạng đặc lớn nhất nằm ở hạ sườn phải, gồm thùy phải và thùy trái.',
      parts: [
        { name: 'Thùy gan phải & trái', desc: 'Chứa hàng triệu tiểu thùy gan.' },
        { name: 'Túi mật', desc: 'Dự trữ dịch mật hỗ trợ tiêu hóa chất béo.' }
      ]
    },
    function: {
      main: 'Khử độc, chuyển hóa chất, tổng hợp protein huyết tương và tạo dịch mật.',
      details: ['Dự trữ Glycogen và Vitamin', 'Tự tái tạo mô kỳ diệu']
    },
    nutrition: {
      keyNutrients: ['Silymarin', 'Glutathione', 'Choline'],
      recommendedFoods: [
        { name: 'Atiso', benefit: 'Mát gan, lợi mật.', icon: 'Coffee' },
        { name: 'Quả bơ', benefit: 'Tăng sinh Glutathione.', icon: 'Salad' }
      ],
      harmfulHabits: ['Thức khuya', 'Ăn nhiều dầu mỡ', 'Lạm dụng thuốc']
    },
    diseases: [],
    funFact: 'Gan có khả năng tự tái sinh 70% thể tích nếu bị tổn thương.',
    references: [{ title: 'Liver Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'stomach',
    name: 'Dạ Dày',
    nameEn: 'Stomach',
    latinName: 'Gaster',
    region: 'ABDOMEN',
    side: 'left',
    system: 'digestive',
    systemName: 'Hệ Tiêu Hóa (Digestive System)',
    aliases: ['dạ dày', 'da day', 'stomach', 'gaster', 'bao tử', 'bao tu'],
    position3D: [0.12, 0.22, 0.16],
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    icon: 'Utensils',
    summary: 'Túi cơ hình chữ J co bóp nhào trộn thức ăn cùng axit clohydric và enzyme tiêu hóa.',
    structure: {
      overview: 'Gồm tâm vị, đáy vị, thân vị và môn vị.',
      parts: [
        { name: 'Lớp niêm mạc tiết dịch', desc: 'Bảo vệ thành dạ dày và tiết axit HCl.' },
        { name: 'Cơ trơn đa hướng', desc: 'Nghiền nát thức ăn thành dạng lỏng.' }
      ]
    },
    function: {
      main: 'Chứa đựng, nghiền nát và tiêu hóa hóa học thức ăn bước đầu.',
      details: ['Tiết axit diệt khuẩn', 'Hấp thu cơ bản']
    },
    nutrition: {
      keyNutrients: ['Vitamin U', 'Glutamine'],
      recommendedFoods: [
        { name: 'Bắp cải tươi', benefit: 'Vitamin U lành vết loét.', icon: 'Salad' },
        { name: 'Tinh bột nghệ', benefit: 'Kháng viêm dạ dày.', icon: 'Coffee' }
      ],
      harmfulHabits: ['Bỏ bữa sáng', 'Ăn đêm', 'Ăn quá cay']
    },
    diseases: [],
    funFact: 'Axit trong dạ dày mạnh đến mức có thể hòa tan kim loại nhỏ.',
    references: [{ title: 'Stomach Physiology', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'pancreas',
    name: 'Tuyến Tụy',
    nameEn: 'Pancreas',
    latinName: 'Pancreas',
    region: 'ABDOMEN',
    side: 'center',
    system: 'endocrine',
    systemName: 'Hệ Nội Tiết & Tiêu Hóa (Endocrine & Digestive)',
    aliases: ['tụy', 'tuy', 'pancreas', 'tuyến tụy', 'tuyen tuy', 'insulin'],
    position3D: [-0.05, 0.20, 0.08],
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    icon: 'Sparkles',
    summary: 'Tuyến nội tiết và ngoại tiết sản xuất Insulin điều hòa đường huyết và men tiêu hóa.',
    structure: {
      overview: 'Tuyến hình chiếc lá nằm ngang sau dạ dày.',
      parts: [
        { name: 'Đảo tụy Langerhans', desc: 'Tiết Insulin và Glucagon.' },
        { name: 'Nang tuyến ngoại tiết', desc: 'Tiết dịch tụy tiêu hóa thức ăn.' }
      ]
    },
    function: {
      main: 'Kiểm soát đường huyết hoàn hảo và tiết enzyme phân giải dinh dưỡng.',
      details: ['Cân bằng năng lượng', 'Trung hòa axit dạ dày']
    },
    nutrition: {
      keyNutrients: ['Chromium', 'Magie', 'Chất xơ'],
      recommendedFoods: [
        { name: 'Khoai lang', benefit: 'GI thấp ổn định đường huyết.', icon: 'Wheat' },
        { name: 'Việt quất', benefit: 'Bảo vệ tế bào đảo tụy.', icon: 'Apple' }
      ],
      harmfulHabits: ['Uống nhiều trà sữa ngọt', 'Ăn đồ ngọt đêm']
    },
    diseases: [],
    funFact: 'Tuyến tụy sản xuất tới 2 lít dịch tụy mỗi ngày.',
    references: [{ title: 'Pancreas Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'spleen',
    name: 'Lá Lách',
    nameEn: 'Spleen',
    latinName: 'Lien',
    region: 'ABDOMEN',
    side: 'left',
    system: 'lymphatic',
    systemName: 'Hệ Bạch Huyết & Miễn Dịch (Lymphatic System)',
    aliases: ['lách', 'lach', 'spleen', 'lien', 'lá lách', 'la lach', 'miễn dịch'],
    position3D: [-0.28, 0.22, 0.05],
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    icon: 'Shield',
    summary: 'Cơ quan bạch huyết lớn nhất lọc máu, loại bỏ hồng cầu già và sinh sản tế bào miễn dịch.',
    structure: {
      overview: 'Nằm ở hạ sườn trái phía sau dạ dày, cấu tạo bởi tủy đỏ và tủy trắng.',
      parts: [
        { name: 'Tủy trắng', desc: 'Chứa tế bào lympho tạo kháng thể.' },
        { name: 'Tủy đỏ', desc: 'Lọc và tái chế hồng cầu cũ.' }
      ]
    },
    function: {
      main: 'Lọc máu, dự trữ tiểu cầu và chống lại các tác nhân nhiễm trùng.',
      details: ['Miễn dịch cơ thể', 'Tái chế sắt từ hồng cầu']
    },
    nutrition: {
      keyNutrients: ['Sắt', 'Vitamin C', 'Protein'],
      recommendedFoods: [
        { name: 'Rau xanh đậm', benefit: 'Tăng cường tạo máu.', icon: 'Salad' },
        { name: 'Thịt nạc', benefit: 'Cung cấp protein miễn dịch.', icon: 'Egg' }
      ],
      harmfulHabits: ['Thiếu ngủ', 'Căng thẳng kéo dài']
    },
    diseases: [],
    funFact: 'Lách đóng vai trò như chiếc "bẫy lọc" tinh vi để làm sạch dòng máu.',
    references: [{ title: 'Spleen Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'kidney_left',
    name: 'Thận Trái',
    nameEn: 'Left Kidney',
    latinName: 'Ren Sinister',
    region: 'ABDOMEN',
    side: 'left',
    system: 'urinary',
    systemName: 'Hệ Tiết Niệu (Urinary System)',
    aliases: ['thận trái', 'than trai', 'left kidney', 'ren sinister'],
    position3D: [-0.35, 0.12, -0.15],
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    icon: 'Activity',
    summary: 'Quả thận bên trái lọc máu, loại bỏ chất thải qua nước tiểu và cân bằng điện giải.',
    structure: {
      overview: 'Cấu tạo từ khoảng 1 triệu đơn vị vi lọc Nephron.',
      parts: [
        { name: 'Cầu thận', desc: 'Lọc sạch huyết tương.' },
        { name: 'Ống thận', desc: 'Tái hấp thu nước và ion cần thiết.' }
      ]
    },
    function: {
      main: 'Lọc chất thải urê, creatinine và điều hòa huyết áp.',
      details: ['Sản sinh hormone EPO', 'Cân bằng nước']
    },
    nutrition: {
      keyNutrients: ['Nước tinh khiết', 'Citrate'],
      recommendedFoods: [
        { name: 'Nước lọc', benefit: 'Thanh lọc độc tố.', icon: 'Water' },
        { name: 'Nam việt quất', benefit: 'Bảo vệ đường niệu.', icon: 'Apple' }
      ],
      harmfulHabits: ['Nhịn tiểu', 'Uống ít nước', 'Ăn mặn']
    },
    diseases: [],
    funFact: 'Thận lọc toàn bộ lượng máu trong cơ thể khoảng vài chục lần mỗi ngày.',
    references: [{ title: 'Kidney Anatomy', source: 'NIDDK' }]
  },
  {
    id: 'kidney_right',
    name: 'Thận Phải',
    nameEn: 'Right Kidney',
    latinName: 'Ren Dexter',
    region: 'ABDOMEN',
    side: 'right',
    system: 'urinary',
    systemName: 'Hệ Tiết Niệu (Urinary System)',
    aliases: ['thận phải', 'than phai', 'right kidney', 'ren dexter'],
    position3D: [0.35, 0.08, -0.15],
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    icon: 'Activity',
    summary: 'Quả thận bên phải nằm thấp hơn thận trái một chút do bị gan chiếm không gian phía trên.',
    structure: {
      overview: 'Cấu tạo từ hàng triệu đơn vị lọc Nephron tinh vi.',
      parts: [
        { name: 'Cầu thận & Ống thận', desc: 'Lọc và tái hấp thu.' },
        { name: 'Bể thận', desc: 'Thu gom nước tiểu xuống niệu quản.' }
      ]
    },
    function: {
      main: 'Đào thải độc tố, cân bằng axit-bazơ và huyết áp.',
      details: ['Lọc máu', 'Kích hoạt Vitamin D']
    },
    nutrition: {
      keyNutrients: ['Nước', 'Kali cân đối'],
      recommendedFoods: [
        { name: 'Dưa hấu', benefit: 'Lợi tiểu tự nhiên.', icon: 'Apple' },
        { name: 'Ớt chuông đỏ', benefit: 'Ít natri tốt cho thận.', icon: 'Salad' }
      ],
      harmfulHabits: ['Ăn nhiều đồ mặn', 'Nhịn tiểu']
    },
    diseases: [],
    funFact: 'Thận phải nằm thấp hơn thận trái vì gan có kích thước lớn ở phía trên.',
    references: [{ title: 'Kidney Physiology', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'small_intestine',
    name: 'Ruột Non',
    nameEn: 'Small Intestine',
    latinName: 'Intestinum Tenue',
    region: 'ABDOMEN',
    side: 'center',
    system: 'digestive',
    systemName: 'Hệ Tiêu Hóa (Digestive System)',
    aliases: ['ruột non', 'ruot non', 'small intestine', 'tá tràng', 'hỗng tràng', 'hồi tràng'],
    position3D: [0, -0.05, 0.15],
    color: '#ea580c',
    glowColor: 'rgba(234, 88, 12, 0.85)',
    icon: 'Utensils',
    summary: 'Ống tiêu hóa dài 5-6 mét là nơi diễn ra 90% quá trình hấp thu dưỡng chất vào máu.',
    structure: {
      overview: 'Gồm tá tràng, hỗng tràng và hồi tràng với hàng triệu nếp gấp nhung mao.',
      parts: [
        { name: 'Nhung mao ruột (Villi)', desc: 'Tăng diện tích bề mặt hấp thu.' },
        { name: 'Mảng Peyer', desc: 'Tập trung tế bào miễn dịch.' }
      ]
    },
    function: {
      main: 'Hấp thu triệt để các axit amin, đường đơn, axit béo và vitamin.',
      details: ['Tiêu hóa hoàn toàn thức ăn', 'Bảo vệ miễn dịch']
    },
    nutrition: {
      keyNutrients: ['Chất xơ', 'Lợi khuẩn', 'Glutamine'],
      recommendedFoods: [
        { name: 'Sữa chua', benefit: 'Cân bằng vi sinh.', icon: 'Milk' },
        { name: 'Rau mồng tơi', benefit: 'Nhuận tràng.', icon: 'Salad' }
      ],
      harmfulHabits: ['Ít ăn rau', 'Ăn đồ nhòe nhoẹt không vệ sinh']
    },
    diseases: [],
    funFact: 'Nếu trải phẳng toàn bộ nhung mao ruột non, diện tích rộng bằng sân tennis.',
    references: [{ title: 'Small Intestine', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'large_intestine',
    name: 'Ruột Già (Đại Tràng)',
    nameEn: 'Large Intestine',
    latinName: 'Intestinum Crassum',
    region: 'ABDOMEN',
    side: 'center',
    system: 'digestive',
    systemName: 'Hệ Tiêu Hóa (Digestive System)',
    aliases: ['ruột già', 'ruot gia', 'đại tràng', 'dai trang', 'large intestine', 'colon'],
    position3D: [0, -0.18, 0.12],
    color: '#c2410c',
    glowColor: 'rgba(194, 65, 12, 0.85)',
    icon: 'Utensils',
    summary: 'Đoạn cuối ống tiêu hóa dài khoảng 1.5 mét, tái hấp thu nước và hình thành phân.',
    structure: {
      overview: 'Gồm manh tràng, đại tràng lên, ngang, xuống, sigma và trực tràng.',
      parts: [
        { name: 'Hệ vi sinh đại tràng', desc: 'Lên men chất xơ và tổng hợp vitamin.' },
        { name: 'Trực tràng', desc: 'Tích trữ phân trước khi thải ra ngoài.' }
      ]
    },
    function: {
      main: 'Tái hấp thu nước từ thức ăn thừa và đào thải chất cặn bã.',
      details: ['Tổng hợp vitamin K', 'Bảo vệ hệ tiêu hóa']
    },
    nutrition: {
      keyNutrients: ['Chất xơ hòa tan', 'Prebiotics'],
      recommendedFoods: [
        { name: 'Khoai lang', benefit: 'Chất xơ chống táo bón.', icon: 'Wheat' },
        { name: 'Táo', benefit: 'Nuôi dưỡng lợi khuẩn.', icon: 'Apple' }
      ],
      harmfulHabits: ['Nhịn đại tiện', 'Uống ít nước']
    },
    diseases: [],
    funFact: 'Hệ vi sinh trong ruột già nặng tới khoảng 1.5 kg.',
    references: [{ title: 'Colon Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'bladder',
    name: 'Bàng Quang',
    nameEn: 'Bladder',
    latinName: 'Vesica Urinaria',
    region: 'PELVIS',
    side: 'center',
    system: 'urinary',
    systemName: 'Hệ Tiết Niệu (Urinary System)',
    aliases: ['bàng quang', 'bang quang', 'bladder', 'bọng đái', 'bong dai', 'tieu tiện'],
    position3D: [0, -0.45, 0.12],
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.85)',
    icon: 'Activity',
    summary: 'Túi cơ rỗng đàn hồi nằm ở vùng xương chậu có nhiệm vụ tích trữ nước tiểu.',
    structure: {
      overview: 'Thành cơ trơn dày có khả năng giãn nở linh hoạt khi chứa nước tiểu.',
      parts: [
        { name: 'Cơ thắt bàng quang', desc: 'Kiểm soát việc đóng mở xả nước tiểu.' },
        { name: 'Lớp niêm mạc chuyển tiếp', desc: 'Chịu được độ giãn nở lớn.' }
      ]
    },
    function: {
      main: 'Tích trữ nước tiểu do thận lọc xuống và tống xuất ra ngoài theo phản xạ có điều kiện.',
      details: ['Kiểm soát tiểu tiện', 'Bảo vệ đường tiết niệu']
    },
    nutrition: {
      keyNutrients: ['Nước', 'Proanthocyanidin'],
      recommendedFoods: [
        { name: 'Nam việt quất', benefit: 'Ngăn khuẩn bám dính.', icon: 'Apple' },
        { name: 'Nước lọc', benefit: 'Làm sạch bàng quang.', icon: 'Water' }
      ],
      harmfulHabits: ['Nhịn tiểu lâu', 'Uống ít nước']
    },
    diseases: [],
    funFact: 'Bàng quang người trưởng thành có thể chứa thoải mái từ 300 đến 500 ml nước tiểu.',
    references: [{ title: 'Bladder Anatomy', source: 'NIH MedlinePlus' }]
  },
  {
    id: 'skeleton',
    name: 'Hệ Xương Khung',
    nameEn: 'Skeletal System',
    latinName: 'Systema Skeletale',
    region: 'ABDOMEN',
    side: 'center',
    system: 'musculoskeletal',
    systemName: 'Hệ Vận Động (Musculoskeletal System)',
    aliases: ['xương', 'xuong', 'skeleton', 'cột sống', 'lồng ngực', 'xương sườn'],
    position3D: [0, 0.35, 0],
    color: '#f8fafc',
    glowColor: 'rgba(248, 250, 252, 0.85)',
    icon: 'Layers',
    summary: 'Bộ khung 206 xương vững chắc nâng đỡ cơ thể, bảo vệ tạng phủ và sản sinh hồng cầu.',
    structure: {
      overview: 'Gồm hộp sọ, cột sống, lồng ngực và các xương chi.',
      parts: [
        { name: 'Cột sống', desc: 'Trụ nâng đỡ và bảo vệ tủy sống.' },
        { name: 'Xương sườn', desc: 'Bảo vệ tim và phổi.' }
      ]
    },
    function: {
      main: 'Nâng đỡ, tạo dáng, bảo vệ nội tạng và dự trữ khoáng chất canxi.',
      details: ['Tạo máu từ tủy xương', 'Hỗ trợ vận động']
    },
    nutrition: {
      keyNutrients: ['Canxi', 'Vitamin D3', 'Vitamin K2'],
      recommendedFoods: [
        { name: 'Sữa tươi', benefit: 'Tăng mật độ xương.', icon: 'Milk' },
        { name: 'Cải bó xôi', benefit: 'Cung cấp khoáng chất.', icon: 'Salad' }
      ],
      harmfulHabits: ['Ngồi gù lưng', 'Đeo cặp lệch vai', 'Uống nước ngọt ga']
    },
    diseases: [],
    funFact: 'Xương người cứng hơn bê tông cốt thép tính theo tỷ trọng trọng lượng.',
    references: [{ title: 'Skeletal System', source: 'NIAMS' }]
  },
  {
    id: 'pituitary',
    name: 'Tuyến Yên',
    nameEn: 'Pituitary Gland',
    latinName: 'Hypophysis',
    region: 'HEAD',
    side: 'center',
    system: 'endocrine',
    systemName: 'Hệ Nội Tiết (Endocrine System)',
    aliases: ['tuyến yên', 'tuyen yen', 'pituitary', 'hypophysis', 'master gland'],
    position3D: [0, 1.4, 0],
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    icon: 'Sparkles',
    summary: 'Tuyến nội tiết chỉ huy điều hòa hormone toàn cơ thể.',
    structure: {
      overview: 'Gồm thùy trước và thùy sau nằm trong hố yên đáy脑.',
      parts: [
        { name: 'Thùy trước', desc: 'Tiết hormone GH, TSH, ACTH.' },
        { name: 'Thùy sau', desc: 'Tiết Oxytocin và Vasopressin.' }
      ]
    },
    function: {
      main: 'Điều hòa tăng trưởng, chuyển hóa và đáp ứng stress.',
      details: ['Kích thích chiều cao', 'Điều hòa tuyến giáp']
    },
    nutrition: {
      keyNutrients: ['Omega-3', 'Zinc'],
      recommendedFoods: [{ name: 'Hạt óc chó', benefit: 'Dinh dưỡng tế bào thần kinh.', icon: 'Nut' }],
      harmfulHabits: ['Thức khuya đêm']
    },
    diseases: [],
    funFact: 'Tuyến yên chỉ nhỏ bằng hạt đậu nhưng chỉ khiển toàn bộ hormone.',
    references: [{ title: 'Pituitary Gland', source: 'NIH' }]
  },
  {
    id: 'alveoli',
    name: 'Phế Nang',
    nameEn: 'Alveoli',
    latinName: 'Alveoli Pulmonis',
    region: 'THORAX',
    side: 'center',
    system: 'respiratory',
    systemName: 'Hệ Hô Hấp (Respiratory System)',
    aliases: ['phế nang', 'phe nang', 'alveoli', 'túi khí', 'tui khi'],
    position3D: [0, 0.5, 0.1],
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    icon: 'Wind',
    summary: '500 triệu túi khí nhỏ diễn ra trao đổi khí Oxy - CO2.',
    structure: {
      overview: 'Màng hô hấp mỏng bao quanh bởi mao mạch.',
      parts: [{ name: 'Màng hô hấp', desc: 'Cho Oxy và CO2 khuếch tán.' }]
    },
    function: {
      main: 'Trao đổi khí Oxy vào máu và loại bỏ CO2.',
      details: ['Khuếch tán khí tức thì']
    },
    nutrition: {
      keyNutrients: ['Vitamin C', 'Flavonoid'],
      recommendedFoods: [{ name: 'Táo tươi', benefit: 'Chống oxy hóa vách phế nang.', icon: 'Apple' }],
      harmfulHabits: ['Hút thuốc lá']
    },
    diseases: [],
    funFact: 'Tổng diện tích phế nang rộng bằng cả một sân tennis.',
    references: [{ title: 'Alveoli Function', source: 'ATS' }]
  },
  {
    id: 'appendix',
    name: 'Ruột Thừa',
    nameEn: 'Appendix',
    latinName: 'Appendix Vermiformis',
    region: 'ABDOMEN',
    side: 'right',
    system: 'digestive',
    systemName: 'Hệ Tiêu Hóa (Digestive System)',
    aliases: ['ruột thừa', 'ruot thua', 'appendix', 'ruột dư'],
    position3D: [0.15, -0.2, 0.1],
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    icon: 'Utensils',
    summary: 'Túi nhỏ dự trữ lợi khuẩn và mô miễn dịch đường ruột.',
    structure: {
      overview: 'Ống ruột tịt đính vào manh tràng.',
      parts: [{ name: 'Nang bạch huyết', desc: 'Tạo kháng thể đường ruột.' }]
    },
    function: {
      main: 'Dự trữ lợi khuẩn tái tạo hệ tiêu hóa.',
      details: ['Bảo vệ miễn dịch']
    },
    nutrition: {
      keyNutrients: ['Chất xơ'],
      recommendedFoods: [{ name: 'Yến mạch', benefit: 'Tránh sỏi phân tắc ruột thừa.', icon: 'Wheat' }],
      harmfulHabits: ['Nhịn đại tiện']
    },
    diseases: [],
    funFact: 'Ruột thừa là kho cứu hộ chứa lợi khuẩn tái sinh sau tiêu chảy.',
    references: [{ title: 'Appendix Function', source: 'NIH' }]
  }
];
