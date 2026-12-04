import { expect, it } from "vitest";
import { decodeReviewContext, type ReviewContext } from "./review-context";
import { splitMessageContexts } from "./message-context";
import { encodeBrowserContext } from "./browser-context";

const sample = (): ReviewContext => ({ batch: "batch", comments: [{ n: 1, repo: "api", file: "api/src/cart.ts", in: "index", old: null, new: [4, 5], hunk: "@@ -1,3 +1,4 @@", excerpt: ["+tax"], body: "Use <configured> tax 😀" }] });
function legacyEnvelope(value: ReviewContext): string {
  return '<prometeu-review v="1">\n' + JSON.stringify(value).replace(/</g, "\\u003c") + '\n</prometeu-review>';
}
it("reads escaped note text from legacy transcripts", () => {
  expect(decodeReviewContext(legacyEnvelope(sample()))).toEqual(sample());
});
it("rejects unsafe paths, extra keys, invalid ranges, oversized bodies and unknown versions", () => {
  for (const file of ["/etc/passwd", "../a", "a/../b", "a\nb", "C:\\a", "a\\..\\b", "a\0b"]) {
    const value = sample(); value.comments[0].file = file;
    expect(decodeReviewContext(legacyEnvelope(value))).toBeNull();
  }
  for (const change of [{ extra: true }, { new: [5, 4] }, { new: [0, 3] }, { body: "é".repeat(4097) }]) {
    const value = sample(); Object.assign(value.comments[0], change);
    expect(decodeReviewContext(legacyEnvelope(value))).toBeNull();
  }
  expect(decodeReviewContext(legacyEnvelope(sample()).replace('v="1"', 'v="2"'))).toBeNull();
  expect(decodeReviewContext(legacyEnvelope({ ...sample(), comments: Array.from({ length: 101 }, (_, n) => ({ ...sample().comments[0], n: n + 1 })) }))).toBeNull();
});
it("preserves order and literal malformed blocks next to browser blocks", () => {
  const review = legacyEnvelope(sample());
  const browser = { selection: { url: "http://localhost", selector: "button", tag: "button", text: "Send", html: "<button>Send</button>", styles: {}, rect: { x: 0, y: 0, width: 1, height: 1 }, viewport: { width: 100, height: 100 } } };
  const bad = review.replace('v="1"', 'v="9"');
  expect(splitMessageContexts(`${bad}\n${review}\n${encodeBrowserContext(browser)}\nDone`)).toEqual([
    bad + "\n", { kind: "review", value: sample() }, "\n", { kind: "browser", value: browser }, "\nDone",
  ]);
  const nested = '<prometeu-review v="9">\n' + review + '\n</prometeu-review>';
  expect(splitMessageContexts(nested)).toEqual([nested]);
});
it("bounds the encoded block after delimiter escaping and preserves rejected payloads literally", () => {
  const value = sample();
  value.comments = Array.from({ length: 40 }, (_, i) => ({ ...value.comments[0], n: i + 1, body: "<".repeat(8192) }));
  const literal = '<prometeu-review v="1">\n' + JSON.stringify(value) + '\n</prometeu-review>';
  expect(splitMessageContexts(literal)).toEqual([literal]);
});

it("recovers complete contexts after an unclosed envelope without parsing closed nesting", () => {
  const review = legacyEnvelope(sample());
  const prefix = '<prometeu-review v="1">\nunfinished\n';
  expect(splitMessageContexts(prefix + review)).toEqual([prefix, { kind: "review", value: sample() }]);
  const browser = { selection: { url: "http://localhost", selector: "button", tag: "button", text: "Send", html: "<button>Send</button>", styles: {}, rect: { x: 0, y: 0, width: 1, height: 1 }, viewport: { width: 100, height: 100 } } };
  expect(splitMessageContexts(prefix + encodeBrowserContext(browser))).toEqual([prefix, { kind: "browser", value: browser }]);
  const nested = prefix + review + '\n</prometeu-review>';
  expect(splitMessageContexts(nested)).toEqual([nested]);
});
