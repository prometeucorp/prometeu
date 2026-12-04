import { expect, it } from "vitest";
import type { BrowserContext } from "./browser-context";
import { afterNativePaste, nativeFilePaste } from "./native-conversation-draft";

it("pastes individual image paths for native attachment recognition while keeping document mentions", () => {
  expect(nativeFilePaste("/work/screenshot.png", "/work")).toBe("/work/screenshot.png");
  expect(nativeFilePaste("/work/My screenshot.PNG", "/work")).toBe("'/work/My screenshot.PNG'");
  expect(nativeFilePaste("/work/team's image.png", "/work")).toBe("'/work/team'\\''s image.png'");
  expect(nativeFilePaste("/work/$draft`one`.webp", "/work")).toBe("'/work/$draft`one`.webp'");
  expect(nativeFilePaste("/work/spec.md", "/work")).toBe("\n@spec.md\n");
  expect(nativeFilePaste("/outside/final note.pdf", "/work")).toBe('\n@"/outside/final note.pdf"\n');
});

it("clears only delivered native context while preserving additions made during paste", () => {
  const originalContext = { image: "/original.png" } as BrowserContext;
  const addedContext = { image: "/added.png" } as BrowserContext;
  const captured = { text: "Original action", files: ["original.ts"], contexts: [originalContext] };
  expect(afterNativePaste(captured, captured)).toEqual({ text: "", files: [], contexts: [] });
  const changed = { text: "Original action\nNew input", files: ["original.ts", "added.ts"], contexts: [originalContext, addedContext] };
  expect(afterNativePaste(changed, captured)).toEqual({ text: changed.text, files: ["added.ts"], contexts: [addedContext] });
});
