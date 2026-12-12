import {
  Assessment20Question,
  AssessmentGroupKey,
  GroupScoreDetail,
  HealthRiskCard,
  PersonalGoalTask,
  AssessmentResult,
  UserAnswer,
  DiagnosticRiskItem
} from '../types';

export const ASSESSMENT_20_QUESTIONS: Assessment20Question[] = [
  // =========================================================================
  // NHÓM 1: GIẤC NGỦ (CÂU 1 - 3)
  // Phân tích thời lượng ngủ, tình trạng buồn ngủ ban ngày và chất lượng giấc ngủ.
  // =========================================================================
  {
    id: 1,
    groupKey: 'sleep',
    groupName: 'Giấc Ngủ',
    groupEmoji: '🌙',
    title: 'Thời lượng ngủ trung bình mỗi đêm của bạn trong những tuần gần đây là bao nhiêu?',
    aspectDescription: 'Đánh giá thời lượng giấc ngủ đêm để cơ thể và não bộ phục hồi tế bào.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Dưới 5 tiếng mỗi đêm (Ngủ rất ít, thường xuyên thức khuya sau 1-2 giờ sáng để lướt điện thoại hoặc làm bài)',
        shortLabel: '< 5 tiếng (Rất ít)',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Khoảng 5 - 6 tiếng mỗi đêm (Thường xuyên thiếu ngủ, ngủ muộn nhưng sáng phải dậy sớm đi học)',
        shortLabel: '5 - 6 tiếng (Thiếu ngủ)',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Khoảng 6 - 7 tiếng mỗi đêm (Thời lượng tạm ổn, đôi lúc còn ngái ngủ vào buổi sáng)',
        shortLabel: '6 - 7 tiếng (Tạm ổn)',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Từ 7 - 9 tiếng mỗi đêm (Đủ giấc khoa học, đi ngủ trước 23h, nhịp sinh học đều đặn)',
        shortLabel: '7 - 9 tiếng (Đủ giấc lý tưởng)',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 2,
    groupKey: 'sleep',
    groupName: 'Giấc Ngủ',
    groupEmoji: '🌙',
    title: 'Bạn có thường xuyên cảm thấy buồn ngủ, ngáp vặt hoặc uể oải vào ban ngày không?',
    aspectDescription: 'Đánh giá mức độ tỉnh táo và tình trạng nợ giấc ngủ (sleep debt) ban ngày.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất hay buồn ngủ gà gật trong các tiết học, ngáp liên tục, cực kỳ khó giữ tỉnh táo',
        shortLabel: 'Buồn ngủ gà gật liên tục',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thường thấy buồn ngủ vào buổi sáng sớm hoặc đầu giờ chiều, thỉnh thoảng cần đồ uống chứa caffeine',
        shortLabel: 'Hay ngáp và uể oải giờ học',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Chỉ hơi uể oải nhẹ sau bữa trưa (khoảng 15-20 phút), sau đó lấy lại được sự tập trung',
        shortLabel: 'Chỉ hơi chùng xuống sau ăn trưa',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Hầu như luôn tỉnh táo, tràn đầy năng lượng suốt cả ngày, không bị các cơn buồn ngủ làm phiền',
        shortLabel: 'Luôn tỉnh táo, sảng khoái',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 3,
    groupKey: 'sleep',
    groupName: 'Giấc Ngủ',
    groupEmoji: '🌙',
    title: 'Chất lượng giấc ngủ và mức độ dễ dàng khi bạn chìm vào giấc ngủ như thế nào?',
    aspectDescription: 'Đánh giá tốc độ vào giấc ngủ, độ sâu giấc và hiện tượng thức giấc giữa đêm.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất khó ngủ (trằn trọc hơn 45-60 phút), giấc ngủ chập chờn, hay giật mình ác mộng, sáng dậy ê ẩm',
        shortLabel: 'Khó ngủ, chập chờn, ác mộng',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Mất 30-40 phút mới ngủ được, thỉnh thoảng tỉnh giấc giữa đêm và khó ngủ lại, sáng dậy còn mỏi',
        shortLabel: 'Vào giấc chậm, ngủ không sâu',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Vào giấc tương đối nhanh (15-25 phút), ít khi thức giấc, giấc ngủ khá êm',
        shortLabel: 'Dễ vào giấc, ngủ khá ngon',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Đặt lưng là ngủ ngon trong vòng 10-15 phút, ngủ một mạch sâu giấc, sáng thức dậy rất sảng khoái',
        shortLabel: 'Ngủ sâu, thức dậy tươi tỉnh',
        habitQuality: 'optimal'
      }
    ]
  },

  // =========================================================================
  // NHÓM 2: DINH DƯỠNG VÀ NƯỚC (CÂU 4 - 7)
  // Phân tích số bữa ăn, mức độ sử dụng rau củ & trái cây, lượng nước uống và tần suất sử dụng đồ uống nhiều đường.
  // =========================================================================
  {
    id: 4,
    groupKey: 'nutrition_water',
    groupName: 'Dinh Dưỡng & Nước',
    groupEmoji: '🥗',
    title: 'Thói quen ăn các bữa trong ngày và mức độ điều độ của bạn ra sao?',
    aspectDescription: 'Đánh giá tính đều đặn của bữa ăn, đặc biệt là bữa sáng và thói quen ăn đêm.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Thường xuyên bỏ bữa (đặc biệt là bữa sáng), ăn uống thất thường, hay ăn đêm sau 22h30',
        shortLabel: 'Bỏ bữa thường xuyên, ăn đêm',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Bữa sáng hay ăn qua loa (bánh mì ngọt, gói snack) hoặc ăn muộn, giờ ăn các bữa không cố định',
        shortLabel: 'Ăn thất thường, bữa sáng qua loa',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Ăn đủ 3 bữa chính hầu hết các ngày, thỉnh thoảng bị trễ giờ ăn do lịch học thêm',
        shortLabel: 'Đủ 3 bữa, đôi lúc trễ giờ',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Ăn đủ 3 bữa chính đúng giờ sinh học, có bữa sáng đủ chất dinh dưỡng, không ăn khuya',
        shortLabel: 'Đúng giờ, đủ 3 bữa, khoa học',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 5,
    groupKey: 'nutrition_water',
    groupName: 'Dinh Dưỡng & Nước',
    groupEmoji: '🥗',
    title: 'Mức độ bổ sung rau củ và trái cây tươi trong các bữa ăn hàng ngày của bạn như thế nào?',
    aspectDescription: 'Đánh giá lượng chất xơ, vitamin và khoáng chất tự nhiên giúp hệ tiêu hóa khỏe mạnh.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Hầu như không ăn rau và quả tươi, chỉ thích ăn thịt, xúc xích và đồ chiên rán',
        shortLabel: 'Hầu như không ăn rau củ',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Rất ít ăn rau (chỉ ăn vài miếng khi bị nhắc), quả tươi chỉ ăn 1-2 lần mỗi tuần',
        shortLabel: 'Ăn rất ít rau và trái cây',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Có ăn rau củ hàng ngày nhưng lượng chưa nhiều hoặc chưa phong phú các loại màu sắc',
        shortLabel: 'Có ăn nhưng chưa đa dạng',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Ăn nhiều rau xanh và trái cây tươi mỗi ngày (chiếm ít nhất 1/3 khẩu phần), đa dạng các loại màu sắc',
        shortLabel: 'Nhiều rau củ và trái cây mỗi ngày',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 6,
    groupKey: 'nutrition_water',
    groupName: 'Dinh Dưỡng & Nước',
    groupEmoji: '🥗',
    title: 'Lượng nước lọc bạn uống mỗi ngày (không tính nước ngọt, trà sữa, nước có gas) là bao nhiêu?',
    aspectDescription: 'Đánh giá mức độ cấp ẩm cho tuần hoàn máu, bài tiết thận và bài tiết độc tố.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Dưới 500ml mỗi ngày (rất lười uống nước, chỉ uống một ngụm nhỏ khi thấy cổ họng khô khát)',
        shortLabel: '< 500ml (Rất thiếu nước)',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Khoảng 500ml - 1 lít mỗi ngày (khoảng 2-3 cốc nước, thường quên uống nước khi mải học)',
        shortLabel: '500ml - 1 lít (Còn ít)',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Khoảng 1 - 1.5 lít mỗi ngày (uống tương đối đều đặn, đôi lúc vào ngày lạnh uống ít hơn)',
        shortLabel: '1 - 1.5 lít (Tương đối)',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Từ 1.5 - 2.5 lít mỗi ngày (uống đều từng ngụm nhỏ suốt cả ngày, nước tiểu có màu vàng nhạt)',
        shortLabel: '1.5 - 2.5 lít (Đầy đủ, chuẩn)',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 7,
    groupKey: 'nutrition_water',
    groupName: 'Dinh Dưỡng & Nước',
    groupEmoji: '🥗',
    title: 'Tần suất bạn sử dụng đồ uống nhiều đường (trà sữa, nước ngọt có gas, nước tăng lực, siro)?',
    aspectDescription: 'Đánh giá nguy cơ quá tải đường đơn, mệt mỏi gan, kháng insulin và sâu răng.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Hầu như ngày nào cũng uống (1-2 ly trà sữa, nước ngọt hoặc nước tăng lực mỗi ngày)',
        shortLabel: 'Uống hàng ngày (Rất nhiều)',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Khoảng 3 - 5 lần mỗi tuần (thường xuyên mua uống sau giờ học hoặc khi tụ tập bạn bè)',
        shortLabel: '3 - 5 lần/tuần (Khá nhiều)',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Khoảng 1 - 2 lần mỗi tuần (thỉnh thoảng uống để giải trí, có chọn giảm đường)',
        shortLabel: '1 - 2 lần/tuần (Vừa phải)',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Rất hiếm khi hoặc không uống, luôn ưu tiên nước lọc, nước dừa tươi hoặc nước quả ép tự nhiên',
        shortLabel: 'Rất hiếm khi uống (Rất tốt)',
        habitQuality: 'optimal'
      }
    ]
  },

  // =========================================================================
  // NHÓM 3: VẬN ĐỘNG (CÂU 8 - 10)
  // Phân tích thời gian vận động, thời gian ngồi liên tục và cảm nhận của cơ thể sau khi vận động.
  // =========================================================================
  {
    id: 8,
    groupKey: 'activity',
    groupName: 'Vận Động',
    groupEmoji: '🏃',
    title: 'Thời gian vận động thể lực, tập thể dục hoặc chơi thể thao hàng ngày của bạn trung bình là bao lâu?',
    aspectDescription: 'Đánh giá mức độ hoạt động thể chất giúp tim mạch, xương khớp và cơ bắp phát triển.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Hầu như không vận động (dưới 10 phút mỗi ngày, chỉ ngồi học hoặc nằm xem điện thoại)',
        shortLabel: '< 10 phút (Lối sống tĩnh tại)',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Khoảng 10 - 20 phút mỗi ngày (chủ yếu là đi bộ nhẹ nhàng tới trường, không tập thể thao)',
        shortLabel: '10 - 20 phút (Vận động ít)',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Khoảng 20 - 40 phút mỗi ngày (hoặc có 3-4 buổi chơi thể thao/thể dục mỗi tuần)',
        shortLabel: '20 - 40 phút (Tương đối đều)',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Trên 45 - 60 phút mỗi ngày (chạy bộ, bơi lội, cầu lông, bóng rổ, đạp xe rất đều đặn)',
        shortLabel: '45 - 60+ phút (Vận động tích cực)',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 9,
    groupKey: 'activity',
    groupName: 'Vận Động',
    groupEmoji: '🏃',
    title: 'Thời gian bạn ngồi liên tục một chỗ (ngồi học ở lớp, học thêm, ngồi máy tính, lướt điện thoại) là bao lâu?',
    aspectDescription: 'Đánh giá nguy cơ từ việc ngồi lâu gây ứ trệ tuần hoàn, căng cơ và thoái hóa tư thế.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Ngồi lì liên tục trên 3 - 4 tiếng không đứng dậy giải lao hay vận động',
        shortLabel: 'Ngồi lì > 3-4 tiếng liên tục',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Ngồi liên tục khoảng 2 - 3 tiếng mới đứng dậy đi lại một chút',
        shortLabel: 'Ngồi liên tục 2-3 tiếng',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Ngồi khoảng 60 - 90 phút rồi đứng dậy duỗi người, đi lấy nước hoặc vươn vai',
        shortLabel: 'Giải lao sau 60-90 phút',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Cứ sau mỗi 45 - 50 phút đều chủ động đứng dậy vươn vai, đi lại nhẹ và thư giãn mắt',
        shortLabel: 'Nghỉ giải lao sau mỗi 45-50 phút',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 10,
    groupKey: 'activity',
    groupName: 'Vận Động',
    groupEmoji: '🏃',
    title: 'Cảm nhận của cơ thể bạn như thế nào sau khi vận động nhẹ hoặc leo 2-3 tầng cầu thang ở trường?',
    aspectDescription: 'Đánh giá sức bền tim phổi và khả năng chịu tải tức thời của hệ vận động.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất mệt, thở dốc dữ dội, hoa mắt chóng mặt, chân run rẩy và tim đập thình thịch',
        shortLabel: 'Thở dốc, tim đập nhanh, hoa mắt',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thở hổn hển, bắp chân mỏi nhừ, phải dừng lại nghỉ vài phút mới hết cảm giác hụt hơi',
        shortLabel: 'Mỏi nhừ chân, hụt hơi lâu',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Có thở nhanh hơn bình thường một chút nhưng nhịp thở và tim trở lại ổn định sau 1-2 phút',
        shortLabel: 'Thở nhanh nhẹ, hồi phục sau 1-2p',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Cảm thấy nhẹ nhàng, cơ thể khỏe khoắn, không hề bị hụt hơi hay mỏi chân',
        shortLabel: 'Rất nhẹ nhàng, thể lực tốt',
        habitQuality: 'optimal'
      }
    ]
  },

  // =========================================================================
  // NHÓM 4: TINH THẦN (CÂU 11 - 14)
  // Phân tích tâm trạng, mức độ căng thẳng, khả năng tập trung và mức độ có người đáng tin cậy để chia sẻ.
  // =========================================================================
  {
    id: 11,
    groupKey: 'mental',
    groupName: 'Tinh Thần',
    groupEmoji: '🧠',
    title: 'Tâm trạng và trạng thái cảm xúc chủ đạo của bạn trong những tuần gần đây như thế nào?',
    aspectDescription: 'Đánh giá chỉ số cảm xúc tích cực - tiêu cực và sự ổn định tâm lý hàng ngày.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Thường xuyên buồn bã, chán chường, bi quan, dễ nổi cáu hoặc mất hứng thú với mọi thứ',
        shortLabel: 'Buồn bã, dễ cáu, chán nản',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Tâm trạng thất thường, hay bồn chồn lo lắng, dễ bị ảnh hưởng bởi lời nói của người khác',
        shortLabel: 'Thất thường, hay lo âu',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Tương đối bình ổn, có lúc buồn vui nhưng biết cách tự điều chỉnh tâm lý sau đó',
        shortLabel: 'Tương đối bình ổn, tự cân bằng',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Vui vẻ, lạc quan, yêu đời, luôn tìm thấy niềm vui trong học tập và các hoạt động xung quanh',
        shortLabel: 'Lạc quan, tích cực, vui vẻ',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 12,
    groupKey: 'mental',
    groupName: 'Tinh Thần',
    groupEmoji: '🧠',
    title: 'Mức độ căng thẳng (stress) và áp lực học tập/thi cử/cuộc sống của bạn hiện tại ra sao?',
    aspectDescription: 'Đánh giá mức độ áp lực tâm lý và khả năng ứng phó với khối lượng học tập.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Căng thẳng tột độ (quá tải, kiệt sức burnout, mất ngủ, luôn thấy áp lực đè nặng)',
        shortLabel: 'Căng thẳng tột độ, kiệt sức',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thường xuyên cảm thấy áp lực về điểm số, kỳ vọng của gia đình hoặc khối lượng bài tập lớn',
        shortLabel: 'Thường xuyên bị áp lực đè nặng',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Thỉnh thoảng có chút căng thẳng trước các bài kiểm tra nhưng vẫn trong mức kiểm soát được',
        shortLabel: 'Áp lực vừa phải trước kỳ thi',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Tâm lý thoải mái, biết chia nhỏ nhiệm vụ và quản lý thời gian hiệu quả, không bị stress lấn át',
        shortLabel: 'Thoải mái, quản lý thời gian tốt',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 13,
    groupKey: 'mental',
    groupName: 'Tinh Thần',
    groupEmoji: '🧠',
    title: 'Khả năng tập trung chú ý và ghi nhớ bài vở khi ngồi vào bàn học của bạn như thế nào?',
    aspectDescription: 'Đánh giá mức độ tập trung sâu, độ bền chú ý và hiện tượng sương mù não (brain fog).',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất khó tập trung, đầu óc mơ màng (sương mù não), liên tục bấm điện thoại, học trước quên sau',
        shortLabel: 'Rất khó tập trung, sương mù não',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Chỉ tập trung được khoảng 10 - 15 phút là bị xao nhãng bởi tiếng ồn hoặc thông báo tin nhắn',
        shortLabel: 'Dễ xao nhãng sau 10-15 phút',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Tập trung tương đối tốt trong 35 - 45 phút, hoàn thành bài tập cơ bản đúng kế hoạch',
        shortLabel: 'Tập trung tốt 35-45 phút',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Khả năng tập trung sâu xuất sắc, có thể học liền mạch 50-60 phút với khả năng ghi nhớ nhạy bén',
        shortLabel: 'Tập trung sâu, ghi nhớ sắc bén',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 14,
    groupKey: 'mental',
    groupName: 'Tinh Thần',
    groupEmoji: '🧠',
    title: 'Khi gặp khó khăn hay bế tắc tâm lý, mức độ bạn có người đáng tin cậy để chia sẻ như thế nào?',
    aspectDescription: 'Đánh giá hệ thống hỗ trợ xã hội (social support network) như cha mẹ, thầy cô, bạn bè.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Cảm thấy hoàn toàn cô độc, không có ai để tin tưởng hay mở lòng, luôn giấu kín mọi ấm ức',
        shortLabel: 'Cô độc, không có ai để chia sẻ',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Rất ngại tâm sự vì sợ bị phán xét hoặc nghĩ người khác không hiểu mình, thỉnh thoảng tự gặm nhấm',
        shortLabel: 'Ngại tâm sự, sợ bị phán xét',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Có 1 - 2 người bạn thân hoặc người nhà sẵn sàng lắng nghe khi mình chủ động tìm tới',
        shortLabel: 'Có 1-2 người bạn thân lắng nghe',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Luôn có gia đình, thầy cô hoặc bạn bè thân thiết đồng hành, thoải mái sẻ chia và nhận lời khuyên chân thành',
        shortLabel: 'Có mạng lưới gắn kết, ấm áp',
        habitQuality: 'optimal'
      }
    ]
  },

  // =========================================================================
  // NHÓM 5: TÌNH TRẠNG THỂ CHẤT (CÂU 15 - 20)
  // Phân tích tình trạng mệt mỏi, đau đầu/chóng mặt, đau nhức cơ thể, vấn đề tiêu hóa, cảm nhận về sức khỏe tổng thể và những triệu chứng khiến người dùng lo lắng.
  // =========================================================================
  {
    id: 15,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Tần suất bạn cảm thấy cơ thể mệt mỏi, hụt năng lượng hoặc uể oải không rõ nguyên nhân?',
    aspectDescription: 'Đánh giá mức năng lượng sinh học tổng thể và sự phục hồi của các tế bào cơ thể.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Hầu như ngày nào cũng mệt mỏi rã rời, vừa ngủ dậy đã thấy hết sạch năng lượng',
        shortLabel: 'Mệt mỏi triền miên mỗi ngày',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thường xuyên mệt mỏi vào các buổi chiều tan học, người cảm giác nặng nề uể oải',
        shortLabel: 'Thường xuyên mệt buổi chiều',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Chỉ mệt mỏi sau những ngày học thi căng thẳng hoặc thức khuya, nghỉ ngơi là hồi phục',
        shortLabel: 'Chỉ mệt khi học thi quá sức',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Rất hiếm khi mệt mỏi, cơ thể dồi dào sinh lực, luôn năng động và sảng khoái suốt ngày',
        shortLabel: 'Tràn đầy sinh lực, ít khi mệt',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 16,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Bạn có hay gặp phải tình trạng đau đầu, chóng mặt hoặc hoa mắt khi đứng lên đột ngột không?',
    aspectDescription: 'Đánh giá tuần hoàn máu lên não và phản xạ huyết áp tư thế.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất hay bị đau nhức đầu ê ẩm, hoa mắt tối sầm mặt mũi và choáng váng khi đứng dậy',
        shortLabel: 'Đau đầu, hoa mắt, choáng váng thường xuyên',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thỉnh thoảng bị nhức đầu hoặc hơi xây xẩm khi học bài căng thẳng hoặc thời tiết thay đổi',
        shortLabel: 'Thỉnh thoảng nhức đầu, xây xẩm',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Hiếm khi xảy ra, chỉ xuất hiện thoáng qua khi nhịn đói hoặc ngồi xổm quá lâu',
        shortLabel: 'Hiếm khi, chỉ khi nhịn đói',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Hầu như không bao giờ bị đau đầu hay hoa mắt chóng mặt, huyết áp và tuần hoàn ổn định',
        shortLabel: 'Không bao giờ bị đau đầu chóng mặt',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 17,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Tình trạng đau nhức cơ thể (đau mỏi cổ vai gáy, mỏi lưng, nhức mỏi mắt) khi ngồi học như thế nào?',
    aspectDescription: 'Đánh giá sự căng cơ học đường và áp lực lên cột sống, cơ xương khớp và mắt.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Đau mỏi cổ vai gáy và cứng lưng liên tục, mắt cay xè mờ nhòe gây khó chịu cả ngày',
        shortLabel: 'Cổ vai gáy đau nhức liên tục',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Hay bị mỏi vai gáy và ê mông sau 1-2 tiết học, mắt khô rát khi nhìn màn hình máy tính',
        shortLabel: 'Hay mỏi vai gáy, khô mắt',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Đôi lúc mỏi nhẹ sau những buổi ôn thi dài, chỉ cần vươn vai vận động là đỡ',
        shortLabel: 'Mỏi nhẹ thoáng qua, dễ chịu khi vươn vai',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Tư thế ngồi chuẩn, cơ bắp dẻo dai linh hoạt, mắt sáng rõ không bị mỏi nhức',
        shortLabel: 'Tư thế tốt, dẻo dai, không đau mỏi',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 18,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Bạn có thường gặp các vấn đề về tiêu hóa (đầy hơi, khó tiêu, ợ chua, đau bụng, táo bón) không?',
    aspectDescription: 'Đánh giá sức khỏe đường ruột, dạ dày và tính đều đặn của chức năng tiêu hóa.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất hay bị đau quặn bụng, ợ chua, chướng bụng khó tiêu hoặc táo bón/tiêu chảy thất thường',
        shortLabel: 'Đau bụng, đầy hơi, táo bón thường xuyên',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Thỉnh thoảng bị ậm ạch bụng, khó tiêu khi ăn đồ lạ, đồ chiên dầu hoặc khi bị stress bài vở',
        shortLabel: 'Thỉnh thoảng đầy bụng, khó tiêu',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Hệ tiêu hóa tương đối êm, chỉ đôi lúc khó chịu nhẹ nếu lỡ ăn quá no vào bữa tối',
        shortLabel: 'Tiêu hóa tương đối êm ái',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Tiêu hóa cực kỳ trơn tru, đi vệ sinh đều đặn mỗi ngày vào giờ cố định, bụng dạ nhẹ nhõm',
        shortLabel: 'Tiêu hóa trơn tru, rất tốt',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 19,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Cảm nhận và đánh giá tổng thể của bạn về sức khỏe thể chất hiện tại của bản thân?',
    aspectDescription: 'Đánh giá mức độ tự nhận thức (self-awareness) về nền tảng thể lực và sức đề kháng.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Rất yếu, cảm thấy sức đề kháng kém, hay ốm vặt, hắt hơi sổ mũi hoặc sụt cân mệt mỏi',
        shortLabel: 'Rất yếu, hay ốm vặt',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Trung bình kém, cảm thấy sức khỏe có phần sụt giảm so với trước và cần điều chỉnh lối sống',
        shortLabel: 'Trung bình kém, hơi sút sức',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Khá tốt, đáp ứng tốt lịch học tập và sinh hoạt hàng ngày mà không gặp cản trở lớn',
        shortLabel: 'Khá tốt, sinh hoạt bình thường',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Rất khỏe mạnh, thể lực sung mãn, sức đề kháng vững vàng, hiếm khi ốm đau',
        shortLabel: 'Rất khỏe mạnh, đề kháng tốt',
        habitQuality: 'optimal'
      }
    ]
  },
  {
    id: 20,
    groupKey: 'physical',
    groupName: 'Tình Trạng Thể Chất',
    groupEmoji: '❤️',
    title: 'Những dấu hiệu hoặc triệu chứng thể chất khiến bạn băn khoăn hay lo lắng nhất hiện tại?',
    aspectDescription: 'Đánh giá mức độ bận tâm về các triệu chứng cơ thể để có định hướng theo dõi an toàn.',
    options: [
      {
        key: 'A',
        points: 1,
        text: 'Có nhiều triệu chứng kéo dài (mệt mỏi, đau nhức, mất ngủ, sụt cân) khiến mình rất bất an',
        shortLabel: 'Nhiều triệu chứng kéo dài, rất lo lắng',
        habitQuality: 'poor'
      },
      {
        key: 'B',
        points: 2,
        text: 'Có 1-2 dấu hiệu lặp lại (như mỏi vai gáy hoặc khó ngủ) khiến mình bận tâm nhưng chưa rõ cách khắc phục',
        shortLabel: 'Có 1-2 dấu hiệu hay tái diễn',
        habitQuality: 'fair'
      },
      {
        key: 'C',
        points: 3,
        text: 'Thỉnh thoảng có biểu hiện nhẹ nhưng thường tự hết sau khi nghỉ ngơi, không gây lo lắng',
        shortLabel: 'Chỉ biểu hiện nhẹ thoáng qua',
        habitQuality: 'good'
      },
      {
        key: 'D',
        points: 4,
        text: 'Hoàn toàn an tâm, cơ thể nhẹ nhõm, không có triệu chứng bất thường nào làm phiền',
        shortLabel: 'Hoàn toàn an tâm, không lo lắng',
        habitQuality: 'optimal'
      }
    ]
  }
];

