import express from "express";
import hotelRoutes from "./routes/hotelRoutes.ts";
import laundryItemRoutes from "./routes/laundryItemRoutes.ts";
import hotelLaundryRateRoutes from "./routes/hotelLaundryRateRoutes.ts";
import userRoutes from "./routes/userRoutes.ts";
import laundryBillItemRoutes from "./routes/laundryBillItemRoutes.ts";
import laundryBillRoutes from "./routes/laundryBillRoutes.ts";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Register routes
app.use("/hotels", hotelRoutes);
app.use("/laundry-items",laundryItemRoutes);
app.use("/laundry-item-rates", hotelLaundryRateRoutes);
app.use("/users", userRoutes); 
//app.use("/laundrybills", laundryBillRoutes);
//app.use("/laundrybillitems", laundryBillItemRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Laundry Backend is running!");
});
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
