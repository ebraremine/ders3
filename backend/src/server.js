import dotenv from "dotenv";
dotenv.config();

// JWT_SECRET kontrolü - Eksikse sunucuyu durdur!
if (!process.env.JWT_SECRET) {
  console.error("FATAL ERROR: JWT_SECRET environment variable is not defined.");
  process.exit(1);
}

import { connectDatabase } from "./config/database.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

async function start() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();