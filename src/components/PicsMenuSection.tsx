import FlowingMenu, { type FlowingMenuItem } from "@/components/ui/flowing-menu";
import oneImage from "../../one.png";
import twoImage from "../../two.png";
import threeImage from "../../three.png";
import fourImage from "../../four.png";

const picsImages = [oneImage, twoImage, threeImage, fourImage];

const picsItems: FlowingMenuItem[] = [
  {
    link: "#messages",
    text: "Pics",
    images: picsImages,
  },
];

export function PicsMenuSection() {
  return (
    <section className="border-y border-border bg-[#0B0B0C] px-4 py-8 md:px-6 md:py-12" aria-label="Photos">
      <div className="mx-auto w-full max-w-6xl">
        <div className="h-[260px] overflow-hidden rounded-3xl border border-border sm:h-[300px] md:h-[360px]">
          <FlowingMenu
            items={picsItems}
            speed={13}
            textColor="#EAEAEA"
            bgColor="#0B0B0C"
            marqueeBgColor="#EAEAEA"
            marqueeTextColor="#0B0B0C"
            borderColor="rgba(234, 234, 234, 0.25)"
          />
        </div>
      </div>
    </section>
  );
}
