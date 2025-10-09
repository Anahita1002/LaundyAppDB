import { Response, Request } from "express";
import * as laundryItemServices from "../services/laundryItemService.ts";
import { error } from "console";

export async function getAllLaundryItems(req: Request, res: Response) {
    try{
        const laundryItems = await laundryItemServices.getAllLaundryItems();
        res.json(laundryItems);
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function getLaundryItemByParam(req: Request, res: Response) {
    try{
        const param = req.params.param;
        // check if param is a number
        if (!isNaN(Number(param))) {
            const id = parseInt(param, 10);
            const laundryItem = await laundryItemServices.getLaundryItemById(id);
            if (!laundryItem) {
                return res.status(404).json({ error: "Laundry Item not found by ID" });
            }
            return res.json(laundryItem);
        }

        // else, treat as name
        const laundryItem = await laundryItemServices.getLaundryItemByName(param);
        if (!laundryItem) {
            return res.status(404).json({ error: "Laundry Item not found by Name" });
        }
        return res.json(laundryItem);

    } 
    catch(err){
        console.error("❌ Controller error:", err);
        if (err instanceof Error && err.message === "Invalid user ID") {
            res.status(400).json({ error: err.message });
        } else {
            res.status(500).json({ error: err.detail });
        }
    }
}



export async function createLaundryItem(req: Request, res: Response) {
    try{
        const newLaundryItem = await laundryItemServices.createLaundryItem(req.body);
        res.status(201).json(newLaundryItem);       
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function updateLaundryItem(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid laundry item ID" });
        }

        const updatedLaundryItem = await laundryItemServices.updateLaundryItem(id, req.body);
        if (!updatedLaundryItem) {
            return res.status(404).json({ error: "Laundry item not found" });
        }

        res.json(updatedLaundryItem);
    } catch (err) {
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: "Failed to update laundry item" });
    }
}

export async function deleteLaundryItem(req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id, 10);
        if(isNaN(id)){
            return res.status(400).json({error: "Invalid laundry Item id"});
        }

        const deleted = await laundryItemServices.deleteLaundryItem(id);
        if (!deleted) {
            return res.status(400).json({error: "Laundry item not found"});     
        }
        res.json({message: "Laundry item deleted successfully"});
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: "Failed to delete laundry item" });
    }
}