import type { Metadata } from "next";
import HotelsContent from "../hotels-content";

export const metadata: Metadata = {
  title: "Đào tạo tiếng Anh cho nhân viên khách sạn tại Đà Nẵng | Speak Fluidly",
  description:
    "Đào tạo tiếng Anh giao tiếp tại chỗ cho nhân viên khách sạn và resort ở Đà Nẵng và Hội An, cùng giáo viên bản ngữ có chứng chỉ PGCE. Đăng ký buổi học thử miễn phí cho đội ngũ của bạn.",
  alternates: { canonical: "/hotels/vi", languages: { en: "/hotels", vi: "/hotels/vi" } },
  openGraph: {
    title: "Đào tạo tiếng Anh cho nhân viên khách sạn tại Đà Nẵng | Speak Fluidly",
    description: "Đào tạo tiếng Anh giao tiếp tại chỗ cho đội ngũ khách sạn và resort ở Đà Nẵng.",
    locale: "vi_VN",
  },
};

export default function HotelsPageVi() {
  return <HotelsContent lang="vi" />;
}
