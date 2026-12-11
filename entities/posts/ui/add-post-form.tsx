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
import { useForm } from "react-hook-form";
import { createPostSchema, type CreatePostSchema } from "../schema/posts.schema";
import postsApi from "../services/posts.services";
import { useDialog } from "@/shared/store/dialog.store";

export function AddPostForm() {
  const router = useRouter();
  const { open, setOpen } = useDialog("add-post");

  const { register, handleSubmit, formState: { errors } } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      body: "",
    }
  });

  const handleCreatePost = async (data: CreatePostSchema) => {
    try {
      const { title, body } = data;
      const created = await postsApi.createPost({ title, body });
      if (!created) return;
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    }


  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="primary">Add Post</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleCreatePost)}>
          <DialogHeader>
            <DialogTitle>Add Post</DialogTitle>
            <DialogDescription>Add a new post to the database</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input {...register("title")} id="title" name="title" required />
            </Field>
            {errors.title && <p className="text-red-500">{errors.title.message}</p>}
            <Field>
              <Label htmlFor="body">Body</Label>
              <Input {...register("body")} id="body" name="body" required />
            </Field>
            {errors.body && <p className="text-red-500">{errors.body.message}</p>}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="primary">Add Post</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
