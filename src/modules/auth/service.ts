import prisma from "../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { RegisterDto, LoginDto } from "./dto";
import { supabase } from "../../lib/supabase";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export const register = async (data: RegisterDto) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: (data.role as any) || "MEMBER",
            provider: "credentials",
            avatar: null, // 🔹 default null
        },
    });

    return {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        avatar: user.avatar, // 🔹 tambahin
    };
};

export const login = async (data: LoginDto) => {
    console.log("🔍 Login attempt:", data);

    try {
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        console.log("🔍 User found:", user);

        if (!user) {
            throw new Error("User not found");
        }

        const isValid = await bcrypt.compare(data.password, user.password || "");
        console.log("🔍 Password valid:", isValid);

        if (!isValid) {
            throw new Error("Invalid credentials");
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                name: user.name,
                avatar: user.avatar,
            },
        };
    } catch (err) {
        console.error("🔥 Login error:", err);
        throw err;
    }
};




// googleLogin udah oke karena return { token, user } langsung dari DB


// 🔹 Google Login Service
export const googleLogin = async (accessToken: string) => {
    const { data, error } = await supabase.auth.getUser(accessToken);
    if (error || !data?.user) {
        throw new Error("Invalid Google access token");
    }

    const googleUser = data.user;
    const providerId = googleUser.id; // sub dari Google
    const email = googleUser.email;
    const name = googleUser.user_metadata?.full_name || "No Name";
    const avatar = googleUser.user_metadata?.avatar_url || null;

    // Cari user berdasarkan email (kalau ada), kalau tidak pakai providerId
    let user = null;
    if (email) {
        user = await prisma.user.findUnique({ where: { email } });
    }
    if (!user) {
        user = await prisma.user.findUnique({
            where: { provider_providerId: { provider: "google", providerId } },
        });
    }

    // Kalau belum ada → bikin user baru
    if (!user) {
        user = await prisma.user.create({
            data: {
                email,
                name,
                avatar,
                provider: "google",
                providerId,
                role: "MEMBER",
            },
        });
    }

    // Generate JWT internal
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
    );

    return { token, user };
};
