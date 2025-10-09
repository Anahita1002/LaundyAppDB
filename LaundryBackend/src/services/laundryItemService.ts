import * as LaundryItemRepo from "../repositories/laundryItemRepository.ts";
import { LaundryItem } from "../types/laundryitem.ts";

export async function getAllLaundryItems() {
    return LaundryItemRepo.findAllLaundryItems();
    }
    
export async function getLaundryItemByName(item_name: string) {
    return LaundryItemRepo.findLaundryItemByName(item_name);
    }

export async function getLaundryItemById(item_id: number) {
    return LaundryItemRepo.findLaundryItemById(item_id);
    }

/*export async function getLaundryItemsForHotel(hotel_id: number) {
    return LaundryItemRepo.findLaundryItemsForHotel(hotel_id);
    }
*/
export async function createLaundryItem(item_data: LaundryItem) {
    return LaundryItemRepo.insertLaundryItem(item_data);
    }

export async function updateLaundryItem(item_id: number, item_data: Partial<LaundryItem>) {
    return LaundryItemRepo.updateLaundryItemById(item_id, item_data);
    }

export async function deleteLaundryItem(item_id: number) {
    const laundryItem = await LaundryItemRepo.findLaundryItemById(item_id);
    if (!laundryItem) {
        return null;
        }
    await LaundryItemRepo.removeLaundryItem(item_id);
    return laundryItem; 
    }