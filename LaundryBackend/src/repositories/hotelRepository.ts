import pool from "../db.ts";
import { Hotel } from "../types/hotel.ts";

export async function insertHotel(hotel: Hotel) {
  const { name, address, contact_person} = hotel;
  const result = await pool.query(
    "INSERT INTO hotel (name, address, contact_person) VALUES ($1, $2, $3) RETURNING *", 
    [name, address, contact_person]
  );
  return result.rows[0];
}

export async function findAllHotels() {
  const result = await pool.query("SELECT * FROM hotel ORDER BY id DESC");
  return result.rows;
}

export async function findHotelById(id: number) {
  const result = await pool.query("SELECT * FROM hotel WHERE id = $1", [id]);
  return result.rows[0];
}

export async function removeHotel(id: number) {
  await pool.query("DELETE FROM hotel WHERE id = $1", [id]);
}

export async function updateHotel(id: number, hotel: Partial<Hotel>) {
  const { name, address, contact_person } = hotel;
  const result = await pool.query(
    "UPDATE hotel SET name = $1, address = $2, contact_person = $3 WHERE id = $4 RETURNING *",
    [name, address, contact_person, id]
  );
  return result.rows[0];
}   
