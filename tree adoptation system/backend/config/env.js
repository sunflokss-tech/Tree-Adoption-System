// Loads the .env file. This file is imported FIRST in server.js (before
// any route/controller files) so that process.env values like
// RAZORPAY_KEY_ID exist before anything else tries to read them.
import dotenv from "dotenv";
dotenv.config();
