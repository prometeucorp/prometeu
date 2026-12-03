import type { BrowserContext } from "./browser-context";
import { isImage, mentions } from "./mentions";

export type NativeConversationDraft = {
  text: string;
  files: string[];
  contexts: BrowserContext[];
};

/** Native image recognition requires one literal path per paste, without a mention prefix. */
export function nativeFilePaste(path: string, root: string | null): string {
  if (!isImage(path)) return `\n${mentions([path], root)}\n`;
  // Single-quote shell-sensitive paths for native CLIs that parse pasted paths with shlex.
  return /^[\w/.-]+$/.test(path) ? path : `'${path.replace(/'/g, "'\\''")}'`;
}

/** A successful paste consumes only the captured context, preserving additions made while it was pending. */
export function afterNativePaste(current: NativeConversationDraft, pasted: NativeConversationDraft): NativeConversationDraft {
  return {
    text: current.text === pasted.text ? "" : current.text,
    files: current.files.filter(file => !pasted.files.includes(file)),
    contexts: current.contexts.filter(context => !pasted.contexts.includes(context)),
  };
}
