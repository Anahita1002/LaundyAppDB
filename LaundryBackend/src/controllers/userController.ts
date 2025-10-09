import * as userServices from "../services/userService.ts";
import { Request, Response } from "express";

export async function getAllUsers(req: Request, res: Response){
    try{
        const allUsers = await userServices.getAllUsers();
        res.status(200).json(allUsers);
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: err.detail });
    }
}

export async function getUserById(req: Request, res: Response){
    try{
        const userById = await userServices.getUserById(parseInt(req.params.id,10));
        if(!userById){
            return res.status(404).json({ error: "User not found by ID" });
        }
        res.json(userById);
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

export async function createUser(req: Request, res: Response){
    try{
        const newUser = await userServices.createUser(req.body);
        res.status(201).json(newUser);
    }
    catch(err){
        console.log("❌ Controller error:", err);
        res.status(500).json({error : err.detail});
    }
}

export async function deleteUser(req: Request, res: Response){
    try{
        const id = parseInt(req.params.id,10);
        if(isNaN(id)){
            return res.status(400).json({error : "Invalid user ID"});
        }
        const deleted = await userServices.deleteUser
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: "Failed to delete user" });   
    }
}

export async function updateUser(req: Request, res: Response)
{
    try{
        const id = parseInt(req.params.id,10);
        if(isNaN(id)){
            return res.status(400).json({error : "Invalid user ID"});
        }
        const updatedUser = await userServices.updateUser(id, req.body);
        if(!updatedUser){
            return res.status(404).json({error : "User not found"});
        }
        res.json(updatedUser);  
    }
    catch(err){
        console.error("❌ Controller error:", err);
        res.status(500).json({ error: "Failed to update user" });   
    }
}