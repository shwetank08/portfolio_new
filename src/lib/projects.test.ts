import { describe, expect, test } from "vitest";
import { findProject } from "./projects";

const list = [{ slug: "alpha" }, { slug: "beta" }, { slug: "gamma" }];

describe("findProject: resolve a case-study URL slug", () => {
  test("finds the project and its position", () => {
    const hit = findProject(list, "beta");
    expect(hit?.project).toBe(list[1]);
    expect(hit?.index).toBe(1);
  });

  test("next project is the one after it", () => {
    expect(findProject(list, "alpha")?.next).toBe(list[1]);
  });

  test("next project wraps from the last back to the first", () => {
    expect(findProject(list, "gamma")?.next).toBe(list[0]);
  });

  test("a single project has no next project (no link back to itself)", () => {
    expect(findProject([{ slug: "solo" }], "solo")?.next).toBeNull();
  });

  test.each([
    { slug: "delta", why: "unknown slug" },
    { slug: undefined, why: "missing slug" },
    { slug: "", why: "empty slug" },
    { slug: "Beta", why: "slugs are case-sensitive" },
  ])("$why → not found (renders the 404)", ({ slug }) => {
    expect(findProject(list, slug)).toBeNull();
  });
});
