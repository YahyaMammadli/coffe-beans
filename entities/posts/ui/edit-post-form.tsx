"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { editPostSchema, type EditPostSchema } from "../schema/posts.schema";
import postsApi from "../services/posts.services";
import { Post } from "../types/posts.types";
import { useDialog } from "@/shared/store/dialog.store";

export function EditPostForm({ postId }: { postId: string }) {
  const router = useRouter();
  const { open, setOpen } = useDialog(`edit-post-${postId}`);
  const [post, setPost] = useState<Post | null>(null);


  const { register, handleSubmit, reset, formState: { errors } } = useForm<EditPostSchema>({
    resolver: zodResolver(editPostSchema),
    defaultValues: {
      title: "",
      body: "",
    }
  });

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    const fetchPost = async () => {
      const fetchedPost = await postsApi.getPostById(postId);
      if (!fetchedPost || cancelled) return;
      setPost(fetchedPost);
      reset({ title: fetchedPost.title, body: fetchedPost.body });
    };
    fetchPost();

    return () => {
      cancelled = true;
    };
  }, [open, postId, reset]);

  const handleUpdatePost = async (data: EditPostSchema) => {
    const updated = await postsApi.updatePost(postId, data);
    if (!updated) return;
    setOpen(false);
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="primary" className="flex-1">Edit</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleUpdatePost)}>
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
            <DialogDescription>Update this post</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor={`title-${postId}`}>Title</Label>
              <Input {...register("title")} id={`title-${postId}`} required />
            </Field>
            {errors.title && <p className="text-red-500">{errors.title.message}</p>}
            <Field>
              <Label htmlFor={`body-${postId}`}>Body</Label>
              <Input {...register("body")} id={`body-${postId}`} required />
            </Field>
            {errors.body && <p className="text-red-500">{errors.body.message}</p>}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="primary" disabled={!post}>Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
