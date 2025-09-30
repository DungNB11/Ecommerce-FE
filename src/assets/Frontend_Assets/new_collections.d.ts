interface Product {
  id: number;
  name: string;
  image: string;
  new_price: number;
  old_price: number;
}

declare const new_collections: Product[];
export default new_collections;
