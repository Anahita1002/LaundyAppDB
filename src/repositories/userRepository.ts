import {User} from "../types/user.ts";
import pool from "../db.ts";

export async function insertUser(user: User) {
    const {name, email, phone, password_hash, role} = user;
    const result = pool.query(
        "INSERT INTO users (name, email, phone, password_hash, role) VALUES ($1, $2, $3, $4, $5) RETURNING *",
        [name, email, phone, password_hash, role]
        );
    return result.rows[0];
}

export async function findAllUsers() {
    const result = await pool.query("SELECT * FROM users ORDER BY name");
    return result.rows;
    }

export async function findUserById(id: number) {
    const result = await pool.query("SELECT * FROM users where id = $1", [id]);
    return result.rows[0];
    }

export async function updateUser(id: number, user: Partial<User>) {
    const {name, email, phone, password_hash, role} = user;
    const result = await pool.query(
        "UPDATE users SET name = $1, email = $2, phone = $3, password_hash = $4, role = $5 WHERE id = $6 RETURNING *",
        [name, email, phone, password_hash, role, id]
        );
    return result.rows[0];
    }

export async function removeUser(id: number) {
    await pool.query("DELETE FROM users WHERE id = $1", [id]);
    }   