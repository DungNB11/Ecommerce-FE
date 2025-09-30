import { Hero } from "@/components/shop/Hero";
import { Popular } from "@/components/shop/Popular";
import { Offer } from "@/components/shop/Offer";
import { NewCollection } from "@/components/shop/NewCollection";
import { NewsLetter } from "@/components/shop/NewsLetter";

export const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Offer />
      <NewCollection />
      <NewsLetter />
    </div>
  );
};
