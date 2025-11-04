import express from "express";
import cors from "cors";
import path from 'path';
import dotenv from "dotenv";
import searchRoutes from "./routes/searchRoutes.js";
import { fileURLToPath } from 'url'; 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Fix for __dirname and __filename in ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/api/search", searchRoutes);


//app.use(express.static(path.join(__dirname, 'public')));
// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, '../frontend')));

// Example route (optional)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
