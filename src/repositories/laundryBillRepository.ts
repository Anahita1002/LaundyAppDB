import pool from "../db.ts";
import {LaundryBill} from "../types/laundryBill.ts";

export async function findAllLaundryBills() {
    const result = await pool.query("SELECT * FROM laundrybill");
    return result.rows;
}

export async function findLaundryBillById(id: number) {
    const result = await pool.query("SELECT * FROM laundrybill WHERE id = $1", [id]);
    return result.rows[0];
}   

export async function insertLaundryBill(laundryBill: LaundryBill) {
    const { hotel_id, created_by, bill_date, total_amount, status } = laundryBill;
    const result = await pool.query(
        "INSERT INTO laundrybill (hotel_id, created_by, bill_date, total_amount, status) VALUES ($1, $2, $3, $4, $5) RETURNING *",
        [hotel_id, created_by, bill_date, total_amount, status]
    );
    return result.rows[0];
}

export async function updateLaundryBillById(id: number, laundryBill: Partial<LaundryBill>) {
    const { hotel_id, created_by, bill_date, total_amount, status } = laundryBill;
    const result = await pool.query(
        "UPDATE laundrybill SET hotel_id = $1, created_by = $2, bill_date = $3, total_amount = $4, status = $5 WHERE id = $6 RETURNING *",
        [hotel_id, created_by, bill_date, total_amount, status, id]
    );
    return result.rows[0];
}

export async function removeLaundryBill(id: number) {
    await pool.query("DELETE FROM laundrybill WHERE id = $1", [id]);
}