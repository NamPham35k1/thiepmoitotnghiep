export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  tag: string;
}

export interface WishItem {
  id: string;
  name: string;
  attendance: 'yes' | 'maybe' | 'remote';
  message: string;
  createdAt: string;
}

export const INVITATION_CONFIG = {
  graduateName: 'Phạm Thành Nam',
  shortName: 'Thành Nam',
  className: '73DCTT22',
  cohort: 'K73',
  years: '2022 - 2026',
  majorVi: 'Công nghệ Thông tin',
  majorEn: 'INFORMATION TECHNOLOGY',
  universityVi: 'ĐẠI HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI',
  universityFullVi: 'Trường Đại học Công nghệ Giao thông Vận tải',
  universityEn: 'UNIVERSITY OF TRANSPORT TECHNOLOGY',
  universityShort: 'UTT',

  // Ngày giờ tốt nghiệp: Thứ Bảy, 26/12/2026
  eventDateISO: '2026-12-26T08:00:00+07:00',
  eventEndISO: '2026-12-26T11:30:00+07:00',
  monthLabel: 'DECEMBER',
  dayOfWeek: 'THỨ BẢY',
  dayNumber: '26',
  yearNumber: '2026',
  timeRange: '08:00 - 11:30',

  // Địa điểm
  locationTitle: 'ĐẠI HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI',
  locationAddress: '54 Triều Khúc, Thanh Xuân, Hà Nội',
  locationDetail: 'Hội trường lớn & Sân trường cơ sở Hà Nội',
  parkingNote:
    'Mọi người đi vào ngõ 66A Triều Khúc, đi gần cuối ngõ là tới cổng sau để gửi xe máy và vào trường.',
  mapsUrl: 'https://maps.app.goo.gl/VU5HMjVNgyCxbgpP9',

  // Email nhận thông báo khi có bạn bè xác nhận tham dự & gửi lời chúc
  recipientEmail: 'thanhnamnb1004@gmail.com',

  // Lời mời
  quoteLine1: 'Hy vọng trong bức tranh thanh xuân của tớ',
  quoteLine2: 'sẽ có sự góp mặt của cậu',
  subNote:
    '4 năm đại học tại UTT khép lại với biết bao dòng code, deadline và kỷ niệm đáng nhớ. Sự hiện diện của bạn là món quà ý nghĩa nhất trong ngày tốt nghiệp của mình!',

  // Lịch trình dự kiến
  schedule: [
    {
      time: '08:00',
      title: 'Đón khách & Check-in',
      description: 'Gặp gỡ bạn bè, gia đình tại sảnh chính cơ sở 54 Triều Khúc.',
      tag: 'init()',
    },
    {
      time: '09:00',
      title: 'Lễ Trao Bằng Tốt Nghiệp',
      description: 'Nghi lễ chính thức tại Hội trường lớn Trường ĐH Công nghệ GTVT.',
      tag: 'deploy()',
    },
    {
      time: '10:30',
      title: 'Chụp Ảnh Kỷ Niệm & Giao Lưu',
      description: 'Lưu lại khoảnh khắc thanh xuân cùng lớp 73DCTT22 và người thân.',
      tag: 'commit()',
    },
  ] as ScheduleItem[],

  // Lời chúc mẫu ban đầu
  initialWishes: [
    {
      id: 'w-1',
      name: 'Tập thể 73DCTT22',
      attendance: 'yes',
      message:
        'Chúc mừng Nam tốt nghiệp! Chúc ông sự nghiệp IT luôn bug-free, deploy phát nào ăn phát đấy nhé 🚀🎓',
      createdAt: '2026-12-08',
    },
    {
      id: 'w-2',
      name: 'Hội anh em UTT',
      attendance: 'yes',
      message:
        'Hẹn 26/12 có mặt đầy đủ tại 54 Triều Khúc để chụp bộ ảnh để đời nha! Chúc mừng tân kỹ sư CNTT 🧡',
      createdAt: '2026-12-08',
    },
  ] as WishItem[],
};
