export interface FoodItem {
  id: string;
  name: string;
  nameEn: string;
  category: 'vietnamese' | 'fastfood' | 'beverage' | 'snack' | 'fruit_veg' | 'dessert' | 'global';
  categoryName: string;
  caloriesPer100g: number;
  standardServingName: string;
  standardServingGrams: number;
  standardCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
  householdAlternatives: string[];
  healthTip: string;
}

export const GLOBAL_FOOD_DATABASE: FoodItem[] = [
  // 1. MÓN ĂN VIỆT NAM QUEN THUỘC
  {
    id: 'pho_bo',
    name: 'Phở Bò Tái Chín',
    nameEn: 'Vietnamese Beef Pho',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 110,
    standardServingName: '1 Bát vừa (400g)',
    standardServingGrams: 400,
    standardCalories: 440,
    proteinGrams: 24,
    carbsGrams: 58,
    fatGrams: 12,
    fiberGrams: 2.5,
    householdAlternatives: ['Bún bò Huế thanh', 'Hủ tiếu Nam Vang', 'Cháo gà nấm hương'],
    healthTip: 'Nước dùng trong, ít mỡ hành giúp tiêu hóa dễ dàng và bổ sung sắt cho cơ thể.'
  },
  {
    id: 'pho_ga',
    name: 'Phở Gà Ta Xé Phay',
    nameEn: 'Chicken Pho',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 105,
    standardServingName: '1 Bát vừa (400g)',
    standardServingGrams: 400,
    standardCalories: 420,
    proteinGrams: 26,
    carbsGrams: 56,
    fatGrams: 9,
    fiberGrams: 2.0,
    householdAlternatives: ['Mì Quảng gà nhẹ', 'Cháo yến mạch ức gà', 'Bún chả cá'],
    healthTip: 'Ức gà xé giàu đạm sạch, thích hợp ăn sáng hồi phục thể lực.'
  },
  {
    id: 'com_tam_suon',
    name: 'Cơm Tấm Sườn Bì Nạc',
    nameEn: 'Broken Rice with Grilled Pork Rib',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 175,
    standardServingName: '1 Dĩa chuẩn (350g)',
    standardServingGrams: 350,
    standardCalories: 610,
    proteinGrams: 32,
    carbsGrams: 75,
    fatGrams: 20,
    fiberGrams: 3.0,
    householdAlternatives: ['Cơm gà Hội An áp chảo', 'Cơm lứt sườn nướng ít mỡ', 'Bún nem nướng'],
    healthTip: 'Nên chọn sườn nướng nạc, ăn kèm nhiều dưa chua và dưa leo để cân bằng xơ.'
  },
  {
    id: 'banh_mi_pate',
    name: 'Bánh Mì Kẹp Thịt Pate Trứng',
    nameEn: 'Vietnamese Baguette Sandwich',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 240,
    standardServingName: '1 Ổ vừa (160g)',
    standardServingGrams: 160,
    standardCalories: 385,
    proteinGrams: 16,
    carbsGrams: 48,
    fatGrams: 14,
    fiberGrams: 2.2,
    householdAlternatives: ['Bánh mì nguyên cám kẹp ức gà', 'Sandwich bơ bơ phết trứng', 'Xôi nếp cẩm'],
    healthTip: 'Món ăn sáng nhanh cho học sinh, bổ sung đồ chua giúp chống ngấy.'
  },
  {
    id: 'bun_cha',
    name: 'Bún Chả Hà Nội Thanh Nhẹ',
    nameEn: 'Hanoi Bun Cha',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 145,
    standardServingName: '1 Suất đầy đủ (360g)',
    standardServingGrams: 360,
    standardCalories: 520,
    proteinGrams: 28,
    carbsGrams: 64,
    fatGrams: 16,
    fiberGrams: 4.0,
    householdAlternatives: ['Bún thịt nướng rau sống', 'Bún chả cá Nha Trang', 'Mì cháo yến mạch'],
    healthTip: 'Nhiều rau sống ăn kèm (xà lách, tía tô, kinh giới) bổ sung chất xơ và vitamin.'
  },
  {
    id: 'bun_rieu',
    name: 'Bún Riêu Cua Đồng Giò Lụa',
    nameEn: 'Crab Noodle Soup',
    category: 'vietnamese',
    categoryName: 'Món Việt Quen Thuộc',
    caloriesPer100g: 120,
    standardServingName: '1 Bát vừa (400g)',
    standardServingGrams: 400,
    standardCalories: 480,
    proteinGrams: 25,
    carbsGrams: 58,
    fatGrams: 15,
    fiberGrams: 3.5,
    householdAlternatives: ['Bún canh chua cá lóc', 'Bún mọc dọc mùng', 'Súp hải sản'],
    healthTip: 'Cua đồng chứa nhiều canxi sinh học tự nhiên phát triển chiều cao tuổi dậy thì.'
  },

  // 2. MÓN ĂN NHANH & TOÀN CẦU (FASTFOOD & GLOBAL)
  {
    id: 'pizza_seafood',
    name: 'Pizza Hải Sản Phô Mai',
    nameEn: 'Seafood Cheese Pizza',
    category: 'fastfood',
    categoryName: 'Đồ Ăn Nhanh & Món Âu',
    caloriesPer100g: 260,
    standardServingName: '2 Miếng vừa (180g)',
    standardServingGrams: 180,
    standardCalories: 468,
    proteinGrams: 20,
    carbsGrams: 52,
    fatGrams: 18,
    fiberGrams: 2.0,
    householdAlternatives: ['Bánh mì nướng bơ tỏi tôm áp chảo', 'Bánh xèo hải sản tôm mực ít mỡ'],
    healthTip: 'Ăn kèm salad rau xanh dầu dấm để giảm hấp thu chất béo bão hòa.'
  },
  {
    id: 'burger_beef',
    name: 'Hamburger Bò Phô Mai',
    nameEn: 'Cheeseburger',
    category: 'fastfood',
    categoryName: 'Đồ Ăn Nhanh & Món Âu',
    caloriesPer100g: 280,
    standardServingName: '1 Cái chuẩn (180g)',
    standardServingGrams: 180,
    standardCalories: 504,
    proteinGrams: 26,
    carbsGrams: 42,
    fatGrams: 24,
    fiberGrams: 1.8,
    householdAlternatives: ['Bánh mì kẹp bò né nạc', 'Sandwich ức gà bơ sáp'],
    healthTip: 'Thịt bò chứa sắt và kẽm tốt cho bắp bắp và tuần hoàn.'
  },
  {
    id: 'fried_chicken',
    name: 'Gà Rán Giòn Rụm',
    nameEn: 'Crispy Fried Chicken',
    category: 'fastfood',
    categoryName: 'Đồ Ăn Nhanh & Món Âu',
    caloriesPer100g: 295,
    standardServingName: '1 Miếng đùi lớn (150g)',
    standardServingGrams: 150,
    standardCalories: 442,
    proteinGrams: 28,
    carbsGrams: 18,
    fatGrams: 26,
    fiberGrams: 0.5,
    householdAlternatives: ['Gà nướng mật ong bỏ da', 'Ức gà áp chảo sốt bơ tỏi', 'Đùi gà luộc xé phay'],
    healthTip: 'Nên bỏ bớt lớp bột chiên giòn dày nếu đang trong chế độ kiểm soát cân nặng.'
  },
  {
    id: 'spaghetti_bolognese',
    name: 'Mì Ý Sốt Bò Băm Cà Chua',
    nameEn: 'Spaghetti Bolognese',
    category: 'fastfood',
    categoryName: 'Đồ Ăn Nhanh & Món Âu',
    caloriesPer100g: 160,
    standardServingName: '1 Dĩa vừa (320g)',
    standardServingGrams: 320,
    standardCalories: 512,
    proteinGrams: 22,
    carbsGrams: 68,
    fatGrams: 14,
    fiberGrams: 3.2,
    householdAlternatives: ['Bún nưa sốt bò băm', 'Nui xào thịt bò cà chua', 'Mì cháo nấm'],
    healthTip: 'Cà chua chín nấu với dầu olive tạo ra Lycopene chống oxy hóa vượt trội.'
  },
  {
    id: 'sushi_salmon',
    name: 'Sushi & Sashimi Cá Hồi',
    nameEn: 'Salmon Sushi',
    category: 'global',
    categoryName: 'Đồ Ăn Nhật & Châu Á',
    caloriesPer100g: 150,
    standardServingName: '1 Phần 6 Cuộn (200g)',
    standardServingGrams: 200,
    standardCalories: 300,
    proteinGrams: 18,
    carbsGrams: 38,
    fatGrams: 7,
    fiberGrams: 1.2,
    householdAlternatives: ['Cá thu kho cà chua', 'Cá lóc hấp gừng hành', 'Cháo cá hồi yến mạch'],
    healthTip: 'Cá hồi tươi cực kỳ giàu Omega-3 dồi dào phát triển trí não và thị lực.'
  },

  // 3. THỨC UỐNG & TRÀ SỮA
  {
    id: 'tra_sua_tran_chau',
    name: 'Trà Sữa Trân Châu Đường Đen',
    nameEn: 'Black Sugar Boba Milk Tea',
    category: 'beverage',
    categoryName: 'Thức Uống & Trà Sữa',
    caloriesPer100g: 90,
    standardServingName: '1 Ly Size M (500ml)',
    standardServingGrams: 500,
    standardCalories: 450,
    proteinGrams: 4,
    carbsGrams: 78,
    fatGrams: 12,
    fiberGrams: 0.5,
    householdAlternatives: ['Sữa chua lắc trái cây tươi', 'Sữa hạt hạnh nhân óc chó', 'Trà atiso mật ong'],
    healthTip: 'Hàm lượng đường cao, nên chọn option 30% đường hoặc thay bằng sữa hạt.'
  },
  {
    id: 'nuoc_ep_trai_cay',
    name: 'Nước Ép Táo Cần Tây Gừng',
    nameEn: 'Apple Celery Juice',
    category: 'beverage',
    categoryName: 'Thức Uống & Trà Sữa',
    caloriesPer100g: 35,
    standardServingName: '1 Ly lớn (300ml)',
    standardServingGrams: 300,
    standardCalories: 105,
    proteinGrams: 1,
    carbsGrams: 24,
    fatGrams: 0.2,
    fiberGrams: 2.0,
    householdAlternatives: ['Nước dừa tươi nguyên quả', 'Nước chanh ấm mật ong', 'Trà xanh đá'],
    healthTip: 'Giúp lợi tiểu, thanh lọc đường ruột và làm sáng da tuổi dậy thì.'
  },

  // 4. TRÁI CÂY & THỰC PHẨM BỔ DƯỠNG
  {
    id: 'khoai_lang',
    name: 'Khoai Lang Luộc / Hấp',
    nameEn: 'Boiled Sweet Potato',
    category: 'fruit_veg',
    categoryName: 'Trái Cây & Nông Sản',
    caloriesPer100g: 86,
    standardServingName: '1 Củ vừa (180g)',
    standardServingGrams: 180,
    standardCalories: 155,
    proteinGrams: 2.8,
    carbsGrams: 36,
    fatGrams: 0.2,
    fiberGrams: 4.2,
    householdAlternatives: ['Bắp ngọt luộc', 'Khoai từ hấp', 'Yến mạch cán dẹt'],
    healthTip: 'Chứa tinh bột chuyển hóa chậm (GI thấp) giúp no lâu, chống trào ngược dạ dày.'
  },
  {
    id: 'trung_ga_luoc',
    name: 'Trứng Gà Luộc Lòng Đào',
    nameEn: 'Soft Boiled Egg',
    category: 'fruit_veg',
    categoryName: 'Trái Cây & Nông Sản',
    caloriesPer100g: 155,
    standardServingName: '1 Quả lớn (55g)',
    standardServingGrams: 55,
    standardCalories: 85,
    proteinGrams: 7.0,
    carbsGrams: 0.6,
    fatGrams: 5.8,
    fiberGrams: 0,
    householdAlternatives: ['Trứng hấp đậu phụ non', 'Trứng cuộn rau củ', 'Thịt nạc băm'],
    healthTip: 'Trứng chứa choline bổ não và lutein nuôi dưỡng điểm vàng mắt.'
  },
  {
    id: 'yen_mach_sua',
    name: 'Yến Mạch Nấu Sữa Tươi Hạt Chia',
    nameEn: 'Oatmeal Milk Bowl',
    category: 'fruit_veg',
    categoryName: 'Trái Cây & Nông Sản',
    caloriesPer100g: 120,
    standardServingName: '1 Bát vừa (250g)',
    standardServingGrams: 250,
    standardCalories: 300,
    proteinGrams: 12,
    carbsGrams: 48,
    fatGrams: 6,
    fiberGrams: 6.5,
    householdAlternatives: ['Cháo yến mạch sườn non', 'Sữa chua men sống hạt chia', 'Xôi đậu xanh'],
    healthTip: 'Giàu Beta-glucan thanh lọc mỡ máu và nuôi dưỡng vi khuẩn có lợi ruột.'
  }
];

