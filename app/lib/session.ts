import { cookies } from "next/headers";

export const CUSTOMER_COOKIE = "aether_customer_id";

export async function getSessionCustomerId(): Promise<string | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(CUSTOMER_COOKIE)?.value;
  return value && value.length > 0 ? value : null;
}
