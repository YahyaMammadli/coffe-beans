import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-session";
import { NextResponse } from "next/server";

export async function GET() {
    const denied = await requireAdmin();
    if (denied) return denied;

   try {
    const posts = await prisma.posts.findMany({
        orderBy: { createdAt: "desc" }
    })
    return NextResponse.json(posts, { status: 200 });
   } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
   }
}

export async function POST(request: Request) {
    const denied = await requireAdmin();
    if (denied) return denied;

    try {
        const {title, body}= await request.json();
        if (!title || !body) return NextResponse.json({ error: "Title and body are required" }, { status: 400 });

        const newPost = await prisma.posts.create({
            data: {
                title,
                body,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        })
        return NextResponse.json(newPost, { status: 201 });
        
    } catch (error) {
        return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
    }
}

