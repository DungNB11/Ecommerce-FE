import type { Product } from "@/assets/Frontend_Assets/all_product";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import { Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const ProductDetail = ({ product }: { product?: Product }) => {
  const { addToCart } = useCartStore();
  const [size, setSize] = useState<string>("");

  const handleAddToCart = () => {
    if (!product) return;
    if (!size) {
      toast.error("Please select a size");
      return;
    }
    addToCart({
      id: product.id.toString(),
      name: product.name,
      price: product.new_price,
      size: size,
      image: product.image,
    });
    toast.success("Product added to cart");
  };
  if (!product) return null;
  return (
    <section className="mx-auto w-full max-w-7xl py-8 md:py-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Thumbnails */}
        <div className="order-2 flex gap-3 md:order-1 md:col-span-2 md:flex-col">
          {[0, 1, 2, 3].map((i) => (
            <img
              key={i}
              src={product.image}
              alt={`${product.name} thumbnail ${i + 1}`}
              className="h-24 w-24 border object-cover transition-transform hover:scale-[1.02] md:h-28 md:w-28"
              draggable={false}
            />
          ))}
        </div>

        {/* Main image */}
        <div className="order-1 md:order-2 md:col-span-5">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Details */}
        <div className="order-3 flex flex-col gap-4 md:col-span-5">
          <div>
            <h1 className="text-2xl font-semibold leading-tight md:text-3xl">
              {product.name}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-1 text-yellow-500">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star />
              </span>
              <span>(122 reviews)</span>
            </div>
          </div>

          <div className="flex items-end gap-3">
            <p className="text-2xl font-bold text-red-600">
              ${product.new_price}
            </p>
            <p className="text-base text-neutral-500 line-through">
              ${product.old_price}
            </p>
          </div>

          <p className="text-sm text-neutral-700">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum
            doloremque alias consequatur laborum, modi nobis excepturi assumenda
            aliquid numquam, nesciunt error impedit sunt voluptas optio aut.
          </p>

          <div>
            <h3 className="mb-2 text-sm font-medium uppercase tracking-wide">
              Select Size
            </h3>
            <div className="flex flex-wrap gap-2">
              {["S", "M", "L", "XL"].map((s) => (
                <Button
                  key={s}
                  variant="outline"
                  className={`px-5 py-2 text-sm ${
                    size === s ? "bg-red-500 text-white" : ""
                  }`}
                  onClick={() => {
                    setSize(s);
                  }}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              className="h-12 flex-1 bg-red-500 text-white hover:bg-red-600"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
            <Button variant="outline" className="h-12 px-6">
              Buy Now
            </Button>
          </div>

          <div className="space-y-1 text-sm text-neutral-700">
            <p>
              <span className="font-medium">Category:</span> {product.category}
            </p>
            <p>
              <span className="font-medium">Tags:</span> Modern, Latest,
              Trending
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
