import * as hotelRepo from "../repositories/hotelRepository.ts";
import * as hotelLaundryRateServices from "./hotelLaundryRateService.ts";
import { Hotel } from "../types/hotel.ts";

export async function getAllHotels() {
  return hotelRepo.findAllHotels();
}

export async function getHotelsById(hotel_id: number) {
  return hotelRepo.findHotelById(hotel_id);
}

export async function getLaundryRatesWithHotel(hotel_id: number) {
    return hotelLaundryRateServices.getLaundryRatesWithHotel(hotel_id);
}

export async function createHotel(hotel_data: Hotel) {
  return hotelRepo.insertHotel(hotel_data);
}

export async function updateHotelById(hotel_id: number, hotel_data: Partial<Hotel>) {
  const hotel = await hotelRepo.findHotelById(hotel_id);
  if (!hotel) {
    return null;
  }
  const updatedHotel = { ...hotel, ...hotel_data };
  await hotelRepo.updateHotel(hotel_id, updatedHotel);
  return updatedHotel;
}   

export async function deleteHotelById(hotel_id: number) {
  const hotel = await hotelRepo.findHotelById(hotel_id);
  if (!hotel) {
    return null;
  }
  await hotelRepo.removeHotel(hotel_id);
  return hotel;
}   

