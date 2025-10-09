import * as hotelLaundryRateRepo from "../repositories/hotelLaundryRateRepository.ts";

export async function getLaundryRatesWithHotel(hotel_id: number) {
    return hotelLaundryRateRepo.findLaundryRatesByHotelId(hotel_id);
}

export async function createHotelLaundryRate(data: {hotel_id: number, item_id: number, price: number}) {
    return hotelLaundryRateRepo.insertHotelLaundryRate(data);
}

export async function updateHotelLaundryRate(id: number, data: Partial<{hotel_id: number, item_id: number, price: number}>) {
    return hotelLaundryRateRepo.updateHotelLaundryRateById(id, data);
}

export async function deleteHotelLaundryRate(id: number) {
    const hotelLaundryRate = hotelLaundryRateRepo.findLaundryRatesByHotelId(id);
    if(!hotelLaundryRate){
        return null;
        }
    await hotelLaundryRateRepo.removeHotelLaundryRate(id);
    return hotelLaundryRate;
}   