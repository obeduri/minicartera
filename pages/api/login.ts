import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateUser, generateToken } from "@/lib/auth";

type LoginResponse = {
    success: boolean;
    message: string;
    token?: string;
    user?: {
        username: string;
        name: string;
        role: string;
    };
};

/**
 * POST /api/login
 * Authenticate user and return JWT token
 */
export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<LoginResponse>
) {
    if (req.method !== "POST") {
        return res.status(405).json({ 
            success: false, 
            message: "Method not allowed" 
        });
    }

    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Username and password are required"
        });
    }

    // Authenticate user
    const user = authenticateUser(username, password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    // Generate JWT token
    const token = generateToken(user);

    return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
            username: user.username,
            name: user.name,
            role: user.role
        }
    });
}