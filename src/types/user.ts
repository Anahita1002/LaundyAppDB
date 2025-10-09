export interface User {
  id?: number;
  hotel_id?: number;
  name: string;
  email?: string;
  phone: string;
  password_hash: string;
  role: 'admin' | 'staff';
}   