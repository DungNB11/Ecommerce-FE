import { Item } from "@/components/common/Item";
import new_collections from "@/assets/Frontend_Assets/new_collections";

interface Product {
  id: number;
  name: string;
  image: string;
  new_price: number;
  old_price: number;
}

export const NewCollection = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 lg:px-10">
      <h2 className="text-xl text-center font-semibold tracking-tight md:text-3xl">
        NEW COLLECTIONS
      </h2>
      <hr className="mt-3 mx-auto w-1/8 border-b-2 border-black" />

      <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {new_collections.map((p: Product) => (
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
