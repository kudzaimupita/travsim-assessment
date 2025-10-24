export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartLine extends CartItem {
  title: string;
  author: string;
  coverImage: string;
  unitPrice: number;
  unitPriceAfterDiscount: number;
  lineTotal: number;
  savings: number;
  lineSavings: number;
}
