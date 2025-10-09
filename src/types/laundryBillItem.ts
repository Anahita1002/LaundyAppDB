export interface LaundryBillItem {
    id? : number;
    bill_id: number;
    item_id: number;
    quantity: number;
    rate: number;
    total_amount: number;
}