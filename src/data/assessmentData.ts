import { Question, AssessmentResult, UserAnswer } from '../types';

export const ASSESSMENT_QUESTIONS: Question[] = [
  // PHẦN 1: SỨC KHỎE TINH THẦN & SỨC MẠNH THỂ CHẤT
  {
    id: 1,
    category: 'mental',
    categoryName: 'Sức Khỏe Tinh Thần',
    categoryGroup: 'mental_physical',
    title: 'Mức độ căng thẳng & áp lực học tập/cuộc sống gần đây của bạn như thế nào?',
    description: 'Đánh giá trạng thái tâm lý và mức độ stress hàng ngày trong học tập và các mối quan hệ.',
    options: [
      {
        id: '1a',
        text: 'Rất thoải mái, luôn vui vẻ, tràn đầy năng lượng tích cực',
        scoreMental: 10,
        scorePhysical: 9,
        tag: 'Tinh thần tuyệt vời'
      },
      {
        id: '1b',
        text: 'Thỉnh thoảng có chút căng thẳng trước kỳ thi nhưng nhanh chóng tự cân bằng được',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Bình thường'
      },
      {
        id: '1c',
        text: 'Thường xuyên lo âu, cảm thấy áp lực điểm số và dễ cáu gắt, chán nản',
        scoreMental: 4,
        scorePhysical: 5,
        riskCategory: 'stress_high',
        tag: 'Cảnh báo Stress'
      },
      {
        id: '1d',
        text: 'Cảm thấy kiệt sức (burnout), mất hết động lực, hay buồn bã và mất ngủ triền miên',
        scoreMental: 2,
        scorePhysical: 3,
        riskCategory: 'burnout_severe',
        tag: 'Kiệt sức tinh thần'
      }
    ]
  },
  {
    id: 2,
    category: 'mental',
    categoryName: 'Sức Khỏe Tinh Thần',
    categoryGroup: 'mental_physical',
    title: 'Khả năng tập trung và ghi nhớ bài vở khi ngồi vào bàn học của bạn ra sao?',
    description: 'Kiểm tra hiện tượng sương mù não (brain fog) và độ tập trung chú ý.',
    options: [
      {
        id: '2a',
        text: 'Tập trung sâu rất tốt, học 45-60 phút liền mạch không bị phân tâm',
        scoreMental: 10,
        scorePhysical: 9,
        tag: 'Tập trung cao'
      },
      {
        id: '2b',
        text: 'Tập trung tương đối ổn, chỉ đôi lúc liếc nhìn thông báo điện thoại',
        scoreMental: 7,
        scorePhysical: 7,
        tag: 'Khá tốt'
      },
      {
        id: '2c',
        text: 'Rất mau chán, ngồi 10 phút lại phải cầm điện thoại lướt mạng xã hội',
        scoreMental: 4.5,
        scorePhysical: 5,
        riskCategory: 'screen_distraction',
        tag: 'Dễ xao nhãng'
      },
      {
        id: '2d',
        text: 'Đầu óc hay mơ màng, sương mù não, đọc chữ trước quên chữ sau',
        scoreMental: 2.5,
        scorePhysical: 3.5,
        riskCategory: 'brain_fog',
        tag: 'Sương mù não'
      }
    ]
  },
  {
    id: 3,
    category: 'physical',
    categoryName: 'Sức Mạnh Thể Chất',
    categoryGroup: 'mental_physical',
    title: 'Khi leo 2-3 tầng cầu thang ở trường hoặc chạy bộ nhẹ, cơ thể bạn phản ứng thế nào?',
    description: 'Đánh giá sức bền tim mạch và độ dẻo dai của cơ bắp.',
    options: [
      {
        id: '3a',
        text: 'Nhẹ nhàng như không, thở đều bình thường, thể lực rất sung mãn',
        scoreMental: 9,
        scorePhysical: 10,
        tag: 'Thể lực rất tốt'
      },
      {
        id: '3b',
        text: 'Có thở nhanh hơn một chút nhưng hồi phục sức khỏe chỉ sau 1-2 phút',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Thể lực khá'
      },
      {
        id: '3c',
        text: 'Thở dốc, tim đập thình thịch, bắp chân mỏi nhừ và cần nghỉ hồi lâu',
        scoreMental: 5,
        scorePhysical: 4,
        riskCategory: 'cardio_weak',
        tag: 'Sức bền kém'
      },
      {
        id: '3d',
        text: 'Chóng mặt, xây xẩm mặt mày, hụt hơi và cảm giác muốn ngất xỉu',
        scoreMental: 3,
        scorePhysical: 2,
        riskCategory: 'anemia_cardio_danger',
        tag: 'Cảnh báo suy nhược'
      }
    ]
  },
  {
    id: 4,
    category: 'physical',
    categoryName: 'Sức Mạnh Thể Chất',
    categoryGroup: 'mental_physical',
    title: 'Bạn có thường xuyên gặp các triệu chứng mệt mỏi thể chất nào sau đây không?',
    description: 'Nhận diện các dấu hiệu cảnh báo từ cơ - xương - khớp và tuần hoàn.',
    options: [
      {
        id: '4a',
        text: 'Hầu như không, cơ thể luôn nhẹ nhõm, dẻo dai và sảng khoái',
        scoreMental: 9,
        scorePhysical: 10,
        tag: 'Cơ thể khỏe mạnh'
      },
      {
        id: '4b',
        text: 'Thỉnh thoảng mỏi mắt hoặc hơi mỏi vai sau những buổi học dài',
        scoreMental: 7,
        scorePhysical: 7,
        tag: 'Mỏi cơ học'
      },
      {
        id: '4c',
        text: 'Hay đau mỏi cổ vai gáy, lưng ê ẩm và mỏi nhức hốc mắt thường xuyên',
        scoreMental: 5,
        scorePhysical: 4.5,
        riskCategory: 'posture_eye_strain',
        tag: 'Cổ vai gáy - Mắt yếu'
      },
      {
        id: '4d',
        text: 'Thường xuyên đau đầu ê ẩm, hoa mắt chóng mặt khi đứng lên đột ngột, cơ thể yếu ớt',
        scoreMental: 3,
        scorePhysical: 2.5,
        riskCategory: 'circulatory_weakness',
        tag: 'Tuần hoàn máu kém'
      }
    ]
  },

  // PHẦN 2: CHẾ ĐỘ ĂN UỐNG & SINH HOẠT GEN Z
  {
    id: 5,
    category: 'diet',
    categoryName: 'Chế Độ Dinh Dưỡng Gen Z',
    categoryGroup: 'diet_lifestyle',
    title: 'Tần suất bạn ăn thức ăn nhanh (Gà rán, Khoai tây chiên, Mì gói cay, Snack đóng gói)?',
    description: 'Đánh giá lượng chất béo chuyển hóa (Trans-fat), muối Natri và chất bảo quản nạp vào.',
    options: [
      {
        id: '5a',
        text: 'Rất hiếm khi (1-2 lần/tháng hoặc hầu như không ăn), ưu tiên cơm nhà nấu',
        scoreMental: 9,
        scorePhysical: 10,
        tag: 'Ăn uống lành mạnh'
      },
      {
        id: '5b',
        text: 'Khoảng 1 lần/tuần để đổi bữa cùng bạn bè',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Vừa phải'
      },
      {
        id: '5c',
        text: 'Khoảng 3-4 lần/tuần (thường xuyên ăn mì tôm ăn liền, đồ chiên vỉa hè)',
        scoreMental: 5,
        scorePhysical: 4,
        riskCategory: 'fastfood_high',
        tag: 'Nguy cơ mỡ máu & Dạ dày'
      },
      {
        id: '5d',
        text: 'Hầu như ngày nào cũng ăn, coi mì gói/gà rán/snack là món ăn chính',
        scoreMental: 3,
        scorePhysical: 2,
        riskCategory: 'junkfood_addiction',
        tag: 'Báo động béo phì & Gan thận'
      }
    ]
  },
  {
    id: 6,
    category: 'diet',
    categoryName: 'Chế Độ Dinh Dưỡng Gen Z',
    categoryGroup: 'diet_lifestyle',
    title: 'Bạn có thói quen uống Trà sữa, Nước ngọt có ga hoặc Nước tăng lực như thế nào?',
    description: 'Kiểm tra nguy cơ hấp thụ đường tự do cao và suy giảm chức năng tụy - thận.',
    options: [
      {
        id: '6a',
        text: 'Hầu như chỉ uống nước lọc, nước ép hoa quả tươi không đường hoặc sữa hạt',
        scoreMental: 9,
        scorePhysical: 10,
        tag: 'Healthy Drinker'
      },
      {
        id: '6b',
        text: 'Uống 1-2 ly/tuần (chọn mức 30-50% đường hoặc ít đá)',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Có kiểm soát'
      },
      {
        id: '6c',
        text: 'Uống 3-5 ly/tuần (thích uống ngọt đậm, nhiều topping, nước tăng lực khi học đêm)',
        scoreMental: 4.5,
        scorePhysical: 4,
        riskCategory: 'sugar_overload',
        tag: 'Dư thừa đường'
      },
      {
        id: '6d',
        text: 'Uống thay nước lọc mỗi ngày, không uống nước ngọt/trà sữa là thấy thèm cồn cào',
        scoreMental: 2.5,
        scorePhysical: 2,
        riskCategory: 'sugar_addiction_severe',
        tag: 'Báo động tiểu đường & Tim'
      }
    ]
  },
  {
    id: 7,
    category: 'diet',
    categoryName: 'Chế Độ Dinh Dưỡng Gen Z',
    categoryGroup: 'diet_lifestyle',
    title: 'Thói quen ăn sáng và lượng rau xanh/trái cây trong các bữa ăn của bạn?',
    description: 'Đánh giá việc nạp năng lượng đầu ngày và hàm lượng chất xơ, vitamin thiết yếu.',
    options: [
      {
        id: '7a',
        text: 'Luôn ăn sáng đầy đủ dinh dưỡng, mỗi bữa đều có nhiều rau xanh và trái cây',
        scoreMental: 9,
        scorePhysical: 10,
        tag: 'Dinh dưỡng chuẩn'
      },
      {
        id: '7b',
        text: 'Ăn sáng đều đặn, có ăn rau nhưng lượng trái cây chưa nhiều',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Khá tốt'
      },
      {
        id: '7c',
        text: 'Thỉnh thoảng bỏ ăn sáng vì vội đi học, lười ăn rau, chỉ thích ăn thịt',
        scoreMental: 5,
        scorePhysical: 4.5,
        riskCategory: 'skip_breakfast_fiber_low',
        tag: 'Thiếu xơ & Bỏ bữa sáng'
      },
      {
        id: '7d',
        text: 'Thường xuyên nhịn ăn sáng hoặc chỉ uống nước ngọt cầm hơi, ghét cay ghét đắng rau xanh',
        scoreMental: 3,
        scorePhysical: 2.5,
        riskCategory: 'gastric_malnutrition_danger',
        tag: 'Cảnh báo viêm loét dạ dày'
      }
    ]
  },
  {
    id: 8,
    category: 'lifestyle',
    categoryName: 'Giờ Giấc Sinh Hoạt & Giấc Ngủ',
    categoryGroup: 'diet_lifestyle',
    title: 'Buổi tối bạn thường đi ngủ vào khung giờ nào và ngủ được bao nhiêu tiếng?',
    description: 'Chu kỳ giấc ngủ tái tạo tế bào não và thải độc gan mật ban đêm.',
    options: [
      {
        id: '8a',
        text: 'Ngủ trước 22h30, ngủ đủ 7.5 - 8.5 tiếng, phòng ngủ thoáng mát',
        scoreMental: 10,
        scorePhysical: 10,
        tag: 'Giấc ngủ vàng'
      },
      {
        id: '8b',
        text: 'Ngủ trong khoảng 22h30 - 23h30, ngủ được khoảng 6.5 - 7 tiếng',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Tương đối đủ'
      },
      {
        id: '8c',
        text: 'Thường xuyên thức đến 23h30 - 1h00 sáng để học bài hoặc lướt mạng, ngủ dưới 6 tiếng',
        scoreMental: 4.5,
        scorePhysical: 4.5,
        riskCategory: 'late_sleep_chronic',
        tag: 'Thức khuya kéo dài'
      },
      {
        id: '8d',
        text: 'Thức xuyên đêm qua 1h - 2h sáng, ngủ li bì ban ngày hoặc ngủ chập chờn dưới 5 tiếng',
        scoreMental: 2,
        scorePhysical: 2,
        riskCategory: 'insomnia_circadian_broken',
        tag: 'Rối loạn nhịp sinh học'
      }
    ]
  },
  {
    id: 9,
    category: 'lifestyle',
    categoryName: 'Giờ Giấc Sinh Hoạt & Giấc Ngủ',
    categoryGroup: 'diet_lifestyle',
    title: 'Thói quen sử dụng điện thoại/máy tính trên giường trước khi chìm vào giấc ngủ?',
    description: 'Tác động của ánh sáng xanh và kích thích dopaminergic lên hệ thần kinh.',
    options: [
      {
        id: '9a',
        text: 'Tắt điện thoại để xa giường 30-45 phút trước khi ngủ, đọc sách hoặc nghe nhạc nhẹ',
        scoreMental: 10,
        scorePhysical: 9.5,
        tag: 'Thói quen tuyệt vời'
      },
      {
        id: '9b',
        text: 'Chỉ kiểm tra tin nhắn nhanh rồi tắt màn hình ngủ ngay',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Chấp nhận được'
      },
      {
        id: '9c',
        text: 'Tắt đèn phòng nhưng vẫn bật điện thoại lướt TikTok/Facebook/Reels 30-60 phút trong bóng tối',
        scoreMental: 4,
        scorePhysical: 4,
        riskCategory: 'screen_in_dark',
        tag: 'Hại mắt & Khó ngủ'
      },
      {
        id: '9d',
        text: 'Cắm sạc bấm điện thoại chơi game/xem phim thâu đêm tới khi rơi điện thoại vào mặt mới ngủ',
        scoreMental: 2,
        scorePhysical: 2.5,
        riskCategory: 'screen_addiction_extreme',
        tag: 'Nguy cơ kiệt quệ thần kinh'
      }
    ]
  },
  {
    id: 10,
    category: 'lifestyle',
    categoryName: 'Giờ Giấc Sinh Hoạt & Vận Động',
    categoryGroup: 'diet_lifestyle',
    title: 'Lượng nước lọc tinh khiết bạn uống mỗi ngày và mức độ vận động thể thao?',
    description: 'Kiểm tra lưu lượng tuần hoàn bài tiết thận và vận động trao đổi chất.',
    options: [
      {
        id: '10a',
        text: 'Uống đủ 1.8 - 2.5 lít nước lọc/ngày, tập thể dục/chơi thể thao ít nhất 30-45 phút mỗi ngày',
        scoreMental: 10,
        scorePhysical: 10,
        tag: 'Vận động & Nước chuẩn'
      },
      {
        id: '10b',
        text: 'Uống khoảng 1.2 - 1.5 lít nước, đi bộ hoặc tập thể dục 2-3 buổi/tuần',
        scoreMental: 7.5,
        scorePhysical: 7.5,
        tag: 'Khá đều đặn'
      },
      {
        id: '10c',
        text: 'Chỉ uống dưới 1 lít nước (khi khát mới uống), hầu như chỉ ngồi lì trong phòng học',
        scoreMental: 5,
        scorePhysical: 4,
        riskCategory: 'sedentary_dehydration',
        tag: 'Lười vận động & Thiếu nước'
      },
      {
        id: '10d',
        text: 'Uống rất ít nước lọc (thay bằng nước ngọt), cả tuần không hề vận động hay ra ngoài trời',
        scoreMental: 3,
        scorePhysical: 2,
        riskCategory: 'severe_inactivity_kidney_risk',
        tag: 'Nguy cơ sỏi thận & Teo cơ'
      }
    ]
  }
];

