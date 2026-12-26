export type ContactFields = { name: string; email: string; topic: string; message: string };
export type SendResult = "sent" | "error" | "not-configured";

/** Web3Forms delivers each submission to the email the access key was created with. */
export const FORM_API = "https://api.web3forms.com/submit";

export function buildPayload(accessKey: string, f: ContactFields) {
  const name = f.name.trim();
  return {
    access_key: accessKey,
    subject: `[Portfolio] ${f.topic} from ${name}`,
    from_name: "Portfolio contact form",
    name,
    email: f.email.trim(),
    topic: f.topic,
    message: f.message.trim(),
  };
}

type Fetch = (url: string, init: RequestInit) => Promise<Response>;

/** Sends the message straight from the site. Never throws. */
export async function sendContact(accessKey: string, f: ContactFields, fetchFn: Fetch = fetch): Promise<SendResult> {
  if (!accessKey) return "not-configured";
  try {
    const res = await fetchFn(FORM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildPayload(accessKey, f)),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    return res.ok && json.success === true ? "sent" : "error";
  } catch {
    return "error";
  }
}
