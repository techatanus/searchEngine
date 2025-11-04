import express from "express";
import { searchPeople, crawlAndSave } from "../controllers/searchController.js";
const router = express.Router();

router.get("/", searchPeople);
router.post("/crawl", crawlAndSave);

export default router;
