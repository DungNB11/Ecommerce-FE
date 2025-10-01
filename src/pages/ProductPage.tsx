import { useParams } from "react-router-dom";
import all_product, {
  type Product,
} from "@/assets/Frontend_Assets/all_product";
import { ProductBreadcrumb } from "@/components/product/ProductBreadcrumb";
import { useEffect, useState } from "react";
import { ProductDetail } from "@/components/product/ProductDetail";
import { DescriptionBox } from "@/components/product/DescriptionBox";
import { RelatedProduct } from "@/components/product/RelatedProduct";

export const ProductPage = () => {
  const params = useParams<{ id: string }>();
  const id = Number(params.id) || 0;
  const [product, setProduct] = useState<Product | undefined>(undefined);
  useEffect(() => {
    const product = all_product.find((p) => p.id === id);
    setProduct(product || undefined);
  }, [id]);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-6 md:px-8 lg:px-10">
      <ProductBreadcrumb
        category={product?.category || ""}
        name={product?.name || ""}
      />
      <ProductDetail product={product} />
      <DescriptionBox />
      <RelatedProduct />
    </div>
  );
};
