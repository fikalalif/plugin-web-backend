import prisma from "../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { RegisterDto, LoginDto } from "./dto";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export const register = async (data: RegisterDto) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: (data.role as any) || "MEMBER",
        },
    });

    return { id: user.id, email: user.email, role: user.role };
};

export const login = async (data: LoginDto) => {
    const user = await prisma.user.findUnique({
        where: { email: data.email },
    });

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isValid = await bcrypt.compare(data.password, user.password);
    if (!isValid) {
        throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "1d" }
    );

    return { token, user: { id: user.id, email: user.email, role: user.role } };
};
