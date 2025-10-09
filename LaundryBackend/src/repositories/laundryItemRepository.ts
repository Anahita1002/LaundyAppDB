import pool from "../db.ts";
import { LaundryItem } from "../types/laundryitem.ts";

export async function findAllLaundryItems() {
    const result = await pool.query("SELECT * FROM laundryitem ORDER BY NAME");
    return result.rows;
    }   

export async function findLaundryItemByName(name: string) {
    const result = await pool.query("SELECT * FROM laundryitem where name = $1", [name]);
    return result.rows[0];
    }

export async function findLaundryItemById(id: number) {
    const result = await pool.query("SELECT * FROM laundryitem where id = $1", [id]);
    return result.rows[0];
    }

/*export async function findLaundryItemsForHotel(hotel_id: number) {
    const result = await pool.query(`SELECT * FROM laundryitem WHERE hotel_id = $1`, [hotel_id]);
    return result.rows;
    }
*/
export async function insertLaundryItem(laundryItem: LaundryItem) {
    const { name, category, unit } = laundryItem;
    const result = await pool.query(
        "INSERT INTO laundryitem (name, category, unit) VALUES ($1, $2, $3) RETURNING *",
        [name, category, unit]
        );
    return result.rows[0];
    }    

export async function updateLaundryItemById(id: number, laundryItem: Partial<LaundryItem>) {
    const { name, category, unit } = laundryItem;
    const result = await pool.query(
        "UPDATE laundryitem SET category = $1, unit = $2, name = $4 WHERE id = $3 RETURNING *",
        [category, unit, id, name]
        );
    return result.rows[0];
    }

export async function removeLaundryItem(id: number) {
    await pool.query("DELETE FROM laundryitem WHERE id = $1", [id]);
    }       