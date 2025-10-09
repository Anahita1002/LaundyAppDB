import {Response, Request} from "express";
import *  as hotelLaundryRateService from "../services/hotelLaundryRateService.ts";
import * as hotelService from "../services/hotelService.ts";

export async function createHotelLaundryRate(req: Request, res: Response) {
    try{
        const newHotelLaundryRate = await hotelLaundryRateService.createHotelLaundryRate(req.body);
        res.status(201).json(newHotelLaundryRate);
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function getLaundryRatesWithHotel(req: Request, res: Response) {
    try{
        const id = parseInt(req.params.id as string, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid hotel ID" });
        }
        const hotelsWithRates = await hotelService.getLaundryRatesWithHotel(id);
        if (!hotelsWithRates || hotelsWithRates.length === 0) {
            return res.status(404).json({ error: "Laundry Item Rates are not present for this hotel" });
        }
        res.json(hotelsWithRates);  
    }   
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function updateHotelLaundryRate(req: Request, res: Response) {
    try{
        const id = parseInt(req.params.id as string, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid hotel laundry rate ID" });
        }
        const updatedHotelLaundryRate = await hotelLaundryRateService.updateHotelLaundryRate(id, req.body);
        if (!updatedHotelLaundryRate) {
            return res.status(404).json({ error: "Hotel Laundry Rate not found" });
        }
        res.json(updatedHotelLaundryRate);
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function deleteHotelLaundryRate(req: Request, res: Response) {
    try{
        const id = parseInt(req.params.id as string, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid hotel laundry rate ID" });
        }
        const deleted = await hotelLaundryRateService.deleteHotelLaundryRate(id);
        if (!deleted) {
            return res.status(404).json({ error: "Hotel Laundry Rate not found" });
        }
        res.json({ message: "Hotel Laundry Rate deleted successfully" });
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}
