export class CreateSistemDto {
  purchases: {
    id: string | number;
    name: string;
    type: string;
    quantity: number;
    pricePerUnit: number;
  }[];
}
