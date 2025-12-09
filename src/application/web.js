import express from "express";
import cors from "cors";
import { siswaRouter } from "../routes/api-siswa.js";

export const web = express();

// CORS
web.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware untuk JSON
web.use(express.json());

// Router pesan
web.use("/api/siswa", siswaRouter);

