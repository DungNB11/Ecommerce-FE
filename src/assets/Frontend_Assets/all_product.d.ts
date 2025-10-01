export interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  new_price: number;
  old_price: number;
}

declare const all_product: Product[];
export default all_product;
