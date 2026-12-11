import { prisma } from "@/lib/prisma";
import PostCard from "./post-card";
import { AddPostForm } from "./add-post-form";

export default async function PostsSection() {
  const posts = await prisma.posts.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []);

  return (
    <div >
      <div className="flex justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-playfair text-4xl text-white">Posts</h1>
          <p className="mt-2 text-sm text-white/60">{posts.length} posts</p>
        </div>
        <AddPostForm />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
