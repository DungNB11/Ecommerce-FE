import { Button } from "@/components/ui/button";
import offer_image from "@/assets/Frontend_Assets/exclusive_image.png";

export const Offer = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 lg:px-10">
      <div className="grid grid-cols-1 items-center gap-10 bg-gradient-to-b from-pink-100/70 to-white px-6 py-10 md:grid-cols-2 md:gap-6 md:px-20 md:py-12">
        <div className="flex flex-col items-start gap-4 md:gap-6">
          <h1 className="text-4xl font-[600] leading-tight tracking-tight md:text-5xl">
            Exclusive
          </h1>
          <h1 className="text-4xl font-[600] leading-tight tracking-tight md:text-5xl">
            Offers For You
          </h1>
          <p className="text-xs font-[600] tracking-widest text-gray-600 md:text-sm">
            ONLY ON BEST SELLERS PRODUCTS
          </p>
          <Button className="bg-red-500 text-white transition-transform duration-200 ease-out hover:scale-[1.03] hover:bg-red-600 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white md:h-12 md:px-8 md:text-lg rounded-full !px-12 text-base">
            Check Now
          </Button>
        </div>
        <div className="flex justify-end-safe">
          <img
            src={offer_image}
            alt="Exclusive offer collage"
            className="max-w-full select-none pointer-events-none"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
};
