import { randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

type StoredUser = {
    id: string;
    name: string;
    email: string;
    salt: string;
    passwordHash: string;
    createdAt?: string;
};

export type PublicUser = Pick<StoredUser, "id" | "name" | "email" | "createdAt">;

const FILE = path.join(process.cwd(), "data", "users.json");
const scryptAsync = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

async function readUsers(): Promise<StoredUser[]> {
    try {
        return JSON.parse(await readFile(FILE, "utf8"));
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        throw error;
    }
}

let queue: Promise<unknown> = Promise.resolve();

function withUsers<T>(change: (users: StoredUser[]) => Promise<{ users?: StoredUser[]; result: T }>) {
    const task = queue.then(async () => {
        const { users, result } = await change(await readUsers());
        if (users) {
            await mkdir(path.dirname(FILE), { recursive: true });
            await writeFile(FILE, JSON.stringify(users, null, 2));
        }
        return result;
    });
    queue = task.catch(() => {});
    return task;
}

async function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const passwordHash = (await scryptAsync(password, salt, 64)).toString("hex");
    return { salt, passwordHash };
}

async function checkPassword(user: StoredUser, password: string) {
    const actual = await scryptAsync(password, user.salt, 64);
    return timingSafeEqual(actual, Buffer.from(user.passwordHash, "hex"));
}

function toPublic({ id, name, email, createdAt }: StoredUser): PublicUser {
    return { id, name, email, createdAt };
}

export type PasswordResult = "ok" | "wrong-password" | "not-found";

export function createUser({ name, email, password }: { name: string; email: string; password: string }) {
    return withUsers(async (users) => {
        const normalized = email.toLowerCase();
        if (users.some((user) => user.email === normalized)) return { result: null };
        const user = { id: randomUUID(), name, email: normalized, ...(await hashPassword(password)), createdAt: new Date().toISOString() };
        return { users: [...users, user], result: toPublic(user) };
    });
}

export async function verifyUser(email: string, password: string) {
    const user = (await readUsers()).find((item) => item.email === email.toLowerCase());
    return user && (await checkPassword(user, password)) ? toPublic(user) : null;
}

export async function findUserById(id: string) {
    const user = (await readUsers()).find((item) => item.id === id);
    return user ? toPublic(user) : null;
}

export function updateUserName(id: string, name: string) {
    return withUsers(async (users) => {
        const user = users.find((item) => item.id === id);
        if (!user) return { result: null };
        const updated = { ...user, name };
        return { users: users.map((item) => (item.id === id ? updated : item)), result: toPublic(updated) };
    });
}

export function changeUserPassword(id: string, currentPassword: string, newPassword: string) {
    return withUsers<PasswordResult>(async (users) => {
        const user = users.find((item) => item.id === id);
        if (!user) return { result: "not-found" };
        if (!(await checkPassword(user, currentPassword))) return { result: "wrong-password" };
        const updated = { ...user, ...(await hashPassword(newPassword)) };
        return { users: users.map((item) => (item.id === id ? updated : item)), result: "ok" };
    });
}

export function deleteUser(id: string, password: string) {
    return withUsers<PasswordResult>(async (users) => {
        const user = users.find((item) => item.id === id);
        if (!user) return { result: "not-found" };
        if (!(await checkPassword(user, password))) return { result: "wrong-password" };
        return { users: users.filter((item) => item.id !== id), result: "ok" };
    });
}
