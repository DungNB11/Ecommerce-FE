declare module "@/assets/Frontend_Assets/data" {
  export interface ProductDataItem {
    id: number;
    name: string;
    image: string;
    new_price: number;
    old_price: number;
  }

  const data_product: ProductDataItem[];
  export default data_product;
}
