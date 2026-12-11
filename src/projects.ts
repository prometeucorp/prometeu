import { open } from "@tauri-apps/plugin-dialog";
import * as catalog from "./catalog";
import { invoke } from "./ipc";
import { fromBack, t } from "./i18n";
import { button, checkbox, field, formDialog, input } from "./ui";
import { itemRow, listState, toolbar } from "./components/compositions";
import type { Project } from "./types";
import { h } from "./util";

export type CatalogProject = {
  id: string; source: string; note: string; revision: number | null;
  organization: string | null; organization_name: string | null; local_path: string | null;
};

export function settingsRows(projects: Project[], say: (text: string, bad?: boolean) => void): HTMLElement[] {
  const add = button(t("projects.add"), () => openProjects(say), undefined, "projects.add");
  add.id = "projects-add";
  return [
    toolbar([], [add]),
    ...projects.map(project => itemRow({ title: project.name, description: project.path, glyph: "folder" }).root),
    listState(projects.length ? { kind: "ready" } : { kind: "empty", text: t("projects.none") }),
  ];
}

export function openProjects(say: (text: string, bad?: boolean) => void) {
  let directory: string | null = null;
  let running = false;
  const choices: { item: CatalogProject; control: HTMLInputElement; status: HTMLElement }[] = [];
  const dialog = formDialog({ track: "projects.title", area: "projects",
    title: t("projects.title"), save: t("projects.add"), cancel: t("actions.cancel"), error: fromBack,
    submit: async () => {
      if (!directory || !choices.some(choice => choice.control.checked)) throw t("projects.choose");
      running = true;
      for (const control of dialog.body.querySelectorAll<HTMLInputElement | HTMLButtonElement>("input,button")) control.disabled = true;
      let failed = false;
      try {
        for (const choice of choices.filter(choice => choice.control.checked)) {
          choice.status.classList.remove("bad");
          choice.status.textContent = t("projects.cloning", { name: choice.item.id });
          try {
            const project = await install(choice.item, directory, false);
            choice.control.checked = false;
            choice.status.textContent = project.path;
          } catch (error) {
            failed = true;
            choice.status.classList.add("bad");
            choice.status.textContent = fromBack(error);
          }
        }
        await catalog.load();
        if (failed) throw t("projects.failed");
        say(t("projects.done"));
      } finally {
        running = false;
        for (const control of dialog.body.querySelectorAll<HTMLInputElement | HTMLButtonElement>("input,button")) control.disabled = false;
      }
    },
  });
  const local = button(t("projects.local"), async () => {
    try {
      const path = await open({ directory: true, title: t("say.pickRepo") });
      if (typeof path !== "string") return;
      await invoke("add_project", { path });
      dialog.close();
    } catch (error) { say(fromBack(error), true); }
  }, "outline", "projects.local");
  const destination = button(t("projects.destination"), async () => {
    try {
      const path = await open({ directory: true, title: t("projects.destination") });
      if (typeof path === "string") { directory = path; destination.textContent = path; update(); }
    } catch (error) { say(fromBack(error), true); }
  }, "outline", "projects.destination");
  destination.hidden = true;
  const list = h("div", "ui-stack");
  const create = button(t("projects.create"), () => openNewProject(say, dialog.close), "outline", "projects.create");
  const github = button(t("projects.github"), () => openGitHubImport(say, dialog.close), "outline", "projects.github");
  dialog.body.append(local, create, github, h("p", "ui-hint", t("projects.hint")), destination, list);
  dialog.save.disabled = true;
  function update() { dialog.save.disabled = running || !directory || !choices.some(choice => choice.control.checked); }
  dialog.open();
  void catalog.load().then(() => {
    if (!dialog.root.isConnected) return;
    const items = (catalog.current().projects ?? []).filter(item => !item.local_path);
    destination.hidden = !items.length;
    for (const item of items) {
      const row = h("div", "setrow");
      const text = h("div", "txt");
      const choice = checkbox(`${item.id} · ${item.organization_name ?? t("catalog.cloud")}`, false, "projects.select");
      choice.control.addEventListener("change", update);
      const status = h("div", "ui-hint", item.local_path ?? item.note);
      status.setAttribute("role", "status");
      status.style.whiteSpace = "pre-wrap";
      status.style.overflowWrap = "anywhere";
      text.append(choice.label, h("span", "", item.source), status);
      const link = button(t("projects.link"), async () => {
        try {
          const path = await open({ directory: true, title: t("say.pickRepo") });
          if (typeof path !== "string") return;
          link.disabled = true;
          status.classList.remove("bad");
          const project = await install(item, path, true);
          status.textContent = project.path;
          choice.control.checked = false;
          update();
        } catch (error) { status.classList.add("bad"); status.textContent = fromBack(error); }
        finally { link.disabled = false; }
      }, "ghost", "projects.link");
      row.append(text, link); list.append(row);
      choices.push({ item, control: choice.control, status });
    }
    if (!choices.length) list.append(h("p", "ui-hint", t("projects.empty")));
  }).catch(error => { list.textContent = fromBack(error); });
}

