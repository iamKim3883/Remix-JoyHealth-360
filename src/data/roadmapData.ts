import { RoadmapPlan, RoadmapDay } from '../types';

// Helper to generate 30 days of customized meals & targets
function generate30Days(
  planType: 'digestive_sleep' | 'recovery_gain' | 'weight_control' | 'cardio_vascular' | 'focus_eyes' | 'balanced'
): RoadmapDay[] {
  const days: RoadmapDay[] = [];

  const templates: Record<string, {
    breakfasts: { name: string; cal: number; ing: string; nut: string }[];
    lunches: { name: string; cal: number; ing: string; nut: string }[];
    snacks: { name: string; cal: number; ing: string; nut: string }[];
    dinners: { name: string; cal: number; ing: string; nut: string }[];
    goals: { title: string; target: string; cat: 'exercise' | 'sleep' | 'water' | 'mental' }[];
  }> = {
    digestive_sleep: {
      breakfasts: [
        { name: 'Khoai lang luộc mật ong + 250ml Sữa hạt yến mạch ấm', cal: 480, ing: '1 củ khoai lang vàng (200g), 1 thìa mật ong, sữa yến mạch nguyên chất', nut: 'Tinh bột chậm, chất nhầy êm dạ dày, canxi thực vật' },
        { name: 'Cháo sườn bí đỏ nghiền + 1 quả chuối chín', cal: 450, ing: 'Gạo tẻ thơm, sườn heo rút xương, bí đỏ hấp mềm, 1 quả chuối sứ', nut: 'Dễ tiêu hóa, kali làm dịu co thắt dạ dày' },
        { name: 'Bánh mì sandwich bơ đậu phộng + Sữa tươi tiệt trùng ấm', cal: 490, ing: '2 lát bánh mì nguyên cám, bơ hạt tự nhiên, sữa ấm', nut: 'Protein dịu nhẹ, lót dạ buổi sáng chống cồn cào' },
        { name: 'Yến mạch nấu sữa tươi + Hạt sen sấy + Táo đỏ', cal: 470, ing: 'Yến mạch cán dẹt, sữa không đường, hạt sen Huế, táo đỏ', nut: 'An thần, dưỡng tâm, ngủ ngon, không đầy bụng' }
      ],
      lunches: [
        { name: 'Cơm gạo lứt mềm + Cá quả kho nghệ + Canh mồng tơi nấu tôm', cal: 620, ing: 'Cơm lứt dẻo, cá quả sông, nghệ tươi chống loét, canh rau mồng tơi', nut: 'Curcumin bảo vệ niêm mạc bao tử, chất xơ hòa tan' },
        { name: 'Cơm trắng + Thịt nạc băm xào nấm rơm + Canh bí xanh sườn non', cal: 600, ing: 'Thịt nạc vai heo băm nhỏ, nấm rơm tươi, bí đao thanh nhiệt', nut: 'Đạm sạch dễ hấp thu, làm mát dạ dày' },
        { name: 'Cơm dẻo + Trứng hấp thịt đậu hũ non + Canh rau ngót thịt nạc', cal: 580, ing: 'Đậu phụ non mịn màng, trứng gà ta, thịt nạc xay nhuyễn', nut: 'Cực kỳ êm bụng, tái tạo mô niêm mạc tổn thương' }
      ],
      snacks: [
        { name: '1 Hộp sữa chua men sống Probiotics + Hạt chia ngâm mềm', cal: 160, ing: 'Sữa chua men sống tự nhiên, 1 thìa hạt chia', nut: 'Bổ sung hàng tỷ lợi khuẩn ruột non' },
        { name: 'Đu đủ chín ngọt mềm + 1 cốc nước ấm chanh mật ong nhẹ', cal: 140, ing: 'Đu đủ tươi giàu enzym Papain, nước ấm', nut: 'Nhuận tràng, tiêu hóa đạm thừa' },
        { name: '1 Củ khoai từ hấp chín + Trà hoa cúc mật ong', cal: 150, ing: 'Khoai từ nhiều chất nhớt bảo vệ dạ dày, hoa cúc an thần', nut: 'Làm dịu thần kinh, chuẩn bị giấc ngủ' }
      ],
      dinners: [
        { name: 'Súp gà ngô non nấm tuyết + 1 lát bánh mì nướng mềm', cal: 430, ing: 'Ức gà xé nhỏ, bắp ngọt non, nấm tuyết, rau mùi', nut: 'Nhẹ bụng, không gây áp lực cho dạ dày ban đêm' },
        { name: 'Cơm gạo lứt nửa bát + Đậu sốt cà chua tươi + Canh cải xoong thịt bằm', cal: 460, ing: 'Đậu hũ trắng hữu cơ, sốt cà chua ít muối, rau cải xoong', nut: 'Chống trào ngược, nhiều vitamin khoáng chất' },
        { name: 'Canh súp củ quả hầm sườn non + Nửa bắp ngô luộc', cal: 420, ing: 'Cà rốt, khoai tây, bắp ngọt, sườn thăn ninh mềm', nut: 'Nạp vitamin dễ hấp thu, giữ ấm bụng' }
      ],
      goals: [
        { title: 'Ngắt điện thoại trước giờ ngủ', target: 'Tắt màn hình trước 22h30, để điện thoại cách xa giường ngủ', cat: 'sleep' },
        { title: 'Đi bộ thư giãn sau ăn tối', target: 'Đi bộ nhẹ nhàng quanh sân hoặc trong nhà 1000 - 1500 bước', cat: 'exercise' },
        { title: 'Uống 1 cốc nước ấm sớm', target: 'Uống 300ml nước ấm ngay khi thức dậy để thanh lọc đường ruột', cat: 'water' },
        { title: 'Tập thở bụng 4-7-8', target: 'Hít thở cơ hoành 5 phút trước khi đi ngủ giúp hệ thần kinh thư giãn', cat: 'mental' }
      ]
    },
    recovery_gain: {
      breakfasts: [
        { name: 'Bát phở bò tái chín + 1 quả trứng trần + 1 ly sữa tươi nguyên kem', cal: 650, ing: 'Bánh phở tươi, 120g thịt bò nạc, trứng gà ta, 250ml sữa tươi nguyên kem', nut: 'Giàu sắt tạo máu, protein phát triển cơ bắp, canxi' },
        { name: 'Xôi gà xé nấm hương + 1 ly sữa hạt hạnh nhân óc chó', cal: 680, ing: 'Gạo nếp nương, thịt gà ta xé, nấm hương thơm lừng, sữa hạt béo ngậy', nut: 'Năng lượng dồi dào, phục hồi thể trạng gầy yếu' },
        { name: 'Bánh mì kẹp 2 trứng ốp la + Pate thịt nạc + 1 quả bơ dầm sữa', cal: 660, ing: 'Bánh mì giòn, trứng gà, pate sạch, nửa quả bơ tươi với sữa đặc', nut: 'Chất béo lành mạnh, vitamin E, tăng cân chuẩn khoa học' }
      ],
      lunches: [
        { name: '2 Bát cơm đầy + Thịt kho tàu trứng cút + Canh bí đỏ hầm sườn non', cal: 780, ing: 'Cơm dẻo, 150g thịt ba chỉ vừa nạc vừa mỡ, trứng cút, bí đỏ ngọt bùi', nut: 'Nạp năng lượng chuẩn, bổ sung lipid và đạm chất lượng cao' },
        { name: 'Cơm gạo thơm + Cá hồi áp chảo sốt bơ tỏi + Canh rau ngót nấu thịt bò', cal: 750, ing: 'Cá hồi Na Uy, bơ lạt tự nhiên, thịt bò xào rau ngót', nut: 'Omega-3 dồi dào, kẽm và sắt chống thiếu máu' },
        { name: 'Cơm + Đùi gà nướng mật ong + Rau cải luộc chấm trứng + Canh canh cua đồng', cal: 760, ing: 'Đùi gà góc tư nướng, canh riêu cua đồng giàu canxi tự nhiên', nut: 'Canxi sinh học tăng chiều cao, protein dày cơ' }
      ],
      snacks: [
        { name: 'Sinh tố chuối bơ béo ngậy + Hạt điều rang mộc', cal: 320, ing: '1 quả chuối, 1/2 quả bơ, sữa đặc, 30g hạt điều giòn thơm', nut: 'Calo lành mạnh, tăng cân không tích mỡ bụng' },
        { name: 'Bánh bông lan trứng muối + Hộp sữa chua phô mai', cal: 290, ing: 'Bánh xốp mềm, trứng muối bùi, sữa chua bổ sung men vi sinh', nut: 'Kích thích cảm giác thèm ăn và hấp thụ' },
        { name: '1 Cốc chè đậu đỏ nước cốt dừa hạt sen', cal: 310, ing: 'Đậu đỏ giàu sắt, hạt sen an thần, nước cốt dừa béo bùi', nut: 'Bổ huyết, cải thiện sắc mặt hồng hào' }
      ],
      dinners: [
        { name: 'Cơm nóng + Sườn xào chua ngọt + Canh rong biển thịt bò', cal: 680, ing: 'Sườn non mềm đậm vị, thịt bò mềm nấu rong biển Hàn Quốc', nut: 'I-ốt, khoáng chất vi lượng tăng cường trao đổi chất' },
        { name: 'Cơm + Tôm sú hấp sả + Canh cải cúc nấu cá băm', cal: 640, ing: 'Tôm tươi giàu canxi, chả cá thác lác rau cúc', nut: 'Đạm hải sản dễ hấp thụ, chống mỏi mệt' },
        { name: 'Bò lúc lắc sốt tiêu đen khoai tây chiên + Salad dầu giấm', cal: 690, ing: 'Thịt thăn bò mềm ngọt, ớt chuông, khoai tây nướng bơ', nut: 'Sắt tạo máu, vitamin B12 cải thiện thể lực' }
      ],
      goals: [
        { title: 'Tập thể lực tăng cơ bắp', target: 'Tập hít đất, squat hoặc kéo xà đơn 15-20 phút mỗi ngày', cat: 'exercise' },
        { title: 'Đảm bảo ngủ sâu 8 tiếng', target: 'Lên giường lúc 22h00 để hormone tăng trưởng GH tiết tối đa', cat: 'sleep' },
        { title: 'Uống đủ nước & sữa', target: 'Uống đủ 2L nước lọc + 2 ly sữa giàu canxi mỗi ngày', cat: 'water' },
        { title: 'Ghi nhật ký cảm xúc tích cực', target: 'Dành 5 phút viết 3 điều vui vẻ hôm nay để tinh thần sảng khoái', cat: 'mental' }
      ]
    },
    weight_control: {
      breakfasts: [
        { name: '2 Quả trứng gà luộc + 1 Quả táo giòn + 1 Tách trà xanh ấm', cal: 320, ing: 'Trứng gà ta luộc lòng đào, 1 quả táo xanh/đỏ, trà xanh không đường', nut: 'Đạm tinh khiết no lâu, EGCG thúc đẩy đốt cháy mỡ thừa' },
        { name: 'Yến mạch ngâm sữa chua không đường + Hạt chia + Quả dâu tây', cal: 340, ing: 'Yến mạch nguyên cám, sữa chua Hy Lạp, quả mọng tươi', nut: 'Chỉ số đường huyết GI thấp, không làm vọt insulin' },
        { name: '1 Củ khoai lang hấp nhỏ + 1 Quả trứng ốp la ít dầu + Nước chanh ấm', cal: 330, ing: 'Khoai lang vàng hấp, trứng gà chiên dầu olive xịt, nước chanh', nut: 'Năng lượng giải phóng chậm, thải độc gan sáng' }
      ],
      lunches: [
        { name: '1/2 Chén cơm gạo lứt + 150g Ức gà áp chảo tiêu xanh + Đĩa bắp cải luộc lớn', cal: 480, ing: 'Cơm lứt đỏ, ức gà bỏ da ướp tiêu thảo mộc, bắp cải ngọt mát', nut: 'Protein cao nạc, no lâu 5-6 tiếng không thèm ăn vặt' },
        { name: 'Bún nưa sốt bò băm cà chua + Rau xà lách dưa chuột', cal: 450, ing: 'Bún nưa konjac siêu ít calo, thịt bò nạc xay, xà lách sạch', nut: 'Thỏa mãn cơn thèm mì bún nhưng cực kỳ thon gọn' },
        { name: 'Cá hồi áp chảo (120g) + Nửa củ khoai tây nướng + Salad bông cải xanh dầu ô liu', cal: 490, ing: 'Cá hồi tươi, bông cải xanh luộc giòn, 1 thìa nhỏ dầu olive', nut: 'Chất béo tốt đốt mỡ xấu, bảo vệ thành mạch' }
      ],
      snacks: [
        { name: '1 Cốc nước ép cần tây - táo xanh không đường', cal: 70, ing: 'Cần tây tươi, nửa quả táo xanh, vài lát gừng', nut: 'Lợi tiểu, thanh lọc mỡ thừa tích tụ ở gan' },
        { name: '10 Hạt hạnh nhân sấy giòn + 1 Ly nước lọc chanh tươi', cal: 90, ing: 'Hạnh nhân thô không tẩm muối đường', nut: 'Cắt đứt cơn thèm trà sữa ngay lập tức' },
        { name: '1 Quả dưa chuột ướp lạnh chấm muối ớt nhẹ + Trà atiso túi lọc', cal: 50, ing: 'Dưa chuột giòn mát nhiều nước', nut: 'Không calo, nhẹ bụng thanh lọc' }
      ],
      dinners: [
        { name: 'Đĩa salad ức gà xé sốt mè rang nhạt + Canh rong biển đậu phụ', cal: 380, ing: '100g ức gà, xà lách carol, cà chua bi, đậu hũ non, rong biển', nut: 'Tuyệt đối không gây tích tụ mỡ bụng ban đêm' },
        { name: 'Tôm hấp sả (8 con) + Canh bí đao nấu thịt nạc ít dầu', cal: 360, ing: 'Tôm tươi chắc thịt, bí xanh luộc mềm thanh lọc', nut: 'Đạm cao khoáng chất, ngủ sâu không nặng bụng' },
        { name: 'Trứng cuộn rau củ nấm rơm + Đĩa rau muống luộc chấm tương', cal: 370, ing: '2 quả trứng đánh cùng cà rốt ớt chuông nấm rơm băm', nut: 'Nhiều chất xơ, giữ đường huyết ban đêm cực kỳ ổn định' }
      ],
      goals: [
        { title: 'Đi bộ nhanh đạt 3.000 bước', target: 'Đi bộ nhanh sau giờ học hoặc chạy bộ quanh công viên 20-30 phút', cat: 'exercise' },
        { title: 'Tuyệt đối không uống nước ngọt', target: 'Nói KHÔNG với trà sữa, nước ngọt có ga, bánh ngọt hôm nay', cat: 'mental' },
        { title: 'Uống đủ 2.2 lít nước lọc', target: 'Chia đều 6-8 cốc nước lọc trong ngày để thúc đẩy trao đổi chất', cat: 'water' },
        { title: 'Ăn tối trước 19h00', target: 'Kết thúc bữa tối sớm để hệ tiêu hóa nghỉ ngơi 12 tiếng qua đêm', cat: 'sleep' }
      ]
    },
    cardio_vascular: {
      breakfasts: [
        { name: 'Bát cháo yến mạch cá hồi rau bina + Nước ép lựu tươi', cal: 480, ing: 'Yến mạch cán vỡ, phi lê cá hồi, rau chân vịt thái nhỏ, nước ép lựu', nut: 'Beta-glucan giảm mỡ máu, polyphenol giãn nở mạch máu' },
        { name: 'Bánh mì ngũ cốc kẹp trứng gà và bơ + Sữa đậu nành không đường', cal: 460, ing: 'Bánh mì đen, trứng tráng dầu mè, bơ sáp, sữa đậu nành', nut: 'Isoflavone bảo vệ cơ tim, đạm thực vật thanh lọc mạch' },
        { name: 'Khoai lang luộc + 1 Quả chuối tiêu + Hộp sữa chua ít béo', cal: 450, ing: 'Khoai lang vàng, chuối giàu kali chống cao huyết áp', nut: 'Kali cân bằng natri, giữ nhịp tim đập êm ái' }
      ],
      lunches: [
        { name: 'Cơm gạo lứt + Cá thu sốt cà chua + Canh cải ngọt nấu tôm', cal: 610, ing: 'Cá thu giàu DHA/EPA, cà chua nhiều lycopene chống xơ vữa', nut: 'Hạ mỡ máu triglycerides, tăng tính đàn hồi mao mạch' },
        { name: 'Cơm + Thịt nạc xào mộc nhĩ nấm hương + Canh bí đỏ tôm tươi', cal: 590, ing: 'Mộc nhĩ đen chống đông vón tiểu cầu, nấm hương', nut: 'Lưu thông khí huyết, bổ tim mạch' },
        { name: 'Cơm lứt dẻo + Đậu phụ nhồi thịt hấp + Canh súp củ dền đỏ', cal: 580, ing: 'Đậu hũ hấp mềm, củ dền giàu nitrat tự nhiên làm giãn mạch máu', nut: 'Tăng lượng máu và oxy đi khắp toàn thân' }
      ],
      snacks: [
        { name: 'Nắm quả việt quất tươi + 4 hạt óc chó Mỹ', cal: 150, ing: 'Việt quất giàu anthocyanin, hạt óc chó giàu ALA', nut: 'Chống viêm nội mạc mạch máu não và tim' },
        { name: '1 Miếng dưa hấu đỏ ngọt mát + 1 Cốc trà hoa dâm bụt Hibiscus', cal: 110, ing: 'Dưa hấu chứa citrulline, trà atiso đỏ hỗ trợ huyết áp chuẩn', nut: 'Hạ áp lực tim, giảm cơn hồi hộp' },
        { name: '1 Quả cam sành vắt nước không đường', cal: 90, ing: 'Cam tươi giàu Vitamin C và Flavonoid Hesperidin', nut: 'Củng cố độ bền thành mao mạch' }
      ],
      dinners: [
        { name: 'Cá hồi sốt cam mật ong nhẹ + Salad mầm cải dưa chuột dầu ô liu', cal: 460, ing: 'Cá hồi nướng, sốt cam tươi, rau mầm cải tươi mát', nut: 'Tối ưu cho tuần hoàn máu đêm, ngủ không bị tim đập nhanh' },
        { name: 'Canh củ dền hầm sườn nạc + Nửa bát cơm lứt + Đậu bắp luộc', cal: 440, ing: 'Củ dền bổ máu, đậu bắp hút cholesterol dư thừa bài tiết ra ngoài', nut: 'Hạ mỡ máu tự nhiên, thanh lọc tĩnh mạch' },
        { name: 'Ức gà xào ớt chuông ngũ sắc + Canh mướp hương nấu nghêu', cal: 450, ing: 'Ớt chuông đỏ vàng giàu vitamin C, nghêu ngọt giàu kẽm', nut: 'Tăng cường sức bền thành mạch' }
      ],
      goals: [
        { title: 'Cardio nhịp tim khỏe', target: 'Nhảy dây nhẹ nhàng 200 cái hoặc đi bộ bậc thang 10 phút nhịp nhàng', cat: 'exercise' },
        { title: 'Kiểm soát lượng muối', target: 'Không chấm thêm nước mắm mặn, ăn thanh đạm bảo vệ áp lực tim', cat: 'mental' },
        { title: 'Uống đủ 2L nước khoáng', target: 'Nước lọc đều đặn giúp máu loãng vừa phải, giảm gánh nặng bơm tim', cat: 'water' },
        { title: 'Thực hành thở 4 nhịp', target: 'Hít vào 4 giây - thở ra 4 giây liên tục 5 phút để ổn định nhịp xoang', cat: 'sleep' }
      ]
    },
    focus_eyes: {
      breakfasts: [
        { name: 'Trứng ốp la 2 quả + Bánh mì bơ tỏi + Nước ép cà rốt tươi', cal: 470, ing: 'Trứng gà giàu Lutein/Zeaxanthin, cà rốt giàu Beta-carotene, bánh mì', nut: 'Lọc ánh sáng xanh từ màn hình điện thoại, chống khô mắt' },
        { name: 'Yến mạch nấu sữa hạnh nhân + Quả việt quất + Hạt bí xanh', cal: 450, ing: 'Yến mạch, sữa hạt, quả mọng, hạt bí giàu kẽm cho thị lực', nut: 'Tăng lưu thông máu vi mạch đáy mắt và nuôi dưỡng tế bào não' },
        { name: 'Bánh bao nhân thịt trứng cút + 1 Cốc sữa đậu nành mè đen', cal: 460, ing: 'Bánh bao nóng, mè đen giàu vitamin E chống lão hóa mắt', nut: 'Năng lượng bền bỉ cho buổi sáng học tập căng thẳng' }
      ],
      lunches: [
        { name: 'Cơm + Cá hồi áp chảo sốt bơ chanh + Đĩa bông cải xanh xào tỏi lớn', cal: 620, ing: 'Cá hồi Na Uy giàu DHA, bông cải xanh giàu Lutein và sulforaphane', nut: 'DHA cấu tạo 60% tế bào võng mạc mắt và nơ-ron não' },
        { name: 'Cơm gạo thơm + Thịt bò xào cần tây cà chua + Canh bí đỏ', cal: 600, ing: 'Thịt bò bổ sắt chống hoa mắt, cà chua giàu lycopene, bí đỏ vitamin A', nut: 'Mắt sáng rõ, không bị mờ nhòe khi nhìn bảng xa' },
        { name: 'Cơm + Trứng hấp thịt đậu non + Canh rau ngót nấu tôm', cal: 570, ing: 'Đậu phụ, trứng gà, rau ngót giàu axit folic và vitamin A tự nhiên', nut: 'Tăng cường sự tập trung và tiếp thu bài nhanh' }
      ],
      snacks: [
        { name: '1 Đĩa cà rốt non và dưa leo thái que chấm sốt mè + 1 Ly nước ấm', cal: 110, ing: 'Cà rốt tươi giòn ngọt, dưa chuột nhiều nước', nut: 'Cấp ẩm cho mắt, giảm nhức mỏi ngay lập tức' },
        { name: 'Socola đen nguyên chất 75% (2 thanh nhỏ) + Hạt óc chó', cal: 160, ing: 'Flavonoid cacao kích hoạt dòng máu lên thùy chẩm não bộ', nut: 'Bừng tỉnh trí óc, xua tan cơn buồn ngủ gật gù' },
        { name: '1 Cốc sinh tố việt quất chuối sữa chua', cal: 170, ing: 'Việt quất, chuối, sữa chua men sống', nut: 'Tăng cường sắc tố điểm vàng ở võng mạc' }
      ],
      dinners: [
        { name: 'Cơm + Canh súp cà rốt khoai tây thịt bằm + Cá chép sốt cà chua', cal: 490, ing: 'Cà rốt, khoai tây, cá sông mềm thơm', nut: 'Vitamin A và đạm sạch, phục hồi mắt sau ngày dài ôn thi' },
        { name: 'Salad cá ngừ sốt chanh leo + Canh cải cúc thịt nạc', cal: 450, ing: 'Cá ngừ giàu Omega-3, rau cúc thư giãn dây thần kinh thị giác', nut: 'Nhẹ bụng, thư giãn mắt tối đa' },
        { name: 'Cháo sườn non hạt sen yến mạch + 1 quả trứng gà luộc', cal: 460, ing: 'Cháo hầm mềm, hạt sen giúp ngủ ngon dưỡng thần', nut: 'Não bộ được thanh lọc ký ức và ghi nhớ sâu' }
      ],
      goals: [
        { title: 'Quy tắc mắt 20-20-20', target: 'Cứ sau 20 phút nhìn màn hình/sách, nhìn xa 6 mét trong 20 giây', cat: 'mental' },
        { title: 'Chườm ấm và massage mắt', target: 'Xoa ấm 2 lòng bàn tay úp lên mắt 3 phút trước khi đi ngủ', cat: 'sleep' },
        { title: 'Uống đủ nước cấp ẩm nhãn cầu', target: 'Uống 1.8 - 2L nước lọc để tuyến lệ không bị khô cộm mắt', cat: 'water' },
        { title: 'Vươn vai xoay cổ chống gù', target: 'Tập 5 động tác kéo giãn cột sống cổ và vai gáy sau mỗi tiết học', cat: 'exercise' }
      ]
    },
    balanced: {
      breakfasts: [
        { name: 'Khoai lang luộc + 2 Trứng gà lòng đào + 1 Ly sữa tươi không đường', cal: 500, ing: 'Khoai lang vàng mật (200g), 2 quả trứng gà, 200ml sữa tươi tiệt trùng', nut: 'Cân bằng hoàn hảo đạm - tinh bột phức hợp - canxi' },
        { name: 'Bát phở gà ta thơm ngọt + Nước chanh ấm mật ong', cal: 520, ing: 'Bánh phở mềm, thịt ức gà ta, rau thơm, nước dùng thanh', nut: 'Đầy đủ vi chất, khởi đầu ngày mới tràn đầy năng lượng' },
        { name: 'Yến mạch ngâm sữa chua hoa quả tươi + Hạt hạnh nhân', cal: 480, ing: 'Yến mạch, sữa chua có đường ít béo, táo, chuối, hạt hạnh nhân', nut: 'Chất xơ cao, vitamin phong phú' }
      ],
      lunches: [
        { name: 'Cơm gạo thơm + Sườn non rim chua ngọt + Canh rau ngót nấu tôm + Dưa hấu', cal: 650, ing: '1 bát cơm, sườn heo mềm, tôm nõn tươi, rau ngót, 2 miếng dưa hấu', nut: 'Đạm sạch, canxi, chất xơ dồi dào' },
        { name: 'Cơm + Cá hồi áp chảo sốt tỏi + Canh bí đỏ hầm thịt + Rau muống luộc', cal: 630, ing: 'Cá hồi, bí đỏ, rau muống xanh giòn', nut: 'Omega-3, beta-carotene cho mắt và tim' },
        { name: 'Cơm gạo lứt + Thịt bò xào ớt chuông hành tây + Canh ngao nấu chua', cal: 620, ing: 'Thịt bò thăn mềm, ớt chuông, ngao biển ngọt nước', nut: 'Kẽm, sắt, giải nhiệt cơ thể' }
      ],
      snacks: [
        { name: '1 Hộp sữa chua nha đam + 1 Quả táo giòn', cal: 150, ing: 'Sữa chua nha đam thanh mát, táo ngọt tự nhiên', nut: 'Đẹp da, thanh lọc cơ thể' },
        { name: '1 Nắm hạt hỗn hợp (Hạnh nhân, óc chó, hạt điều) + Nước dừa tươi', cal: 180, ing: 'Hạt dinh dưỡng sấy giòn, nước dừa tự nhiên', nut: 'Điện giải tự nhiên và chất béo lành mạnh' },
        { name: '1 Đĩa ổi giòn chấm muối nhẹ + Trà xanh đá thanh mát', cal: 100, ing: 'Ổi giàu vitamin C gấp 4 lần cam', nut: 'Tăng cường đề kháng tối đa' }
      ],
      dinners: [
        { name: 'Cơm nóng + Đậu phụ nhồi thịt sốt cà chua + Canh mồng tơi cua đồng', cal: 480, ing: 'Đậu phụ hữu cơ, cua đồng giã tay, rau đay mồng tơi', nut: 'Thanh nhiệt, ngủ sâu ngon giấc' },
        { name: 'Ức gà nướng bơ tỏi + Đĩa salad xà lách cà chua bi sốt mè + Canh bí xanh', cal: 450, ing: 'Ức gà, xà lách sạch, bí đao ninh sườn', nut: 'Nhẹ bụng, duy trì vóc dáng săn chắc' },
        { name: 'Canh súp củ quả sườn non + Nửa bắp ngô luộc + Trứng hấp nấm', cal: 460, ing: 'Khoai tây, cà rốt, bắp ngọt, sườn, nấm rơm', nut: 'Dễ tiêu hóa, nạp khoáng chất trước giờ ngủ' }
      ],
      goals: [
        { title: 'Đi bộ thể thao 2.000 bước', target: 'Vận động thể thao, đi bộ hoặc chơi cầu lông cùng bạn bè 25-30 phút', cat: 'exercise' },
        { title: 'Uống đủ 2 lít nước lọc', target: 'Duy trì bình nước cá nhân mang theo khi đi học', cat: 'water' },
        { title: 'Ngủ đúng giờ trước 22h45', target: 'Duy trì nhịp sinh học ổn định giúp tái tạo năng lượng', cat: 'sleep' },
        { title: 'Cười tươi và giữ năng lượng tích cực', target: 'Trò chuyện vui vẻ với gia đình và bạn bè không qua màn hình', cat: 'mental' }
      ]
    }
  };

  const template = templates[planType] || templates.balanced;

  for (let i = 1; i <= 30; i++) {
    const bf = template.breakfasts[(i - 1) % template.breakfasts.length];
    const lc = template.lunches[(i - 1) % template.lunches.length];
    const sn = template.snacks[(i - 1) % template.snacks.length];
    const dn = template.dinners[(i - 1) % template.dinners.length];
    const gl = template.goals[(i - 1) % template.goals.length];

    // Modify Day 1 specifically as in user prompt: "Sáng: Khoai + Sữa (500 calo) - Có hai ô (Hoàn thành / Không hoàn thành), Mục tiêu: Đi bộ 1000 bước..."
    let dayBf = { ...bf };
    let dayGl = { ...gl };

    if (i === 1) {
      dayBf = {
        name: 'Khoai lang luộc + Sữa tươi tiệt trùng / Sữa hạt',
        cal: 500,
        ing: '1 củ khoai lang vàng thơm bùi (khoảng 220g) + 1 ly 250ml sữa tươi không đường ấm',
        nut: 'Tinh bột chuyển hóa chậm (GI thấp), chất xơ êm dạ dày, canxi và protein nạp năng lượng sạch'
      };
      dayGl = {
        title: 'Mục tiêu khởi động ngày đầu',
        target: 'Đi bộ 1000 bước (quanh sân trường hoặc nhà) + Uống đủ nước',
        cat: 'exercise'
      };
    }

    days.push({
      day: i,
      dayTitle: `Ngày ${i}: ${getDayTheme(i, planType)}`,
      focus: getDayFocus(i, planType),
      meals: {
        breakfast: {
          name: dayBf.name,
          calories: dayBf.cal,
          ingredients: dayBf.ing,
          nutrients: dayBf.nut,
          completed: false
        },
        lunch: {
          name: lc.name,
          calories: lc.cal,
          ingredients: lc.ing,
          nutrients: lc.nut,
          completed: false
        },
        snack: {
          name: sn.name,
          calories: sn.cal,
          ingredients: sn.ing,
          nutrients: sn.nut,
          completed: false
        },
        dinner: {
          name: dn.name,
          calories: dn.cal,
          ingredients: dn.ing,
          nutrients: dn.nut,
          completed: false
        }
      },
      goal: {
        title: dayGl.title,
        target: dayGl.target,
        completed: false,
        category: dayGl.cat
      },
      dayCompleted: false
    });
  }

  return days;
}

