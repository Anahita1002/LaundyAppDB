export interface LaundryBill{
    id?: number;
    hotel_id: number;
    created_by: number;
    bill_date?: string;
    total_amount?: number;
    status?: string;
}