// =========================================================================
// HÀM TÍNH TOÁN VÀ PHÂN TÍCH TỔNG ĐIỂM (AI ASSESSMENT ENGINE)
// =========================================================================

export function calculate20QuestionAssessment(
  rawAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>
): AssessmentResult {
  // 1. Tính điểm từng câu (A=1, B=2, C=3, D=4)
  const questionScores: Record<number, { choice: 'A' | 'B' | 'C' | 'D'; points: number; text: string; questionTitle: string }> = {};
  let totalScore = 0;

  // Group accumulators
  const groupScoresMap: Record<AssessmentGroupKey, { score: number; count: number; maxScore: number }> = {
    sleep: { score: 0, count: 0, maxScore: 12 }, // 3 câu * 4 = 12
    nutrition_water: { score: 0, count: 0, maxScore: 16 }, // 4 câu * 4 = 16
    activity: { score: 0, count: 0, maxScore: 12 }, // 3 câu * 4 = 12
    mental: { score: 0, count: 0, maxScore: 16 }, // 4 câu * 4 = 16
    physical: { score: 0, count: 0, maxScore: 24 } // 6 câu * 4 = 24
  };

  const userAnswersArray: UserAnswer[] = [];

  ASSESSMENT_20_QUESTIONS.forEach((q) => {
    const choice = rawAnswers[q.id] || 'C'; // default to C if unanswered
    const option = q.options.find((o) => o.key === choice) || q.options[2];
    const points = option.points;

    questionScores[q.id] = {
      choice,
      points,
      text: option.text,
      questionTitle: q.title
    };

    totalScore += points;

    groupScoresMap[q.groupKey].score += points;
    groupScoresMap[q.groupKey].count += 1;

    userAnswersArray.push({
      questionId: q.id,
      selectedOptionId: `${q.id}${choice.toLowerCase()}`,
      customOpinion: option.text
    });
  });

  // Clamp totalScore between 20 and 80
  totalScore = Math.max(20, Math.min(80, totalScore));

  // 2. Phân loại mức tổng điểm theo đúng bảng chuẩn của đề bài:
  // 68–80 | 🟢 Rất tích cực | Bạn đang duy trì nhiều thói quen có lợi cho sức khỏe. Hãy tiếp tục và duy trì đều đặn.
  // 56–67 | 🟢 Tích cực | Nhìn chung thói quen khá tốt, nhưng vẫn có một vài khía cạnh có thể cải thiện.
  // 44–55 | 🟡 Cần cải thiện | Một số thói quen chưa ổn định. Bạn nên chú ý hơn đến giấc ngủ, dinh dưỡng, vận động và tinh thần.
  // 32–43 | 🟠 Cần quan tâm | Có khá nhiều thói quen cần điều chỉnh. Hãy thay đổi từng bước và theo dõi tình trạng của mình.
  // 20–31 | 🔴 Nên tìm hỗ trợ | Kết quả cho thấy nhiều khía cạnh trong sinh hoạt cần được quan tâm. Nếu bạn đang có triệu chứng hoặc lo lắng về sức khỏe, hãy trao đổi với người lớn đáng tin cậy hoặc nhân viên y tế.
  let ratingBadge: {
    level: 'very_positive' | 'positive' | 'need_improvement' | 'need_attention' | 'seek_support';
    title: string;
    description: string;
    color: string;
    scoreRange: string;
  };

  if (totalScore >= 68) {
    ratingBadge = {
      level: 'very_positive',
      title: '🟢 Rất tích cực',
      description: 'Bạn đang duy trì nhiều thói quen có lợi cho sức khỏe. Hãy tiếp tục và duy trì đều đặn.',
      color: '#10b981', // emerald-500
      scoreRange: '68–80 điểm'
    };
  } else if (totalScore >= 56) {
    ratingBadge = {
      level: 'positive',
      title: '🟢 Tích cực',
      description: 'Nhìn chung thói quen khá tốt, nhưng vẫn có một vài khía cạnh có thể cải thiện.',
      color: '#22c55e', // green-500
      scoreRange: '56–67 điểm'
    };
  } else if (totalScore >= 44) {
    ratingBadge = {
      level: 'need_improvement',
      title: '🟡 Cần cải thiện',
      description: 'Một số thói quen chưa ổn định. Bạn nên chú ý hơn đến giấc ngủ, dinh dưỡng, vận động và tinh thần.',
      color: '#eab308', // yellow-500
      scoreRange: '44–55 điểm'
    };
  } else if (totalScore >= 32) {
    ratingBadge = {
      level: 'need_attention',
      title: '🟠 Cần quan tâm',
      description: 'Có khá nhiều thói quen cần điều chỉnh. Hãy thay đổi từng bước và theo dõi tình trạng của mình.',
      color: '#f97316', // orange-500
      scoreRange: '32–43 điểm'
    };
  } else {
    ratingBadge = {
      level: 'seek_support',
      title: '🔴 Nên tìm hỗ trợ',
      description: 'Kết quả cho thấy nhiều khía cạnh trong sinh hoạt cần được quan tâm. Nếu bạn đang có triệu chứng hoặc lo lắng về sức khỏe, hãy trao đổi với người lớn đáng tin cậy hoặc nhân viên y tế.',
      color: '#ef4444', // red-500
      scoreRange: '20–31 điểm'
    };
  }

  // 3. Phân tích 5 Nhóm Chỉ Số Thói Quen Sức Khỏe
  const buildGroupDetail = (
    groupKey: AssessmentGroupKey,
    groupName: string,
    groupEmoji: string
  ): GroupScoreDetail => {
    const raw = groupScoresMap[groupKey];
    const percentage = Math.round((raw.score / raw.maxScore) * 100);

    let statusLabel = 'Tốt & Ổn định';
    let statusColor = '#10b981';
    if (percentage < 45) {
      statusLabel = 'Cần chú ý đặc biệt';
      statusColor = '#ef4444';
    } else if (percentage < 70) {
      statusLabel = 'Cần cải thiện';
      statusColor = '#eab308';
    }

    let analysisText = '';
    const keyStrengths: string[] = [];
    const keyImprovements: string[] = [];

    // Phân tích chi tiết dựa trên câu trả lời
    if (groupKey === 'sleep') {
      const q1 = questionScores[1]?.points || 3;
      const q2 = questionScores[2]?.points || 3;
      const q3 = questionScores[3]?.points || 3;

      if (q1 >= 3) keyStrengths.push('Thời lượng ngủ mỗi đêm tương đối đầy đủ');
      else keyImprovements.push('Ngủ ít hơn 6 tiếng/đêm, thói quen thức khuya làm giảm khả năng tự sửa chữa của tế bào não');

      if (q2 >= 3) keyStrengths.push('Ban ngày giữ được sự tỉnh táo, ít buồn ngủ vặt');
      else keyImprovements.push('Thường xuyên ngáp và buồn ngủ gật ban ngày do nợ giấc ngủ sâu');

      if (q3 >= 3) keyStrengths.push('Chất lượng vào giấc tốt, giấc ngủ sâu và êm');
      else keyImprovements.push('Khó vào giấc ngủ, trằn trọc và dễ tỉnh giấc giữa đêm');

      analysisText = `Nhóm Giấc ngủ đạt ${raw.score}/${raw.maxScore} điểm (${percentage}%). ${
        percentage >= 70
          ? 'Bạn đang duy trì giấc ngủ tốt, giúp não bộ củng cố trí nhớ và thải độc qua hệ Glymphatic.'
          : 'Giấc ngủ của bạn đang bị ảnh hưởng bởi giờ giấc thất thường hoặc dùng thiết bị điện tử trước khi ngủ.'
      }`;
    } else if (groupKey === 'nutrition_water') {
      const q4 = questionScores[4]?.points || 3;
      const q5 = questionScores[5]?.points || 3;
      const q6 = questionScores[6]?.points || 3;
      const q7 = questionScores[7]?.points || 3;

      if (q4 >= 3) keyStrengths.push('Duy trì các bữa ăn tương đối đúng giờ');
      else keyImprovements.push('Hay bỏ bữa (nhất là bữa sáng) hoặc ăn khuya gây áp lực cho dạ dày');

      if (q5 >= 3) keyStrengths.push('Bổ sung rau củ và quả tươi trong khẩu phần ăn');
      else keyImprovements.push('Thiếu hụt chất xơ và vitamin do ăn rất ít rau xanh và trái cây tươi');

      if (q6 >= 3) keyStrengths.push('Uống đủ lượng nước lọc hàng ngày (trên 1.5 lít)');
      else keyImprovements.push('Lượng nước lọc mỗi ngày quá ít (< 1 lít), làm giảm thanh lọc thận và tuần hoàn');

      if (q7 >= 3) keyStrengths.push('Hạn chế tốt đồ uống có gas và trà sữa nhiều đường');
      else keyImprovements.push('Tiêu thụ nhiều nước ngọt, trà sữa làm tăng gánh nặng đường huyết và gan');

      analysisText = `Nhóm Dinh dưỡng & Nước đạt ${raw.score}/${raw.maxScore} điểm (${percentage}%). ${
        percentage >= 70
          ? 'Chế độ ăn uống cân đối giúp cung cấp dưỡng chất ổn định cho hoạt động trí não và thể lực.'
          : 'Hệ tiêu hóa và tuần hoàn cần được hỗ trợ bằng việc uống thêm nước lọc và tăng rau quả tươi.'
      }`;
    } else if (groupKey === 'activity') {
      const q8 = questionScores[8]?.points || 3;
      const q9 = questionScores[9]?.points || 3;
      const q10 = questionScores[10]?.points || 3;

      if (q8 >= 3) keyStrengths.push('Có thời gian vận động thể chất hoặc thể thao đều đặn');
      else keyImprovements.push('Thời gian vận động thể lực dưới 20 phút/ngày, thói quen tĩnh tại kéo dài');

      if (q9 >= 3) keyStrengths.push('Biết đứng dậy thư giãn sau các khoảng học tập');
      else keyImprovements.push('Ngồi liên tục một chỗ trên 2-3 tiếng không vận động, dễ gây ứ trệ tuần hoàn');

      if (q10 >= 3) keyStrengths.push('Sức bền tim phổi và cơ bắp hồi phục nhanh khi leo cầu thang');
      else keyImprovements.push('Cơ thể nhanh hụt hơi, thở dốc và mỏi chân khi leo cầu thang nhẹ');

      analysisText = `Nhóm Vận động đạt ${raw.score}/${raw.maxScore} điểm (${percentage}%). ${
        percentage >= 70
          ? 'Thói quen vận động giúp tim mạch khỏe mạnh, xương khớp linh hoạt và tăng tiết Dopamine/Endorphin.'
          : 'Cơ thể đang thiếu kích thích vận động, cần xen kẽ các bài tập giãn cơ giữa các giờ học.'
      }`;
    } else if (groupKey === 'mental') {
      const q11 = questionScores[11]?.points || 3;
      const q12 = questionScores[12]?.points || 3;
      const q13 = questionScores[13]?.points || 3;
      const q14 = questionScores[14]?.points || 3;

      if (q11 >= 3) keyStrengths.push('Tâm trạng nhìn chung ổn định, có nhiều cảm xúc tích cực');
      else keyImprovements.push('Tâm trạng hay buồn bã, ủ rũ hoặc dễ cáu gắt do áp lực tâm lý');

      if (q12 >= 3) keyStrengths.push('Quản lý áp lực học tập và bài vở trong tầm kiểm soát');
      else keyImprovements.push('Mức độ stress và lo âu học đường cao, có dấu hiệu quá tải');

      if (q13 >= 3) keyStrengths.push('Khả năng tập trung chú ý khi học tương đối tốt');
      else keyImprovements.push('Đầu óc hay mơ màng (sương mù não), dễ bị xao nhãng bởi điện thoại');

      if (q14 >= 3) keyStrengths.push('Có người thân, bạn bè đồng hành và lắng nghe khi cần');
      else keyImprovements.push('Cảm thấy cô độc, ngại chia sẻ khó khăn với cha mẹ hoặc thầy cô');

      analysisText = `Nhóm Tinh thần đạt ${raw.score}/${raw.maxScore} điểm (${percentage}%). ${
        percentage >= 70
          ? 'Tâm lý cân bằng là nền tảng vững vàng giúp bạn học tập hứng thú và bền bỉ.'
          : 'Hệ thần kinh đang có dấu hiệu quá tải, cần thêm khoảng nghỉ thư giãn và người chia sẻ.'
      }`;
    } else {
      // physical
      const q15 = questionScores[15]?.points || 3;
      const q16 = questionScores[16]?.points || 3;
      const q17 = questionScores[17]?.points || 3;
      const q18 = questionScores[18]?.points || 3;
      const q19 = questionScores[19]?.points || 3;
      const q20 = questionScores[20]?.points || 3;

      if (q15 >= 3) keyStrengths.push('Mức năng lượng ban ngày tốt, ít khi kiệt sức');
      else keyImprovements.push('Thường xuyên mệt mỏi, uể oải, cạn kiệt năng lượng sinh học');

      if (q16 >= 3) keyStrengths.push('Tuần hoàn máu lên não ổn định, ít đau đầu chóng mặt');
      else keyImprovements.push('Có hiện tượng đau đầu, hoa mắt chóng mặt khi thay đổi tư thế');

      if (q17 >= 3) keyStrengths.push('Tư thế ngồi tốt, ít đau mỏi cột sống hay cổ vai gáy');
      else keyImprovements.push('Đau mỏi cơ cổ vai gáy, ê lưng và nhức mắt sau các giờ học');

      if (q18 >= 3) keyStrengths.push('Hệ tiêu hóa hoạt động êm ái, trơn tru');
      else keyImprovements.push('Hay bị đầy hơi, ợ chua, khó tiêu hoặc rối loạn đại tiện');

      if (q19 >= 3) keyStrengths.push('Cảm nhận nền tảng thể lực và đề kháng khá vững vàng');
      else keyImprovements.push('Cảm thấy sức đề kháng giảm sút, dễ ốm vặt khi đổi thời tiết');

      if (q20 >= 3) keyStrengths.push('Tâm lý an tâm về tình trạng cơ thể');
      else keyImprovements.push('Có một số dấu hiệu thể chất kéo dài khiến bản thân lo lắng');

      analysisText = `Nhóm Tình trạng Thể chất đạt ${raw.score}/${raw.maxScore} điểm (${percentage}%). ${
        percentage >= 70
          ? 'Cơ thể bạn đang phản hồi tích cực với các nhịp sinh hoạt hàng ngày.'
          : 'Có một số tín hiệu thể chất báo động từ cổ vai gáy, tiêu hóa hoặc tuần hoàn cần được chăm sóc.'
      }`;
    }

    return {
      groupKey,
      groupName,
      groupEmoji,
      score: raw.score,
      maxScore: raw.maxScore,
      percentage,
      statusLabel,
      statusColor,
      analysisText,
      keyStrengths: keyStrengths.length > 0 ? keyStrengths : ['Đang duy trì mức cơ bản'],
      keyImprovements: keyImprovements.length > 0 ? keyImprovements : ['Tiếp tục phát huy các thói quen tốt hiện tại']
    };
  };

  const groupScores: Record<AssessmentGroupKey, GroupScoreDetail> = {
    sleep: buildGroupDetail('sleep', 'Giấc Ngủ', '🌙'),
    nutrition_water: buildGroupDetail('nutrition_water', 'Dinh Dưỡng & Nước', '🥗'),
    activity: buildGroupDetail('activity', 'Vận Động', '🏃'),
    mental: buildGroupDetail('mental', 'Tinh Thần', '🧠'),
    physical: buildGroupDetail('physical', 'Tình Trạng Thể Chất', '❤️')
  };

  // 4. Phân tích nguy cơ và thói quen liên quan ("Bệnh có thể gặp phải")
  // Không chẩn đoán bệnh mà chỉ ra vấn đề sức khỏe liên quan đến thói quen điểm thấp
  const healthRisks: HealthRiskCard[] = [];

  // Kiểm tra Giấc ngủ (câu 1, 2, 3)
  if ((questionScores[1]?.points || 3) <= 2 || (questionScores[3]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_sleep_fatigue',
      title: 'Hội chứng mệt mỏi mãn tính & sương mù não (Brain Fog)',
      category: 'Hệ Thần Kinh & Giấc Ngủ',
      iconName: 'Moon',
      relatedOrgan: 'Đại Não & Tuyến Tùng',
      lifestyleReason: 'Thói quen ngủ dưới 6 tiếng mỗi đêm, thức khuya sau 23h hoặc dùng điện thoại ngay trước khi ngủ làm ức chế Melatonin, khiến não bộ không kịp loại bỏ chất thải beta-amyloid.',
      prevention: 'Thiết lập giờ ngủ cố định (trước 23h), tắt màn hình điện thoại/máy tính trước khi ngủ ít nhất 30-45 phút, giữ phòng ngủ thoáng mát và tối.',
      note: 'Nếu tình trạng mất ngủ, uể oải kéo dài trên 2-3 tuần và ảnh hưởng nghiêm trọng đến việc học, bạn nên chia sẻ với phụ huynh để được bác sĩ tư vấn.',
      severity: (questionScores[1]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  // Kiểm tra Dinh dưỡng & Nước (câu 4, 5, 6, 7)
  if ((questionScores[4]?.points || 3) <= 2 || (questionScores[18]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_digestive_gastritis',
      title: 'Viêm loét dạ dày - tá tràng & Rối loạn tiêu hóa học đường',
      category: 'Hệ Tiêu Hóa',
      iconName: 'Utensils',
      relatedOrgan: 'Dạ Dày & Ruột Non',
      lifestyleReason: 'Bỏ bữa sáng thường xuyên khiến axit dạ dày (HCl) dư thừa ăn mòn niêm mạc; ăn đêm sát giờ ngủ hoặc ăn vặt nhiều đồ cay chua chiên rán gây chướng bụng, trào ngược.',
      prevention: 'Ăn bữa sáng đầy đủ chất đạm và tinh bột phức hợp trước 8h sáng; không bỏ bữa; hạn chế đồ cay nóng và không nằm ngay sau khi ăn.',
      note: 'Nếu có cơn đau quặn vùng thượng vị, ợ chua rát cổ họng hoặc sụt cân nhanh, hãy trao đổi ngay với cha mẹ hoặc nhân viên y tế trường học.',
      severity: (questionScores[4]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  if ((questionScores[6]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_dehydration_kidney',
      title: 'Tình trạng thiếu nước tế bào & Nguy cơ quá tải chức năng Thận',
      category: 'Hệ Bài Tiết',
      iconName: 'Droplet',
      relatedOrgan: 'Đôi Thận & Bàng Quang',
      lifestyleReason: 'Uống dưới 1 lít nước lọc mỗi ngày khiến nước tiểu bị cô đặc, thận phải hoạt động với áp lực thẩm thấu cao và giảm khả năng đào thải độc tố urea/creatinine.',
      prevention: 'Tập thói quen để bình nước 1 lít ngay trên bàn học, uống từng ngụm nhỏ rải đều trong ngày, đặt mục tiêu nước tiểu có màu vàng rơm nhạt.',
      note: 'Nếu nước tiểu có màu vàng sậm kéo dài, đau rát khi đi tiểu hoặc đau buốt vùng thắt lưng, cần đi kiểm tra sức khỏe bài tiết.',
      severity: (questionScores[6]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  if ((questionScores[7]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_sugar_overload',
      title: 'Nguy cơ kháng Insulin, mỡ máu & thừa cân do đồ uống ngọt',
      category: 'Hệ Nội Tiết & Tuần Hoàn',
      iconName: 'Activity',
      relatedOrgan: 'Tuyến Tụy & Gan',
      lifestyleReason: 'Tiêu thụ trà sữa hoặc nước ngọt có gas 3-5 lần/tuần nạp vào lượng lớn đường Fructose công nghiệp, khiến gan tích mỡ và tuyến tụy phải liên tục tiết Insulin liều cao.',
      prevention: 'Thay thế dần nước ngọt bằng nước lọc, nước trà xanh nhạt hoặc nước ép bưởi/cam không thêm đường; giảm mức đường trà sữa xuống 30% rồi 0%.',
      note: 'Thói quen uống ngọt nhiều kết hợp ít vận động là nguyên nhân chính dẫn đến tiền đái tháo đường ở lứa tuổi thanh thiếu niên.',
      severity: (questionScores[7]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  // Kiểm tra Vận động & Cổ vai gáy (câu 8, 9, 17)
  if ((questionScores[9]?.points || 3) <= 2 || (questionScores[17]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_posture_spine',
      title: 'Hội chứng cổ rùa (Text Neck) & Thoái hóa tư thế cột sống',
      category: 'Hệ Vận Động',
      iconName: 'Activity',
      relatedOrgan: 'Đốt Sống Cổ, Cột Sống & Cơ Cổ Vai Gáy',
      lifestyleReason: 'Ngồi học hoặc cúi đầu nhìn điện thoại liên tục 2-3 tiếng không đổi tư thế làm tăng tải trọng lên đốt sống cổ gấp 3-4 lần, gây co thắt cơ hình thang và chèn ép rễ thần kinh.',
      prevention: 'Thực hiện quy tắc: Cứ 45-50 phút đứng dậy xoay nhẹ cổ, ưỡn ngực kéo giãn vai; kê màn hình hoặc tập sách cao ngang tầm mắt khi ngồi học.',
      note: 'Nếu xuất hiện cơn đau lan từ cổ xuống cánh tay kèm cảm giác tê bì đầu ngón tay, cần đi khám chuyên khoa cơ xương khớp.',
      severity: (questionScores[17]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  // Kiểm tra Tinh thần & Căng thẳng (câu 11, 12, 14)
  if ((questionScores[12]?.points || 3) <= 2 || (questionScores[11]?.points || 3) <= 2) {
    healthRisks.push({
      id: 'risk_chronic_stress',
      title: 'Rối loạn lo âu học đường & Kiệt sức cảm xúc (Burnout)',
      category: 'Hệ Thần Kinh & Tinh Thần',
      iconName: 'Brain',
      relatedOrgan: 'Đại Não & Tuyến Thượng Thận',
      lifestyleReason: 'Áp lực học tập kéo dài làm tăng hormone Cortisol mạn tính, ức chế vùng hồi hải mã (Hippocampus) gây suy giảm trí nhớ tạm thời và cảm giác bất an thường trực.',
      prevention: 'Thực hành kỹ thuật hít thở sâu 4-7-8 mỗi ngày; chia nhỏ thời gian ôn bài thành các đợt Pomodoro 25 phút; trò chuyện cởi mở với người thân đáng tin cậy.',
      note: 'Khi cảm thấy quá tải, mất ngủ liên tục hoặc không còn năng lượng sống, hãy dũng cảm tâm sự với cha mẹ, thầy cô tư vấn tâm lý hoặc bác sĩ chuyên khoa.',
      severity: (questionScores[12]?.points || 3) === 1 ? 'high' : 'medium'
    });
  }

  // Fallback an toàn: nếu người dùng có điểm rất cao, hiển thị 1 thẻ nhắc nhở duy trì
  if (healthRisks.length === 0) {
    healthRisks.push({
      id: 'risk_maintain_health',
      title: 'Duy trì cân bằng nội môi & Phòng ngừa quá tải mùa thi cử',
      category: 'Phòng Ngừa Chủ Động',
      iconName: 'ShieldCheck',
      relatedOrgan: 'Toàn Bộ Hệ Cơ Quan',
      lifestyleReason: 'Hiện tại bạn đang duy trì thói quen rất tốt. Tuy nhiên, vào những đợt kiểm tra hoặc thi cử dồn dập, nguy cơ xáo trộn giấc ngủ và bữa ăn vẫn có thể diễn ra.',
      prevention: 'Chủ động duy trì lịch ngủ 7-8 tiếng, uống nước đều và dành 15-20 phút vận động nhẹ mỗi ngày ngay cả trong giai đoạn cao điểm.',
      note: 'Lắng nghe cơ thể khi có những dấu hiệu mỏi mệt đầu tiên để điều chỉnh kịp thời.',
      severity: 'low'
    });
  }

  // 5. Mục tiêu cá nhân ("Mục tiêu của bạn")
  // Xây dựng dựa trên những câu trả lời có điểm thấp hoặc các khía cạnh cần cải thiện
  const personalGoals: PersonalGoalTask[] = [];

  // Mục tiêu Giấc ngủ
  if ((questionScores[1]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_sleep_time',
      title: 'Ngủ đủ 7 - 8 tiếng và lên giường trước 23h00',
      description: 'Cải thiện thời gian và nhịp sinh học giấc ngủ để não bộ đào thải độc tố và tái tạo trí nhớ.',
      groupKey: 'sleep',
      groupName: 'Giấc Ngủ',
      groupEmoji: '🌙',
      actionStep: 'Tắt màn hình điện thoại trước 22h30, đọc sách hoặc nghe nhạc nhẹ để dễ vào giấc sâu.',
      targetMetric: '7 ngày liên tiếp đi ngủ trước 23h00'
    });
  }

  // Mục tiêu Nước
  if ((questionScores[6]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_drink_water',
      title: 'Uống đủ 1.5 - 2 lít nước lọc đều đặn mỗi ngày',
      description: 'Cung cấp đủ nước cho tuần hoàn máu, thanh lọc thận và tăng khả năng tập trung khi học.',
      groupKey: 'nutrition_water',
      groupName: 'Dinh Dưỡng & Nước',
      groupEmoji: '🥗',
      actionStep: 'Chuẩn bị bình nước cá nhân 1 lít mang theo khi đi học, uống 1 cốc nước ấm ngay sau khi thức dậy.',
      targetMetric: 'Uống tối thiểu 6-8 cốc nước/ngày'
    });
  }

  // Mục tiêu Dinh dưỡng (rau xanh)
  if ((questionScores[5]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_vegetables',
      title: 'Tăng cường rau xanh và trái cây trong các bữa ăn',
      description: 'Bổ sung chất xơ hòa tan, prebiotic và vitamin C, A giúp hệ tiêu hóa khỏe mạnh và sáng mắt.',
      groupKey: 'nutrition_water',
      groupName: 'Dinh Dưỡng & Nước',
      groupEmoji: '🥗',
      actionStep: 'Thêm 1 phần rau luộc hoặc canh rau vào bữa trưa và bữa tối; ăn thêm 1 quả táo, chuối hoặc cam tươi.',
      targetMetric: 'Đạt ít nhất 2 phần rau xanh và 1 phần quả tươi/ngày'
    });
  }

  // Mục tiêu Vận động
  if ((questionScores[8]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_exercise',
      title: 'Tăng thời gian vận động thể chất phù hợp mỗi ngày',
      description: 'Kích hoạt tim phổi, tăng sức dẻo dai cho cơ bắp và giải phóng hormone Endorphin giảm stress.',
      groupKey: 'activity',
      groupName: 'Vận Động',
      groupEmoji: '🏃',
      actionStep: 'Dành 25-30 phút đi bộ nhanh, nhảy dây, cầu lông hoặc đạp xe sau giờ học buổi chiều.',
      targetMetric: 'Tối thiểu 30 phút vận động thể lực/ngày'
    });
  }

  // Mục tiêu Ngồi lâu & Cổ vai gáy
  if ((questionScores[9]?.points || 3) <= 3 || (questionScores[17]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_break_sitting',
      title: 'Hạn chế ngồi liên tục quá lâu & Thư giãn cổ vai gáy',
      description: 'Giảm áp lực lên đĩa đệm đốt sống cổ và chống mỏi mắt sau những giờ học bài kéo dài.',
      groupKey: 'activity',
      groupName: 'Vận Động',
      groupEmoji: '🏃',
      actionStep: 'Áp dụng quy tắc Pomodoro: Cứ sau 45-50 phút đứng dậy vươn vai 3 phút và nhìn xa 20 feet (6 mét).',
      targetMetric: 'Giải lao giãn cơ giữa tất cả các ca học'
    });
  }

  // Mục tiêu Tinh thần & Thư giãn
  if ((questionScores[12]?.points || 3) <= 3 || (questionScores[11]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_mental_relax',
      title: 'Dành thời gian nghỉ ngơi, thư giãn và chia sẻ cảm xúc',
      description: 'Hạ nồng độ cortisol, ngăn ngừa kiệt sức học đường và nuôi dưỡng năng lượng tích cực.',
      groupKey: 'mental',
      groupName: 'Tinh Thần',
      groupEmoji: '🧠',
      actionStep: 'Dành 15 phút cuối ngày viết nhật ký hoặc trò chuyện cởi mở với người thân/bạn bè thân thiết.',
      targetMetric: '15 phút thư giãn trọn vẹn mỗi tối'
    });
  }

  // Mục tiêu Theo dõi thể chất
  if ((questionScores[15]?.points || 3) <= 3 || (questionScores[20]?.points || 3) <= 3) {
    personalGoals.push({
      id: 'goal_track_symptoms',
      title: 'Theo dõi những triệu chứng thể chất đang xuất hiện',
      description: 'Ghi nhận lại sự thay đổi về mức năng lượng, cảm giác đau mỏi và phản ứng của cơ thể khi đổi lối sống.',
      groupKey: 'physical',
      groupName: 'Tình Trạng Thể Chất',
      groupEmoji: '❤️',
      actionStep: 'Ghi chép nhanh tình trạng thể lực vào nhật ký sức khỏe Joyfit ở Bước 3 để theo dõi tiến độ cải thiện.',
      targetMetric: 'Đánh giá lại cảm giác thể chất mỗi tuần'
    });
  }

  // Đảm bảo có ít nhất 4 mục tiêu hấp dẫn
  if (personalGoals.length < 4) {
    personalGoals.push({
      id: 'goal_maintain_hydration',
      title: 'Duy trì thói quen uống nước ấm đầu ngày',
      description: 'Thanh lọc đường ruột và đánh thức các cơ quan nội tạng ngay sau khi thức dậy.',
      groupKey: 'nutrition_water',
      groupName: 'Dinh Dưỡng & Nước',
      groupEmoji: '🥗',
      actionStep: 'Uống 1 ly nước ấm 200ml trước khi ăn sáng.',
      targetMetric: 'Duy trì đều đặn mỗi sáng'
    });
  }

  // 6. SÀNG LỌC BỆNH (DỰ ĐOÁN) & NGUY CƠ TÂM LÝ - THỂ CHẤT CHUẨN WHO / APA / AASM / DSM-5
  // Yêu cầu: "Chuẩn đoán ít bệnh thôi, quan trọng là chính xác chứ không phải có bao nhiêu ghi bấy nhiêu"
  // Đánh giá trọng số nghiêm ngặt, chỉ đưa ra tối đa 1-2 nguy cơ chính xác nhất
  const candidateRisks: { risk: DiagnosticRiskItem; urgencyScore: number }[] = [];

  // 1. Áp lực thi cử và lo âu phòng thi (Test Anxiety)
  const q12 = questionScores[12]?.points ?? 3;
  if (q12 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'test_anxiety',
        category: 'mental',
        categoryLabel: 'Nhóm 1: Tâm Lý & Học Tập',
        predictedDisease: 'Áp lực thi cử và lo âu phòng thi (Test Anxiety)',
        signs: 'Tim đập nhanh, hoảng loạn hoặc trống rỗng đầu óc trước và trong giờ thi; lo âu căng thẳng quá mức về điểm số và kỳ thi chuyển cấp.',
        causes: 'Áp lực chuyển cấp lớp 9 lớn; sợ thất bại; kỳ vọng từ gia đình; tư duy xem điểm số là thước đo duy nhất cho tương lai.',
        treatment: [
          'Áp dụng kỹ thuật thở bụng 4-7-8 để hạ nhịp tim lập tức khi hoảng loạn.',
          'Tái cấu trúc nhận thức: Xem kỳ thi là thử thách năng lực, không phải thước đo giá trị con người.',
          'Luyện đề mô phỏng dưới áp lực thời gian thật để não bộ quen với cảm giác phòng thi.'
        ],
        source: 'Hiệp hội Tâm lý học Hoa Kỳ (APA) & Nghiên cứu về Hội chứng lo âu phòng thi của Đại học Harvard',
        severity: q12 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_focus_eyes'
      },
      urgencyScore: q12 === 1 ? 10 : 5
    });
  }

  // 2. Tự ti, ngại ngùng và sợ đám đông (Social Anxiety / Shyness)
  const q14 = questionScores[14]?.points ?? 3;
  if (q14 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'social_anxiety',
        category: 'mental',
        categoryLabel: 'Nhóm 1: Tâm Lý & Học Tập',
        predictedDisease: 'Tự ti, ngại ngùng và sợ đám đông (Social Anxiety / Shyness)',
        signs: 'Rụt rè, sợ bị phán xét, ngại ngùng không dám phát biểu trước lớp, tránh né giao tiếp với bạn bè hoặc thầy cô.',
        causes: 'Thay đổi hormone tuổi dậy thì; sợ bị phán xét; áp lực đồng trang lứa; thiếu kỹ năng giao tiếp thực tế.',
        treatment: [
          'Áp dụng Liệu pháp nhận thức hành vi (CBT): Viết nhật ký để nhận diện và bác bỏ các suy nghĩ tiêu cực tự động.',
          'Liệu pháp phơi nhiễm từng bước (Exposure Therapy): Tập phát biểu từ nhóm nhỏ (2-3 người) tăng dần lên quy mô lớp học.',
          'Điều chỉnh ngôn ngữ cơ thể (đứng thẳng, mở vai) để kích hoạt sự tự tin nội tại.'
        ],
        source: 'Viện Sức khỏe Tâm thần Quốc gia Hoa Kỳ (NIMH)',
        severity: q14 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_balanced'
      },
      urgencyScore: q14 === 1 ? 10 : 5
    });
  }

  // 3. Quá tải, căng thẳng do mất cân bằng học – chơi (Burnout)
  const q15 = questionScores[15]?.points ?? 3;
  if (q15 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'academic_burnout',
        category: 'mental',
        categoryLabel: 'Nhóm 1: Tâm Lý & Học Tập',
        predictedDisease: 'Quá tải, căng thẳng do mất cân bằng học – chơi (Burnout)',
        signs: 'Mệt mỏi kiệt quệ, mất động lực học tập, học trước quên sau, cảm giác cạn kiệt năng lượng cả thể chất lẫn tinh thần.',
        causes: 'Khối lượng kiến thức lớp 9 quá lớn; học nhồi nhét; quản lý thời gian kém; không có thời gian nghỉ ngơi thực sự.',
        treatment: [
          'Áp dụng phương pháp Pomodoro (Học 25 phút, nghỉ ngơi hoàn toàn 5 phút).',
          'Sử dụng Ma trận ưu tiên Eisenhower để phân loại và giải quyết bài tập theo độ quan trọng.',
          'Dùng Sơ đồ tư duy (Mindmap) và Phương pháp Cornell để hệ thống kiến thức, giảm thời gian học vẹt.'
        ],
        source: 'Nghiên cứu về Hiệu suất Não bộ của Đại học Stanford & Thuyết Lặp lại ngắt quãng của Hermann Ebbinghaus',
        severity: q15 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_digestive_sleep'
      },
      urgencyScore: q15 === 1 ? 10 : 5
    });
  }

  // 4. Thừa cân, béo phì ở tuổi học đường
  const q7 = questionScores[7]?.points ?? 3;
  if (q7 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'school_obesity',
        category: 'physical',
        categoryLabel: 'Nhóm 2: Sức Khỏe Thể Chất',
        predictedDisease: 'Thừa cân, béo phì ở tuổi học đường',
        signs: 'Tích tụ mỡ thừa, nhanh thở dốc khi leo cầu thang, thói quen ăn vặt hoặc uống đồ ngọt trong lúc xem màn hình.',
        causes: 'Lười vận động do ngồi học quá lâu; thói quen ăn đồ ăn nhanh, trà sữa, đồ ngọt trước cổng trường; ăn uống trong lúc xem màn hình.',
        treatment: [
          'Kiểm soát năng lượng nạp vào nhỏ hơn năng lượng tiêu hao (Calorie In < Calorie Out).',
          'Áp dụng "Ăn uống tỉnh thức" (Mindful Eating): Tuyệt đối không vừa ăn vừa sử dụng điện thoại/tivi để kiểm soát cảm giác no.',
          'Tích hợp vận động tự nhiên: Đi bộ, đi xe đạp đến trường, đi thang bộ thay vì thang máy.'
        ],
        source: 'Hướng dẫn về Dinh dưỡng và Hoạt động thể chất của Tổ chức Y tế Thế giới (WHO)',
        severity: q7 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_weight_control'
      },
      urgencyScore: q7 === 1 ? 10 : 5
    });
  }

  // 5. Mất ngủ, khó ngủ và rối loạn giấc ngủ
  const q1 = questionScores[1]?.points ?? 3;
  if (q1 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'sleep_disorders',
        category: 'physical',
        categoryLabel: 'Nhóm 2: Sức Khỏe Thể Chất',
        predictedDisease: 'Mất ngủ, khó ngủ và rối loạn giấc ngủ (Sleep Disruption)',
        signs: 'Trằn trọc quá 30 phút không ngủ được, thức giấc nửa đêm, buồn ngủ gà gật ban ngày, nợ giấc ngủ nghiêm trọng.',
        causes: 'Thức khuya học bài; uống nước tăng lực, trà, cà phê vào cuối ngày; sử dụng điện thoại sát giờ ngủ gây ức chế hormone giấc ngủ.',
        treatment: [
          'Thực hiện Vệ sinh giấc ngủ (Sleep Hygiene): Tắt mọi thiết bị điện tử ít nhất 60 phút trước khi ngủ để tránh ánh sáng xanh.',
          'Cố định khung giờ thức – ngủ hàng ngày (kể cả cuối tuần) để ổn định nhịp sinh học.',
          'Đảm bảo ngủ từ 8–9 tiếng mỗi đêm để não bộ củng cố trí nhớ và phục hồi thể chất.'
        ],
        source: 'Viện Y học Giấc ngủ Hoa Kỳ (AASM) & Quỹ Giấc ngủ Quốc gia Hoa Kỳ (National Sleep Foundation)',
        severity: q1 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_digestive_sleep'
      },
      urgencyScore: q1 === 1 ? 10 : 5
    });
  }

  // 6. Nghiện Internet, mạng xã hội và trò chơi điện tử
  const q13 = questionScores[13]?.points ?? 3;
  if (q13 === 1) {
    candidateRisks.push({
      risk: {
        id: 'digital_addiction',
        category: 'physical',
        categoryLabel: 'Nhóm 2: Sức Khỏe Thể Chất',
        predictedDisease: 'Nghiện Internet, mạng xã hội và trò chơi điện tử (Digital Addiction)',
        signs: 'Dùng thiết bị >3-4 giờ/ngày ngoài giờ học, bồn chồn khó chịu khi mất mạng, không kiểm soát được thời gian lướt màn hình.',
        causes: 'Nhu cầu tìm kiếm sự công nhận trên mạng xã hội; cơ chế kích thích dopamine liên tục từ trò chơi; thiếu các hoạt động giải trí lành mạnh ngoài đời thực.',
        treatment: [
          'Sử dụng tính năng Digital Wellbeing / Screen Time có sẵn trên điện thoại để giới hạn cứng thời gian dùng ứng dụng giải trí (<45 phút/ngày).',
          'Áp dụng Digital Detox: Thiết lập các vùng "không thiết bị" tại bàn học và giường ngủ.',
          'Thay thế bằng các hoạt động ngoại tuyến: Thể thao cá nhân/đồng đội, câu lạc bộ tình nguyện để kích thích tương tác xã hội thực tế.'
        ],
        source: 'Cẩm nang Chẩn đoán và Thống kê Rối loạn Tâm thần (DSM-5) về Chứng rối loạn chơi game',
        severity: 'high',
        suggestedRoadmapPlanId: 'plan_cardio_vascular'
      },
      urgencyScore: 8
    });
  }

  // 7. Thể trạng gầy yếu, suy nhược, hay ốm vặt
  const q19 = questionScores[19]?.points ?? 3;
  const q16 = questionScores[16]?.points ?? 3;
  if (q19 <= 2 && q16 <= 2) {
    candidateRisks.push({
      risk: {
        id: 'weak_immunity',
        category: 'physical',
        categoryLabel: 'Nhóm 2: Sức Khỏe Thể Chất',
        predictedDisease: 'Thể trạng gầy yếu, suy nhược, hay ốm vặt',
        signs: 'Gầy sút, hoa mắt chóng mặt khi đứng lên, hệ miễn dịch suy giảm dễ cảm sốt khi đổi thời tiết, sức bền kém.',
        causes: 'Ăn uống bỏ bữa hoặc bỏ qua các vi chất dinh dưỡng; hệ miễn dịch suy giảm do căng thẳng tâm lý kéo dài và thiếu ngủ.',
        treatment: [
          'Đảm bảo ăn đủ 3 bữa chính với chế độ dinh dưỡng cân bằng, bổ sung thực phẩm giàu Vitamin C và Kẽm để tăng sức đề kháng.',
          'Dành tối thiểu 30 phút mỗi ngày vận động thể thao để kích hoạt hormone hạnh phúc (endorphin) giải tỏa stress, nâng cao miễn dịch.',
          'Khám sức khỏe tổng quát nếu tình trạng mệt mỏi kéo dài để tầm soát thiếu máu hoặc thiếu Vitamin D.'
        ],
        source: 'Hướng dẫn chăm sóc sức khỏe vị thành niên của Tổng cục Y tế dự phòng (Bộ Y tế Việt Nam) & Mayo Clinic (Hoa Kỳ)',
        severity: q19 === 1 ? 'high' : 'medium',
        suggestedRoadmapPlanId: 'plan_recovery_gain'
      },
      urgencyScore: q19 === 1 ? 9 : 4
    });
  }

  // SẮP XẾP THEO TRỌNG SỐ NGUY CƠ GIẢM DẦN
  candidateRisks.sort((a, b) => b.urgencyScore - a.urgencyScore);

  // CHUẨN ĐOÁN ÍT BỆNH: CHỈ GIỮ TỐI ĐA 1 ĐẾN 2 NGUY CƠ CHÍNH XÁC & CẦN THIẾT NHẤT
  const diagnosticRisks: DiagnosticRiskItem[] = [];
  if (candidateRisks.length > 0) {
    const maxToTake = candidateRisks[0].urgencyScore >= 10 && candidateRisks.length >= 2 && candidateRisks[1].urgencyScore <= 5
      ? 1 
      : Math.min(2, candidateRisks.length);
    for (let i = 0; i < maxToTake; i++) {
      diagnosticRisks.push(candidateRisks[i].risk);
    }
  }

  // Nếu lối sống rất tốt không mắc nguy cơ nào -> Đưa ra khuyến nghị duy trì thể trạng
  if (diagnosticRisks.length === 0) {
    diagnosticRisks.push({
      id: 'optimal_health_maintenance',
      category: 'physical',
      categoryLabel: 'Duy Trì Thể Trạng Đỉnh Cao',
      predictedDisease: 'Thể trạng cân bằng & Ổn định (Không phát hiện nguy cơ cao)',
      signs: 'Các chỉ số giấc ngủ, dinh dưỡng, vận động và tâm lý phản ánh thói quen tốt và khả năng thích nghi nhịp nhàng.',
      causes: 'Duy trì giờ giấc sinh hoạt khoa học, ăn uống điều độ và có tâm lý thoải mái vững vàng.',
      treatment: [
        'Tiếp tục duy trì lịch trình ngủ đủ 7-8 tiếng và uống đủ 2 lít nước mỗi ngày.',
        'Tăng cường các bài tập rèn luyện thể lực và duy trì các mối quan hệ bạn bè tích cực.',
        'Tham gia lộ trình 30 ngày để nâng cao sức bền và rèn luyện thói quen vàng dài hạn.'
      ],
      source: 'Tổ chức Y tế Thế giới (WHO) & Hiệp hội Tâm lý học Hoa Kỳ (APA)',
      severity: 'low',
      suggestedRoadmapPlanId: 'plan_balanced'
    });
  }

  // 7. Gợi ý lộ trình Bước 3 (suggestedRoadmapId) liên kết chặt chẽ với nguy cơ phát hiện
  let suggestedRoadmapId = 'plan_digestive_sleep';
  const highestSeverityRisk = diagnosticRisks.find((r) => r.severity === 'high') || diagnosticRisks[0];
  if (highestSeverityRisk) {
    suggestedRoadmapId = highestSeverityRisk.suggestedRoadmapPlanId;
  }

  // Map backward compatibility fields
  const mentalScore = Math.round((groupScores.mental.score / groupScores.mental.maxScore) * 100);
  const physicalScore = Math.round((groupScores.physical.score / groupScores.physical.maxScore) * 100);
  const dietScore = Math.round((groupScores.nutrition_water.score / groupScores.nutrition_water.maxScore) * 100);
  const lifestyleScore = Math.round((groupScores.activity.score / groupScores.activity.maxScore) * 100);

  return {
    totalScore,
    mentalScore,
    physicalScore,
    dietScore,
    lifestyleScore,
    profileKey: totalScore >= 56 ? 'healthy_balanced' : totalScore >= 44 ? 'sleep_stress' : 'digestive',
    profileTitle: ratingBadge.title,
    profileSummary: ratingBadge.description,
    riskWarnings: healthRisks.map((r) => ({
      organ: r.relatedOrgan,
      riskTitle: r.title,
      cause: r.lifestyleReason,
      severity: r.severity
    })),
    recommendations: {
      nutrition: personalGoals.filter((g) => g.groupKey === 'nutrition_water').map((g) => g.title),
      activity: personalGoals.filter((g) => g.groupKey === 'activity').map((g) => g.title),
      lifestyle: personalGoals.filter((g) => g.groupKey === 'sleep').map((g) => g.title),
      mental: personalGoals.filter((g) => g.groupKey === 'mental').map((g) => g.title)
    },
    suggestedRoadmapId,
    answers: userAnswersArray,

    // Rich 20-question fields
    ratingBadge,
    questionAnswers: questionScores,
    groupScores,
    healthRisks,
    diagnosticRisks, // 7 Bệnh dự đoán chuẩn y khoa
    personalGoals
  };
}