function getDayTheme(day: number, planType: string): string {
  const themes = [
    'Khởi đầu tràn đầy hứng khởi & Làm quen nhịp độ mới',
    'Thanh lọc hệ tiêu hóa & Bổ sung nước khoáng',
    'Cắt giảm đường hóa học & Tăng cường chất xơ',
    'Tăng sức bền hô hấp & Đi bộ thư giãn',
    'Tăng cường tuần hoàn máu & Dưỡng mắt sáng',
    'Dưỡng tâm an thần & Nâng cao chất lượng giấc ngủ',
    'Tổng kết tuần 1: Đánh giá sự thay đổi thể trạng',
    'Bứt phá năng lượng tuần mới',
    'Ổn định chỉ số đường huyết và nhu động ruột',
    'Tăng cường canxi & Củng cố cột sống',
    'Giải tỏa áp lực thi cử bằng dinh dưỡng não bộ',
    'Thải độc tế bào gan & Da sáng khỏe',
    'Tăng sức bền cơ tim với bài tập nhịp nhàng',
    'Tổng kết 2 tuần: Vượt qua mốc khó khăn nhất',
    'Tăng tốc chuyển hóa & Cơ thể nhẹ nhõm',
    'Giữ vững kỷ luật đi ngủ trước 22h30',
    'Bổ sung vi chất chống thiếu máu và hoa mắt',
    'Xây dựng thói quen ngắt màn hình trước khi ngủ',
    'Kích hoạt năng lượng tích cực & Tinh thần sảng khoái',
    'Cân bằng hệ vi sinh đường ruột với Probiotic',
    'Tổng kết 3 tuần: 21 ngày hình thành thói quen vàng',
    'Tối ưu hóa khả năng tập trung học tập đỉnh cao',
    'Tăng cường sức đề kháng trước thời tiết thay đổi',
    'Nuôi dưỡng xương khớp dẻo dai và vóc dáng thẳng',
    'Thực hành chánh niệm & Thở bụng sâu',
    'Làm sạch mạch máu & Tim đập êm ái',
    'Cảm nhận sự thon gọn, dẻo dai và nhẹ nhõm',
    'Chuẩn bị cán đích hành trình 30 ngày',
    'Ngày củng cố thói quen bền vững suốt đời',
    'Chúc mừng hoàn thành trọn vẹn 30 Ngày Tỏa Sáng!'
  ];
  return themes[day - 1] || `Ngày rèn luyện ${day}`;
}

