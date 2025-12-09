
import {
    getAllSiswa,
    getSiswaById,
    createSiswa,
    updateSiswa,
    deleteSiswa
}
from '../services/Siswa-service.js';

import { validationSiswa } from '../validations/Siswa-validation.js';

// GET ALL
export const getAllMurid = async (req, res) => {
    try {
        const Siswa = await getAllSiswa();
        return res.json(Siswa);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// GET BY ID
export const getMuridById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const Siswa = await getSiswaById(id);

        if (!Siswa) return res.status(404).json({ message: 'Siswa tidak ditemukan!!' });
        return res.json(Siswa); // <<<<< perbaiki di sini
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// CREATE
export const createMurid = async (req, res) => {
    try {
        const errorValidate = validationSiswa(req.body);
        if (errorValidate) {
            return res.status(400).json({ message: errorValidate });
        }

        const { name_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa } = req.body;

        const Siswa = await createSiswa({

            name_siswa,
            alamat_siswa,
            tanggal_siswa: new Date(tanggal_siswa),
            jurusan_siswa

        });

        return res.status(201).json(Siswa);
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            message: error.message
        });
    }
};

// UPDATE
export const updateMurid = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa } = req.body;

        const Siswa = await updateSiswa(id, {

            name_siswa,
            alamat_siswa,
            tanggal_siswa: new Date(tanggal_siswa),
            jurusan_siswa

        });

        return res.json(Siswa);
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'siswa tidak ditemukan!!' });
        }
        return res.status(400).json({ message: error.message });
    }
};

//delete
export const deleteMurid = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await deleteSiswa(id);

        return res.json({ message: 'siswa telah di hapus' });
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'siswa tidak ditemukan!!' });
        }
        return res.status(500).json({ message: error.message });
    }
};


export default {
    getAllMurid,
    getMuridById,
    createMurid,
    updateMurid,
    deleteMurid
};