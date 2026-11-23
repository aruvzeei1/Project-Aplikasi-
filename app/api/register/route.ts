import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const POST = async (req: Request) => {
    try {
        const { nama, nrp, email, password } = await req.json();

        if (!nama || !nrp || !email || !password) {
            return NextResponse.json(
                { message: "Semua kolom wajib diisi" },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findFirst({
            where: { OR: [{ nrp }, { email }] },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "NRP atau email sudah terdaftar!" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.create({
            data: {
                nama,
                nrp,
                email,
                password: hashedPassword,
            },
        });

        return NextResponse.json(
            { message: "Registrasi berhasil" },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Terjadi kesalahan server" },
            { status: 500 }
        );
    }
}