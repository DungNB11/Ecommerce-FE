import { Button } from "@/components/ui/button";
import hand_icon from "@/assets/Frontend_Assets/hand_icon.png";
import arrow_icon from "@/assets/Frontend_Assets/arrow.png";
import hero_image from "@/assets/Frontend_Assets/hero_image.png";

export const Hero = () => {
  return (
    <section className="w-full bg-gradient-to-b from-pink-100/70 to-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-6 md:px-8 md:py-20 lg:px-10">
        <div className="flex flex-col items-start gap-6">
          <p className="text-xs font-semibold  text-neutral-600 md:text-lg">
            NEW ARRIVALS ONLY
          </p>

          <div className="flex items-center gap-3">
            <p className="text-5xl font-bold leading-none tracking-tight md:text-6xl lg:text-7xl">
              new
            </p>
            <img
              src={hand_icon}
              alt="waving hand"
              className="h-10 w-10 select-none md:h-20 md:w-20"
            />
          </div>

          <p className="text-5xl font-bold leading-none tracking-tight md:text-6xl lg:text-7xl">
            collections
          </p>
          <p className="text-5xl font-bold leading-none tracking-tight md:text-6xl lg:text-7xl">
            for everyone
          </p>

          <Button className="mt-4 h-12 rounded-full px-6 text-base md:h-14 md:px-8 md:text-lg bg-red-500 text-white hover:bg-red-700 hover:shadow-lg">
            <span>Latest Collection</span>
            <img
              src={arrow_icon}
              alt="arrow"
              className="h-4 w-4 md:h-5 md:w-5"
            />
          </Button>
        </div>

        <div className="flex w-full items-center justify-center">
          <img
            src={hero_image}
            alt="featured look"
            className="max-h-[520px] w-auto select-none object-contain drop-shadow-xl md:max-h-[640px]"
          />
        </div>
      </div>
    </section>
  );
};
