import { FaPhoneAlt } from "react-icons/fa";
import { FaAddressBook } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { CgWebsite } from "react-icons/cg";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";

function CurriculumVitea() {
  return (
    <div className="container mx-auto grid grid-cols-12">
      <div className="col-span-4 p-9 bg-[#353A3D]">
        <div>
          <div className="w-[200px] h-[200px] rounded-full overflow-hidden mx-auto border-2 border-[#EC9000]">
            <img src="https://idodesign.vn/wp-content/uploads/2023/04/25-thiet-ke-logo-mau-xanh-la-cay-tuon-tran-nang-luong-phan-khoi-6.jpg" alt="logo" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="text-center my-[20px]">
          <h2 className="text-3xl font-bold text-[#EC9000] mb-[12px]">Nguyễn Văn Giàu</h2>
          <span className="text-[#EC9000]">Web Application Developer</span>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000]">Thông tin cá nhân</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <ul>
            <li>
              <div className="flex gap-4 items-center my-3.5">
                <FaPhoneAlt className="text-[#EC9000]" />
                <a href="" className="text-white">0981237417</a>
              </div>
            </li>
            <li>
              <div className="flex gap-4 items-center my-3.5">
                <BiLogoGmail className="text-[#EC9000]" />
                <a href="" className="text-white">vangiau212004@gmail.com</a>
              </div>
            </li>
            <li>
              <div className="flex gap-4 items-center my-3.5">
                <CgWebsite className="text-[#EC9000]" />
                <a href="" className="text-white">https://daymoi.vercel.app/</a>
              </div>
            </li>
            <li>
              <div className="flex gap-4 items-center my-3.5">
                <FaAddressBook className="text-[#EC9000]" />
                <a href="" className="text-white">Phe tư, Phong Sơn, Phong điền, Tỉnh TT-Huế</a>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000]">Kỹ năng</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <ul>
            <li>
              <p className="text-white my-3">Tận hưởng cuộc sống</p>
            </li>
            <li>
              <p className="text-white my-3">Chăm lo gia đình</p>
            </li>
            <li>
              <p className="text-white my-3">Ăn khoẻ, ngủ khoẻ</p>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000]">Người giới thiệu</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <h3 className="text-white my-3">Ông Nguyễn Văn Vũ</h3>
          <p className="text-white my-3">Chủ tịch công ty FredomWorks</p>
          <ul type="circle">
            <div className="flex gap-2 items-center my-2">
              <FaPhoneAlt className="text-[#EC9000]" />
              <a href="" className="text-white">0981237417</a>
            </div>
          </ul>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000] my-3">Danh hiệu giải thưởng</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <p className="text-white">2024:</p>
          <p className="text-white">Thành viên ưu tú của công ty FreedomWorks</p>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000] my-3">Chứng chỉ</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <ul className="text-white">
            <li className="my-2">
              <p>2022</p>
              <p>Chứng chỉ tin học, văn phòng</p>
            </li>
            <li>
              <p>2024</p>
              <p>Chứng chỉ Ielts</p>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center">
            <h3 className="text-[18px] font-bold text-[#EC9000] my-3">Sở thích</h3>
            <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
          </div>
          <ul className="text-white flex gap-x-3">
            <li>Vận động</li>
            <li>Chơi với Gia Đình</li>
            <li>Trao dồi kiến thức</li>
          </ul>
        </div>
        <div>
          <h3 className="text-[18px] font-bold text-[#EC9000] my-3">Thông tin thêm</h3>
          <ul className="flex gap-x-5 text-white text-2xl">
            <li>
              <a href=""><FaFacebook /></a>
            </li>
            <li>
              <a href=""><FaInstagram /></a>
            </li>
            <li>
              <a href=""><FaYoutube /></a>
            </li>
          </ul>
        </div>
      </div>
     <div className="col-span-8">
      <div className="bg-[#353A3D] p-5"></div>
       <div className="bg-white p-7 space-y-8">
        <Section title="Mục tiêu nghề nghiệp">
          <p className="text-gray-700 leading-relaxed">
            Tôi mong muốn phát triển sự nghiệp trong lĩnh vực Frontend, đặc biệt với <b>React.js</b>,
            để xây dựng các ứng dụng web hiện đại, mượt mà và tối ưu trải nghiệm người dùng.
            Trong bối cảnh thị trường công nghệ ngày càng phát triển, nhu cầu về các ứng dụng web chất lượng cao
            và tương thích đa nền tảng tăng mạnh, tôi hướng đến trở thành một Frontend Developer chuyên nghiệp,
            nắm vững React, Redux, Tailwind CSS, và các công nghệ liên quan.
            Tôi muốn góp phần tạo ra sản phẩm có giá trị thực tiễn, đồng thời không ngừng học hỏi,
            cập nhật các xu hướng mới, và gắn bó lâu dài với môi trường phát triển năng động.
          </p>
        </Section>
        <Section title="Học vấn">
          <EduItem
            school="Trường Đại học Khoa học - HUSC"
            time="07/2022 - Hiện tại"
            desc="Đang theo học ngành CNTT, định hướng Frontend và AI. Tham gia CLB lập trình, hackathon để rèn luyện kỹ năng teamwork và giải quyết vấn đề."
          />
          <EduItem
            school="Trường Trung học phổ thông Nguyễn Đình Chiểu"
            time="01/2019 - 01/2022"
            desc="Tham gia các cuộc thi Tin học, đạt thành tích học tập nổi bật, yêu thích công nghệ và sáng tạo giải pháp học tập."
          />
          <EduItem
            school="Trường Trung học Cơ Sở Phong Sơn"
            time="01/2015 - 01/2019"
            desc="Năng động trong hoạt động ngoại khóa, sớm yêu thích máy tính và hỗ trợ bạn bè trong học tập."
          />
          <EduItem
            school="Trường Tiểu Học Đông Nam Sơn"
            time="01/2010 - 01/2015"
            desc="Học sinh giỏi 5 năm liền, hình thành tư duy logic và tinh thần tự học."
          />
        </Section>

        {/* Hoạt động */}
        <Section title="Hoạt động">
          <EduItem
            school="Thực tập tại Công Ty Daca.vn"
            time="09/2024 - 03/2025"
            desc="Đảm nhận vị trí thiết kế giao diện bằng React.js + Tailwind CSS. 
            Tham gia tối ưu UI/UX, học kỹ năng teamwork, và triển khai ý tưởng giao diện hiện đại, trực quan."
          />
        </Section>

        <Section title="Kinh nghiệm làm việc">
          <EduItem
            school="Freelancer (React Developer)"
            time="2023 - nay"
            desc="Tham gia một số dự án nhỏ: website bán hàng, blog cá nhân. Triển khai từ thiết kế UI đến code thực tế bằng React.js, Tailwind CSS, kết nối Firebase."
          />
        </Section>
        <Section title="Dự án cá nhân">
          <EduItem
            school="Website quản lý công việc"
            time="2023"
            desc="Xây dựng ứng dụng quản lý task bằng React + Firebase. Cho phép theo dõi tiến độ, deadline, phân công nhóm."
          />
          <EduItem
            school="Web học gõ phím"
            time="2024"
            desc="Ứng dụng React + Node.js để luyện gõ phím nhanh. Có chức năng chấm điểm theo WPM và leaderboard."
          />
        </Section>

        <Section title="Mục tiêu phát triển bản thân">
          <p className="text-gray-700 leading-relaxed">
            Luôn duy trì thói quen học hỏi công nghệ mới (Next.js, TypeScript, AI ứng dụng trong Frontend).
            Mục tiêu trong 3 năm tới trở thành <b>Fullstack Developer</b>, am hiểu cả Backend (Node.js, Express)
            và sẵn sàng đảm nhận vai trò team leader.
          </p>
        </Section>
      </div>
     </div>
    </div>
  )
}


const Section = ({ title, children }) => (
  <div>
    <div className="flex items-center">
      <h3 className="text-lg font-bold text-[#EC9000] my-3">{title}</h3>
      <div className="border-b-2 border-[#EC9000] flex-1 mx-4"></div>
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const EduItem = ({ school, time, desc }) => (
  <div className="my-4">
    <div className="flex justify-between font-bold text-gray-800">
      <div>{school}</div>
      <div>{time}</div>
    </div>
    <p className="text-gray-600 mt- leading-relaxed">{desc}</p>
  </div>
);

export default CurriculumVitea;