function getDayFocus(day: number, planType: string): string {
  if (day <= 7) return 'Tuần 1: Thích nghi - Thanh lọc độc tố & Đặt nền móng thói quen';
  if (day <= 14) return 'Tuần 2: Ổn định - Tái tạo năng lượng và cân bằng sinh học';
  if (day <= 21) return 'Tuần 3: Đột phá - Hình thành phản xạ tự nhiên & Sức bền vượt trội';
  return 'Tuần 4: Duy trì - Cán đích mục tiêu & Tự tin với vóc dáng khỏe đẹp';
}

export const ROADMAP_PLANS: RoadmapPlan[] = [
  {
    id: 'plan_digestive_sleep',
    title: 'Lộ Trình Cải Thiện Tiêu Hóa, Chữa Đau Dạ Dày & Ngủ Sâu Gen Z',
    badge: 'Chăm sóc Dạ dày & Giấc ngủ',
    targetGroup: 'Nhóm hay thức khuya, đau bao tử, trào ngược axit, áp lực học tập',
    description: 'Chế độ ăn êm dịu dạ dày với khoai lang, yến mạch, nghệ mật ong kết hợp bài tập thư giãn thần kinh giúp ngủ sâu trước 22h30.',
    color: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-500/40',
    iconName: 'Moon',
    totalDays: 30,
    calorieTarget: '1.700 - 1.900 kcal/ngày',
    waterTarget: '2.0 lít nước ấm/ngày',
    exerciseTarget: 'Đi bộ nhẹ nhàng 1.000 - 2.000 bước + Thở bụng 4-7-8',
    days: generate30Days('digestive_sleep')
  },
  {
    id: 'plan_recovery_gain',
    title: 'Lộ Trình Phục Hồi Thể Lực, Bổ Máu & Tăng Cân Khỏe Mạnh',
    badge: 'Tăng cân & Bổ sung vi chất',
    targetGroup: 'Nhóm người gầy, suy dinh dưỡng, hay chóng mặt, thiếu máu, thể lực yếu',
    description: 'Bổ sung giàu đạm, sắt, canxi và chất béo tốt từ bơ, hạt dinh dưỡng, cá hồi giúp tăng cơ bắp tự nhiên, hồng hào da dẻ.',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/40',
    iconName: 'Zap',
    totalDays: 30,
    calorieTarget: '2.300 - 2.600 kcal/ngày',
    waterTarget: '2.2 lít nước khoáng + 2 ly sữa/ngày',
    exerciseTarget: 'Tập sức mạnh cơ bắp 20 phút (Squat, hít đất, đu xà)',
    days: generate30Days('recovery_gain')
  },
  {
    id: 'plan_weight_control',
    title: 'Lộ Trình Thải Độc, Đốt Mỡ Thừa & Ngừa Béo Phì Tuổi Học Đường',
    badge: 'Kiểm soát Cân nặng & Giảm mỡ',
    targetGroup: 'Nhóm nguy cơ thừa cân, béo phì, nghiện trà sữa, đồ chiên rán, lười vận động',
    description: 'Cắt giảm đường tinh luyện và trans-fat, tăng chất xơ và đạm sạch no lâu, kết hợp mục tiêu vận động 3.000 bước mỗi ngày.',
    color: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-500/40',
    iconName: 'Flame',
    totalDays: 30,
    calorieTarget: '1.400 - 1.600 kcal/ngày',
    waterTarget: '2.2 - 2.5 lít nước lọc/ngày',
    exerciseTarget: 'Đi bộ nhanh 3.000 bước hoặc Cardio nhảy dây 25 phút',
    days: generate30Days('weight_control')
  },
  {
    id: 'plan_cardio_vascular',
    title: 'Lộ Trình Tăng Cường Sức Bền Tim Mạch & Làm Sạch Máu',
    badge: 'Bảo vệ Tim mạch & Mạch máu',
    targetGroup: 'Nhóm sức bền kém, tim đập nhanh hồi hộp, nguy cơ mỡ máu cao do ăn vặt',
    description: 'Thực đơn dồi dào Omega-3, Kali và thực phẩm hạ lipid máu tự nhiên, kết hợp nhịp vận động hiếu khí tăng cường thể tích tim.',
    color: 'from-red-500 to-rose-700',
    borderColor: 'border-red-500/40',
    iconName: 'Heart',
    totalDays: 30,
    calorieTarget: '1.800 - 2.000 kcal/ngày',
    waterTarget: '2.0 lít nước lọc tinh khiết/ngày',
    exerciseTarget: 'Vận động nhịp tim hiếu khí 2.000 bước + Đi thang bộ nhẹ',
    days: generate30Days('cardio_vascular')
  },
  {
    id: 'plan_focus_eyes',
    title: 'Lộ Trình Dưỡng Mắt Sáng Tinh Anh & Tăng Cường Trí Nhớ Ôn Thi',
    badge: 'Thị giác & Trí nhớ học đường',
    targetGroup: 'Học sinh cận thị, mỏi mắt do học máy tính/điện thoại, sương mù não, chuẩn bị thi cử',
    description: 'Thực đơn giàu Lutein, Choline, Vitamin A và Omega-3 kết hợp quy tắc 20-20-20 bảo vệ mắt và tối ưu hóa khả năng ghi nhớ.',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/40',
    iconName: 'Eye',
    totalDays: 30,
    calorieTarget: '1.800 - 2.000 kcal/ngày',
    waterTarget: '2.0 lít nước ấm + Cà rốt/Cam tươi',
    exerciseTarget: 'Quy tắc 20-20-20 + Thể dục cổ vai gáy 15 phút',
    days: generate30Days('focus_eyes')
  },
  {
    id: 'plan_balanced',
    title: 'Lộ Trình Sống Khỏe Toàn Diện & Duy Trì Thể Trạng Đỉnh Cao',
    badge: 'Cân bằng & Năng lượng tích cực',
    targetGroup: 'Dành cho tất cả học sinh muốn duy trì vóc dáng lý tưởng và tinh thần vui vẻ',
    description: 'Chế độ ăn uống cân bằng 4 nhóm chất, mục tiêu vận động linh hoạt hàng ngày giúp cơ thể luôn sảng khoái, yêu đời.',
    color: 'from-indigo-500 to-purple-600',
    borderColor: 'border-indigo-500/40',
    iconName: 'Sparkles',
    totalDays: 30,
    calorieTarget: '1.900 - 2.100 kcal/ngày',
    waterTarget: '2.0 lít nước/ngày',
    exerciseTarget: 'Vận động tự do 2.000 - 3.000 bước/ngày',
    days: generate30Days('balanced')
  }
];

