import express from "express";
import { protect } from "../middleware/authMiddleware.js"; // protect – middleware that likely checks if a user is authenticated (JWT or session-based).
import { registerHotel } from "../controllers/hotelController.js";
const hotelRouter = express.Router();

hotelRouter.post('/', protect, registerHotel);

export default hotelRouter;