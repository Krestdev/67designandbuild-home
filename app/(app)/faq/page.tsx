import { Faq } from "@/components/Faq";
import { CtaBanner } from "@/components/CtaBanner";
import { PageLoader } from "@/components/PageLoader";

export default function FaqPage() {
  return (
    <div className="pt-20 bg-[#FAF6EF]">
      <Faq fallback={<PageLoader />} />
      <CtaBanner />
    </div>
  );
}
