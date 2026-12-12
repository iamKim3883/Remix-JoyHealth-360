export interface DoYouKnowQuestion {
  id: number;
  question: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  praise: string;
  explanation: string;
  source: string;
  funFact: string;
  topic: string;
}

export const DO_YOU_KNOW_QUESTIONS: DoYouKnowQuestion[] = [
  {
    id: 1,
    topic: 'Hệ Tuần Hoàn & Mạch Máu',
    source: 'Vinmec - 10 sự thật thú vị về cơ thể con người',
    question: 'Nếu nối dài tất cả các mạch máu (động mạch, tĩnh mạch, mao mạch) trong cơ thể một người trưởng thành, tổng chiều dài sẽ vào khoảng bao nhiêu?',
    options: [
      { key: 'A', text: 'Khoảng 1.000 km' },
      { key: 'B', text: 'Khoảng 10.000 km' },
      { key: 'C', text: 'Khoảng 100.000 km' },
      { key: 'D', text: 'Khoảng 500.000 km' }
    ],
    correctAnswer: 'C',
    praise: 'Xuất sắc! Bạn có kiến thức sinh học vô cùng ấn tượng! 🌟',
    explanation: 'Tổng chiều dài hệ thống mạch máu của một người trưởng thành lên tới gần 100.000 km. Con số khổng lồ này đủ để quấn quanh đường xích đạo của Trái Đất khoảng 2,5 vòng!',
    funFact: 'Mao mạch là những mạch máu nhỏ li ti nhất, đường kính chỉ bằng 1/10 sợi tóc, nhưng chiếm phần lớn tổng chiều dài mạch máu trong cơ thể.'
  },
  {
    id: 2,
    topic: 'Hệ Tiêu Hóa',
    source: 'Vinmec & HelloBacsi',
    question: 'Dịch vị axit trong dạ dày con người có thành phần chính là gì và có sức mạnh như thế nào?',
    options: [
      { key: 'A', text: 'Axit axetic (giấm), chỉ đủ tiêu hóa cơm và cháo mềm' },
      { key: 'B', text: 'Axit clohydric (HCl), đủ mạnh để làm tan một số kim loại như kẽm' },
      { key: 'C', text: 'Axit citric (chanh), không gây hại cho bất kỳ vật thể nào' },
      { key: 'D', text: 'Axit sunfuric (H2SO4), ăn mòn xương trong 1 giờ' }
    ],
    correctAnswer: 'B',
    praise: 'Chính xác 100%! Dạ dày là một "nhà máy hóa chất" kỳ diệu! 🧪',
    explanation: 'Axit trong dạ dày là Axit clohydric (HCl) đậm đặc với độ pH từ 1.5 đến 3.5. Nó đủ mạnh để phân hủy thức ăn cứng và diệt khuẩn. Dạ dày không bị tự tiêu hóa nhờ một lớp chất nhầy kiềm bảo vệ và niêm mạc liên tục thay mới tế bào mỗi 3-4 ngày.',
    funFact: 'Nếu không có lớp chất nhầy kiềm bicarbonate bảo vệ, axit dạ dày có thể làm thủng chính các mô liên kết xung quanh.'
  },
  {
    id: 3,
    topic: 'Hệ Vận Động & Cơ Bắp',
    source: 'Vinmec & BoredTeachers',
    question: 'Xét về lực tác động so với kích thước, cơ bắp nào trong cơ thể con người được xem là mạnh nhất?',
    options: [
      { key: 'A', text: 'Cơ bắp tay trước (chuột tay)' },
      { key: 'B', text: 'Cơ đùi trước (cơ tứ đầu đùi)' },
      { key: 'C', text: 'Cơ cắn ở hai bên xương hàm' },
      { key: 'D', text: 'Cơ tim' }
    ],
    correctAnswer: 'C',
    praise: 'Rất chuẩn xác! Bạn có góc nhìn y sinh học rất sắc sảo! 🦷',
    explanation: 'Cơ cắn (Masseter muscle) nằm ở góc hàm là cơ bắp mạnh nhất cơ thể tính theo kích thước. Nhờ sự kết hợp của cơ này, hàm răng có thể tạo ra lực cắn tương đương sức nặng gần 90 kg trên răng hàm!',
    funFact: 'Nếu tính theo độ bền bỉ liên tục không ngừng nghỉ suốt đời thì danh hiệu vô địch thuộc về cơ tim.'
  },
  {
    id: 4,
    topic: 'Hệ Xương',
    source: 'Penguin Books & VinUni SimCenter',
    question: 'Tại sao khi mới sinh ra em bé có khoảng 300 chiếc xương, nhưng đến tuổi trưởng thành chúng ta chỉ còn 206 chiếc?',
    options: [
      { key: 'A', text: 'Do một số xương bị cơ thể tự tiêu biến khi lớn lên' },
      { key: 'B', text: 'Nhiều mảnh xương nhỏ đã phát triển và hợp nhất (liền lại) với nhau' },
      { key: 'C', text: 'Do vận động nhiều làm mòn bớt xương thừa' },
      { key: 'D', text: 'Vì thức ăn bổ sung canxi làm tan các xương sụn' }
    ],
    correctAnswer: 'B',
    praise: 'Tuyệt vời! Hiểu biết của bạn về quá trình cốt hóa rất chuẩn! 🦴',
    explanation: 'Trẻ sơ sinh có khoảng 300 cấu trúc xương phần lớn là sụn mềm (đặc biệt ở hộp sọ và cột sống) để thuận lợi khi chào đời. Trong quá trình trưởng thành, các mẩu xương này dần cốt hóa và hợp nhất lại thành 206 chiếc xương cứng cáp.',
    funFact: 'Hộp sọ của trẻ sơ sinh có những "thóp" mềm để não bộ tiếp tục phát triển kích thước trong những năm đầu đời.'
  },
  {
    id: 5,
    topic: 'Hệ Hô Hấp',
    source: 'HelloBacsi & Penguin Books',
    question: 'Tại sao lá phổi bên phải của con người lại có 3 thùy và lớn hơn một chút so với lá phổi bên trái (chỉ có 2 thùy)?',
    options: [
      { key: 'A', text: 'Vì phổi trái cần nhường không gian cho quả tim nằm hơi lệch sang trái' },
      { key: 'B', text: 'Vì phổi phải phải lọc bụi nhiều hơn phổi trái' },
      { key: 'C', text: 'Do tay phải hoạt động nhiều hơn tay trái' },
      { key: 'D', text: 'Vì phổi trái chứa nhiều mạch máu dày hơn' }
    ],
    correctAnswer: 'A',
    praise: 'Hoàn toàn chính xác! Sự sắp xếp giải phẫu trong lồng ngực vô cùng tinh tế! 🫁',
    explanation: 'Quả tim nằm ở trung thất giữa nhưng 2/3 khối lượng tim hơi nghiêng sang bên trái lồng ngực. Do đó, phổi trái nhỏ hơn khoảng 10% và có một rãnh khuyết tim để "nhường chỗ" cho trái tim hoạt động.',
    funFact: 'Mỗi ngày chúng ta hít thở khoảng 20.000 lần, lưu chuyển hơn 11.000 lít không khí qua hai lá phổi.'
  },
  {
    id: 6,
    topic: 'Hệ Thần Kinh & Não Bộ',
    source: 'HelloBacsi & VinUni SimCenter',
    question: 'Não bộ điều khiển tất cả các cảm giác đau đớn của cơ thể, nhưng bản thân mô não có cảm thấy đau khi bị chạm vào không?',
    options: [
      { key: 'A', text: 'Có, mô não nhạy cảm với cơn đau gấp 10 lần da' },
      { key: 'B', text: 'Không, vì trong nhu mô não không có các thụ thể cảm nhận cơn đau' },
      { key: 'C', text: 'Chỉ đau khi nhiệt độ môi trường giảm dưới 10 độ C' },
      { key: 'D', text: 'Chỉ đau khi thiếu máu cục bộ' }
    ],
    correctAnswer: 'B',
    praise: 'Chính xác! Một nghịch lý sinh học cực kỳ thú vị của bộ não! 🧠',
    explanation: 'Bản thân mô não không có thụ cảm thể đau (nociceptors). Cảm giác đau đầu mà chúng ta trải qua thực chất xuất phát từ màng não, các mạch máu quanh não, hoặc các cơ vùng đầu và cổ bị căng thẳng.',
    funFact: 'Nhờ đặc tính này, các bác sĩ phẫu thuật thần kinh có thể thực hiện những ca mổ não khi bệnh nhân vẫn tỉnh táo để kiểm tra chức năng ngôn ngữ!'
  },
  {
    id: 7,
    topic: 'Giấc Ngủ & Cột Sống',
    source: 'HelloBacsi & Vinmec',
    question: 'Vào buổi sáng sau khi ngủ dậy một đêm ngon giấc, chiều cao của bạn sẽ như thế nào so với lúc chuẩn bị đi ngủ vào tối hôm trước?',
    options: [
      { key: 'A', text: 'Thấp hơn khoảng 1 cm do cơ bắp chùng xuống' },
      { key: 'B', text: 'Cao hơn khoảng 1 cm do các đĩa đệm cột sống hút nước và giãn nở' },
      { key: 'C', text: 'Hoàn toàn không thay đổi mm nào' },
      { key: 'D', text: 'Thay đổi tùy theo bạn nằm nghiêng hay nằm ngửa' }
    ],
    correctAnswer: 'B',
    praise: 'Bạn trả lời rất xuất sắc! Giấc ngủ thật sự giúp cột sống phục hồi! 🌙',
    explanation: 'Suốt ban ngày khi đứng ngồi, trọng lực Trái Đất ép các đĩa đệm giữa các đốt sống xẹp lại nhẹ. Vào ban đêm khi nằm ngủ nghỉ ngơi, các đĩa đệm không còn chịu sức ép nên hút dịch dinh dưỡng và nở phồng trở lại, giúp bạn cao thêm khoảng 1 cm vào sáng sớm.',
    funFact: 'Đó là lý do giấc ngủ đủ 8 tiếng mỗi đêm cực kỳ quan trọng đối với lứa tuổi học sinh THCS đang trong giai đoạn phát triển chiều cao vàng!'
  },
  {
    id: 8,
    topic: 'Hệ Miễn Dịch & Tế Bào',
    source: 'Vinmec & HelloBacsi',
    question: 'Cơ quan nội tạng nào trong cơ thể có khả năng tự tái sinh kỳ diệu nhất, có thể mọc lại hoàn chỉnh dù bị cắt bỏ tới 70%?',
    options: [
      { key: 'A', text: 'Dạ dày' },
      { key: 'B', text: 'Trái tim' },
      { key: 'C', text: 'Lá gan' },
      { key: 'D', text: 'Hai lá phổi' }
    ],
    correctAnswer: 'C',
    praise: 'Tuyệt đỉnh! Gan chính là nhà vô địch về khả năng tái sinh nội tạng! 🌿',
    explanation: 'Gan là cơ quan duy nhất trong cơ thể con người có khả năng tự tái sinh (regenerate). Chỉ cần còn lại khoảng 25-30% mô gan khỏe mạnh, các tế bào gan có thể tự phân chia và phục hồi lại kích thước và khối lượng ban đầu chỉ sau vài tháng.',
    funFact: 'Gan thực hiện hơn 500 chức năng sinh hóa khác nhau, từ lọc độc tố, dự trữ đường glycogen, sản xuất dịch mật đến tổng hợp protein huyết tương.'
  },
  {
    id: 9,
    topic: 'Giác Quan & Khứu Giác',
    source: 'Penguin Books & BoredTeachers',
    question: 'Khứu giác (mũi) của một người bình thường có khả năng ghi nhớ và phân biệt được khoảng bao nhiêu mùi hương khác nhau?',
    options: [
      { key: 'A', text: 'Khoảng 500 mùi hương' },
      { key: 'B', text: 'Khoảng 5.000 mùi hương' },
      { key: 'C', text: 'Khoảng 50.000 mùi hương độc lập' },
      { key: 'D', text: 'Chỉ phân biệt được mùi thơm và mùi hôi' }
    ],
    correctAnswer: 'C',
    praise: 'Tuyệt vời! Khứu giác của con người nhạy bén hơn ta tưởng rất nhiều! 👃',
    explanation: 'Mũi người sở hữu hàng triệu tế bào thụ cảm khứu giác, có khả năng phân biệt và lưu trữ ký ức của ít nhất 50.000 mùi hương riêng biệt. Khứu giác cũng liên kết trực tiếp với vùng hồi hải mã trong não giúp khơi gợi ký ức mạnh mẽ.',
    funFact: 'Khoảng 80% cảm nhận về "hương vị thức ăn" thực chất đến từ khứu giác chứ không phải vị giác trên lưỡi.'
  },
  {
    id: 10,
    topic: 'Hệ Bài Tiết & Nước Bọt',
    source: 'Penguin Books & Vinmec',
    question: 'Trong suốt một đời người bình thường, các tuyến nước bọt trong khoang miệng tiết ra tổng cộng khoảng bao nhiêu lít nước bọt?',
    options: [
      { key: 'A', text: 'Khoảng 2.000 lít' },
      { key: 'B', text: 'Khoảng 25.000 lít (đủ lấp đầy 2 bể bơi gia đình)' },
      { key: 'C', text: 'Khoảng 500 lít' },
      { key: 'D', text: 'Khoảng 100.000 lít' }
    ],
    correctAnswer: 'B',
    praise: 'Chính xác! Con số thật đáng kinh ngạc đúng không nào! 💧',
    explanation: 'Trung bình mỗi ngày cơ thể tiết ra khoảng 1 đến 1.5 lít nước bọt. Trong cả cuộc đời, con số này lên tới khoảng 25.000 lít nước bọt, đóng vai trò sống còn trong việc tiêu hóa tinh bột, diệt khuẩn và bảo vệ men răng.',
    funFact: 'Nếu không có nước bọt để hòa tan các phân tử hương vị, lưỡi của chúng ta sẽ không thể cảm nhận được vị mặn, ngọt hay chua của món ăn.'
  },
  {
    id: 11,
    topic: 'Hệ Vận Động & Xương Khớp',
    source: 'Vinmec - 10 sự thật thú vị',
    question: 'Chiếc xương nào dài nhất, nặng nhất và chịu lực khỏe nhất trong cơ thể con người?',
    options: [
      { key: 'A', text: 'Xương sọ' },
      { key: 'B', text: 'Xương đùi (Femur)' },
      { key: 'C', text: 'Xương cẳng chân (xương chày)' },
      { key: 'D', text: 'Xương sống' }
    ],
    correctAnswer: 'B',
    praise: 'Rất chuẩn xác! Xương đùi cứng cáp hơn cả bê tông cốt thép! 🏋️',
    explanation: 'Xương đùi là chiếc xương dài nhất và chịu lực tốt nhất cơ thể. Cấu trúc tổ ong bên trong xương đùi giúp nó nhẹ nhưng có thể chịu được sức nén gấp 4 lần trọng lượng cơ thể khi chạy nhảy.',
    funFact: 'Ngược lại, chiếc xương nhỏ nhất trong cơ thể người là xương bàn đạp nằm trong tai giữa, chỉ dài khoảng 3 milimét!'
  },
  {
    id: 12,
    topic: 'Hệ Thần Kinh & Tốc Độ Phản Xạ',
    source: 'VinUni SimCenter & BoredTeachers',
    question: 'Các xung thần kinh truyền thông tin dọc theo các sợi thần kinh trong cơ thể với vận tốc tối đa lên tới bao nhiêu?',
    options: [
      { key: 'A', text: 'Khoảng 20 km/h (bằng người đi xe đạp)' },
      { key: 'B', text: 'Khoảng 100 km/h (bằng ô tô chạy cao tốc)' },
      { key: 'C', text: 'Khoảng 400 - 430 km/h (nhanh hơn tàu cao tốc và xe đua F1)' },
      { key: 'D', text: 'Bằng vận tốc ánh sáng 300.000 km/s' }
    ],
    correctAnswer: 'C',
    praise: 'Xuất sắc! Tốc độ dẫn truyền thần kinh thật đáng kinh ngạc! ⚡',
    explanation: 'Nhờ lớp bao Myelin cách điện bọc quanh các sợi trục thần kinh, các xung điện thần kinh có thể "nhảy cóc" với tốc độ lên đến hơn 400 km/h. Nhờ đó bạn có thể rụt tay lại tức thì ngay khi vừa chạm vào vật nóng.',
    funFact: 'Bộ não con người tạo ra lượng điện năng đủ để thắp sáng một bóng đèn LED nhỏ công suất 15 - 20 Watt.'
  },
  {
    id: 13,
    topic: 'Hệ Hô Hấp & Phản Xạ',
    source: 'HelloBacsi & Penguin Books',
    question: 'Vận tốc luồng không khí và giọt bắn được tống ra ngoài trong một cơn hắt hơi (nhảy mũi) mạnh có thể đạt tới mức nào?',
    options: [
      { key: 'A', text: 'Khoảng 10 km/h' },
      { key: 'B', text: 'Khoảng 50 km/h' },
      { key: 'C', text: 'Khoảng 160 km/h' },
      { key: 'D', text: 'Khoảng 800 km/h' }
    ],
    correctAnswer: 'C',
    praise: 'Chính xác! Một phản xạ phòng vệ cực mạnh của hệ hô hấp! 🌪️',
    explanation: 'Hắt hơi là phản xạ tự nhiên của đường hô hấp nhằm tống khứ các tác nhân gây dị ứng hoặc vi khuẩn ra khỏi mũi. Vận tốc luồng khí có thể đạt tới gần 160 km/h và bắn xa tới 5-8 mét!',
    funFact: 'Đó là lý do chúng ta luôn cần che miệng bằng khăn giấy hoặc khuỷu tay khi hắt hơi để bảo vệ bạn bè xung quanh.'
  },
  {
    id: 14,
    topic: 'Hệ Da & Tế Bào Biểu Bì',
    source: 'Vinmec & HelloBacsi',
    question: 'Cơ quan nào có diện tích bề mặt lớn nhất và trọng lượng nặng nhất trong cơ thể con người?',
    options: [
      { key: 'A', text: 'Lá gan' },
      { key: 'B', text: 'Làn da' },
      { key: 'C', text: 'Ruột non' },
      { key: 'D', text: 'Bộ não' }
    ],
    correctAnswer: 'B',
    praise: 'Đúng chuẩn! Da là lá chắn sinh học kỳ diệu bảo vệ cơ thể! 🛡️',
    explanation: 'Da chính là cơ quan lớn nhất của cơ thể người. Ở người lớn, da trải rộng khoảng 1.5 đến 2 mét vuông và chiếm tới khoảng 15% tổng trọng lượng cơ thể. Da giúp điều hòa thân nhiệt và ngăn ngừa vi khuẩn xâm nhập.',
    funFact: 'Mỗi phút trôi qua, cơ thể bạn đào thải khoảng 30.000 đến 40.000 tế bào da chết mà bạn không hề hay biết.'
  },
  {
    id: 15,
    topic: 'Hệ Tuần Hoàn & Trái Tim',
    source: 'VinUni SimCenter & Vinmec',
    question: 'Trung bình trong một ngày đêm 24 giờ, trái tim của chúng ta đập khoảng bao nhiêu nhịp và bơm bao nhiêu lít máu?',
    options: [
      { key: 'A', text: 'Đập 1.000 nhịp và bơm 50 lít máu' },
      { key: 'B', text: 'Đập 10.000 nhịp và bơm 500 lít máu' },
      { key: 'C', text: 'Đập khoảng 100.000 nhịp và bơm hơn 7.500 lít máu' },
      { key: 'D', text: 'Đập 1 triệu nhịp và bơm 50.000 lít máu' }
    ],
    correctAnswer: 'C',
    praise: 'Quá chuẩn xác! Trái tim là chiếc máy bơm bền bỉ và vĩ đại nhất! ❤️',
    explanation: 'Với nhịp tim trung bình khoảng 70-80 lần/phút, mỗi ngày trái tim co bóp khoảng 100.000 lần và bơm đều đặn 7.500 lít máu đi nuôi dưỡng từng tế bào trong cơ thể.',
    funFact: 'Lực bơm của tim mạnh đến mức nếu mở động mạch chủ, tia máu có thể phun cao tới gần 9 mét!'
  },
  {
    id: 16,
    topic: 'Giác Quan & Đôi Mắt',
    source: 'Vinmec & BoredTeachers',
    question: 'Mắt người bình thường có thể phân biệt được khoảng bao nhiêu sắc thái màu sắc khác nhau?',
    options: [
      { key: 'A', text: 'Khoảng 1.000 màu' },
      { key: 'B', text: 'Khoảng 100.000 màu' },
      { key: 'C', text: 'Khoảng 10 triệu màu sắc' },
      { key: 'D', text: 'Chỉ 7 màu cơ bản của cầu vồng' }
    ],
    correctAnswer: 'C',
    praise: 'Chính xác! Đôi mắt là cửa sổ tâm hồn với khả năng phân giải màu kỳ diệu! 👁️',
    explanation: 'Nhờ vào 3 loại tế bào hình nón trong võng mạc nhạy cảm với ánh sáng đỏ, lục, lam kết hợp cùng tế bào hình que, mắt con người có thể phân biệt tới 10 triệu sắc thái quang phổ màu sắc khác nhau.',
    funFact: 'Cơ chuyển động của mắt là cơ hoạt động nhanh nhất trong cơ thể: một cái chớp mắt chỉ mất khoảng 1/10 giây (100 mili-giây).'
  },
  {
    id: 17,
    topic: 'Hệ Tiêu Hóa & Ruột Non',
    source: 'VinUni SimCenter & HelloBacsi',
    question: 'Nếu trải phẳng toàn bộ các nếp gấp và nhung mao lót bên trong ruột non của một người trưởng thành, diện tích bề mặt hấp thụ dinh dưỡng sẽ tương đương với cái gì?',
    options: [
      { key: 'A', text: 'Một quyển vở học sinh' },
      { key: 'B', text: 'Một chiếc bàn ăn gia đình' },
      { key: 'C', text: 'Một sân quần vợt (tennis) nhỏ (khoảng 250 - 300 m²)' },
      { key: 'D', text: 'Một sân bóng đá tiêu chuẩn' }
    ],
    correctAnswer: 'C',
    praise: 'Rất thông thái! Cấu trúc nếp gấp ruột non tối ưu hóa hấp thu đỉnh cao! 🌾',
    explanation: 'Ruột non dài khoảng 6 mét nhưng bên trong chứa hàng triệu nếp gấp, lông nhung và vi nhung mao. Cấu trúc này làm tăng diện tích tiếp xúc lên hàng trăm lần, đạt kích thước tương đương một sân tennis, giúp hấp thụ tối đa dinh dưỡng từ thức ăn.',
    funFact: 'Khoảng 90% lượng chất dinh dưỡng và nước từ thức ăn được hấp thụ tại ruột non trước khi bã thừa chuyển sang ruột già.'
  },
  {
    id: 18,
    topic: 'Hệ Sinh Học & Ánh Sáng',
    source: 'HelloBacsi - 20 sự thật về cơ thể',
    question: 'Cơ thể con người có khả năng tự phát sáng trong bóng tối không?',
    options: [
      { key: 'A', text: 'Không, con người không bao giờ phát sáng' },
      { key: 'B', text: 'Có, cơ thể phát ra ánh sáng sinh học yếu gấp 1.000 lần mức mắt thường có thể nhìn thấy' },
      { key: 'C', text: 'Chỉ phát sáng khi bị sốt cao trên 40 độ' },
      { key: 'D', text: 'Chỉ phát sáng ở vùng lòng bàn tay' }
    ],
    correctAnswer: 'B',
    praise: 'Tuyệt vời! Một sự thật khoa học ít ai biết đến về cơ thể chúng ta! ✨',
    explanation: 'Các nhà khoa học Nhật Bản đã dùng máy ảnh siêu nhạy phát hiện rằng cơ thể người thực sự phát ra ánh sáng huỳnh quang sinh học (bioluminescence) do các phản ứng chuyển hóa năng lượng tế bào tạo ra các gốc tự do, nhưng cường độ này yếu hơn 1.000 lần ngưỡng nhìn của mắt trần.',
    funFact: 'Khuôn mặt là vùng phát ra ánh sáng sinh học rõ nhất trên cơ thể và cường độ này thay đổi theo nhịp sinh học trong ngày.'
  },
  {
    id: 19,
    topic: 'Hệ Thần Kinh & Năng Lượng',
    source: 'BoredTeachers & Vinmec',
    question: 'Bộ não của bạn chỉ chiếm khoảng 2% trọng lượng toàn cơ thể, nhưng nó tiêu thụ bao nhiêu phần trăm tổng năng lượng và oxy của cơ thể?',
    options: [
      { key: 'A', text: 'Khoảng 5%' },
      { key: 'B', text: 'Khoảng 10%' },
      { key: 'C', text: 'Khoảng 20% tổng năng lượng và oxy' },
      { key: 'D', text: 'Khoảng 50%' }
    ],
    correctAnswer: 'C',
    praise: 'Chính xác! Bộ não là "cỗ máy ngốn năng lượng" lớn nhất cơ thể! 💡',
    explanation: 'Bộ não chỉ nặng khoảng 1.3 - 1.4 kg nhưng chứa hơn 86 tỷ tế bào nơ-ron liên tục truyền dẫn xung điện. Để duy trì suy nghĩ, học tập và điều khiển các cơ quan, não tiêu thụ tới 20% lượng calo và 20% lượng oxy bạn hít thở mỗi ngày.',
    funFact: 'Khi bạn tập trung giải một bài toán khó, năng lượng não bộ tiêu hao đường glucose tăng lên rõ rệt so với lúc thư giãn!'
  },
  {
    id: 20,
    topic: 'Cơ Khớp & Sự Phát Triển',
    source: 'Penguin Books & BoredTeachers',
    question: 'Bộ phận nào trên khuôn mặt con người hầu như không bao giờ ngừng phát triển kích thước trong suốt cuộc đời?',
    options: [
      { key: 'A', text: 'Nhãn cầu mắt' },
      { key: 'B', text: 'Tai và Mũi' },
      { key: 'C', text: 'Răng hàm' },
      { key: 'D', text: 'Xương trán' }
    ],
    correctAnswer: 'B',
    praise: 'Rất xuất sắc! Quan sát sinh học của bạn rất nhạy bén! 👂',
    explanation: 'Khác với xương ngừng dài ra sau tuổi dậy thì, tai và mũi được cấu tạo chủ yếu từ mô sụn và tiếp tục to ra từ từ suốt cuộc đời do sự phân chia tế bào sụn kết hợp cùng tác động kéo dãn của trọng lực theo năm tháng.',
    funFact: 'Ngược lại, kích thước của nhãn cầu mắt hầu như giữ nguyên từ lúc sinh ra đến khi trưởng thành.'
  },
  {
    id: 21,
    topic: 'Hệ Vận Động & Móng',
    source: 'Vinmec & HelloBacsi',
    question: 'Móng tay của chúng ta mọc nhanh hơn móng chân khoảng bao nhiêu lần?',
    options: [
      { key: 'A', text: 'Mọc chậm hơn móng chân 2 lần' },
      { key: 'B', text: 'Mọc nhanh bằng nhau' },
      { key: 'C', text: 'Mọc nhanh gấp 3 đến 4 lần móng chân' },
      { key: 'D', text: 'Mọc nhanh gấp 10 lần' }
    ],
    correctAnswer: 'C',
    praise: 'Chính xác! Bạn để ý các chi tiết cơ thể rất tinh tế! 💅',
    explanation: 'Trung bình móng tay dài ra khoảng 3.5 mm mỗi tháng, nhanh gấp 3-4 lần móng chân (khoảng 1 mm/tháng). Lý do là vì bàn tay ở gần tim hơn, được cung cấp lượng máu và oxy dồi dào hơn và tiếp xúc nhiều với ánh sáng.',
    funFact: 'Móng ở bàn tay thuận thường mọc nhanh hơn bàn tay không thuận, và ngón giữa có tốc độ mọc móng nhanh nhất.'
  },
  {
    id: 22,
    topic: 'Hệ Bài Tiết & Thận',
    source: 'Vinmec & VinUni SimCenter',
    question: 'Hai quả thận của chúng ta hoạt động chăm chỉ như thế nào: chúng lọc sạch toàn bộ lượng máu trong cơ thể bao nhiêu lần mỗi ngày?',
    options: [
      { key: 'A', text: 'Khoảng 2 lần' },
      { key: 'B', text: 'Khoảng 10 lần' },
      { key: 'C', text: 'Khoảng 40 đến 50 lần mỗi ngày' },
      { key: 'D', text: 'Chỉ lọc một lần vào ban đêm khi ngủ' }
    ],
    correctAnswer: 'C',
    praise: 'Tuyệt đỉnh! Thận là bộ máy lọc chất thải siêu đẳng của tự nhiên! 🫘',
    explanation: 'Mỗi quả thận chứa khoảng 1 triệu đơn vị lọc gọi là Nephron. Mỗi ngày hai quả thận lọc khoảng 180 lít dịch máu, tương đương lọc sạch toàn bộ lượng máu của cơ thể từ 40 đến 50 lần, giúp giữ cân bằng nước và đào thải độc tố ra nước tiểu.',
    funFact: 'Chỉ cần uống đủ 1.5 - 2 lít nước mỗi ngày là bạn đã giúp hai quả thận giảm bớt áp lực lọc độc tố rất nhiều!'
  },
  {
    id: 23,
    topic: 'Tế Bào & Vi Sinh Vật',
    source: 'HelloBacsi & VinUni SimCenter',
    question: 'Số lượng vi sinh vật (vi khuẩn, nấm men có lợi) sinh sống tự nhiên trong đường ruột và cơ thể một người ước tính khoảng bao nhiêu?',
    options: [
      { key: 'A', text: 'Khoảng 1 triệu con' },
      { key: 'B', text: 'Khoảng 1 tỷ con' },
      { key: 'C', text: 'Khoảng 38.000 tỷ vi sinh vật (bằng hoặc nhiều hơn cả tổng số tế bào người)' },
      { key: 'D', text: 'Không có vi khuẩn nào trong cơ thể khỏe mạnh' }
    ],
    correctAnswer: 'C',
    praise: 'Chính xác 100%! Hệ vi sinh vật đường ruột là người bạn đồng hành vĩ đại! 🦠',
    explanation: 'Hệ vi sinh vật cơ thể (Microbiome) có khoảng 38.000 tỷ vi sinh vật, phần lớn sống hòa bình trong ruột già. Chúng giúp sản xuất vitamin K, vitamin nhóm B, hỗ trợ hệ tiêu hóa và huấn luyện hệ miễn dịch chống lại mầm bệnh.',
    funFact: 'Tổng khối lượng của tất cả các vi khuẩn trong đường ruột của một người trưởng thành có thể nặng tới 1.5 đến 2 kg!'
  },
  {
    id: 24,
    topic: 'Giác Quan & Lưỡi',
    source: 'HelloBacsi & Penguin Books',
    question: 'Ngoài dấu vân tay, bộ phận nào sau đây của con người cũng có hình thái "vân" độc nhất vô nhị ở mỗi cá nhân?',
    options: [
      { key: 'A', text: 'Dấu vân lưỡi' },
      { key: 'B', text: 'Dấu vành tai' },
      { key: 'C', text: 'Dấu đầu gối' },
      { key: 'D', text: 'Dấu khuỷu tay' }
    ],
    correctAnswer: 'A',
    praise: 'Rất thông thái! Vân lưỡi là dấu ấn sinh học độc đáo của riêng bạn! 👅',
    explanation: 'Giống như dấu vân tay, lưỡi của mỗi người có hình dạng, kích thước, số lượng gai vị giác và đường rãnh bề mặt hoàn toàn khác biệt và không đổi theo thời gian. Nhiều công nghệ sinh trắc học hiện đại đang nghiên cứu nhận diện qua vân lưỡi.',
    funFact: 'Lưỡi chứa khoảng 8.000 đến 10.000 chồi vị giác, và các tế bào vị giác này tự thay mới hoàn toàn sau mỗi 10 đến 14 ngày.'
  },
  {
    id: 25,
    topic: 'Hệ Hô Hấp & Diện Tích Khí Đổi',
    source: 'VinUni SimCenter & Penguin Books',
    question: 'Trong hai lá phổi có khoảng hơn 500 triệu phế nang li ti. Nếu trải phẳng tất cả các phế nang này, diện tích tiếp xúc với không khí sẽ rộng khoảng bao nhiêu?',
    options: [
      { key: 'A', text: 'Khoảng 1 m²' },
      { key: 'B', text: 'Khoảng 5 m²' },
      { key: 'C', text: 'Khoảng 70 đến 100 m² (bằng diện tích nửa sân tennis)' },
      { key: 'D', text: 'Khoảng 1.000 m²' }
    ],
    correctAnswer: 'C',
    praise: 'Quá chuẩn xác! Diện tích phế nang khổng lồ đảm bảo cung cấp đủ oxy cho hàng ngàn tỷ tế bào! 🎾',
    explanation: 'Các phế nang là những túi khí siêu nhỏ nơi diễn ra trao đổi O2 và CO2 với máu. Diện tích bề mặt cực lớn (gần bằng nửa sân quần vợt) cho phép cơ thể hấp thụ nhanh chóng lượng oxy cần thiết ngay cả khi vận động cường độ cao.',
    funFact: 'Nếu không có mạng lưới phế nang phân nhánh rộng lớn này, lồng ngực chúng ta sẽ phải to bằng một căn phòng để chứa đủ không khí.'
  }
];
