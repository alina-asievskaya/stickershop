export interface Product {
    id: number;
    name: string;
    price: number;
    discount?: number;
    image: string;
    description?: string;
    category: string;
  }
  
  export interface CartItem extends Product {
    quantity: number;
  }
  
  export type FilterOption = {
    id: string;
    label: string;
    value: string;
  };