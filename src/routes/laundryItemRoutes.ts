import { Router } from "express";
import * as laundryItemController from "../controllers/laundryItemController.ts";

const router = Router();

router.post("/", laundryItemController.createLaundryItem);             //create a new laundry item
router.get("/", laundryItemController.getAllLaundryItems);             //get all laundry items
router.get("/:param", laundryItemController.getLaundryItemByParam);    //get laundry item by id or name
router.delete("/:id", laundryItemController.deleteLaundryItem);        //delete laundry item by id
router.put("/:id", laundryItemController.updateLaundryItem);           //update laundry item by id

export default router;