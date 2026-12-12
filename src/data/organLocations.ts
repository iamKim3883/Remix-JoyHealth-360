// Dictionary of anatomical locations for all organs across the 9 human body systems
// Designed for Vietnamese biology students (clear, precise, easy to understand)

export const ORGAN_LOCATIONS: Record<string, string> = {
  // 1. Hệ Vận Động
  skeleton_bones: 'Phân bố toàn bộ cơ thể, tạo thành trục nâng đỡ trung tâm (xương đầu, cột sống, lồng ngực) và bộ khung đòn bẩy cử động ở các chi trên và chi dưới.',
  joints: 'Nằm tại các điểm tiếp giáp và liên kết giữa các đầu xương trong toàn bộ cơ thể (khớp vai, khớp khuỷu, khớp háng, khớp gối, khớp đĩa đệm cột sống...).',
  skeletal_muscle: 'Bám trực tiếp vào các xương qua hệ thống gân cơ, phân bố rộng khắp cơ thể từ đầu, cổ, ngực, bụng đến tứ chi.',
  smooth_muscle: 'Cấu tạo nên thành của các tạng rỗng nội tạng (thành ống tiêu hóa, khí phế quản, bàng quang, tử cung, lòng các mạch máu...).',
  heart_muscle: 'Tập trung duy nhất tại lớp cơ dày của thành tim (cả tâm nhĩ và tâm thất), không có ở bất kỳ cơ quan nào khác.',

  // 2. Hệ Tiêu Hóa
  oral_cavity: 'Phần đầu tiên của ống tiêu hóa, nằm ở tầng dưới của khuôn mặt, được giới hạn bởi môi, má, hàm răng, vòm khẩu cái và sàn miệng.',
  pharynx: 'Nằm ở ngã tư sau khoang miệng và khoang mũi, phía trên thực quản và thanh quản ở vùng cổ trước.',
  esophagus: 'Ống cơ dài ~25 cm chạy dọc từ hạ họng, sau khí quản qua trung thất ngực, xuyên qua cơ hoành để nối vào tâm vị dạ dày.',
  stomach: 'Nằm ở vùng thượng vị và hạ sườn trái trong khoang bụng, ngay sát dưới vòm hoành trái và phía dưới gan.',
  small_intestine: 'Chiếm phần lớn vùng trung tâm ổ bụng và vùng hạ vị, dài 6-7m cuộn thành nhiều quai ruột nối từ môn vị dạ dày đến manh tràng.',
  large_intestine: 'Tạo thành khung hình chữ U ngược bao quanh các quai ruột non trong ổ bụng, bắt đầu từ hố chậu phải lên hạ sườn phải, vắt ngang sang trái rồi xuống hố chậu trái.',
  rectum_anus: 'Nằm ở đoạn cuối cùng của ruột già trong hốc chậu hông bé, kết thúc bằng lỗ hậu môn mở ra môi trường ngoài.',
  liver_gallbladder: 'Gan chiếm gần trọn vùng hạ sườn phải và thượng vị dưới cơ hoành; túi mật hình quả lê nằm áp vào mặt dưới của thùy gan phải.',
  pancreas: 'Nằm vắt ngang thành bụng sau, phía sau dạ dày, đầu tụy được ôm trọn bởi quai tá tràng và đuôi tụy kéo dài chạm đến lách.',

  // 3. Hệ Hô Hấp
  nose: 'Nằm ở trung tâm khuôn mặt, nhô ra ngoài với hai lỗ mũi trước và thông ra sau với hầu họng qua hai lỗ mũi sau.',
  pharynx_larynx: 'Nằm ở vùng cổ trước, ngang mức các đốt sống cổ C3-C6, nằm phía dưới xương móng và liên tiếp phía dưới với khí quản.',
  trachea: 'Ống sụn hình trụ dài khoảng 11 cm nằm ở đường giữa cổ và ngực trên, chạy ngay phía trước ống thực quản.',
  bronchial_tree: 'Bắt đầu từ chỗ phân chia đôi của khí quản (ngang đốt sống ngực T4-T5), tỏa các nhánh phế quản chính đi sâu vào hai lá phổi.',
  alveoli: 'Nằm ở tận cùng của các tiểu phế quản hô hấp, tập hợp thành các chùm túi khí li ti phân bố dày đặc trong nhu mô hai lá phổi.',
  lungs: 'Hai lá phổi nằm gọn gàng bên trong lồng ngực, ở hai bên trung thất (khoang chứa tim) và tựa mặt đáy lên vòm cơ hoành.',

  // 4. Hệ Tuần Hoàn
  heart: 'Nằm trong lồng ngực (ở trung thất giữa), giữa hai lá phổi, tựa trên cơ hoành, với mỏm tim hướng chếch sang bên ngực trái.',
  arteries_veins: 'Phân nhánh dày đặc và liên tục khắp mọi mô, tế bào và ngóc ngách của cơ thể, xuất phát từ tim và dẫn máu trở về tim.',
  capillaries: 'Mạng lưới vi mạch siêu nhỏ đan xen trực tiếp giữa các tế bào trong khắp các mô cơ quan toàn thân.',
  blood_components: 'Lưu hành và luân chuyển liên tục bên trong lòng hệ thống mạch máu và các buồng tim.',

  // 5. Hệ Bài Tiết
  kidneys: 'Hai quả thận nằm ở thành sau khoang bụng, hai bên cột sống thắt lưng (ngang đốt ngực T12 đến thắt lưng L3), phía sau phúc mạc.',
  nephron: 'Phân bố vi mô dày đặc (khoảng 1 triệu đơn vị trong mỗi quả thận), nằm ở lớp vỏ và lớp tủy thận.',
  ureters: 'Hai ống cơ dài khoảng 25-30 cm chạy dọc hai bên thành sau ổ bụng từ bể thận xuống đáy bàng quang.',
  urinary_bladder: 'Nằm trong hốc chậu bé, ngay phía sau xương mu (ở nam nằm phía trên tuyến tiền liệt; ở nữ nằm phía trước tử cung).',
  urethra: 'Ống dẫn nước tiểu bắt đầu từ cổ bàng quang và mở ra ngoài cơ thể qua lỗ niệu đạo.',

  // 6. Hệ Thần Kinh
  cerebrum: 'Chiếm phần lớn thể tích hộp sọ (khoảng 85% trọng lượng não), nằm ở tầng trên cùng che phủ hầu hết các cấu trúc não khác.',
  cerebellum: 'Nằm ở hố sọ sau, phía dưới thùy chẩm của đại não và nằm ngay phía sau thân não.',
  brainstem: 'Nằm ở đáy hộp sọ, là cầu nối chuyển tiếp nối liền bán cầu đại não với tủy sống.',
  diencephalon: 'Nằm ở trung tâm sâu bên trong não bộ, giữa hai bán cầu đại não và nằm ngay trên thân não.',
  spinal_cord: 'Chạy dọc bên trong ống sống của cột sống, bắt đầu từ lỗ lớn xương chẩm (C1) xuống đến ngang mức đốt sống thắt lưng L1-L2.',
  peripheral_nerves: 'Xuất phát từ não bộ (12 đôi dây thần kinh não) và tủy sống (31 đôi dây thần kinh tủy), tỏa nhánh đi khắp cơ thể.',

  // 7. Hệ Nội Tiết
  pituitary_gland: 'Nằm gọn trong hố yên của xương bướm ở nền sọ đáy não, gắn liền với vùng dưới đồi qua cuống tuyến yên.',
  thyroid_parathyroid: 'Tuyến giáp nằm ở vùng trước cổ, ôm phía trước khí quản ngay dưới sụn nhẫn; 4 tuyến cận giáp nhỏ đính ở mặt sau tuyến giáp.',
  adrenal_glands: 'Hai tuyến hình tam giác nhỏ nằm úp chụp lên cực trên của hai quả thận ở thành sau khoang bụng.',
  endocrine_pancreas: 'Rải rác trong mô tụy dưới dạng các đảo Langerhans, tập trung nhiều nhất ở vùng đuôi tụy trong khoang bụng.',
  pineal_gland: 'Tuyến hình hạt thông nhỏ nằm sâu ở trung tâm não bộ, phía sau não thất ba.',
  gonads_endocrine: 'Tinh hoàn nằm trong bìu ngoài ổ bụng (ở nam); Buồng trứng nằm hai bên hốc chậu bé (ở nữ).',

  // 8. Hệ Sinh Dục
  testes_male: 'Nằm bên trong túi bìu treo phía dưới khớp mu bên ngoài khoang bụng để đảm bảo nhiệt độ thấp hơn thân nhiệt.',
  penis_male: 'Cơ quan sinh dục ngoài treo phía trước xương mu; các tuyến phụ (tiền liệt tuyến, tuyến hành) nằm quanh cổ bàng quang và niệu đạo.',
  uterus_fallopian: 'Nằm trong hố chậu bé của nữ giới, nằm giữa bàng quang ở phía trước và trực tràng ở phía sau; hai vòi trứng tỏa sang hai bên buồng trứng.',
  ovaries_female: 'Hai buồng trứng nằm ở hai bên thành chậu hông bé của nữ giới, áp sát vào đầu các loa vòi trứng.',

  // 9. Các Giác Quan
  eye_vision: 'Hai nhãn cầu nằm an toàn trong hai hốc mắt của khối xương sọ mặt, được bao quanh bởi các cơ vận nhãn, mỡ đệm và mí mắt.',
  ear_hearing: 'Vành tai ở hai bên đầu; màng nhĩ, chuỗi xương tai và ốc tai nằm sâu an toàn trong xương đá của xương thái dương.',
  nose_smell: 'Vùng niêm mạc khứu giác nằm ở trần vòm cao nhất của khoang mũi, ngay dưới mảnh sàng xương bướm của nền sọ.',
  tongue_taste: 'Nằm trên sàn khoang miệng, được cố định phía sau vào xương móng và thành họng.',
  skin_touch: 'Bao bọc toàn bộ bề mặt bên ngoài của cơ thể, tiếp xúc trực tiếp với môi trường sống xung quanh.'
};

export const getOrganLocation = (organId: string, fallback?: string): string => {
  if (ORGAN_LOCATIONS[organId]) {
    return ORGAN_LOCATIONS[organId];
  }
  return fallback || 'Nằm ở vị trí giải phẫu đặc thù trong cơ thể người.';
};
