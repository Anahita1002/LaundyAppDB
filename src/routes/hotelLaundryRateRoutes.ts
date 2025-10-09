import {Router} from "express";
import * as hotelLaundryRateController from "../controllers/hotelLaundryRateController.ts";

const router = Router();

router.post("/", hotelLaundryRateController.createHotelLaundryRate);          //create a new hotel laundry rate
router.put("/:id", hotelLaundryRateController.updateHotelLaundryRate);        //update hotel laundry rate by id
router.delete("/:id", hotelLaundryRateController.deleteHotelLaundryRate);     //delete hotel laundry rate by id

export default router;