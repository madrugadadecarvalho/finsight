// src/app/api/test-db/route.ts
import { connectDB } from "@/lib/db";

export async function GET() {
    try {
        await connectDB();

        return Response.json({
            success: true,
            message: "MongoDB conectado",
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}