export async function sendJson(url: string, method: "POST" | "PATCH" | "DELETE", body: unknown) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);

  if (response?.ok) return null;
  const data = await response?.json().catch(() => null);
  return (data?.error as string | undefined) ?? "Что-то пошло не так, попробуйте ещё раз";
}
