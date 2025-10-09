import pool from "../db.ts";
import { hotelLaundryRate } from "../types/hotelLaundryRate.ts";

export async function findLaundryRatesByHotelId(hotel_id: number) {
    const query = `SELECT    h.name AS hotel_name,  h.id AS hotel_id,  li.name AS item_name,  lir.price AS laundry_rate
    FROM hotellaundryrate lir
    JOIN hotel h ON lir.hotel_id = h.id
    JOIN laundryitem li ON lir.item_id = li.id
    WHERE lir.hotel_id = $1`;
    const result = await pool.query(query, [hotel_id]);
    return result.rows;
    }

export async function insertHotelLaundryRate(hotelLaundryRate: {hotel_id: number, item_id: number, price: number}) {
    const { hotel_id, item_id, price } = hotelLaundryRate;
    const result = await pool.query(
        "INSERT INTO hotellaundryrate (hotel_id, item_id, price) VALUES ($1, $2, $3) RETURNING *",
        [hotel_id, item_id, price]
        );
    return result.rows[0];
    }

export async function updateHotelLaundryRateById(id: number, hotelLaundryRate: Partial<hotelLaundryRate>){
    const { hotel_id, item_id, price } = hotelLaundryRate;
    const result = await pool.query(
        "UPDATE hotellaundryrate SET hotel_id = $1, item_id = $2, price = $3 WHERE id = $4 RETURNING *",
        [hotel_id, item_id, price, id]
        );
    return result.rows[0];
    }

export async function removeHotelLaundryRate(id: number) {
    await pool.query("DELETE FROM hotellaundryrate WHERE id = $1", [id]);       
}