export interface MealSubstitutionOption {
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  category: string;
  options: {
    id: string;
    name: string;
    calories: number;
    ingredients: string;
    nutrients: string;
    icon: string;
  }[];
}

export const FAMILIAR_MEAL_SUBSTITUTIONS: Record<string, { id: string; name: string; calories: number; ingredients: string; nutrients: string }[]> = {
  breakfast: [
    { id: 'bf_alt_1', name: 'Phở gà ta xé phay + Nước chanh ấm', calories: 420, ingredients: 'Bánh phở tươi, 100g ức gà ta xé, hành ngò, nước chanh tươi', nutrients: 'Đạm sạch phát triển bắp, nước chanh ấm kích hoạt tiêu hóa' },
    { id: 'bf_alt_2', name: 'Bánh mì kẹp pa-tê nạc trứng ốp la', calories: 390, ingredients: '1 ổ bánh mì giòn, 1 quả trứng gà, pa-tê nạc, dưa leo', nutrients: 'Tinh bột giàu năng lượng buổi sáng, choline bổ não' },
    { id: 'bf_alt_3', name: 'Cháo yến mạch trứng nấm rơm', calories: 350, ingredients: 'Yến mạch cán dẹt, trứng gà ta, nấm rơm tươi, hành hoa', nutrients: 'Êm dịu niêm mạc dạ dày, chống đầy hơi buổi sáng' },
    { id: 'bf_alt_4', name: 'Bún chả cá Nha Trang + Nước ép cam', calories: 410, ingredients: 'Bún tươi, chả cá thu hấp/chiên nhạt, cà chua, nước cam', nutrients: 'Canxi, omega-3 tự nhiên, vitamin C củng cố đề kháng' }
  ],
  lunch: [
    { id: 'lc_alt_1', name: 'Cơm tấm sườn bì nạc + Canh cải cúc', calories: 600, ingredients: 'Cơm tấm, 140g sườn nạc nướng, dưa chua, canh cải cúc', nutrients: 'Nạp năng lượng bền bỉ cho buổi chiều học tập' },
    { id: 'lc_alt_2', name: 'Cơm gạo lứt + Cá hồi áp chảo + Canh mồng tơi', calories: 580, ingredients: 'Cơm lứt dẻo, cá hồi Na Uy, rau mồng tơi nấu tôm', nutrients: 'DHA cho trí não, chất xơ mồng tơi Nhuận tràng' },
    { id: 'lc_alt_3', name: 'Bún nem nướng rau sống + Nước mắm chua ngọt nhạt', calories: 530, ingredients: 'Bún tươi, nem nướng nạc, xà lách, rau thơm, dưa leo', nutrients: 'Phong phú chất xơ, vitamin C và đạm chất lượng cao' },
    { id: 'lc_alt_4', name: 'Cơm dẻo + Thịt bò xào cần tây + Canh bí đỏ sườn', calories: 610, ingredients: 'Cơm trắng, thịt bò thăn, cần tây, bí đỏ ngọt ninh sườn', nutrients: 'Giàu sắt chống mệt mỏi mờ mắt, kali cân bằng huyết áp' }
  ],
  snack: [
    { id: 'sn_alt_1', name: 'Sữa chua men sống hạt chia + 1 quả chuối', calories: 160, ingredients: '1 hộp sữa chua lợi khuẩn, 1 thìa hạt chia, 1 quả chuối sứ', nutrients: 'Hàng tỷ lợi khuẩn probiotics cân bằng vi sinh ruột' },
    { id: 'sn_alt_2', name: 'Chè đậu đỏ hạt sen ít đường', calories: 170, ingredients: 'Đậu đỏ bùi, hạt sen Huế hầm mềm, chút mật ong', nutrients: 'Bổ huyết, an thần, giải tỏa căng thẳng thi cử' },
    { id: 'sn_alt_3', name: 'Dưa hấu bơ tươi dầm sữa hạt', calories: 150, ingredients: 'Dưa hấu đỏ giòn, 1/3 quả bơ dầm sữa hạt hạnh nhân', nutrients: 'Cấp nước, điện giải và vitamin E dưỡng da' }
  ],
  dinner: [
    { id: 'dn_alt_1', name: 'Súp gà xé nấm tuyết bắp non', calories: 380, ingredients: 'Ức gà xé nhỏ, bắp ngọt, nấm tuyết, lòng trắng trứng', nutrients: 'Nhẹ bụng, dễ tiêu hóa, không bị trào ngược đêm' },
    { id: 'dn_alt_2', name: 'Cơm lứt + Đậu hũ sốt cà chua + Canh khổ qua nhồi thịt', calories: 440, ingredients: '1/2 bát cơm lứt, đậu phụ hữu cơ, khổ qua nhồi thịt nạc', nutrients: 'Thanh nhiệt, giải độc gan, giữ đường huyết ổn định' },
    { id: 'dn_alt_3', name: 'Tôm ram thịt nạc + Canh mướp hương nấu ngao', calories: 430, ingredients: 'Tôm sú tươi, thịt nạc dăm, mướp hương, ngao ngọt', nutrients: 'Giàu kẽm và canxi hỗ trợ ngủ sâu giấc' }
  ]
};
