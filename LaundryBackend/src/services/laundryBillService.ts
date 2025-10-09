import {LaundryBill} from "../types/laundryBill.ts";
import * as laundryBillRepo from "../repositories/laundryBillRepository.ts";

export async function getAllLaundryBills(): Promise<LaundryBill[]> {
    return laundryBillRepo.findAllLaundryBills();
}

export async function getLaundryBillById(bill_id: number): Promise<LaundryBill | null> {
    return laundryBillRepo.findLaundryBillById(bill_id);
}

export async function createLaundryBill(bill_data: LaundryBill): Promise<LaundryBill> {
    return laundryBillRepo.insertLaundryBill(bill_data);
}

export async function updateLaundryBillById(bill_id: number, bill_data: Partial<LaundryBill>): Promise<LaundryBill | null> {
    const bill = await laundryBillRepo.findLaundryBillById(bill_id);
    if (!bill) {
        return null;
    }
    const updatedBill = { ...bill, ...bill_data };
    await laundryBillRepo.updateLaundryBillById(bill_id, updatedBill);
    return updatedBill;
}

export async function deleteLaundryBillById(bill_id: number): Promise<boolean> {
    const bill = await laundryBillRepo.findLaundryBillById(bill_id);
    if (!bill) {
        return false;
    }
    await laundryBillRepo.removeLaundryBill(bill_id);
    return true;
}