export async function toAsync<T>(value: T | Promise<T>): Promise<T> {
  return await Promise.resolve(value);
}

export function isConfiguredSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(url && /^https?:\/\//.test(url) && !url.includes('your-project'));
}