export function generateDailyReport(dayData: RoadmapDay) {
  const { meals, goal, day } = dayData;
  const items = [
    meals.breakfast.completed,
    meals.lunch.completed,
    meals.snack.completed,
    meals.dinner.completed,
    goal.completed
  ];
  const completedCount = items.filter(Boolean).length;
  const completionRate = Math.round((completedCount / items.length) * 100);

  let caloriesConsumed = 0;
  if (meals.breakfast.completed) caloriesConsumed += meals.breakfast.calories;
  if (meals.lunch.completed) caloriesConsumed += meals.lunch.calories;
  if (meals.snack.completed) caloriesConsumed += meals.snack.calories;
  if (meals.dinner.completed) caloriesConsumed += meals.dinner.calories;

  let rating: 'excellent' | 'good' | 'need_improvement' = 'need_improvement';
  let feedback = '';
  let encouragement = '';
  let nextDayTip = '';

  if (completionRate >= 80) {
    rating = 'excellent';
    feedback = `Tuyệt vời! Bạn đã hoàn thành xuất sắc ${completionRate}% kế hoạch Ngày ${day}. Tổng năng lượng dinh dưỡng sạch hấp thu ước tính đạt ${caloriesConsumed} kcal. Cơ thể bạn đang hấp thu dưỡng chất và tái tạo tế bào ở mức tối ưu!`;
    encouragement = '🌟 Bạn đang thể hiện sự kiên trì phi thường! Mỗi ngày bạn chăm sóc bản thân là một bước tiến lớn đến sự khỏe mạnh, tự tin và tràn đầy sức sống.';
    nextDayTip = 'Gợi ý cho ngày mai: Uống một cốc nước ấm ngay sau khi thức dậy và duy trì nhịp độ đi ngủ trước 22h30 tối nay nhé!';
  } else if (completionRate >= 50) {
    rating = 'good';
    feedback = `Rất đáng khen! Bạn đã hoàn thành ${completionRate}% các mục tiêu trong Ngày ${day}. Tổng năng lượng nạp vào là ${caloriesConsumed} kcal. Hãy chú ý hoàn thành nốt các bữa ăn lành mạnh và mục tiêu vận động còn lại.`;
    encouragement = '💪 Cố gắng thêm một chút nữa thôi, bạn đã đi được hơn nửa chặng đường của ngày hôm nay rồi!';
    nextDayTip = 'Gợi ý cho ngày mai: Nhớ chuẩn bị trước chai nước và thực đơn bữa sáng để không bị vội vã trước giờ đến trường.';
  } else {
    rating = 'need_improvement';
    feedback = `Bạn mới hoàn thành ${completionRate}% các mục tiêu Ngày ${day} (${completedCount}/5 mục). Đừng nản lòng, việc thay đổi thói quen cần một chút thời gian để làm quen.`;
    encouragement = '🌱 Đừng quá khắt khe với bản thân! Ngày mai là một cơ hội mới để bạn chăm sóc sức khỏe tốt hơn. Hãy bắt đầu từ việc uống đủ nước và ăn sáng đúng giờ nhé!';
    nextDayTip = 'Gợi ý cho ngày mai: Đặt báo thức nhắc nhở uống nước và tạm ngắt điện thoại sớm hơn 30 phút tối nay.';
  }

  return {
    date: new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }),
    completionRate,
    caloriesConsumed,
    rating,
    feedback,
    encouragement,
    nextDayTip
  };
}
