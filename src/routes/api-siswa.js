import express from "express";
import SiswaController from "../controllers/Siswa-controller.js";

const siswaRouter = express.Router();

siswaRouter.get("/", SiswaController.getAllMurid)
siswaRouter.get("/:id", SiswaController.getMuridById)
siswaRouter.post("/", SiswaController.createMurid)
siswaRouter.put("/:id", SiswaController.updateMurid)
siswaRouter.delete("/:id", SiswaController.deleteMurid)


export {
    siswaRouter
};