import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-session";
import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string }>
}

export async function GET(_request: Request, { params }: RouteContext) {
    const denied = await requireAdmin();
    if (denied) return denied;

    const { id } = await params;
    const post = await prisma.posts.findUnique({ where: { id } }).catch(() => null);
    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });
    return NextResponse.json(post);
   
}

export async function PATCH(request: Request, { params }: RouteContext) {
    const denied = await requireAdmin();
    if (denied) return denied;

    try {
        const { id } = await params;
        const { title, body } = await request.json();

        if (!title || !body) return NextResponse.json({ error: "Title and body are required" }, { status: 400 });

        const updatedPost = await prisma.posts.update({
            where: { id },
            data: { title, body, updatedAt: new Date() }

            
        })
        return NextResponse.json(updatedPost);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: RouteContext) {
    const denied = await requireAdmin();
    if (denied) return denied;

    try {
        const { id } = await params;
        await prisma.posts.delete({
            where: { id }
        })
        return NextResponse.json({ message: "Post deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
    }
}