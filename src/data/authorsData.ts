import { AuthorProfile } from '../types';
import quynhAnhAvatar from '../assets/images/author_quynh_anh_1790001511932.jpg';
import khanhHaAvatar from '../assets/images/author_khanh_ha_1790001523346.jpg';

export const AUTHORS_DATA: AuthorProfile[] = [
  {
    id: 'quynh-anh',
    name: 'Nguyễn Ngọc Quỳnh Anh',
    grade: 'Lớp 9C8 - THCS Châu Văn Liêm',
    avatarText: 'QA',
    avatarUrl: quynhAnhAvatar,
    role: 'Đồng Sáng Lập & Phụ trách Nghiên Cứu Nội Dung Sinh Học & Dinh Dưỡng',
    mission: 'Giúp người dùng không còn cảm giác việc chăm sóc sức khỏe là gánh nặng hay khô khan, mà trở thành một hành trình tự khám phá đầy hứng khởi, tích cực và dễ thực hiện mỗi ngày.',
    idea: 'Xuất phát từ thực tế nhiều bạn học sinh gặp vấn đề về tiêu hóa, thiếu máu, mỏi mắt hay căng thẳng vì thức khuya và ăn uống thất thường, JOYHEALTH 360 được lên ý tưởng như một người bạn đồng hành số trực quan, kết hợp giữa sơ đồ sinh học 2D sống động và kế hoạch hành động cụ thể.',
    philosophy: '“Kiến thức sức khỏe chỉ thực sự có giá trị khi người học hiểu được cơ thể mình và biết biến hiểu biết đó thành hành động.”',
    whyJoined: 'Muốn biến những bài học Sinh học trong sách vở thành giải pháp thực tế có ích cho cuộc sống thường ngày của bạn bè đồng trang lứa và cộng đồng.',
    responsibilities: [
      'Tổng hợp, thẩm định kiến thức sinh học giải phẫu cơ thể và các bệnh lý học đường thường gặp.',
      'Thiết kế bảng khảo sát trắc nghiệm đánh giá thói quen sức khỏe và xây dựng cây chẩn đoán thể trạng.',
      'Soạn thảo thực đơn dinh dưỡng 30 ngày (tính toán calo, dưỡng chất từng bữa) cho học sinh.',
      'Đồng phát triển và hoàn thiện giao diện dự án JOYHEALTH 360.'
    ]
  },
  {
    id: 'khanh-ha',
    name: 'Nguyễn Khánh Hà',
    grade: 'Lớp 9C8 - THCS Châu Văn Liêm',
    avatarText: 'KH',
    avatarUrl: khanhHaAvatar,
    role: 'Đồng Sáng Lập & Phụ trách Trải Nghiệm Người Dùng & Lộ Trình Hành Động',
    mission: 'Truyền cảm hứng cho học sinh và giới trẻ chủ động lắng nghe cơ thể, thấu hiểu giá trị của từng cơ quan nội tạng và xây dựng lối sống lành mạnh ngay từ lứa tuổi học đường.',
    idea: 'Xây dựng giao diện JOYHEALTH 360 theo triết lý "Trái tim & Con người", loại bỏ cảm giác bệnh viện lạnh lẽo, thay vào đó là gam màu đỏ hồng ấm áp, mô hình tương tác chạm - xoay 360 độ và hệ thống theo dõi mục tiêu tích cực.',
    philosophy: '“Kiến thức sức khỏe chỉ thực sự có giá trị khi người học hiểu được cơ thể mình và biết biến hiểu biết đó thành hành động.”',
    whyJoined: 'Mong muốn tạo ra một ứng dụng công nghệ giáo dục gần gũi với Gen Z, nơi bất kỳ ai cũng có thể tự nhìn thấy sức khỏe của mình thay đổi rõ rệt qua từng ngày kiên trì.',
    responsibilities: [
      'Nghiên cứu tâm lý học đường, thói quen sinh hoạt và mức độ stress của học sinh THCS & THPT.',
      'Xây dựng hệ thống phản hồi thông minh, lời nhận xét và động viên sau mỗi ngày hoàn thành lộ trình.',
      'Phát triển cấu trúc tương tác người dùng, thiết kế trải nghiệm điều hướng 2 tầng trực quan.',
      'Thử nghiệm thực tế với học sinh lớp 9C8 và thu thập ý kiến đóng góp để hoàn thiện sản phẩm.'
    ]
  }
];
