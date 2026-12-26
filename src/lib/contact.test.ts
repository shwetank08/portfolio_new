import { describe, expect, test } from "vitest";
import { FORM_API, buildPayload, sendContact } from "./contact";

const jane = { name: "Jane", email: "jane@co.com", topic: "A full-time role", message: "Hi\nthere" };

/** A stand-in for fetch that records the request and answers with `reply`. */
function fakeFetch(reply: { status?: number; json?: unknown } | Error) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fn = async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    if (reply instanceof Error) throw reply;
    const status = reply.status ?? 200;
    return new Response(JSON.stringify(reply.json ?? {}), { status });
  };
  return { fn, calls };
}

describe("buildPayload: what the owner receives", () => {
  test("carries the key, a tagged subject and every field the visitor typed", () => {
    expect(buildPayload("KEY", jane)).toEqual({
      access_key: "KEY",
      subject: "[Portfolio] A full-time role from Jane",
      from_name: "Portfolio contact form",
      name: "Jane",
      email: "jane@co.com",
      topic: "A full-time role",
      message: "Hi\nthere",
    });
  });

  test("trims stray whitespace so the inbox shows clean values", () => {
    const p = buildPayload("KEY", { name: "  Jane ", email: " jane@co.com ", topic: "A collaboration", message: "  Hi  " });
    expect(p.name).toBe("Jane");
    expect(p.email).toBe("jane@co.com");
    expect(p.message).toBe("Hi");
    expect(p.subject).toBe("[Portfolio] A collaboration from Jane");
  });
});

describe("sendContact: submits from the site, no email app involved", () => {
  test("posts the payload as JSON to the form service and reports success", async () => {
    const { fn, calls } = fakeFetch({ json: { success: true } });
    await expect(sendContact("KEY", jane, fn)).resolves.toBe("sent");
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(FORM_API);
    expect(calls[0].init.method).toBe("POST");
    expect(new Headers(calls[0].init.headers).get("Content-Type")).toBe("application/json");
    expect(JSON.parse(String(calls[0].init.body))).toEqual(buildPayload("KEY", jane));
  });

  test("an HTTP error is a failure", async () => {
    const { fn } = fakeFetch({ status: 500, json: { success: false } });
    await expect(sendContact("KEY", jane, fn)).resolves.toBe("error");
  });

  test("a 200 that says success:false is still a failure", async () => {
    const { fn } = fakeFetch({ json: { success: false, message: "Invalid access key" } });
    await expect(sendContact("KEY", jane, fn)).resolves.toBe("error");
  });

  test("a network failure is a failure, not a crash", async () => {
    const { fn } = fakeFetch(new TypeError("Failed to fetch"));
    await expect(sendContact("KEY", jane, fn)).resolves.toBe("error");
  });

  test("with no key configured it never calls the network", async () => {
    const { fn, calls } = fakeFetch({ json: { success: true } });
    await expect(sendContact("", jane, fn)).resolves.toBe("not-configured");
    expect(calls).toHaveLength(0);
  });
});
