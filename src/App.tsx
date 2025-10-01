import { Mail, Phone, MapPin, Globe } from "lucide-react";

export default function CurriculumVitea() {
  return (
    <div className="grid grid-cols-3 min-h-screen font-sans bg-gray-50">
      {/* Left Sidebar */}
      <div className="col-span-1 bg-[#1E1E1E] text-white p-6 flex flex-col items-center shadow-lg">
        <img
          src="/profile.jpg"
          alt="avatar"
          className="w-36 h-36 rounded-full object-cover mb-4 border-4 border-orange-500"
        />
        <h1 className="text-2xl font-bold text-orange-500 mb-1">Vũ Tùng Dương</h1>
        <p className="text-gray-300 text-sm mb-6">Senior Digital Marketing</p>

        {/* Section template */}
        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Thông tin cá nhân</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone size={16}/> 0123 456 789</li>
            <li className="flex items-center gap-2"><Mail size={16}/> tech.growth@topcv.vn</li>
            <li className="flex items-center gap-2"><Globe size={16}/> be.net/tencuaban</li>
            <li className="flex items-center gap-2"><MapPin size={16}/> Ba Đình, Hà Nội</li>
          </ul>
        </section>

        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Kỹ năng</h2>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>Sử dụng công cụ Digital Marketing</li>
            <li>Sáng tạo nội dung</li>
            <li>Phân tích dữ liệu</li>
          </ul>
        </section>

        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Người giới thiệu</h2>
          <p className="text-sm leading-relaxed">
            Ông Nguyễn Xuân Hiệp<br/>CEO Công ty BCD TopCV<br/>Email: abc@gmail.com<br/>SDT: 0123 456 789
          </p>
        </section>

        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Giải thưởng</h2>
          <p className="text-sm">2024 - Nhân viên xuất sắc, Công ty BCD TopCV</p>
        </section>

        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Chứng chỉ</h2>
          <ul className="text-sm space-y-1">
            <li>2023 - Google Ads Certificate</li>
            <li>2022 - Facebook Blueprint Certificate</li>
          </ul>
        </section>

        <section className="w-full mb-6">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Sở thích</h2>
          <p className="text-sm">Nghe rock, chạy bộ</p>
        </section>

        <section className="w-full">
          <h2 className="text-orange-500 font-semibold mb-2 border-b border-gray-600 pb-1">Thông tin thêm</h2>
          <p className="text-sm">Điền thông tin thêm nếu có</p>
        </section>
      </div>

      {/* Right Content */}
      <div className="col-span-2 bg-white p-10 space-y-8">
        <section>
          <h2 className="text-orange-500 font-bold text-xl mb-2">Mục tiêu nghề nghiệp</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            Senior Digital Marketing với hơn 4 năm kinh nghiệm... (mục tiêu nghề nghiệp chi tiết).
          </p>
        </section>

        <section>
          <h2 className="text-orange-500 font-bold text-xl mb-4">Kinh nghiệm làm việc</h2>
          <div className="mb-6">
            <h3 className="font-semibold">Senior Digital Marketing <span className="font-normal text-gray-600">| Công ty BCD TopCV</span></h3>
            <p className="text-sm italic text-gray-500 mb-2">07/2023 - Hiện tại</p>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Phân tích thị trường và xây dựng chiến lược...</li>
              <li>Quản lý ngân sách quảng cáo hàng tháng...</li>
              <li>Xây dựng và quản lý kênh Shopee, Tiktok Shop...</li>
            </ul>
            <p className="text-sm font-medium mt-2">Thành tựu:</p>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Tăng trưởng 25% doanh thu (2024 vs 2023).</li>
              <li>Tạo ra chiến dịch X viral...</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Nhân viên Marketing Online <span className="font-normal text-gray-600">| Công ty ABC TopCV</span></h3>
            <p className="text-sm italic text-gray-500 mb-2">07/2021 - 06/2023</p>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Hỗ trợ bộ phận Content lên ý tưởng...</li>
              <li>Tối ưu SEO, nghiên cứu từ khóa...</li>
            </ul>
            <p className="text-sm font-medium mt-2">Thành tựu:</p>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Tăng trưởng 30% Organic Traffic...</li>
              <li>Tăng 100.000 lượt theo dõi Fanpage...</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-orange-500 font-bold text-xl mb-2">Học vấn</h2>
          <p className="text-sm text-gray-700">
            Cử nhân Marketing - Đại học TopCV (2016 - 2020)<br/>
            Tốt nghiệp loại: Giỏi | GPA: 3.4/4.0
          </p>
        </section>

        <section>
          <h2 className="text-orange-500 font-bold text-xl mb-2">Hoạt động</h2>
          <p className="text-sm text-gray-700 mb-1">
            Thành viên Ban Chuyên môn - CLB Truyền thông và Sự kiện (2016 - 2018)
          </p>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>Quản lý Fanpage và xây dựng nội dung...</li>
            <li>Hỗ trợ thiết kế hình ảnh, video...</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
