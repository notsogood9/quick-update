// Only resolve after the existing form service acknowledges receipt.
export async function submitEnquiry(endpoint: string, data: FormData, request: typeof fetch = fetch) {
  const url = new URL(endpoint);
  if (url.protocol !== "https:" || url.hostname !== "formspree.io" || !/^\/f\/[a-zA-Z0-9]+$/.test(url.pathname)) {
    throw new Error("The enquiry service is unavailable. Please contact us by phone or email.");
  }
  const response = await request(url.toString(), {
    method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("Your enquiry was not accepted. Please try again or contact us by phone or email.");
  const result: { ok?: boolean; errors?: unknown[] } = await response.json();
  if (result.ok !== true || result.errors?.length) throw new Error("We could not confirm your enquiry. Please contact us by phone or email.");
}
