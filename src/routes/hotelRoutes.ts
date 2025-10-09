import { Router } from "express";
import * as hotelController from "../controllers/hotelController.ts";
import * as laundryItemController from "../controllers/laundryItemController.ts";
import * as hotelLaundryRateController from "../controllers/hotelLaundryRateController.ts";

const router = Router();

// Hotel routes
router.post("/", hotelController.createHotel);                                 //create a new hotel
router.get("/", hotelController.getAllHotels);                                 //get all hotels
router.get("/:id", hotelController.getHotelsById);                             //get hotel by id
router.delete("/:id", hotelController.deleteHotelById);                            //delete hotel by id
router.put("/:id", hotelController.updateHotelById);                               //update hotel by id

// Nested routes with id of a hotel. 
router.get("/:id/laundry-item-rates", hotelLaundryRateController.getLaundryRatesWithHotel);  //get hotels with their laundry item rates


export default router;

//GET /hotels/:hotelId/users
//GET /hotels/:hotelId/laundry-bills
//GET /hotels/:hotelId/laundry-item-rates
//POST /hotels/:hotelId/users       → create a user for a hotel
//GET  /hotels/:hotelId/users       → list users of a hotel
