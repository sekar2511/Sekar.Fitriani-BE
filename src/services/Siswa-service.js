import {prisma} from '../application/database.js';

export const getAllSiswa = async () => {
    return await prisma.siswa.findMany();
};

export const getSiswaById = async (id) => {
    return await prisma.siswa.findUnique({
        where: {  kode: Number(id) }
    });
};

export const createSiswa = async (data) => {
    const tglLahir= new Date (data.tanggal_siswa)
    return await prisma.siswa.create({
        data
    });
};

export const updateSiswa = async (id, data) => {
    return await prisma.siswa.update({
        where: { kode: Number(id) },
        data
    });
};

export const deleteSiswa = async (id) => {
    return await prisma.siswa.delete({
        where: { kode: Number(id) }
    });
};