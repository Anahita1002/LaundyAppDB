import { Request, Response } from "express";
import * as hotelService from "../services/hotelService.ts";


export async function getAllHotels(req: Request, res: Response) {
  try {
    const hotels = await hotelService.getAllHotels();
    res.json(hotels);
  } catch (err) {
    console.error("❌ Controller error:", err);
    res.status(500).json({ error: err.detail });
  }
}

export async function getHotelsById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    const hotel = await hotelService.getHotelsById(id);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found" });
    }
  } catch (err) {
    console.error("❌ Controller error:", err);
    res.status(500).json({ error: err.detail });
  }
}

export async function createHotel(req: Request, res: Response) {
  try {
    const newHotel = await hotelService.createHotel(req.body);
    res.status(201).json(newHotel);
  } catch (err) {
    console.error("❌ Controller error:", err);
    const errorMessage = typeof err === "object" && err !== null && "detail" in err ? (err as any).detail : "Failed to create hotel";
    res.status(500).json({ error: errorMessage });
  }
}

 export async function deleteHotelById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid hotel ID" });
    }

    const deleted = await hotelService.deleteHotelById(id);
    if (!deleted) {
      return res.status(404).json({ error: "Hotel not found" });
    }

    res.json({ message: "Hotel deleted successfully" });
  } catch (err) {
    console.error("❌ Controller error:", err);
    res.status(500).json({ error: "Failed to delete hotel" });
  }
}

    export async function updateHotelById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return res.status(400).json({ error: "Invalid hotel ID" });
            }
            const hotelData = req.body;
            const updatedHotel = await hotelService.updateHotelById(id, hotelData);
            if (!updatedHotel) {
                return res.status(404).json({ error: "Hotel not found" });
            }
            res.json(updatedHotel);
        } catch (err) {
            console.error("❌ Controller error:", err);
            res.status(500).json({ error: "Failed to update hotel" });
        }
    }