function openNewProject(say: (text: string, bad?: boolean) => void, created: () => void) {
  let directory = "";
  const name = input();
  name.required = true;
  name.autocomplete = "off";
  // The name becomes the folder and the project title. macOS WebKit capitalizes the first letter of
  // a text field when the system text settings ask for it, so keep the typed text literal.
  name.spellcheck = false;
  name.autocapitalize = "off";
  name.setAttribute("autocorrect", "off");
  const destination = button(t("projects.destination"), async () => {
    try {
      const path = await open({ directory: true, title: t("projects.destination") });
      if (typeof path === "string") { directory = path; destination.textContent = path; }
    } catch (error) { say(fromBack(error), true); }
  }, "outline", "projects.destination");
  const dialog = formDialog({ track: "projects.create", area: "projects",
    title: t("projects.create"), save: t("projects.create"), cancel: t("actions.cancel"), error: fromBack,
    submit: async () => {
      if (!directory) throw t("projects.chooseParent");
      name.disabled = destination.disabled = true;
      try {
        await invoke("create_project", { directory, name: name.value });
        created();
      } finally { name.disabled = destination.disabled = false; }
    },
  });
  dialog.body.append(
    h("p", "ui-hint", t("projects.createHint")),
    field(t("projects.name"), name, undefined, "projects.name"),
    field(t("projects.parent"), destination, undefined, "projects.parent"),
  );
  dialog.open();
}

/** Clone a GitHub repository, or any https/ssh Git URL, into a subfolder of a local folder. */
function openGitHubImport(say: (text: string, bad?: boolean) => void, imported: () => void) {
  let directory = "";
  const source = input("", false, "projects.githubSource");
  source.required = true;
  source.spellcheck = false;
  source.autocomplete = "off";
  source.placeholder = "org/app";
  const suggestions = document.createElement("datalist");
  suggestions.id = `projects-github-${crypto.randomUUID()}`;
  source.setAttribute("list", suggestions.id);
  const destination = button(t("projects.destination"), async () => {
    try {
      const path = await open({ directory: true, title: t("projects.destination") });
      if (typeof path === "string") { directory = path; destination.textContent = path; }
    } catch (error) { say(fromBack(error), true); }
  }, "outline", "projects.destination");
  const dialog = formDialog({ track: "projects.github", area: "projects",
    title: t("projects.github"), save: t("projects.githubImport"), cancel: t("actions.cancel"), error: fromBack,
    submit: async () => {
      if (!directory) throw t("projects.chooseParent");
      source.disabled = destination.disabled = true;
      try {
        await invoke("clone_project", { source: source.value, directory });
        imported();
      } finally { source.disabled = destination.disabled = false; }
    },
  });
  dialog.body.append(
    h("p", "ui-hint", t("projects.githubHint")),
    field(t("projects.githubSource"), source, undefined, "projects.githubSource"),
    suggestions,
    field(t("projects.parent"), destination, undefined, "projects.parent"),
  );
  dialog.open();
  // Suggestions need a GitHub connection; without one the person types the source.
  void invoke("github_repositories").then(names => {
    suggestions.replaceChildren(...names.map(name => { const option = document.createElement("option"); option.value = name; return option; }));
  }).catch(() => {});
}

function install(item: CatalogProject, directory: string, existing: boolean) {
  return invoke("catalog_install_project", { id: item.id, organization: item.organization, revision: item.revision, directory, existing });
}
