import { Router } from "express";
import * as userController from "../controllers/userController.ts";

const router = Router();

router.post("/", userController.createUser);             //create a new user
router.get("/", userController.getAllUsers);             //get all users
router.get("/:id", userController.getUserById);          //get user by id
router.delete("/:id", userController.deleteUser);        //delete user by id
router.put("/:id", userController.updateUser);           //update user by id

export default router;