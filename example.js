{
   "hotelName" : "Grand Plaza",
   "laundryItems" : [
        {"item": "Shirt", "quantity": 5},
        {"item": "Pants", "quantity": 7},
        {"item": "Dress", "quantity": 10}
    ]
}
/*
1. Extract hotel name from json.
2. Get hotel id from hotel name.
3. Extra laundry items and their quantities from json.
4. Get laundry item ids from item names.
5. Calculate total cost based on hotel laundry rates.
6. Insert laundry bill into database and generate bill id.
7. Insert laundry bill items into database with bill id.
*/
const reqBody = req.body;
reqBody.laundryItems[0].item
reqBody.laundryItems[1].item