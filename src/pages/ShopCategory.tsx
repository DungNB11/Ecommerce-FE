import all_product from "@/assets/Frontend_Assets/all_product";
import { Item } from "@/components/common/Item";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export const ShopCategory = ({
  category,
  banner,
}: {
  category: string;
  banner: string;
}) => {
  return (
    <section className=" max-w-7xl mx-auto">
      <img src={banner} alt={category} className="w-full h-full object-cover" />
      <div className="flex justify-between items-center my-4">
        <p className="text-sm text-gray-500">
          <span className="font-semibold">Showing 1-12</span> out of 36 products
        </p>
        <Button
          className="flex items-center gap-2 rounded-full"
          variant="outline"
        >
          Sort By <ChevronDown />
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {all_product.map((p) => {
          if (p.category === category) {
            return (
              <Item
                id={p.id}
                key={p.id}
                image={p.image}
                name={p.name}
                new_price={p.new_price}
                old_price={p.old_price}
              />
            );
          }
        })}
      </div>
      <div className="flex justify-center my-20 ">
        <Button className="rounded-full !px-6 !py-6 font-medium text-gray-400 bg-gray-200">
          Explore More
          <ChevronDown />
        </Button>
      </div>
    </section>
  );
};
