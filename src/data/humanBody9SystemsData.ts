import { BodySystemItem } from '../types';

export const HUMAN_BODY_9_SYSTEMS: BodySystemItem[] = [
  // ==========================================
  // 1. 🦴 HỆ VẬN ĐỘNG
  // ==========================================
  {
    id: 'locomotor',
    number: 1,
    iconEmoji: '🦴',
    name: 'HỆ VẬN ĐỘNG',
    latinName: 'Systema Locomotorium',
    tagline: 'Khung nâng đỡ vững chắc, đòn bẩy cử động và lớp áo giáp bảo vệ nội tạng',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.6)',
    borderColor: 'border-sky-500/40',
    generalFunction: {
      core: 'Nâng đỡ cơ thể + Bảo vệ nội quan + Tạo chuyển động linh hoạt + Sinh máu và dự trữ khoáng chất',
      keyPhrase: 'Bộ xương (Đòn bẩy & Nâng đỡ) ⟷ Khớp (Liên kết cử động) ⟷ Hệ cơ (Sinh lực kéo)',
      description:
        'Hệ vận động là sự phối hợp hoàn hảo giữa bộ xương (khung nâng đỡ thụ động) và hệ cơ (động cơ chủ động). Xương liên kết nhau qua các khớp tạo nên khung sườn bảo vệ các cơ quan trọng yếu, tủy xương sản sinh hồng cầu bạch cầu, cơ co rút sinh lực đẩy cơ thể di chuyển và tạo tư thế.',
      highlights: [
        'Nâng đỡ toàn bộ trọng lượng và định hình vóc dáng cơ thể',
        'Che chở và bảo vệ tuyệt đối các cơ quan mong manh (hộp sọ bảo vệ não, lồng ngực bảo vệ tim phổi)',
        'Là nơi bám của các gân cơ, tạo đòn bẩy cơ học thực hiện mọi cử động',
        'Tủy đỏ trong xương là "nhà máy" sinh máu liên tục',
        'Kho dự trữ khoáng chất quan trọng, đặc biệt là Calcium (Canxi) và Phosphate'
      ]
    },
    structureOverview: {
      mainComponents: ['Bộ xương (Khoảng 206 xương)', 'Các khớp xương', 'Hệ cơ (Cơ vân, Cơ trơn, Cơ tim)'],
      description: 'Hệ vận động gồm 2 thành phần lớn: Bộ xương + Hệ cơ. Bộ xương gồm khoảng 206 xương ở người trưởng thành, liên kết bởi hệ thống khớp phong phú. Hệ cơ gồm hơn 600 cơ với 3 loại mô cơ đặc thù.',
      flowOrDivision: [
        {
          title: 'A. BỘ XƯƠNG (KHOẢNG 206 XƯƠNG)',
          items: [
            'Xương đầu: Hộp sọ (bảo vệ não), các xương mặt',
            'Xương thân: Cột sống (trục đỡ chính), xương sườn, xương ức (tạo lồng ngực)',
            'Xương chi: Xương chi trên (cánh tay, cẳng tay, bàn tay) và xương chi dưới (xương chậu, đùi, cẳng chân, bàn chân)',
            'Các khớp: Nơi các xương tiếp giáp và liên kết với nhau'
          ]
        },
        {
          title: 'B. HỆ CƠ (HƠN 600 CƠ VỚI 3 LOẠI MÔ CƠ)',
          items: [
            'Cơ vân / cơ xương: Gắn liền với xương, giúp cơ thể vận động theo ý muốn',
            'Cơ trơn: Cấu tạo nên thành nhiều cơ quan nội tạng (dạ dày, ruột, mạch máu, bàng quang...) hoạt động vô thức',
            'Cơ tim: Loại cơ đặc biệt chỉ có ở thành tim, co bóp nhịp nhàng, bền bỉ tự động suốt đời'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'skeleton_bones',
        name: 'Bộ Xương (Khoảng 206 Xương)',
        nameEn: 'Human Skeleton (206 Bones)',
        latinName: 'Systema Sceleti',
        category: 'A. Bộ xương',
        illustrationType: 'skeleton',
        color: '#e2e8f0',
        accentColor: '#38bdf8',
        summary: 'Khung cấu trúc cứng cáp gồm 206 xương chia thành xương đầu, xương thân và xương các chi.',
        structure: 'Cấu tạo chủ yếu từ mô xương (chất hữu cơ ossein tạo độ dẻo dai và muối khoáng canxi/photphat tạo độ cứng rắn). Bên ngoài là màng xương và mô xương cứng đặc, bên trong là mô xương xốp chứa tủy xương (tủy đỏ tạo máu và tủy vàng tích trữ mỡ). Gồm: Xương đầu (hộp sọ, xương mặt); Xương thân (cột sống, xương sườn, xương ức); Xương chi (chi trên và chi dưới).',
        structurePoints: [
          'Mô xương ngoài khá cứng, chịu nén và chịu uốn tốt',
          'Tủy xương nằm bên trong xoang tủy và các hốc xương xốp',
          'Xương đầu: Hộp sọ chứa não và xương mặt',
          'Xương thân: 33-34 đốt sống trục giữa và 12 đôi xương sườn nối xương ức',
          'Xương chi: Đòn bẩy vận động chi trên và chi dưới'
        ],
        functions: [
          'Nâng đỡ toàn bộ cơ thể đứng vững trong không gian',
          'Bảo vệ cơ quan bên trong (hộp sọ chở che não bộ, lồng ngực bảo vệ tim và phổi, khung chậu bảo vệ cơ quan sinh dục)',
          'Là nơi cơ bám tạo điểm tựa đòn bẩy cơ học sinh lực vận động',
          'Tủy xương tham gia tạo máu (sinh ra hồng cầu, bạch cầu và tiểu cầu mới mỗi ngày)',
          'Là kho dự trữ lớn nhất của một số khoáng chất thiết yếu như calcium (canxi) và phosphate'
        ]
      },
      {
        id: 'joints',
        name: 'Các Khớp Xương',
        nameEn: 'Joints & Articulations',
        latinName: 'Articulationes',
        category: 'A. Bộ xương',
        illustrationType: 'joint',
        color: '#67e8f9',
        accentColor: '#0891b2',
        summary: 'Vị trí tiếp giáp giữa các đầu xương giúp xương liên kết vững chãi và tạo chuyển động.',
        structure: 'Khớp là nơi tiếp giáp giữa hai hay nhiều xương. Cấu tạo gồm diện khớp bọc lớp sụn khớp nhẵn bóng đàn hồi, bao khớp kín có màng hoạt dịch tiết chất dịch bôi trơn (dịch khớp), và hệ thống dây chằng ngoài khớp giữ vững liên kết. Phân loại thành: Khớp động (khớp vai, khớp gối, khớp háng), Khớp bán động (đĩa đệm cột sống), Khớp bất động (đường khớp hộp sọ).',
        structurePoints: [
          'Sụn khớp giảm ma sát và phân tán lực chấn động',
          'Bao hoạt dịch tiết dịch nhờn bôi trơn cử động',
          'Dây chằng liên kết giữ vững hai đầu xương không bị trật khớp'
        ],
        functions: [
          'Giúp các xương liên kết chặt chẽ thành một khối thống nhất',
          'Tạo chuyển động linh hoạt và đa dạng theo các trục xoay (gập, duỗi, xoay, khép, mở)',
          'Giảm xóc, hấp thụ và phân tán xung lực tác động lên xương khi chạy nhảy'
        ]
      },
      {
        id: 'skeletal_muscle',
        name: 'Cơ Vân / Cơ Xương',
        nameEn: 'Skeletal Muscle',
        latinName: 'Musculus Skeletalis',
        category: 'B. Hệ cơ',
        illustrationType: 'skeletal_muscle',
        color: '#f87171',
        accentColor: '#dc2626',
        summary: 'Các bắp thịt bám vào xương qua gân, co rút dưới sự điều khiển theo ý muốn của não bộ.',
        structure: 'Cấu tạo từ hàng triệu sợi cơ có vân ngang (actin và myosin xen kẽ). Các sợi cơ tập hợp thành bó cơ, bọc trong màng liên kết và gắn chặt vào đầu xương thông qua các gân cơ dẻo dai. Nhận sợi thần kinh vận động từ vỏ não.',
        structurePoints: [
          'Sợi cơ có vân ngang rõ rệt',
          'Hai đầu cơ thu hẹp thành gân bám chắc vào màng xương',
          'Chứa nguồn năng lượng ATP và glycogen dồi dào'
        ],
        functions: [
          'Giúp vận động theo ý muốn (đi lại, chạy, nhảy, cầm nắm, biểu cảm gương mặt)',
          'Duy trì tư thế đứng thẳng, cân bằng và chống lại trọng lực',
          'Sinh nhiệt sưởi ấm cơ thể khi co cơ (run rẩy khi trời lạnh để làm ấm)'
        ]
      },
      {
        id: 'smooth_muscle',
        name: 'Cơ Trơn',
        nameEn: 'Smooth Muscle',
        latinName: 'Musculus Nonstriatus',
        category: 'B. Hệ cơ',
        illustrationType: 'smooth_muscle',
        color: '#fbbf24',
        accentColor: '#d97706',
        summary: 'Mô cơ nằm ở thành các cơ quan nội tạng rỗng, co giãn tự động không theo ý muốn.',
        structure: 'Gồm các tế bào cơ đơn nhân hình thoi thuôn dài, không có vân ngang. Sắp xếp thành các lớp cơ vòng và cơ dọc ở thành các tạng rỗng. Chịu sự chi phối của hệ thần kinh thực vật tự chủ.',
        structurePoints: [
          'Có ở thành nhiều cơ quan nội tạng: dạ dày, ruột, phế quản, bàng quang, mạch máu',
          'Không có vân ngang, sợi thuôn hình thoi',
          'Co bóp chậm, bền bỉ và không mỏi'
        ],
        functions: [
          'Tạo các đợt co bóp nhu động đẩy thức ăn dọc theo ống tiêu hóa',
          'Co thắt hoặc giãn nở đường thở và mạch máu để điều hòa huyết áp và lưu lượng khí',
          'Hỗ trợ tống xuất chất lỏng (nước tiểu ở bàng quang, dịch mật ở túi mật)'
        ]
      },
      {
        id: 'cardiac_muscle',
        name: 'Cơ Tim',
        nameEn: 'Cardiac Muscle',
        latinName: 'Musculus Myocardii',
        category: 'B. Hệ cơ',
        illustrationType: 'cardiac_muscle',
        color: '#f43f5e',
        accentColor: '#e11d48',
        summary: 'Mô cơ đặc biệt chỉ có ở quả tim, tự co bóp nhịp nhàng liên tục suốt đời.',
        structure: 'Các tế bào cơ tim có vân ngang nhưng phân nhánh nối kết nhau qua các đĩa cài (intercalated discs), giúp điện thế thần kinh lan truyền gần như đồng thời qua toàn bộ khối cơ. Tự phát nhịp nhờ hệ thống nút xoang nhĩ.',
        structurePoints: [
          'Chỉ hiện diện duy nhất ở thành cơ tim',
          'Sợi cơ phân nhánh đan xen với các đĩa liên hợp',
          'Mạng lưới mao mạch nuôi dưỡng dày đặc bậc nhất'
        ],
        functions: [
          'Tạo hoạt động co bóp liên tục của tim để bơm máu đi khắp cơ thể',
          'Hoạt động tự động, không phụ thuộc vào ý thức và cực kỳ bền bỉ không ngừng nghỉ'
        ]
      }
    ]
  },

  // ==========================================
  // 2. 🍚 HỆ TIÊU HÓA
  // ==========================================
  {
    id: 'digestive',
    number: 2,
    iconEmoji: '🍚',
    name: 'HỆ TIÊU HÓA',
    latinName: 'Systema Digestorium',
    tagline: 'Bộ máy biến thức ăn thành dưỡng chất sống và đào thải chất cặn bã',
    color: '#fb923c',
    glowColor: 'rgba(251, 146, 60, 0.6)',
    borderColor: 'border-amber-500/40',
    generalFunction: {
      core: 'Tiếp nhận → Tiêu hóa → Hấp thụ → Thải bã',
      keyPhrase: 'Biến thức ăn thành những chất mà cơ thể có thể hấp thụ và sử dụng',
      description:
        'Hệ tiêu hóa biến đổi thức ăn phức tạp (cơm, thịt, rau, dầu mỡ...) thành các phân tử nhỏ (glucose, axit amin, axit béo, vitamin, khoáng chất) để đưa vào máu nuôi dưỡng tế bào, đồng thời gom lọc các chất xơ không tiêu hóa được để tạo phân và đào thải ra ngoài.',
      highlights: [
        'Tiếp nhận thức ăn qua khoang miệng',
        'Nghiền nhỏ cơ học kết hợp tiêu hóa hóa học bằng enzyme chuyên biệt',
        'Hấp thụ tối đa chất dinh dưỡng qua bề mặt nhung mao ruột non',
        'Tái hấp thụ nước và điện giải tại ruột già',
        'Đóng khuôn và đào thải phân cặn bã ra môi trường ngoài qua hậu môn'
      ]
    },
    structureOverview: {
      mainComponents: ['Ống tiêu hóa', 'Các tuyến tiêu hóa / Cơ quan phụ quan trọng'],
      description: 'Hệ tiêu hóa chia thành: Ống tiêu hóa (chuỗi liên tục từ miệng đến hậu môn) + Các tuyến tiêu hóa tiết enzyme và dịch mật trợ giúp.',
      flowOrDivision: [
        {
          title: 'ỐNG TIÊU HÓA (THEO THỨ TỰ DI CHUYỂN CỦA THỨC ĂN)',
          items: [
            'Miệng: Tiếp nhận thức ăn, nhai đảo và tiêu hóa tinh bột ban đầu',
            'Hầu: Đoạn giao ngã tư giữa đường tiêu hóa và đường hô hấp',
            'Thực quản: Dẫn thức ăn xuống dạ dày nhờ các đợt nhu động cơ',
            'Dạ dày: Chứa, nhào trộn và phân giải protein nhờ dịch vị axit',
            'Ruột non: Nơi tiêu hóa và hấp thụ phần lớn chất dinh dưỡng',
            'Ruột già: Hấp thụ thêm nước, khoáng chất và tạo khuôn phân',
            'Trực tràng – hậu môn: Chứa tạm thời và thải phân ra ngoài'
          ]
        },
        {
          title: 'CÁC CƠ QUAN PHỤ / TUYẾN TIÊU HÓA QUAN TRỌNG',
          items: [
            'Tuyến nước bọt: Tiết nước bọt chứa men amylase tiêu hóa tinh bột',
            'Gan: Sản xuất mật, chuyển hóa dinh dưỡng, dự trữ glycogen, khử độc',
            'Túi mật: Dự trữ và cô đặc dịch mật',
            'Tuyến tụy: Tiết dịch tụy chứa nhiều enzyme tiêu hóa cực mạnh'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'mouth',
        name: 'Miệng (Khoang Miệng)',
        nameEn: 'Mouth & Oral Cavity',
        latinName: 'Cavitas Oris',
        category: 'Ống tiêu hóa',
        illustrationType: 'mouth',
        color: '#f43f5e',
        accentColor: '#e11d48',
        summary: 'Cửa ngõ tiếp nhận thức ăn, nghiền xé cơ học và khởi đầu phân giải tinh bột.',
        structure: 'Gồm môi, răng (răng cửa cắt, răng nanh xé, răng hàm nghiền), lưỡi với các cơ vận động linh hoạt và lỗ đổ của các tuyến nước bọt mang tai, dưới hàm, dưới lưỡi.',
        functions: [
          'Tiếp nhận thức ăn',
          'Răng nghiền xé thức ăn thành các mẩu nhỏ',
          'Lưỡi đảo trộn thức ăn với nước bọt và hỗ trợ nuốt',
          'Nước bọt (chứa enzyme amylase) bắt đầu quá trình tiêu hóa tinh bột chín thành đường mantose'
        ]
      },
      {
        id: 'pharynx_throat',
        name: 'Hầu (Họng Tiêu Hóa)',
        nameEn: 'Pharynx',
        latinName: 'Pharynx',
        category: 'Ống tiêu hóa',
        illustrationType: 'pharynx',
        color: '#ec4899',
        accentColor: '#be185d',
        summary: 'Đoạn giao ngã tư giữa đường tiêu hóa và hô hấp, điều hướng thức ăn vào thực quản.',
        structure: 'Đoạn ống hình phễu cấu tạo từ các cơ co thắt họng, niêm mạc lót biểu mô, phía trước có nắp thanh môn (sụn nắp thanh quản).',
        functions: [
          'Là đoạn giao giữa đường tiêu hóa và đường hô hấp',
          'Thực hiện phản xạ nuốt: Khi nuốt, nắp thanh môn đậy kín đường thở để thức ăn trượt an toàn vào thực quản mà không lọt vào khí quản'
        ]
      },
      {
        id: 'esophagus',
        name: 'Thực Quản',
        nameEn: 'Esophagus',
        latinName: 'Oesophagus',
        category: 'Ống tiêu hóa',
        illustrationType: 'esophagus',
        color: '#d946ef',
        accentColor: '#a21caf',
        summary: 'Ống cơ dài ~25cm đưa thức ăn một chiều từ miệng xuống dạ dày nhờ sóng nhu động.',
        structure: 'Ống cơ rỗng nối từ hạ họng đến tâm vị dạ dày, thành có 2 lớp cơ (cơ vòng và cơ dọc) cùng lớp niêm mạc tiết chất nhầy bôi trơn.',
        functions: [
          'Đưa thức ăn xuống dạ dày nhờ nhu động (các làn sóng co bóp tuần tự của thành cơ)',
          'Ngăn dịch dạ dày trào ngược lên họng nhờ cơ thắt thực quản dưới'
        ]
      },
      {
        id: 'stomach',
        name: 'Dạ Dày (Bao Tử)',
        nameEn: 'Stomach',
        latinName: 'Gaster / Ventriculus',
        category: 'Ống tiêu hóa',
        illustrationType: 'stomach',
        color: '#f97316',
        accentColor: '#c2410c',
        summary: 'Túi cơ hình chữ J chứa, nhào nghiền thức ăn và tiêu hóa protein bằng dịch vị axit.',
        structure: 'Phần phình to nhất của ống tiêu hóa gồm tâm vị, đáy vị, thân vị, hang môn vị và môn vị. Thành cơ dày gồm 3 lớp (dọc, vòng, chéo), niêm mạc chứa nhiều tuyến tiết axit HCl và enzyme pepsinogen.',
        functions: [
          'Chứa và nhào trộn thức ăn cơ học thành dạng nhuyễn (dưỡng trấp)',
          'Dịch vị giàu axit HCl và pepsin giúp tiêu hóa hóa học, đặc biệt là phân cắt protein',
          'Tiêu diệt phần lớn vi khuẩn có hại trong thức ăn nhờ môi trường axit mạnh (pH 1.5 - 2)'
        ]
      },
      {
        id: 'small_intestine',
        name: 'Ruột Non',
        nameEn: 'Small Intestine',
        latinName: 'Intestinum Tenue',
        category: 'Ống tiêu hóa',
        illustrationType: 'small_intestine',
        color: '#eab308',
        accentColor: '#a16207',
        summary: 'Cơ quan trung tâm tiêu hóa và hấp thụ phần lớn chất dinh dưỡng của cơ thể.',
        structure: 'Đoạn ống dài 5-6 mét uốn khúc gồm tá tràng, hỗng tràng và hồi tràng. Bề mặt niêm mạc có vô số nếp gấp, nhung mao và vi nhung mao giúp tăng diện tích bề mặt hấp thụ lên tới hàng trăm mét vuông, bao bọc bởi mạng mao mạch máu và mao mạch bạch huyết dày đặc.',
        functions: [
          'Tiêu hóa phần lớn thức ăn nhờ sự phối hợp của dịch tụy, dịch mật và dịch ruột',
          'Hấp thụ phần lớn chất dinh dưỡng (glucose, axit amin, axit béo, vitamin, khoáng chất) vào máu và hệ bạch huyết',
          'Cấu trúc nếp gấp, nhung mao và vi nhung mao làm tăng diện tích hấp thụ lên gấp hàng trăm lần'
        ]
      },
      {
        id: 'large_intestine',
        name: 'Ruột Già (Đại Tràng)',
        nameEn: 'Large Intestine / Colon',
        latinName: 'Intestinum Crassum',
        category: 'Ống tiêu hóa',
        illustrationType: 'large_intestine',
        color: '#84cc16',
        accentColor: '#4d7c0f',
        summary: 'Hấp thụ lượng nước còn lại, nuôi dưỡng hệ vi sinh và đóng khuôn hình thành phân.',
        structure: 'Dài khoảng 1.5 mét gồm manh tràng (kèm ruột thừa), kết tràng lên, kết tràng ngang, kết tràng xuống và kết tràng sigma, có các dải cơ dọc thắt thành ngấn bọc.',
        functions: [
          'Hấp thụ thêm nước và một số chất khoáng hòa tan từ cặn bã tiêu hóa',
          'Hệ vi sinh vật đường ruột lên men chất xơ và tổng hợp một số vitamin (vitamin K, vitamin nhóm B)',
          'Hình thành và đóng khuôn phân trước khi chuyển xuống trực tràng'
        ]
      },
      {
        id: 'rectum_anus',
        name: 'Trực Tràng – Hậu Môn',
        nameEn: 'Rectum & Anus',
        latinName: 'Rectum et Anus',
        category: 'Ống tiêu hóa',
        illustrationType: 'rectum_anus',
        color: '#10b981',
        accentColor: '#047857',
        summary: 'Đoạn cuối cùng của ống tiêu hóa giữ chức năng lưu trữ tạm thời và tống xuất chất thải.',
        structure: 'Trực tràng là đoạn ống thẳng dài khoảng 12-15cm tiếp nối với ống hậu môn. Có cơ thắt hậu môn trong (cơ trơn vô thức) và cơ thắt hậu môn ngoài (cơ vân chủ động theo ý muốn).',
        functions: [
          'Chứa và lưu trữ phân tạm thời',
          'Điều khiển phản xạ và động tác rặn để thải phân ra ngoài một cách chủ động và vệ sinh'
        ]
      },
      {
        id: 'liver',
        name: 'Gan',
        nameEn: 'Liver',
        latinName: 'Hepar',
        category: 'Cơ quan phụ',
        illustrationType: 'liver',
        color: '#b91c1c',
        accentColor: '#7f1d1d',
        summary: 'Nhà máy sinh hóa lớn nhất cơ thể: sản xuất dịch mật, khử độc và chuyển hóa dưỡng chất.',
        structure: 'Cơ quan lớn nhất trong khoang bụng nằm dưới cơ hoành bên phải, nặng khoảng 1.4 - 1.6kg, gồm thùy phải, thùy trái và mạng lưới tiểu thùy gan xoay quanh tĩnh mạch cửa.',
        functions: [
          'Sản xuất mật (chứa muối mật giúp nhũ tương hóa chất béo để tiêu hóa)',
          'Chuyển hóa nhiều chất: chuyển hóa carbohydrate, lipid, protein',
          'Dự trữ glycogen (năng lượng dự trữ), sắt và các vitamin thiết yếu',
          'Khử độc một số chất (chất độc sinh ra từ chuyển hóa hoặc thuốc, rượu bia)'
        ]
      },
      {
        id: 'gallbladder',
        name: 'Túi Mật',
        nameEn: 'Gallbladder',
        latinName: 'Vesica Biliaris',
        category: 'Cơ quan phụ',
        illustrationType: 'gallbladder',
        color: '#22c55e',
        accentColor: '#15803d',
        summary: 'Túi nhỏ hình quả lê mặt dưới gan lưu trữ và cô đặc mật trước khi đổ vào tá tràng.',
        structure: 'Túi cơ màng hình quả lê dài 7-10cm gắn ở mặt dưới gan, nối với ống túi mật rồi đổ vào ống mật chủ.',
        functions: [
          'Dự trữ dịch mật do tế bào gan liên tục sản xuất',
          'Cô đặc dịch mật (rút bớt nước tăng nồng độ muối mật lên 5-10 lần)',
          'Co bóp tống mật vào tá tràng ruột non khi có thức ăn chứa chất béo'
        ]
      },
      {
        id: 'pancreas',
        name: 'Tuyến Tụy',
        nameEn: 'Pancreas',
        latinName: 'Pancreas',
        category: 'Cơ quan phụ',
        illustrationType: 'pancreas',
        color: '#f59e0b',
        accentColor: '#b45309',
        summary: 'Tuyến pha vừa tiết dịch tiêu hóa mạnh vào ruột non, vừa tiết insulin vào máu.',
        structure: 'Tuyến thuôn dài hình chiếc lá nằm sau phúc mạc ngang mức dạ dày, gồm đầu tụy, thân tụy và đuôi tụy; ống tụy chính đổ dịch vào tá tràng.',
        functions: [
          'Tiết dịch tụy chứa nhiều enzyme tiêu hóa mạnh (amylase tiêu hóa tinh bột, lipase tiêu hóa chất béo, trypsin & chymotrypsin tiêu hóa protein)',
          'Tiết dịch kiềm natri hydrocarbonat (NaHCO3) trung hòa axit dạ dày bảo vệ niêm mạc ruột non',
          '(Đồng thời có chức năng nội tiết: tiết hormone insulin và glucagon điều hòa đường huyết)'
        ]
      }
    ]
  },

  // ==========================================
  // 3. 🫁 HỆ HÔ HẤP
  // ==========================================
  {
    id: 'respiratory',
    number: 3,
    iconEmoji: '🫁',
    name: 'HỆ HÔ HẤP',
    latinName: 'Systema Respiratorium',
    tagline: 'Cầu nối trao đổi khí kỳ diệu, tiếp nạp Oxy nuôi sống tế bào và giải phóng CO2',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.6)',
    borderColor: 'border-cyan-500/40',
    generalFunction: {
      core: 'Đưa O₂ vào cơ thể và loại CO₂ ra ngoài',
      keyPhrase: 'Không khí ngoài ⟷ Đường dẫn khí (Mũi → Họng → Thanh quản → Khí quản → Phế quản → Phế nang) ⟷ Máu',
      description:
        'Hệ hô hấp thực hiện nhiệm vụ trao đổi khí liên tục không ngừng: lấy khí Oxy (O2) từ bầu khí quyển đưa vào hồng cầu máu để nuôi tế bào hô hấp tạo năng lượng ATP, đồng thời thu nhận khí Carbonic (CO2) - chất độc hại sinh ra từ chuyển hóa tế bào - để thở thải ra môi trường.',
      highlights: [
        'Lọc sạch bụi mịn, sưởi ấm và làm ẩm dòng khí hít vào',
        'Dẫn truyền luồng khí an toàn sâu vào hai lá phổi',
        'Trao đổi khí O2 và CO2 tức thì qua màng phế nang - mao mạch siêu mỏng',
        'Phát âm tạo giọng nói qua thanh quản',
        'Điều hòa độ pH toan kiềm của máu'
      ]
    },
    structureOverview: {
      mainComponents: ['Đường hô hấp (Mũi → Họng → Thanh quản → Khí quản → Phế quản → Tiểu phế quản → Phế nang)', 'Hai lá phổi'],
      description: 'Hệ hô hấp gồm đường dẫn khí (từ mũi xuống các nhánh phế nang) và cơ quan trao đổi khí chính là hai lá phổi.',
      flowOrDivision: [
        {
          title: 'ĐƯỜNG HÔ HẤP THEO THỨ TỰ LUỒNG KHÍ ĐI VÀO',
          items: [
            'Mũi: Lọc bụi, làm ấm và làm ẩm không khí',
            'Họng: Dẫn không khí xuống đường hô hấp dưới',
            'Thanh quản: Dẫn khí và tham gia phát âm tạo tiếng',
            'Khí quản: Ống sụn dẫn không khí xuống hai phế quản chính',
            'Phế quản & Tiểu phế quản: Phân nhánh cây phế quản đưa khí vào từng lá phổi',
            'Phế nang: Nơi trao đổi khí chủ yếu giữa không khí và máu mao mạch'
          ]
        },
        {
          title: 'CƠ QUAN CHÍNH TRAO ĐỔI KHÍ',
          items: [
            'Phổi (2 lá phổi): Chứa hàng trăm triệu phế nang thực hiện chức năng thông khí và khuếch tán khí'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'nose',
        name: 'Mũi (Khoang Mũi)',
        nameEn: 'Nose & Nasal Cavity',
        latinName: 'Nasus',
        category: 'Đường hô hấp',
        illustrationType: 'nose',
        color: '#38bdf8',
        accentColor: '#0284c7',
        summary: 'Cửa ngõ đầu tiên đón luồng không khí, lọc bụi bẩn, làm ấm và làm ẩm.',
        structure: 'Gồm tháp mũi ngoài và hai hốc mũi trong có vách ngăn, các cuốn mũi (trên, giữa, dưới), phủ lớp niêm mạc có lông mao và mạng mao mạch máu sưởi ấm dày đặc.',
        functions: [
          'Lọc bụi và vi sinh vật nhờ hệ thống lông mũi và chất nhầy niêm mạc',
          'Làm ấm không khí nhờ mạng lưới mao mạch máu phong phú',
          'Làm ẩm không khí trước khi đi vào đường hô hấp sâu',
          'Hỗ trợ cảm nhận mùi (khứu giác) và cộng hưởng âm thanh khi nói'
        ]
      },
      {
        id: 'pharynx_resp',
        name: 'Họng (Hầu Hô Hấp)',
        nameEn: 'Pharynx (Throat)',
        latinName: 'Pharynx',
        category: 'Đường hô hấp',
        illustrationType: 'throat',
        color: '#60a5fa',
        accentColor: '#2563eb',
        summary: 'Đoạn ngã ba tiếp nhận luồng khí từ mũi/miệng để dẫn xuống thanh quản.',
        structure: 'Ống cơ liên kết lót niêm mạc chia thành tỵ hầu, khẩu hầu và thanh hầu, có các khối mô lympho bảo vệ (amidan, VA).',
        functions: [
          'Dẫn không khí xuống đường hô hấp dưới',
          'Bảo vệ cửa ngõ miễn dịch chống vi khuẩn xâm nhập bằng các hạch amidan'
        ]
      },
      {
        id: 'larynx',
        name: 'Thanh Quản',
        nameEn: 'Larynx (Voice Box)',
        latinName: 'Larynx',
        category: 'Đường hô hấp',
        illustrationType: 'larynx',
        color: '#818cf8',
        accentColor: '#4f46e5',
        summary: 'Cơ quan dẫn khí kết hợp phát âm, bảo vệ đường thở bằng nắp thanh môn.',
        structure: 'Khung cấu tạo gồm sụn giáp ("trái táo Adam"), sụn nhẫn, sụn phễu và sụn nắp thanh môn, bên trong có 2 nếp dây thanh âm căng ngang.',
        functions: [
          'Dẫn khí đi xuống khí quản',
          'Tham gia phát âm: Luồng khí thở ra làm rung hai dây thanh âm tạo nên giọng nói',
          'Đóng nắp thanh môn ngăn dị vật và thức ăn rơi vào khí quản khi nuốt'
        ]
      },
      {
        id: 'trachea',
        name: 'Khí Quản',
        nameEn: 'Trachea (Windpipe)',
        latinName: 'Trachea',
        category: 'Đường hô hấp',
        illustrationType: 'trachea',
        color: '#a78bfa',
        accentColor: '#7c3aed',
        summary: 'Ống dẫn khí chính dài ~11-13cm gồm các vòng sụn hình chữ C không bao giờ bị xẹp.',
        structure: 'Đoạn ống sụn hình chữ C gồm 16-20 vòng sụn xếp chồng, phía sau là cơ trơn ép sát thực quản, lòng ống lót biểu mô trụ giả tầng có lông chuyển liên tục quét ngược lên trên.',
        functions: [
          'Dẫn không khí xuống hai phế quản chính',
          'Hệ thống lông chuyển quét bụi bẩn và đờm nhầy ngược lên họng để tống ra ngoài'
        ]
      },
      {
        id: 'bronchi',
        name: 'Phế Quản & Cây Phế Quản',
        nameEn: 'Bronchi & Bronchial Tree',
        latinName: 'Arbor Bronchialis',
        category: 'Đường hô hấp',
        illustrationType: 'bronchi',
        color: '#2dd4bf',
        accentColor: '#0d9488',
        summary: 'Hai nhánh chính phân chia khí quản đi sâu vào hai lá phổi và phân nhánh liên tiếp.',
        structure: 'Khí quản chẽ đôi thành phế quản gốc phải và trái, tiếp tục chia nhánh thành phế quản thùy, phân thùy và các tiểu phế quản tận nhỏ li ti.',
        functions: [
          'Dẫn khí vào từng phổi và phân phối luồng khí đều khắp các vùng nhu mô phổi',
          'Điều tiết lượng khí lưu thông bằng sự co giãn của các lớp cơ trơn tiểu phế quản'
        ]
      },
      {
        id: 'alveoli',
        name: 'Phế Nang',
        nameEn: 'Alveoli',
        latinName: 'Alveoli Pulmonis',
        category: 'Đường hô hấp',
        illustrationType: 'alveoli',
        color: '#34d399',
        accentColor: '#059669',
        summary: 'Nơi diễn ra kỳ tích trao đổi khí O2 và CO2 giữa không khí và máu.',
        structure: 'Túi khí siêu nhỏ tập hợp thành chùm phế nang (khoảng 300 - 500 triệu phế nang ở 2 phổi). Thành phế nang cực kỳ mỏng (chỉ 1 lớp tế bào biểu mô) và được bao quanh bởi mạng mao mạch dày đặc, phủ chất hoạt diện surfactant chống xẹp.',
        functions: [
          'Đây là nơi trao đổi khí chủ yếu của toàn bộ hệ hô hấp',
          'O₂ từ không khí phế nang khuếch tán qua màng mỏng → ngấm vào máu mao mạch gắn với hemoglobin',
          'CO₂ từ máu mao mạch khuếch tán ngược lại → vào phế nang → theo dòng khí thở ra ngoài'
        ]
      },
      {
        id: 'lungs',
        name: 'Phổi (Hai Lá Phổi)',
        nameEn: 'Lungs',
        latinName: 'Pulmones',
        category: 'Cơ quan trao đổi khí',
        illustrationType: 'lungs',
        color: '#06b6d4',
        accentColor: '#0891b2',
        summary: 'Cơ quan chính thực hiện trao đổi khí, đàn hồi theo nhịp nâng hạ của lồng ngực.',
        structure: 'Gồm phổi phải (3 thùy: trên, giữa, dưới) và phổi trái (2 thùy: trên, dưới) mô xốp đàn hồi, bọc trong màng phổi hai lá có khoang màng phổi áp suất âm giúp phổi nở theo lồng ngực.',
        functions: [
          'Là cơ quan chính thực hiện trao đổi khí giữa cơ thể và môi trường ngoài',
          'Phối hợp với cơ hoành và cơ liên sườn tạo nên chu kỳ hít vào - thở ra nhịp nhàng 16-20 lần/phút'
        ]
      }
    ]
  },

  // ==========================================
  // 4. ❤️ HỆ TUẦN HOÀN
  // ==========================================
  {
    id: 'circulatory',
    number: 4,
    iconEmoji: '❤️',
    name: 'HỆ TUẦN HOÀN',
    latinName: 'Systema Cardiovasculare',
    tagline: 'Mạng lưới giao thông vận chuyển kỳ vĩ mang nhựa sống đến từng tế bào',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.6)',
    borderColor: 'border-red-500/40',
    generalFunction: {
      core: 'Vận chuyển + Bảo vệ + Điều hòa môi trường trong cơ thể',
      keyPhrase: 'Tim (Động cơ bơm) ⟷ Mạch máu (Mạng lưới giao thông) ⟷ Máu (Dòng phương tiện)',
      description:
        'Hệ tuần hoàn là hệ thống vận chuyển trung tâm: đưa Oxy từ phổi và dưỡng chất từ ruột đến từng tế bào; gom CO2 đưa về phổi và chất cặn bã về thận bài tiết; đồng thời bạch cầu bảo vệ cơ thể khỏi nhiễm trùng, tiểu cầu cầm máu và máu điều hòa thân nhiệt, cân bằng nội môi.',
      highlights: [
        'Vận chuyển O2, glucose, axit amin, hormone và kháng thể đến mọi tế bào',
        'Thu gom CO2, ure, axit uric đưa đến cơ quan bài tiết thải bỏ',
        'Bảo vệ cơ thể nhờ bạch cầu thực bào và kháng thể miễn dịch',
        'Đông máu hàn gắn vết thương mạch máu nhờ tiểu cầu và fibrinogen',
        'Điều hòa thân nhiệt (phân phối nhiệt lượng khắp cơ thể) và cân bằng pH nội môi'
      ]
    },
    structureOverview: {
      mainComponents: ['Tim (Động cơ bơm 4 ngăn)', 'Mạch máu (Động mạch, Tĩnh mạch, Mao mạch)', 'Máu (Huyết tương + Các tế bào máu)'],
      description: 'Hệ tuần hoàn gồm 3 thành phần chính: Tim + Mạch máu + Máu. Hoạt động nhịp nhàng theo 2 vòng tuần hoàn: Vòng tuần hoàn nhỏ (tuần hoàn phổi) và Vòng tuần hoàn lớn (tuần hoàn toàn thân).',
      flowOrDivision: [
        {
          title: '1. TIM (MÁY BƠM TỰ ĐỘNG)',
          items: [
            'Tim có 4 ngăn: Tâm nhĩ phải, Tâm thất phải, Tâm nhĩ trái, Tâm thất trái',
            'Có các van tim (van 3 lá, 2 lá, van tổ chim) giúp máu chỉ đi theo một chiều duy nhất',
            'Chức năng: Co bóp để tạo lực đẩy máu đi khắp cơ thể'
          ]
        },
        {
          title: '2. MẠCH MÁU (3 LOẠI CHÍNH)',
          items: [
            'Động mạch: Đưa máu từ tim đi đến các mô cơ quan',
            'Tĩnh mạch: Đưa máu từ các cơ quan thu về lại tim',
            'Mao mạch: Nơi trao đổi O2, CO2, chất dinh dưỡng và chất thải giữa máu và mô'
          ]
        },
        {
          title: '3. MÁU (DÒNG CHẤT LỎNG SINH MỆNH)',
          items: [
            'Hồng cầu: Vận chuyển O2 và một phần CO2',
            'Bạch cầu: Tham gia bảo vệ cơ thể chống nhiễm trùng',
            'Tiểu cầu: Tham gia quá trình đông máu hàn vết thương',
            'Huyết tương: Môi trường lỏng vận chuyển nhiều chất dinh dưỡng, hormone, khoáng'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'heart',
        name: 'Trái Tim (Cơ Tim & 4 Ngăn)',
        nameEn: 'Heart',
        latinName: 'Cor',
        category: 'Tim',
        illustrationType: 'heart',
        color: '#dc2626',
        accentColor: '#991b1b',
        summary: 'Khối cơ rỗng 4 ngăn co bóp nhịp nhàng đẩy máu đi nuôi toàn cơ thể.',
        structure: 'Khối cơ rỗng đặc biệt gồm 4 ngăn: Tâm nhĩ phải (nhận máu nghèo O2 từ tĩnh mạch chủ), Tâm thất phải (bơm máu lên động mạch phổi), Tâm nhĩ trái (nhận máu giàu O2 từ phổi), Tâm thất trái (thành cơ dày nhất, bơm máu vào động mạch chủ đi nuôi cơ thể). Có các van tim (van 3 lá, van 2 lá, van động mạch chủ và van động mạch phổi) giúp máu đi theo một chiều nhất quán.',
        functions: [
          'Co bóp để tạo lực đẩy máu đi khắp cơ thể',
          'Đảm bảo dòng máu lưu thông liên tục một chiều không trào ngược nhờ hệ thống van tim',
          'Bơm khoảng 5-6 lít máu mỗi phút (tương đương hơn 7.500 lít máu mỗi ngày)'
        ]
      },
      {
        id: 'arteries',
        name: 'Động Mạch',
        nameEn: 'Arteries',
        latinName: 'Arteriae',
        category: 'Mạch máu',
        illustrationType: 'arteries',
        color: '#ef4444',
        accentColor: '#b91c1c',
        summary: 'Mạch máu thành dày, đàn hồi chịu áp lực cao đưa máu giàu oxy từ tim đi các cơ quan.',
        structure: 'Thành mạch dày gồm 3 lớp: lớp nội mạc trong, lớp cơ trơn và sợi chun đàn hồi rất dày ở giữa, và lớp áo ngoài liên kết.',
        functions: [
          'Đưa máu từ tim đi đến các mô, cơ quan trong cơ thể',
          'Đàn hồi để biến dòng máu ngắt quãng từng nhát bóp của tim thành dòng máu chảy liên tục'
        ]
      },
      {
        id: 'veins',
        name: 'Tĩnh Mạch',
        nameEn: 'Veins',
        latinName: 'Venae',
        category: 'Mạch máu',
        illustrationType: 'veins',
        color: '#3b82f6',
        accentColor: '#1d4ed8',
        summary: 'Mạch máu thành mỏng, lòng rộng có van một chiều dẫn máu thu về tim.',
        structure: 'Thành mỏng hơn động mạch, lớp cơ mỏng hơn, lòng mạch rộng; ở các tĩnh mạch chi dưới có các van tĩnh mạch một chiều chống dòng máu chảy ngược do trọng lực.',
        functions: [
          'Đưa máu từ các cơ quan và mô trở về tim',
          'Chứa phần lớn thể tích máu của hệ tuần hoàn ở trạng thái nghỉ'
        ]
      },
      {
        id: 'capillaries',
        name: 'Mao Mạch',
        nameEn: 'Capillaries',
        latinName: 'Vasa Capillaria',
        category: 'Mạch máu',
        illustrationType: 'capillaries',
        color: '#a855f7',
        accentColor: '#7e22ce',
        summary: 'Mạng vi mạch siêu nhỏ mỏng manh nối động mạch và tĩnh mạch, nơi diễn ra trao đổi chất.',
        structure: 'Đường kính siêu hiển vi (~5-10 micromet, chỉ vừa một hàng hồng cầu đi qua), thành chỉ gồm một lớp tế bào nội mô mỏng có các lỗ lọc.',
        functions: [
          'Nơi diễn ra sự trao đổi O₂ và CO₂ giữa máu và dịch mô',
          'Trao đổi chất dinh dưỡng (glucose, axit amin, axit béo) và chất thải (ure, creatinin) giữa máu và tế bào'
        ]
      },
      {
        id: 'blood_cells',
        name: 'Máu: Tế Bào Máu & Huyết Tương',
        nameEn: 'Blood Cells & Plasma',
        latinName: 'Sanguis',
        category: 'Máu',
        illustrationType: 'blood_components',
        color: '#e11d48',
        accentColor: '#9f1239',
        summary: 'Dòng mô lỏng gồm huyết tương và 3 loại tế bào: hồng cầu, bạch cầu, tiểu cầu.',
        structure: 'Gồm huyết tương (chiếm ~55% thể tích máu: 90% nước, protein albumin/globulin, điện giải) và các tế bào máu (~45% thể tích): Hồng cầu (hình đĩa lõm 2 mặt không nhân chứa hemoglobin), Bạch cầu (tế bào có nhân bảo vệ miễn dịch), Tiểu cầu (mảnh vỡ tế bào đông máu).',
        functions: [
          'Hồng cầu: Vận chuyển O₂ từ phổi đến tế bào và một phần CO₂ từ tế bào về phổi',
          'Bạch cầu: Tham gia bảo vệ cơ thể chống nhiễm trùng và các tác nhân lạ',
          'Tiểu cầu: Tham gia quá trình đông máu để bịt kín vết thương mạch máu',
          'Huyết tương: Môi trường vận chuyển nhiều chất dinh dưỡng, hormone, khoáng chất trong máu'
        ]
      }
    ]
  },

  // ==========================================
  // 5. 🚽 HỆ BÀI TIẾT
  // ==========================================
  {
    id: 'excretory',
    number: 5,
    iconEmoji: '🚽',
    name: 'HỆ BÀI TIẾT',
    latinName: 'Systema Urinarium',
    tagline: 'Hệ thống thanh lọc lọc sạch máu, loại bỏ chất độc hại và điều hòa cân bằng nội môi',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.6)',
    borderColor: 'border-yellow-500/40',
    generalFunction: {
      core: 'Loại bỏ chất thải và góp phần duy trì cân bằng nước, ion và môi trường trong cơ thể',
      keyPhrase: 'Lọc máu → Tái hấp thu → Bài tiết tiếp → Tạo nước tiểu',
      description:
        'Hệ bài tiết (chủ yếu là hệ tiết niệu) giúp cơ thể liên tục đào thải các sản phẩm cặn bã độc hại của quá trình trao đổi chất (ure, axit uric, creatinin, thuốc, chất độc hòa tan trong nước), đồng thời điều hòa chính xác lượng nước, cân bằng điện giải (Na+, K+, Cl-), áp suất thẩm thấu và duy trì huyết áp ổn định.',
      highlights: [
        'Lọc sạch khoảng 180 lít huyết tương mỗi ngày qua các cầu thận',
        'Tái hấp thu hơn 99% lượng nước và các chất dinh dưỡng cần thiết (glucose, ion)',
        'Bài tiết các chất cặn bã độc hại sinh ra từ quá trình chuyển hóa tế bào',
        'Duy trì hằng tính nội môi, điều hòa cân bằng axit - bazơ (pH máu)',
        'Tiết hormone erythropoietin kích thích tủy xương tạo hồng cầu mới'
      ]
    },
    structureOverview: {
      mainComponents: ['Thận (Đơn vị thận Nephron)', 'Niệu quản', 'Bàng quang', 'Niệu đạo'],
      description: 'Hệ bài tiết nước tiểu gồm các cơ quan nối tiếp nhau theo thứ tự: Thận → Niệu quản → Bàng quang → Niệu đạo.',
      flowOrDivision: [
        {
          title: 'ĐƯỜNG BÀI TIẾT THEO THỨ TỰ DI CHUYỂN CỦA NƯỚC TIỂU',
          items: [
            'Thận (2 quả thận): Lọc máu, tái hấp thu, bài tiết và tạo nước tiểu',
            'Niệu quản (2 ống dẫn): Dẫn nước tiểu từ thận xuống bàng quang',
            'Bàng quang: Chứa nước tiểu tạm thời cho đến khi buồn tiểu',
            'Niệu đạo: Đưa nước tiểu ra ngoài cơ thể khi đi tiểu'
          ]
        },
        {
          title: 'ĐƠN VỊ CẤU TẠO VÀ CHỨC NĂNG CỐT LÕI',
          items: [
            'Nephron (Đơn vị thận): Mỗi thận chứa khoảng 1 triệu nephron',
            'Mỗi nephron gồm: Cầu thận + Nang Bowman + Ống thận + Hệ thống mao mạch quanh ống thận'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'kidneys',
        name: 'Thận (Đôi Thận)',
        nameEn: 'Kidneys',
        latinName: 'Renes',
        category: 'Cơ quan bài tiết chính',
        illustrationType: 'kidney',
        color: '#ca8a04',
        accentColor: '#854d0e',
        summary: 'Hai cơ quan hình hạt đậu lọc sạch máu 50 lần mỗi ngày để tạo nước tiểu.',
        structure: 'Con người có 2 quả thận hình hạt đậu nằm sau phúc mạc hai bên cột sống thắt lưng. Gồm vỏ thận, tủy thận và rốn thận dẫn vào bể thận. Đơn vị cấu tạo và chức năng của thận là Nephron. Mỗi quả thận chứa khoảng 1 triệu nephron.',
        functions: [
          'Thận thực hiện chuỗi quy trình: Lọc máu → Tái hấp thu → Bài tiết → Tạo nước tiểu',
          'Lọc bỏ các chất độc hại, sản phẩm chuyển hóa thừa (ure, axit uric, creatinin)',
          'Điều hòa lượng nước và ion muối khoáng trong cơ thể',
          'Tham gia điều hòa huyết áp và kích thích tủy xương sinh hồng cầu'
        ]
      },
      {
        id: 'nephron',
        name: 'Nephron – Đơn Vị Thận',
        nameEn: 'Nephron (Functional Kidney Unit)',
        latinName: 'Nephronum',
        category: 'Đơn vị cấu tạo vi thể',
        illustrationType: 'nephron',
        color: '#facc15',
        accentColor: '#a16207',
        summary: 'Đơn vị lọc vi thể tinh xảo gồm cầu thận, nang Bowman và hệ ống thận.',
        structure: 'Đơn vị cấu tạo và chức năng cơ bản của thận. Mỗi Nephron có các phần chính: Cầu thận (cuộn mao mạch lọc áp lực), Nang Bowman (bao bọc cầu thận), Ống thận (ống lượn gần, quai Henle, ống lượn xa), và Hệ thống mao mạch quanh ống thận.',
        functions: [
          'Cầu thận và nang Bowman: Lọc huyết tương từ máu tạo thành nước tiểu đầu (khoảng 180 lít/ngày)',
          'Ống thận: Tái hấp thu 99% lượng nước, toàn bộ glucose và các ion cần thiết trở lại mao mạch máu',
          'Ống thận bài tiết tiếp các chất cặn bã, ion H+, K+ dư thừa để tạo thành nước tiểu chính thức (khoảng 1.5 lít/ngày)'
        ]
      },
      {
        id: 'ureters',
        name: 'Niệu Quản',
        nameEn: 'Ureters',
        latinName: 'Ureteres',
        category: 'Đường dẫn niệu',
        illustrationType: 'ureters',
        color: '#f59e0b',
        accentColor: '#b45309',
        summary: 'Hai ống cơ dài khoảng 25-30cm dẫn nước tiểu từ thận xuống bàng quang.',
        structure: 'Hai ống cơ trơn hẹp nối từ bể thận mỗi bên chạy dọc thành sau ổ bụng cắm chéo vào đáy bàng quang.',
        functions: [
          'Dẫn nước tiểu từ thận xuống bàng quang',
          'Tạo các đợt co bóp nhu động cơ trơn đều đặn đẩy từng đợt nước tiểu một chiều xuống bàng quang, có van chống trào ngược'
        ]
      },
      {
        id: 'bladder',
        name: 'Bàng Quang (Bọng Đái)',
        nameEn: 'Urinary Bladder',
        latinName: 'Vesica Urinaria',
        category: 'Chứa nước tiểu',
        illustrationType: 'bladder',
        color: '#fbbf24',
        accentColor: '#d97706',
        summary: 'Túi cơ trơn co giãn có khả năng chứa 300-500ml nước tiểu tạm thời.',
        structure: 'Túi cơ rỗng đàn hồi nằm trong hố chậu bé sau xương mu, thành gồm 3 lớp cơ trơn đan chéo và niêm mạc lót tế bào biểu mô chuyển tiếp có thể giãn rộng khi đầy nước tiểu.',
        functions: [
          'Chứa nước tiểu tạm thời',
          'Thu nhận và lưu trữ nước tiểu cho đến khi đạt thể tích thích hợp để kích hoạt phản xạ buồn tiểu'
        ]
      },
      {
        id: 'urethra',
        name: 'Niệu Đạo',
        nameEn: 'Urethra',
        latinName: 'Urethra',
        category: 'Đường dẫn niệu',
        illustrationType: 'urethra',
        color: '#eab308',
        accentColor: '#854d0e',
        summary: 'Ống dẫn cuối cùng đưa nước tiểu từ bàng quang ra ngoài cơ thể.',
        structure: 'Ống dẫn từ cổ bàng quang ra lỗ tiểu ngoài (ở nữ ngắn khoảng 3-4cm; ở nam dài khoảng 18-20cm đi qua tuyến tiền liệt và dương vật). Có cơ thắt niệu đạo trong (tự động) và cơ thắt niệu đạo ngoài (chủ động).',
        functions: [
          'Đưa nước tiểu ra ngoài khi đi tiểu',
          'Ở nam giới: kiêm luôn chức năng dẫn tinh dịch khi xuất tinh'
        ]
      }
    ]
  },

  // ==========================================
  // 6. 🧠 HỆ THẦN KINH
  // ==========================================
  {
    id: 'nervous',
    number: 6,
    iconEmoji: '🧠',
    name: 'HỆ THẦN KINH',
    latinName: 'Systema Nervosum',
    tagline: 'Trung tâm chỉ huy tối cao, tiếp nhận thông tin, tư duy và điều khiển phản xạ',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.6)',
    borderColor: 'border-purple-500/40',
    generalFunction: {
      core: 'Tiếp nhận thông tin → Xử lý → Đưa ra đáp ứng',
      keyPhrase: 'Kích thích → Thụ thể → Dây thần kinh cảm giác → Trung ương (Não / Tủy) → Cơ quan đáp ứng',
      description:
        'Hệ thần kinh là một trong những hệ điều khiển quan trọng nhất của cơ thể. Nhận thông tin từ các giác quan và nội tạng, phân tích xử lý trong tích tắc ở não và tủy sống, rồi truyền lệnh đáp ứng đến các cơ và tuyến để cơ thể thích ứng tức thì và chính xác.',
      highlights: [
        'Tiếp nhận mọi tín hiệu cảm giác từ môi trường ngoài và trong cơ thể',
        'Xử lý thông tin, phân tích, ra quyết định và hình thành ý thức, trí tuệ',
        'Điều khiển các hoạt động vận động có ý thức và phản xạ bảo vệ không điều kiện',
        'Điều hòa tự động các chức năng sống (nhịp tim, thở, tiêu hóa) qua hệ thần kinh thực vật',
        'Lưu trữ ký ức, phát triển ngôn ngữ, cảm xúc và tư duy trừu tượng'
      ]
    },
    structureOverview: {
      mainComponents: ['Hệ thần kinh trung ương (Não + Tủy sống)', 'Hệ thần kinh ngoại biên (Dây thần kinh + Hạch thần kinh)'],
      description: 'Hệ thần kinh gồm 2 bộ phận lớn: Hệ thần kinh trung ương (trung tâm xử lý) + Hệ thần kinh ngoại biên (đường truyền kết nối).',
      flowOrDivision: [
        {
          title: '1. HỆ THẦN KINH TRUNG ƯƠNG (NÃO + TỦY SỐNG)',
          items: [
            'Não: Gồm đại não, tiểu não, thân não, và một số cấu trúc sâu như đồi thị, vùng dưới đồi',
            'Đại não: Nhận thức, tư duy, trí nhớ, ngôn ngữ, điều khiển nhiều vận động có ý thức',
            'Tiểu não: Phối hợp vận động và góp phần duy trì thăng bằng cơ thể',
            'Thân não: Liên quan đến nhiều chức năng sống quan trọng (hô hấp, nhịp tim...)',
            'Tủy sống: Dẫn truyền thông tin giữa não và cơ thể, trung tâm của nhiều phản xạ'
          ]
        },
        {
          title: '2. HỆ THẦN KINH NGOẠI BIÊN',
          items: [
            'Dây thần kinh: 12 đôi dây thần kinh não + 31 đôi dây thần kinh tủy sống',
            'Hạch thần kinh: Nơi tập trung các thân nơron thần kinh ngoài trung ương',
            'Chức năng: Kết nối hệ thần kinh trung ương với các cơ quan trong cơ thể'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'cerebrum',
        name: 'Đại Não (Bán Cầu Đại Não)',
        nameEn: 'Cerebrum',
        latinName: 'Telencephalon / Cerebrum',
        category: 'Não (Hệ TK Trung ương)',
        illustrationType: 'cerebrum',
        color: '#c084fc',
        accentColor: '#9333ea',
        summary: 'Phần não phát triển nhất chịu trách nhiệm tư duy, trí nhớ, cảm xúc và vận động có ý thức.',
        structure: 'Gồm hai bán cầu não (trái và phải) nối nhau qua thể chai. Bề mặt có lớp vỏ não chất xám nhiều nếp nhăn tạo thành các thùy: thùy trán, thùy đỉnh, thùy thái dương và thùy chẩm, bên trong là chất trắng.',
        functions: [
          'Nhận thức, tư duy, trí tuệ, lý luận và sáng tạo',
          'Lưu trữ và truy xuất trí nhớ',
          'Trung tâm ngôn ngữ (tiếng nói, chữ viết) và cảm xúc',
          'Điều khiển nhiều vận động có ý thức của cơ thể'
        ]
      },
      {
        id: 'cerebellum',
        name: 'Tiểu Não',
        nameEn: 'Cerebellum',
        latinName: 'Cerebellum',
        category: 'Não (Hệ TK Trung ương)',
        illustrationType: 'cerebellum',
        color: '#e879f9',
        accentColor: '#c026d3',
        summary: 'Nằm phía sau gáy giúp phối hợp nhịp nhàng các cử động và giữ thăng bằng cơ thể.',
        structure: 'Khối não nằm phía sau và dưới đại não, có vỏ chất xám với các rãnh ngang song song và chất trắng phân nhánh hình cành cây.',
        functions: [
          'Phối hợp các vận động phức tạp của cơ thể (như chơi đàn, chạy xe, giữ thăng bằng)',
          'Góp phần duy trì sự cân bằng và trương lực cơ khi đứng yên hoặc di chuyển'
        ]
      },
      {
        id: 'brainstem',
        name: 'Thân Não (Trụ Não)',
        nameEn: 'Brainstem',
        latinName: 'Truncus Encephali',
        category: 'Não (Hệ TK Trung ương)',
        illustrationType: 'brainstem',
        color: '#818cf8',
        accentColor: '#4f46e5',
        summary: 'Cầu nối não với tủy sống, điều hòa các phản xạ sống còn: thở, tim mạch, nuốt.',
        structure: 'Gồm ba phần: trung não, cầu não và hành não; chứa chất lưới và nhân xuất phát của 12 đôi dây thần kinh sọ não.',
        functions: [
          'Liên quan đến nhiều chức năng sống quan trọng bậc nhất',
          'Trung tâm điều hòa nhịp tim, huyết áp và nhịp thở tự động',
          'Điều khiển các phản xạ tự vệ quan trọng: nuốt, nôn, ho, hắt hơi, chớp mắt'
        ]
      },
      {
        id: 'diencephalon',
        name: 'Cấu Trúc Sâu: Đồi Thị & Vùng Dưới Đồi',
        nameEn: 'Diencephalon (Thalamus & Hypothalamus)',
        latinName: 'Diencephalon',
        category: 'Não (Hệ TK Trung ương)',
        illustrationType: 'diencephalon',
        color: '#f472b6',
        accentColor: '#db2777',
        summary: 'Trạm trung chuyển cảm giác và trung tâm kiểm soát nội môi thần kinh - thể dịch.',
        structure: 'Nằm sâu ở trung tâm não bộ giữa hai bán cầu đại não, bao gồm đồi thị (thalamus) và vùng dưới đồi (hypothalamus) nối với cuống tuyến yên.',
        functions: [
          'Đồi thị: Trạm trung chuyển tiếp nhận và phân loại mọi luồng thông tin cảm giác (trừ khứu giác) trước khi gửi lên vỏ não',
          'Vùng dưới đồi: Trung tâm điều hòa nội môi tối cao (thân nhiệt, đói no, khát nước, nhịp thức ngủ) và điều khiển hệ nội tiết'
        ]
      },
      {
        id: 'spinal_cord',
        name: 'Tủy Sống',
        nameEn: 'Spinal Cord',
        latinName: 'Medulla Spinalis',
        category: 'Hệ TK Trung ương',
        illustrationType: 'spinal_cord',
        color: '#93c5fd',
        accentColor: '#2563eb',
        summary: 'Cột thần kinh dài trong ống sống dẫn truyền thông tin 2 chiều và chỉ huy các phản xạ nhanh.',
        structure: 'Cột mô thần kinh dài khoảng 45cm nằm bên trong ống tủy của cột sống, chất xám hình cánh bướm ở giữa bao quanh bởi chất trắng.',
        functions: [
          'Dẫn truyền thông tin hai chiều giữa não bộ và cơ thể (dẫn truyền cảm giác đi lên não, dẫn truyền lệnh vận động từ não đi xuống)',
          'Là trung tâm của nhiều phản xạ không điều kiện nhanh tức thì (như rút tay khi chạm vật nóng)'
        ]
      },
      {
        id: 'peripheral_nerves',
        name: 'Hệ Thần Kinh Ngoại Biên',
        nameEn: 'Peripheral Nervous System (Nerves & Ganglia)',
        latinName: 'Systema Nervosum Periphericum',
        category: 'Hệ TK Ngoại biên',
        illustrationType: 'peripheral_nerves',
        color: '#38bdf8',
        accentColor: '#0284c7',
        summary: 'Mạng lưới các dây thần kinh và hạch tỏa khắp cơ thể kết nối các cơ quan với trung ương.',
        structure: 'Gồm 12 đôi dây thần kinh não (xuất phát từ thân não) và 31 đôi dây thần kinh tủy sống, cùng các đám rối thần kinh và các hạch thần kinh.',
        functions: [
          'Kết nối hệ thần kinh trung ương (não và tủy sống) với mọi cơ quan, cơ bắp, tuyến và giác quan trong cơ thể',
          'Truyền tín hiệu cảm giác về trung ương và truyền lệnh vận động đáp ứng ra ngoại vi'
        ]
      }
    ]
  },

  // ==========================================
  // 7. 🧪 HỆ NỘI TIẾT
  // ==========================================
  {
    id: 'endocrine',
    number: 7,
    iconEmoji: '🧪',
    name: 'HỆ NỘI TIẾT',
    latinName: 'Systema Endocrinum',
    tagline: 'Mạng lưới tuyến thể điều hòa hóa học, cân bằng chuyển hóa và phát triển bền vững',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.6)',
    borderColor: 'border-violet-500/40',
    generalFunction: {
      core: 'Điều hòa hoạt động của cơ thể bằng hormone',
      keyPhrase: 'Tuyến nội tiết → Tiết Hormone vào máu → Tác động lên tế bào / cơ quan đích',
      description:
        'Hệ nội tiết điều hòa toàn bộ các quá trình chuyển hóa, sinh trưởng, năng lượng và sinh sản bằng các hormone - những "sứ giả hóa học" tiết thẳng vào máu. So sánh quan trọng: Thần kinh điều khiển bằng xung điện cực nhanh tức thì; Nội tiết điều hòa qua dòng máu thường chậm hơn nhưng tác động sâu rộng và kéo dài hơn. Hai hệ phối hợp vô cùng chặt chẽ để tạo nên sự cân bằng nội môi hoàn hảo.',
      highlights: [
        'Tiết hormone trực tiếp vào dòng máu mà không qua ống dẫn',
        'Điều hòa chuyển hóa năng lượng, đường huyết, canxi và chất béo',
        'Kiểm soát tốc độ sinh trưởng và phát triển thể chất, trí tuệ',
        'Phối hợp với hệ thần kinh điều hòa phản ứng chống stress và sinh tồn',
        'Quy định các đặc tính sinh dục và chu kỳ sinh sản'
      ]
    },
    structureOverview: {
      mainComponents: [
        'Tuyến yên', 'Tuyến giáp & Cận giáp', 'Tuyến thượng thận', 'Tuyến tụy (nội tiết)',
        'Tuyến tùng', 'Buồng trứng (nữ) / Tinh hoàn (nam)', 'Vùng dưới đồi'
      ],
      description: 'Hệ nội tiết gồm các tuyến và cơ quan tiết hormone vào máu cùng với các hormone tác động lên tế bào đích.',
      flowOrDivision: [
        {
          title: 'HORMONE LÀ GÌ?',
          items: [
            'Hormone là các chất truyền tin hóa học được các tuyến nội tiết tiết vào máu và tác động đến tế bào/cơ quan đích xa',
            'Ví dụ tiêu biểu:',
            '• Insulin (tuyến tụy): Giúp điều hòa lượng glucose trong máu',
            '• Hormone tuyến giáp: Có vai trò quan trọng trong điều hòa chuyển hóa và phát triển cơ thể',
            '• Hormone sinh dục: Tham gia phát triển đặc tính sinh dục và chức năng sinh sản'
          ]
        },
        {
          title: 'ĐẶC TÍNH SO SÁNH GIỮA THẦN KINH VÀ NỘI TIẾT',
          items: [
            'Thần kinh = Điều khiển nhanh (tính bằng mili-giây bằng xung điện thế)',
            'Nội tiết = Điều hòa thường chậm hơn nhưng tác động có thể kéo dài hơn (tính bằng phút, giờ, ngày)',
            'Hai hệ này phối hợp rất chặt chẽ thông qua trục Vùng dưới đồi - Tuyến yên'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'pituitary_gland',
        name: 'Tuyến Yên',
        nameEn: 'Pituitary Gland (Master Gland)',
        latinName: 'Hypophysis',
        category: 'Tuyến nội tiết chính',
        illustrationType: 'pituitary',
        color: '#d946ef',
        accentColor: '#a21caf',
        summary: 'Tuyến "nhạc trưởng" nhỏ bằng hạt đậu dưới đáy não chỉ huy các tuyến nội tiết khác.',
        structure: 'Tuyến nhỏ nằm trong hố yên của xương bướm ở nền sọ, gồm thùy trước (tiết hormone kích thích) và thùy sau (tiết oxytocin và vasopressin), chịu sự điều khiển trực tiếp của vùng dưới đồi.',
        functions: [
          'Tiết hormone tăng trưởng (GH) phát triển cơ xương',
          'Tiết các hormone chỉ huy kích thích tuyến giáp (TSH), vỏ thượng thận (ACTH) và tuyến sinh dục (FSH, LH)',
          'Tiết hormone điều hòa sinh sản (prolactin) và giữ nước (ADH)'
        ]
      },
      {
        id: 'thyroid_parathyroid',
        name: 'Tuyến Giáp & Tuyến Cận Giáp',
        nameEn: 'Thyroid & Parathyroid Glands',
        latinName: 'Glandula Thyroidea et Parathyroidea',
        category: 'Tuyến nội tiết chính',
        illustrationType: 'thyroid',
        color: '#a855f7',
        accentColor: '#7e22ce',
        summary: 'Tuyến hình cánh bướm vùng cổ điều hòa tốc độ chuyển hóa cơ thể và cân bằng canxi.',
        structure: 'Tuyến giáp hình bướm nằm trước khí quản gồm 2 thùy nối nhau qua eo tuyến giáp; 4 tuyến cận giáp nhỏ bằng hạt gạo nằm ở mặt sau tuyến giáp.',
        functions: [
          'Hormone tuyến giáp (Thyroxine - T4/T3): Có vai trò quan trọng trong điều hòa chuyển hóa và phát triển cơ thể, sinh nhiệt lượng',
          'Tuyến cận giáp tiết hormone PTH: Phối hợp điều hòa nồng độ canxi và phosphate trong máu và xương'
        ]
      },
      {
        id: 'adrenal_glands',
        name: 'Tuyến Thượng Thận',
        nameEn: 'Adrenal Glands',
        latinName: 'Glandulae Suprarenales',
        category: 'Tuyến nội tiết chính',
        illustrationType: 'adrenal',
        color: '#f59e0b',
        accentColor: '#b45309',
        summary: 'Hai tuyến hình tam giác chụp lên đỉnh hai quả thận, phản ứng với stress và huyết áp.',
        structure: 'Nằm chụp lên đỉnh trên của 2 quả thận, gồm 2 phần riêng biệt: Vỏ thượng thận (tiết steroid) và Tủy thượng thận (tiết catecholamine).',
        functions: [
          'Vỏ thượng thận: Tiết Cortisol chống viêm, chống stress và Aldosterone giữ muối - nước điều hòa huyết áp',
          'Tủy thượng thận: Tiết Adrenaline và Noradrenaline kích hoạt phản ứng sinh tồn "chiến đấu hoặc chạy trốn" khi nguy cấp'
        ]
      },
      {
        id: 'pancreas_endocrine',
        name: 'Tuyến Tụy (Đảo Tụy Nội Tiết)',
        nameEn: 'Endocrine Pancreas (Islets of Langerhans)',
        latinName: 'Insulae Pancreaticae',
        category: 'Tuyến nội tiết chính',
        illustrationType: 'pancreas_endocrine',
        color: '#eab308',
        accentColor: '#a16207',
        summary: 'Các cụm tế bào đảo tụy tiết Insulin và Glucagon kiểm soát đường huyết.',
        structure: 'Các cụm tế bào đảo tụy Langerhans nằm xen giữa mô tụy ngoại tiết, gồm tế bào beta (tiết Insulin) và tế bào alpha (tiết Glucagon).',
        functions: [
          'Insulin: Giúp điều hòa lượng glucose trong máu (hạ đường huyết bằng cách đưa đường vào tế bào và dự trữ tại gan)',
          'Glucagon: Tăng lượng đường huyết khi đói bằng cách phân giải glycogen tại gan thành glucose'
        ]
      },
      {
        id: 'pineal_gland',
        name: 'Tuyến Tùng',
        nameEn: 'Pineal Gland',
        latinName: 'Glandula Pinealis',
        category: 'Tuyến nội tiết',
        illustrationType: 'pineal',
        color: '#818cf8',
        accentColor: '#4f46e5',
        summary: 'Tuyến nhỏ hình quả thông sâu trong não tiết Melatonin điều hòa chu kỳ ngủ thức.',
        structure: 'Tuyến nhỏ hình quả nón nằm ở phía sau gian não, rất nhạy cảm với ánh sáng thông qua dây thần kinh thị giác.',
        functions: [
          'Tiết hormone Melatonin theo nhịp sáng - tối tự nhiên',
          'Điều hòa đồng hồ sinh học chu kỳ thức - ngủ của con người'
        ]
      },
      {
        id: 'gonads_endocrine',
        name: 'Tuyến Sinh Dục (Buồng Trứng / Tinh Hoàn)',
        nameEn: 'Gonads (Ovaries / Testes)',
        latinName: 'Gonades',
        category: 'Tuyến nội tiết',
        illustrationType: 'gonads',
        color: '#ec4899',
        accentColor: '#be185d',
        summary: 'Tiết hormone sinh dục testosterone, estrogen và progesterone duy trì đặc tính giới tính.',
        structure: 'Buồng trứng ở nữ (tiết estrogen và progesterone) và tinh hoàn ở nam (tiết testosterone).',
        functions: [
          'Hormone sinh dục: Tham gia phát triển đặc tính sinh dục (giọng nói, lông tóc, cơ bắp, ngực)',
          'Điều hòa chức năng sinh sản và duy trì ham muốn tình dục'
        ]
      },
      {
        id: 'hypothalamus',
        name: 'Vùng Dưới Đồi (Hypothalamus)',
        nameEn: 'Hypothalamus',
        latinName: 'Hypothalamus',
        category: 'Trung tâm chỉ huy nội tiết',
        illustrationType: 'hypothalamus',
        color: '#6366f1',
        accentColor: '#4338ca',
        summary: 'Cầu nối thần kinh - nội tiết giữ vai trò tối quan trọng trong chỉ huy toàn bộ hệ.',
        structure: 'Cấu trúc não nằm ở sàn não thất ba, liên kết trực tiếp với tuyến yên qua cuống tuyến yên và mạng mạch cửa tuyến yên.',
        functions: [
          'Giữ vai trò tối quan trọng trong điều hòa nội tiết',
          'Tiết các hormone giải phóng và ức chế để kích thích hoặc kìm hãm hoạt động của tuyến yên'
        ]
      }
    ]
  },

  // ==========================================
  // 8. 🧬 HỆ SINH DỤC
  // ==========================================
  {
    id: 'reproductive',
    number: 8,
    iconEmoji: '🧬',
    name: 'HỆ SINH DỤC',
    latinName: 'Systema Genitale',
    tagline: 'Duy trì nòi giống, sản sinh giao tử, tiết hormone giới tính và thực hiện chức năng sinh sản',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.6)',
    borderColor: 'border-pink-500/40',
    generalFunction: {
      core: 'Tạo giao tử + Tiết hormone sinh dục + Thực hiện chức năng sinh sản',
      keyPhrase: 'Sinh sản giống nòi: Giao tử đực (Tinh trùng) ⟷ Giao tử cái (Trứng) ⟷ Thụ tinh ⟷ Thai nhi',
      description:
        'Hệ sinh dục có sự khác biệt rõ rệt giữa nam và nữ, chuyên biệt hóa cao độ để sản xuất các tế bào sinh sản (tinh trùng ở nam, trứng ở nữ), tiết hormone sinh dục tạo nên các đặc điểm giới tính, thực hiện quá trình thụ tinh, cưu mang và sinh nở để duy trì nòi giống qua các thế hệ.',
      highlights: [
        'Sản xuất giao tử đực (tinh trùng) và giao tử cái (trứng)',
        'Tiết hormone sinh dục nam (testosterone) và nữ (estrogen, progesterone)',
        'Thực hiện giao phối và tạo môi trường thuận lợi cho sự thụ tinh',
        'Nuôi dưỡng phôi thai và cưu mang phát triển thai nhi suốt thai kỳ ở nữ',
        'Sinh con và nuôi dưỡng em bé mới chào đời'
      ]
    },
    structureOverview: {
      mainComponents: ['Cơ quan sinh dục nam', 'Cơ quan sinh dục nữ'],
      description: 'Hệ sinh dục có sự khác biệt giữa nam và nữ.',
      flowOrDivision: [
        {
          title: '👦 CƠ QUAN SINH DỤC NAM',
          items: [
            'Tinh hoàn: Sản xuất tinh trùng và tiết hormone sinh dục nam (Testosterone)',
            'Mào tinh: Nơi tinh trùng tích lũy và trưởng thành',
            'Ống dẫn tinh: Dẫn tinh trùng từ mào tinh lên túi tinh',
            'Túi tinh, Tuyến tiền liệt: Các tuyến phụ tiết dịch tạo tinh dịch nuôi dưỡng tinh trùng',
            'Dương vật & Niệu đạo: Cơ quan giao phối và đưa tinh dịch ra ngoài'
          ]
        },
        {
          title: '👧 CƠ QUAN SINH DỤC NỮ',
          items: [
            'Buồng trứng: Tạo trứng và tiết hormone sinh dục nữ (Estrogen, Progesterone)',
            'Ống dẫn trứng (vòi trứng): Nơi trứng di chuyển và thụ tinh thường xảy ra',
            'Tử cung: Nơi phôi thai làm tổ và thai phát triển an toàn',
            'Cổ tử cung & Âm đạo: Đường thoát kinh nguyệt, thụ tinh và đường ra của thai nhi'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'male_testes',
        name: 'Tinh Hoàn (Nam)',
        nameEn: 'Testes (Male)',
        latinName: 'Testes',
        category: 'Cơ quan sinh dục nam',
        illustrationType: 'testes',
        color: '#3b82f6',
        accentColor: '#1d4ed8',
        summary: 'Đôi tuyến nằm trong bìu sản xuất tinh trùng và hormone nam testosterone.',
        structure: 'Đôi tuyến hình trứng nằm trong bìu ngoài ổ bụng để giữ nhiệt độ mát hơn thân nhiệt 1-2°C; chứa các ống sinh tinh cuộn chặt và các tế bào kẽ Leydig.',
        functions: [
          'Sản xuất tinh trùng (giao tử đực)',
          'Tiết hormone sinh dục nam, chủ yếu là testosterone (duy trì cơ bắp, giọng trầm, râu tóc, sinh lực)'
        ]
      },
      {
        id: 'male_ducts_glands',
        name: 'Ống Dẫn Tinh & Các Tuyến Phụ (Nam)',
        nameEn: 'Male Ducts & Accessory Glands',
        latinName: 'Ductus Deferens et Glandulae Accessoriae',
        category: 'Cơ quan sinh dục nam',
        illustrationType: 'male_ducts',
        color: '#60a5fa',
        accentColor: '#2563eb',
        summary: 'Mào tinh, ống dẫn tinh, túi tinh và tuyến tiền liệt hỗ trợ hoạt động tinh trùng.',
        structure: 'Mào tinh úp trên tinh hoàn, ống dẫn tinh dài 30-40cm chạy vào chậu hông, túi tinh và tuyến tiền liệt bao quanh niệu đạo sau.',
        functions: [
          'Mào tinh: Nuôi dưỡng tinh trùng trưởng thành và hoàn thiện khả năng bơi',
          'Ống dẫn tinh: Vận chuyển tinh trùng khi xuất tinh',
          'Các tuyến phụ (túi tinh, tuyến tiền liệt): Tiết dịch góp phần tạo tinh dịch và hỗ trợ, bảo vệ hoạt động của tinh trùng'
        ]
      },
      {
        id: 'male_penis_urethra',
        name: 'Dương Vật & Niệu Đạo (Nam)',
        nameEn: 'Penis & Urethra (Male)',
        latinName: 'Penis et Urethra Masculina',
        category: 'Cơ quan sinh dục nam',
        illustrationType: 'penis',
        color: '#93c5fd',
        accentColor: '#1e40af',
        summary: 'Cơ quan giao phối của nam giới đồng thời là đường dẫn xuất tinh và bài tiết.',
        structure: 'Gồm thể hang và thể xốp có khả năng cương cứng chứa nhiều xoang mạch máu, quy đầu nhạy cảm bọc quanh niệu đạo nam.',
        functions: [
          'Cơ quan giao phối dẫn truyền và phóng tinh dịch vào âm đạo nữ',
          'Đưa nước tiểu từ bàng quang ra ngoài khi bài tiết'
        ]
      },
      {
        id: 'female_ovaries',
        name: 'Buồng Trứng (Nữ)',
        nameEn: 'Ovaries (Female)',
        latinName: 'Ovaria',
        category: 'Cơ quan sinh dục nữ',
        illustrationType: 'ovaries',
        color: '#f43f5e',
        accentColor: '#be123c',
        summary: 'Đôi tuyến hình hạt hạnh nhân tạo trứng rụng theo chu kỳ và tiết hormone nữ.',
        structure: 'Đôi tuyến hình hạt hạnh nhân nằm hai bên hố chậu sát tử cung, chứa hàng trăm ngàn nang noãn nguyên thủy từ khi sinh ra.',
        functions: [
          'Tạo trứng (mỗi tháng một nang noãn chín rụng trứng - giao tử cái)',
          'Tiết hormone sinh dục nữ như estrogen và progesterone duy trì chu kỳ kinh nguyệt và nét nữ tính'
        ]
      },
      {
        id: 'female_fallopian_tubes',
        name: 'Ống Dẫn Trứng (Vòi Trứng / Vòi Fallop)',
        nameEn: 'Fallopian Tubes (Female)',
        latinName: 'Tubae Uterinae',
        category: 'Cơ quan sinh dục nữ',
        illustrationType: 'fallopian_tubes',
        color: '#fb7185',
        accentColor: '#e11d48',
        summary: 'Hai ống dài 10-12cm nơi trứng di chuyển và nơi diễn ra sự thụ tinh với tinh trùng.',
        structure: 'Hai ống cơ trơn lót niêm mạc có lông mao, đầu có các tua vòi xòe đón trứng rụng, nối buồng trứng với đáy tử cung.',
        functions: [
          'Là nơi trứng di chuyển hướng về tử cung',
          'Thụ tinh thường xảy ra ở ống dẫn trứng (thường ở 1/3 ngoài của vòi trứng)'
        ]
      },
      {
        id: 'female_uterus',
        name: 'Tử Cung (Dạ Con)',
        nameEn: 'Uterus (Womb)',
        latinName: 'Uterus',
        category: 'Cơ quan sinh dục nữ',
        illustrationType: 'uterus',
        color: '#ec4899',
        accentColor: '#be185d',
        summary: 'Khối cơ trơn hình quả lê ngược nơi phôi thai làm tổ và phát triển suốt 9 tháng.',
        structure: 'Khối cơ trơn dày hình quả lê ngược nằm giữa bàng quang và trực tràng, lớp nội mạc tử cung biến đổi dày lên và bong tạo kinh nguyệt hàng tháng nếu không thụ tinh.',
        functions: [
          'Là nơi phôi thai làm tổ và thai phát triển trong suốt 9 tháng thai kỳ',
          'Co bóp mạnh mẽ đẩy thai nhi ra ngoài trong quá trình chuyển dạ sinh con'
        ]
      },
      {
        id: 'female_cervix_vagina',
        name: 'Cổ Tử Cung & Âm Đạo (Nữ)',
        nameEn: 'Cervix & Vagina (Female)',
        latinName: 'Cervix Uteri et Vagina',
        category: 'Cơ quan sinh dục nữ',
        illustrationType: 'vagina',
        color: '#d946ef',
        accentColor: '#a21caf',
        summary: 'Đường dẫn sinh dục tiếp nhận tinh trùng, thoát kinh nguyệt và lối ra của thai nhi.',
        structure: 'Cổ tử cung là đoạn nối hẹp tiết chất nhầy sinh lý, tiếp nối với ống âm đạo có thành cơ vân đàn hồi tốt.',
        functions: [
          'Là đường sinh dục nữ và có vai trò trong sinh sản (tiếp nhận tinh trùng khi giao hợp)',
          'Đường thoát dịch kinh nguyệt hàng tháng',
          'Đường ra của em bé trong quá trình sinh nở tự nhiên'
        ]
      }
    ]
  },

  // ==========================================
  // 9. 👁️👂👃👅✋ CÁC GIÁC QUAN
  // ==========================================
  {
    id: 'sensory',
    number: 9,
    iconEmoji: '👁️👂👃👅✋',
    name: 'CÁC GIÁC QUAN',
    latinName: 'Organa Sensuum',
    tagline: 'Năm cánh cửa kỳ diệu mở ra thế giới, tiếp nhận kích thích và dẫn lối nhận thức',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.6)',
    borderColor: 'border-emerald-500/40',
    generalFunction: {
      core: 'Tiếp nhận các kích thích từ môi trường ngoài và trong → Chuyển thành xung thần kinh truyền về não → Tạo cảm giác nhận biết và thích ứng',
      keyPhrase: 'Kích thích vật lý/hóa học → Thụ thể chuyên biệt → Xung thần kinh → Vỏ não cảm giác',
      description:
        'Phần này cực kỳ quan trọng vì nó liên quan trực tiếp đến hệ thần kinh. Các giác quan là những "ăng-ten" sinh học tinh xảo tiếp nhận các tín hiệu từ thế giới xung quanh (ánh sáng, sóng âm, mùi hương, mùi vị, va chạm cơ học, nhiệt độ, cảm giác đau) và mã hóa thành các xung thần kinh truyền lên các vùng vỏ não chuyên biệt để con người cảm nhận, phân tích và phản ứng thích nghi an toàn.',
      highlights: [
        '👁️ Thị giác (Mắt): Tiếp nhận kích thích ánh sáng để nhìn ngắm thế giới',
        '👂 Thính giác (Tai): Tiếp nhận kích thích sóng âm thanh để nghe và thăng bằng',
        '👃 Khứu giác (Mũi): Cảm nhận các phân tử hóa chất bay hơi trong không khí để ngửi mùi',
        '👅 Vị giác (Lưỡi): Cảm nhận các chất hóa học hòa tan để nếm 5 vị cơ bản',
        '✋ Xúc giác (Da): Cảm nhận chạm, áp lực, nhiệt độ và đau để bảo vệ cơ thể'
      ]
    },
    structureOverview: {
      mainComponents: ['5 Giác quan chính: Thị giác (Mắt), Thính giác (Tai), Khứu giác (Mũi), Vị giác (Lưỡi), Xúc giác (Da)'],
      description: 'Phần này cực kỳ quan trọng vì nó liên quan trực tiếp đến hệ thần kinh. Con người thường nói đến 5 giác quan:',
      flowOrDivision: [
        {
          title: 'BẢNG ĐỐI CHIẾU 5 GIÁC QUAN & KÍCH THÍCH CHỦ YẾU',
          items: [
            '👁️ Thị giác | Cơ quan chính: Mắt | Kích thích chủ yếu: Ánh sáng',
            '👂 Thính giác | Cơ quan chính: Tai | Kích thích chủ yếu: Sóng âm',
            '👃 Khứu giác | Cơ quan chính: Mũi | Kích thích chủ yếu: Phân tử hóa chất trong không khí',
            '👅 Vị giác | Cơ quan chính: Lưỡi | Kích thích chủ yếu: Các chất hóa học hòa tan',
            '✋ Xúc giác | Cơ quan chính: Da | Kích thích chủ yếu: Chạm, áp lực, nhiệt độ, đau...'
          ]
        }
      ]
    },
    organs: [
      {
        id: 'sense_vision',
        name: '👁️ Thị Giác (Mắt)',
        nameEn: 'Vision / Sight (Eyes)',
        latinName: 'Organum Visus / Oculus',
        category: '5 Giác quan',
        stimulus: 'Ánh sáng',
        illustrationType: 'eye',
        color: '#06b6d4',
        accentColor: '#0891b2',
        summary: 'Cơ quan chính là Mắt, tiếp nhận kích thích chủ yếu là Ánh sáng để quan sát thế giới.',
        structure: 'Cơ quan chính là Mắt. Cấu tạo nhãn cầu gồm: Giác mạc trong suốt, Thủy tinh thể hội tụ, Mống mắt và Đồng tử điều tiết ánh sáng, Võng mạc (màng lưới) chứa hàng triệu tế bào que (nhìn sáng tối) và tế bào nón (nhìn màu sắc), cùng Dây thần kinh thị giác số II truyền tín hiệu về thùy chẩm.',
        structurePoints: [
          'Cơ quan chính: Mắt',
          'Kích thích chủ yếu: Ánh sáng (bước sóng khả kiến 380 - 750nm)',
          'Tế bào que cảm thụ độ sáng tối, tế bào nón cảm thụ màu sắc'
        ],
        functions: [
          'Tiếp nhận kích thích ánh sáng từ môi trường',
          'Giúp nhận biết hình dạng, kích thước, màu sắc, khoảng cách và chuyển động của sự vật',
          'Cung cấp hơn 80% lượng thông tin cảm giác từ thế giới bên ngoài cho não bộ'
        ]
      },
      {
        id: 'sense_hearing',
        name: '👂 Thính Giác (Tai)',
        nameEn: 'Hearing / Audition (Ears)',
        latinName: 'Organum Auditus / Auris',
        category: '5 Giác quan',
        stimulus: 'Sóng âm',
        illustrationType: 'ear',
        color: '#f59e0b',
        accentColor: '#b45309',
        summary: 'Cơ quan chính là Tai, tiếp nhận kích thích chủ yếu là Sóng âm và giữ thăng bằng.',
        structure: 'Cơ quan chính là Tai. Cấu tạo gồm 3 phần: Tai ngoài (vành tai hứng âm, ống tai ngoài); Tai giữa (màng nhĩ và chuỗi 3 xương con búa - đe - bàn đạp); Tai trong (ốc tai chứa dịch và cơ quan thụ cảm âm thanh Corti, cùng các ống bán khuyên tiền đình giữ thăng bằng).',
        structurePoints: [
          'Cơ quan chính: Tai',
          'Kích thích chủ yếu: Sóng âm (dao động cơ học của không khí từ 20Hz đến 20.000Hz)',
          'Ốc tai chuyển rung động sóng âm thành xung thần kinh thính giác'
        ],
        functions: [
          'Tiếp nhận kích thích sóng âm thanh trong không gian',
          'Giúp con người nghe tiếng nói, âm nhạc, định hướng nguồn phát âm thanh để giao tiếp và nhận biết nguy hiểm',
          'Đồng thời cơ quan tiền đình ở tai trong giúp duy trì sự thăng bằng của cơ thể khi đứng hoặc cử động đầu'
        ]
      },
      {
        id: 'sense_smell',
        name: '👃 Khứu Giác (Mũi)',
        nameEn: 'Smell / Olfaction (Nose)',
        latinName: 'Organum Olfactus',
        category: '5 Giác quan',
        stimulus: 'Phân tử hóa chất trong không khí',
        illustrationType: 'smell_nose',
        color: '#ec4899',
        accentColor: '#be185d',
        summary: 'Cơ quan chính là Mũi, tiếp nhận kích thích là các phân tử hóa chất bay hơi trong không khí.',
        structure: 'Cơ quan chính là Mũi. Cấu tạo gồm vùng niêm mạc khứu giác ở trần khoang mũi chứa hàng chục triệu tế bào thần kinh khứu giác có lông khứu giác nhô vào lớp chất nhầy, nối trực tiếp với hành khứu và hệ viền (limbic system) của não.',
        structurePoints: [
          'Cơ quan chính: Mũi',
          'Kích thích chủ yếu: Phân tử hóa chất trong không khí (mùi bay hơi hòa tan trong lớp nhầy)',
          'Tín hiệu khứu giác liên hệ trực tiếp với vùng ký ức và cảm xúc của não'
        ],
        functions: [
          'Cảm nhận và phân biệt hàng ngàn mùi vị khác nhau trong môi trường',
          'Hỗ trợ thưởng thức hương vị món ăn cùng với vị giác',
          'Cảnh báo các mối nguy hiểm tiềm ẩn (mùi khét cháy, mùi khí gas độc hại, thức ăn ôi thiu hỏng)'
        ]
      },
      {
        id: 'sense_taste',
        name: '👅 Vị Giác (Lưỡi)',
        nameEn: 'Taste / Gustation (Tongue)',
        latinName: 'Organum Gustus / Lingua',
        category: '5 Giác quan',
        stimulus: 'Các chất hóa học hòa tan',
        illustrationType: 'taste_tongue',
        color: '#f43f5e',
        accentColor: '#e11d48',
        summary: 'Cơ quan chính là Lưỡi, tiếp nhận kích thích là các chất hóa học hòa tan để nếm 5 vị cơ bản.',
        structure: 'Cơ quan chính là Lưỡi. Bề mặt lưỡi có các nhú gai vị giác (nhú đài, nhú lá, nhú nấm) chứa hàng ngàn chồi vị giác (taste buds). Mỗi chồi vị giác có các tế bào thụ cảm chuyên biệt tiếp nhận các phân tử vị hòa tan trong nước bọt.',
        structurePoints: [
          'Cơ quan chính: Lưỡi',
          'Kích thích chủ yếu: Các chất hóa học hòa tan (trong nước bọt và dịch lỏng)',
          'Nhận biết 5 vị cơ bản: Ngọt (Sweet), Mặn (Salty), Chua (Sour), Đắng (Bitter), Umami (Ngọt thịt)'
        ],
        functions: [
          'Tiếp nhận các chất hóa học hòa tan để nếm và phân biệt các vị thức ăn',
          'Đánh giá chất lượng và độ an toàn của thực phẩm (vị ngọt báo calo, vị mặn báo muối khoáng, vị đắng/chua gắt cảnh báo chất độc hoặc hỏng)',
          'Kích thích bài tiết nước bọt và dịch tiêu hóa giúp ngon miệng'
        ]
      },
      {
        id: 'sense_touch',
        name: '✋ Xúc Giác (Da)',
        nameEn: 'Touch / Somatosensory (Skin)',
        latinName: 'Organum Tactus / Cutis',
        category: '5 Giác quan',
        stimulus: 'Chạm, áp lực, nhiệt độ, đau...',
        illustrationType: 'touch_skin',
        color: '#10b981',
        accentColor: '#047857',
        summary: 'Cơ quan chính là Da, tiếp nhận kích thích chạm, áp lực, nhiệt độ, đau để bảo vệ cơ thể.',
        structure: 'Cơ quan chính là Da (cơ quan rộng lớn nhất cơ thể). Lớp biểu bì, trung bì và hạ bì chứa hàng triệu thụ thể thần kinh thụ cảm cơ học (thể Meissner cảm nhận chạm nhẹ, thể Pacini cảm nhận áp lực sâu và rung động), thụ thể nhiệt (nóng/lạnh) và các đầu tận cùng thần kinh tự do cảm nhận đau.',
        structurePoints: [
          'Cơ quan chính: Da',
          'Kích thích chủ yếu: Chạm, áp lực, nhiệt độ, đau...',
          'Phân bố dày đặc nhất ở đầu ngón tay, môi và lòng bàn tay'
        ],
        functions: [
          'Cảm nhận sự tiếp xúc, va chạm và kết cấu bề mặt đồ vật (nhẵn, thô ráp, mềm, cứng)',
          'Cảm nhận mức độ áp lực cơ học tác động lên cơ thể',
          'Cảm nhận nhiệt độ môi trường xung quanh (nóng hoặc lạnh) để điều hòa phản xạ thân nhiệt',
          'Cảm nhận cảm giác đau đớn để phát tín hiệu cảnh báo tổn thương, kích hoạt phản xạ tự vệ tức thì bảo vệ cơ thể'
        ]
      }
    ]
  }
];
