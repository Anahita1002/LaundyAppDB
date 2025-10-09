import pool from "../db.ts";
import { LaundryBillItem } from "../types/laundryBillItem.ts";

export async function findAllLaundryBillItems() {
    const result = await pool.query("SELECT * FROM laundrybillitem");
    return result.rows;
}

export async function findLaundryBillItemByBillId(billId: number) {
    const result = await pool.query("SELECT * FROM laundrybillitem WHERE bill_id = $1", [billId]);
    return result.rows[0];
}

export async function insertLaundryBillItem(laundryBillItem: LaundryBillItem) {
    const { bill_id, item_id, quantity, rate, total_amount } = laundryBillItem;
    const result = await pool.query(
        "INSERT INTO laundrybillitem (bill_id, item_id, quantity, rate, total_amount) VALUES ($1, $2, $3, $4, $5) RETURNING *",
        [bill_id, item_id, quantity, rate, total_amount]
    );
    return result.rows[0];
}

export async function updateLaundryBillItemById(id: number, laundryBillItem: Partial<LaundryBillItem>) {
    const { bill_id, item_id, quantity, rate, total_amount } = laundryBillItem;
    const result = await pool.query(
        "UPDATE laundrybillitem SET bill_id = $1, item_id = $2, quantity = $3, rate = $4, total_amount = $5 WHERE id = $6 RETURNING *",
        [bill_id, item_id, quantity, rate, total_amount, id]
    );
    return result.rows[0];
}

export async function removeLaundryBillItem(id: number) {
    await pool.query("DELETE FROM laundrybillitem WHERE id = $1", [id]);
}