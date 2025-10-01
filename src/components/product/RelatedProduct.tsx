import data_product from "@/assets/Frontend_Assets/data";
import { Item } from "@/components/common/Item";
export const RelatedProduct = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 lg:px-10">
      <h2 className="text-xl text-center font-semibold tracking-tight md:text-3xl">
        RELATED PRODUCTS
      </h2>
      <hr className="mt-3 mx-auto w-1/8 border-b-2 border-black" />

      <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {data_product.map((p) => (
          <Item
            key={p.id}
            id={p.id}
            image={p.image}
            name={p.name}
            new_price={p.new_price}
            old_price={p.old_price}
          />
        ))}
      </div>
    </section>
  );
};
