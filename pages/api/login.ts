import type { NextApiRequest, NextApiResponse } from "next"

type LoginResponse = {
    success: boolean
    message: string
    user?: {
        username: string
        name: string
    }
}

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<LoginResponse>
) {
    if (req.method !== "POST") {
        return res.status(405).json({ success: false, message: "Method not allowed" })
    }

    const { username, password } = req.body

    // Hardcoded credentials: admin / 1234
    if (username === "admin" && password === "1234") {
        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                username: "admin",
                name: "Administrator"
            }
        })
    }

    return res.status(401).json({
        success: false,
        message: "Invalid credentials"
    })
}