export function calculateAssessmentResult(answers: UserAnswer[]): AssessmentResult {
  let mentalTotal = 0;
  let mentalCount = 0;
  let physicalTotal = 0;
  let physicalCount = 0;
  let dietTotal = 0;
  let dietCount = 0;
  let lifestyleTotal = 0;
  let lifestyleCount = 0;

  const riskFactors: string[] = [];

  answers.forEach((ans) => {
    const question = ASSESSMENT_QUESTIONS.find((q) => q.id === ans.questionId);
    if (!question) return;

    const opt = question.options.find((o) => o.id === ans.selectedOptionId);
    if (!opt) return;

    if (opt.riskCategory) {
      riskFactors.push(opt.riskCategory);
    }

    if (question.category === 'mental') {
      mentalTotal += opt.scoreMental;
      mentalCount++;
    } else if (question.category === 'physical') {
      physicalTotal += opt.scorePhysical;
      physicalCount++;
    } else if (question.category === 'diet') {
      dietTotal += (opt.scoreMental + opt.scorePhysical) / 2;
      dietCount++;
    } else if (question.category === 'lifestyle') {
      lifestyleTotal += (opt.scoreMental + opt.scorePhysical) / 2;
      lifestyleCount++;
    }
  });

  const mentalScore = Math.round(((mentalTotal / Math.max(1, mentalCount)) * 10)) / 10;
  const physicalScore = Math.round(((physicalTotal / Math.max(1, physicalCount)) * 10)) / 10;
  const dietScore = Math.round(((dietTotal / Math.max(1, dietCount)) * 10)) / 10;
  const lifestyleScore = Math.round(((lifestyleTotal / Math.max(1, lifestyleCount)) * 10)) / 10;

  const totalScore = Math.round(((mentalScore * 0.25 + physicalScore * 0.25 + dietScore * 0.25 + lifestyleScore * 0.25) * 10)) / 10;

  // Determine Profile Group & Targeted Roadmap
  let profileKey: AssessmentResult['profileKey'] = 'healthy_balanced';
  let profileTitle = 'Nhóm Thể Trạng Khỏe Mạnh & Cân Bằng';
  let profileSummary = 'Bạn đang duy trì lối sống lành mạnh, tinh thần tích cực và chế độ sinh hoạt rất khoa học!';
  let suggestedRoadmapId = 'plan_balanced';

  // Diagnosis logic
  const hasGastricRisk = riskFactors.includes('skip_breakfast_fiber_low') || riskFactors.includes('gastric_malnutrition_danger') || riskFactors.includes('late_sleep_chronic');
  const hasObesityRisk = riskFactors.includes('fastfood_high') || riskFactors.includes('junkfood_addiction') || riskFactors.includes('sugar_overload') || riskFactors.includes('sugar_addiction_severe');
  const hasAnemiaMalnutrition = riskFactors.includes('anemia_cardio_danger') || riskFactors.includes('circulatory_weakness') || (physicalScore < 5 && dietScore < 5);
  const hasCardioRisk = riskFactors.includes('cardio_weak') || riskFactors.includes('sugar_addiction_severe') || riskFactors.includes('fastfood_high');
  const hasSleepStress = riskFactors.includes('stress_high') || riskFactors.includes('burnout_severe') || riskFactors.includes('insomnia_circadian_broken') || riskFactors.includes('screen_in_dark');

  if (hasObesityRisk && dietScore < 5.5) {
    profileKey = 'obesity_risk';
    profileTitle = 'Nhóm Nguy Cơ Thừa Cân - Béo Phì & Gan Nhiễm Mỡ';
    profileSummary = 'Thói quen sử dụng đồ ăn nhanh, trà sữa ngọt và ít vận động đang đặt gánh nặng lớn lên chuyển hóa lipid, gan và đường huyết.';
    suggestedRoadmapId = 'plan_weight_control';
  } else if (hasAnemiaMalnutrition && physicalScore < 5.5) {
    profileKey = 'undernutrition';
    profileTitle = 'Nhóm Thể Trạng Thiếu Hụt Dinh Dưỡng - Thiếu Máu & Suy Nhược';
    profileSummary = 'Việc ăn uống thiếu hụt vi chất, bỏ bữa sáng và thể lực yếu khiến các cơ quan dễ thiếu oxy và dinh dưỡng nuôi tế bào.';
    suggestedRoadmapId = 'plan_recovery_gain';
  } else if (hasGastricRisk && (dietScore < 6 || lifestyleScore < 6)) {
    profileKey = 'digestive';
    profileTitle = 'Nhóm Nguy Cơ Đau Dạ Dày & Rối Loạn Hệ Tiêu Hóa';
    profileSummary = 'Thói quen bỏ ăn sáng, thức khuya và ăn mì gói cay kích thích tiết axit bào mòn niêm mạc bao tử và làm suy yếu đường ruột.';
    suggestedRoadmapId = 'plan_digestive_sleep';
  } else if (hasCardioRisk && physicalScore < 6) {
    profileKey = 'cardio_blood';
    profileTitle = 'Nhóm Cảnh Báo Sức Bền Tim Mạch & Tuần Hoàn Máu';
    profileSummary = 'Cơ tim và hệ mạch máu cần được củng cố bằng các bài tập tăng sức bền kết hợp thực phẩm giàu Omega-3, cắt giảm dầu mỡ.';
    suggestedRoadmapId = 'plan_cardio_vascular';
  } else if (hasSleepStress || mentalScore < 6 || lifestyleScore < 6) {
    profileKey = 'sleep_stress';
    profileTitle = 'Nhóm Rối Loạn Giấc Ngủ & Căng Thẳng Tinh Thần Học Đường';
    profileSummary = 'Ánh sáng xanh từ điện thoại đêm muộn cùng áp lực học tập làm ức chế melatonin, khiến não bộ không được phục hồi sâu.';
    suggestedRoadmapId = 'plan_digestive_sleep';
  } else {
    profileKey = 'healthy_balanced';
    profileTitle = 'Nhóm Lối Sống Tích Cực - Cân Bằng Sức Khỏe';
    profileSummary = 'Bạn có nền tảng thể chất và thói quen rất tốt! Hãy tiếp tục duy trì lộ trình rèn luyện để bứt phá thể lực và học tập.';
    suggestedRoadmapId = 'plan_balanced';
  }

  // Risk warnings
  const riskWarnings: AssessmentResult['riskWarnings'] = [];

  if (hasGastricRisk || dietScore < 6) {
    riskWarnings.push({
      organ: 'Dạ dày & Hệ Tiêu Hóa',
      riskTitle: 'Nguy cơ Viêm loét dạ dày & Trào ngược axit',
      cause: 'Do thói quen bỏ bữa sáng, ăn thức ăn nhanh nhiều ớt cay và thức khuya kéo dài làm tăng tiết acid dịch vị.',
      severity: dietScore < 4 ? 'high' : 'medium'
    });
  }

  if (hasSleepStress || mentalScore < 6 || lifestyleScore < 5.5) {
    riskWarnings.push({
      organ: 'Bộ Não & Hệ Thần Kinh',
      riskTitle: 'Suy giảm trí nhớ, Khó ngủ & Sương mù não',
      cause: 'Ánh sáng xanh từ điện thoại trước giờ ngủ ức chế hormone Melatonin, kèm căng thẳng bài vở làm cạn kiệt năng lượng não bộ.',
      severity: mentalScore < 4 ? 'high' : 'medium'
    });
  }

  if (hasObesityRisk || hasCardioRisk) {
    riskWarnings.push({
      organ: 'Trái Tim & Gan',
      riskTitle: 'Mỡ máu Triglyceride cao & Nguy cơ Gan nhiễm mỡ sớm',
      cause: 'Đường Fructose trong trà sữa, nước ngọt có ga và chất béo chuyển hóa (Trans-fat) trong gà rán/mì tôm.',
      severity: dietScore < 4 ? 'high' : 'medium'
    });
  }

  if (physicalScore < 5.5 || riskFactors.includes('posture_eye_strain')) {
    riskWarnings.push({
      organ: 'Khung Xương & Đôi Mắt',
      riskTitle: 'Cận thị tiến triển & Gù vẹo cột sống cổ',
      cause: 'Ngồi học sai tư thế trong thời gian dài kết hợp nhìn màn hình cự ly quá gần trong bóng tối.',
      severity: 'medium'
    });
  }

  if (riskFactors.includes('sedentary_dehydration') || riskFactors.includes('severe_inactivity_kidney_risk')) {
    riskWarnings.push({
      organ: 'Cặp Thận & Hệ Tiết Niệu',
      riskTitle: 'Lắng đọng cặn sỏi thận & Nhiễm trùng tiết niệu',
      cause: 'Uống quá ít nước lọc mỗi ngày khiến nước tiểu cô đặc và thận không đủ dung môi để thanh lọc độc tố.',
      severity: 'medium'
    });
  }

  // Personalized recommendations
  const recommendations = {
    nutrition: [
      'Ăn đủ 3 bữa đúng giờ, tuyệt đối không bỏ bữa sáng (bổ sung khoai lang, yến mạch, trứng gà, sữa tươi).',
      'Cắt giảm tối thiểu 70% lượng trà sữa, nước ngọt có ga; thay bằng nước lọc tinh khiết (1.8 - 2.2L/ngày) hoặc sữa hạt.',
      'Tăng cường rau xanh đậm màu (rau bina, súp lơ, cải xanh) và trái cây giàu vitamin C (cam, bưởi, táo, chuối).'
    ],
    activity: [
      'Mỗi ngày dành tối thiểu 20-30 phút vận động: đi bộ nhanh 1.000 - 3.000 bước, nhảy dây hoặc đạp xe.',
      'Cứ sau 45 phút ngồi học, đứng dậy vươn vai xoay khớp cổ tay, cổ chân và cột sống 3-5 phút.'
    ],
    lifestyle: [
      'Tập thói quen đi ngủ trước 22h30 - 23h00 để gan và tủy xương thực hiện chu kỳ thải độc và tạo máu.',
      'Áp dụng quy tắc ngắt màn hình điện thoại 45 phút trước khi đi ngủ, giữ phòng ngủ tối và thông thoáng.'
    ],
    mental: [
      'Áp dụng kỹ thuật thở bụng sâu 4-7-8 khi cảm thấy căng thẳng bài vở (hít vào 4 giây, nín thở 7 giây, thở ra từ từ 8 giây).',
      'Chia nhỏ mục tiêu học tập theo phương pháp Pomodoro 25 phút để không bị quá tải tâm lý.'
    ]
  };

  return {
    mentalScore,
    physicalScore,
    dietScore,
    lifestyleScore,
    totalScore,
    profileKey,
    profileTitle,
    profileSummary,
    riskWarnings,
    recommendations,
    suggestedRoadmapId,
    answers
  };
}
