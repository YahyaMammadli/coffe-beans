import { api } from "@/shared/api/api-instance";
import { Post } from "../types/posts.types";

const postsApi = {
    getAllPosts: async () => {
        try {
            const response = await api.get<Post[]>('/posts');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch posts', error);
            return [];
        }
    },

    getPostById: async (id: string) => {
        try {
            const response = await api.get<Post>(`/posts/${id}`);
            return response.data;
        } catch (error) {
            console.error('Failed to fetch post', error);
            return null;
        }
    },

    createPost: async (post: Pick<Post, "title" | "body">) => {
        try {
            const response = await api.post<Post>('/posts', post);
            return response.data;
        } catch (error) {
            console.error('Failed to create post', error);
            return null;
        }
    },

    updatePost: async (id: string, post: Pick<Post, "title" | "body">) => {
        try {
            const response = await api.patch<Post>(`/posts/${id}`, post);
            return response.data;
        } catch (error) {
            console.error('Failed to update post', error);
            return null;
        }
    },

    deletePost: async (id: string) => {
        try {
            const response = await api.delete<{ message: string }>(`/posts/${id}`);
            return response.data;
        } catch (error) {
            console.error('Failed to delete post', error);
            return null;
        }
    }
}

export default postsApi;