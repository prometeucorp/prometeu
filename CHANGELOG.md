# Changelog

This file tells the persons who use Prometeu about the changes in each version.
`sh scripts/release.sh` makes each version. git-cliff makes this file from the
commits. The release notes on GitHub for a version are its section in this file.

## [0.56.0] - 2026-12-11

### New

- **desktop:** Remove remote machines, host daemon and workspace supervision

## [0.55.0] - 2026-12-04

### New

- **desktop:** Remove review notes, custom actions and branch comparison

### Fixes

- **terminal:** Resume a conversation whose screen could not be restored
- **git:** Show the correct file status in commit history

## [0.54.3] - 2026-12-03

### Fixes

- **projects:** Keep the typed case of a new project name

## [0.54.2] - 2026-12-02

### Fixes

- **terminal:** Show a stopped or failed agent terminal with a retry instead of an empty screen

### Performance

- **terminal:** Make agent terminal output and reopening much faster

## [0.54.1] - 2026-11-29

### Fixes

- **codex:** Start remote agents with native instructions

## [0.54.0] - 2026-11-28

### New

- **projects:** Import a project from github

### Fixes

- **remote:** Keep archived workspaces closed across computers
- **remote:** Load archived history without restarting agents
- **remote:** Keep cached history readable after disconnects

## [0.53.0] - 2026-11-27

### New

- **remote:** Run codex conversations through the daemon mcp

### Fixes

- **remote:** Recover codex final replies before engine cleanup

## [0.52.0] - 2026-11-27

### New

- **machines:** Sign codex in on a remote machine from settings
- **files:** Find a project file with command-f
- **tasks:** Add a standalone to-do list that agents can update

### Fixes

- **terminal:** Stop spinning after native usage limit errors
- **machines:** Stop a codex sign-in that ssh cut off or that was cancelled offline
- **machines:** Keep a codex sign-in of another computer alive when the clocks differ
- **files:** Keep command-f with the open workspace launcher
- **tasks:** Keep to-dos consistent across reconnects, updates and slow saves

## [0.51.1] - 2026-11-26

### Fixes

- **supervision:** Preserve selected receiver revision during setup

## [0.51.0] - 2026-11-26

### New

- **supervision:** Connect workspace events during mcp setup

## [0.50.0] - 2026-11-26

### New

- **supervision:** Notify supervisors about remote workspace activity
- **remote:** Run codex conversations on remote machines

### Fixes

- **supervision:** Preserve events across upgrades and concurrent launches
- **remote:** Keep codex approvals and shared engines safe on remote machines
- **terminal:** Open hyperlinks only once

## [0.49.0] - 2026-11-26

### New

- **remote:** Follow the same remote machine from several computers

### Fixes

- **chat:** Stop showing a terminal agent as running after it exits
- **workspaces:** Show agent authorship apart from the machine it runs on
- **remote:** Never lose or duplicate work when two computers follow a conversation
- **terminal:** Open links in the system browser
- **terminal:** Report browser opening failures
- **codex:** Keep image conversations connected and resumable
- **codex:** Bound memory retained by queued image events

## [0.48.2] - 2026-11-25

### Fixes

- **mcp:** Make agent setup independent of deployment
- **mcp:** Resolve setup paths before sharing config
- **mcp:** Reject unusable socket paths during setup

## [0.48.1] - 2026-11-25

### Fixes

- **terminal:** Keep claude terminal conversations alive when a pasted prompt is reformatted
- **terminal:** Keep the prompt typed in the terminal when an app prompt was never sent
- **terminal:** Never resend a recovered prompt whose echo was reformatted

## [0.48.0] - 2026-11-25

### New

- **remote:** Show and stop running processes on remote machines

### Fixes

- **remote:** Reconnect claude sessions before their first prompt
- **remote:** Stop only the confirmed process instance

## [0.47.0] - 2026-11-25

### New

- **remote:** Enable agents on a machine without shell steps
- **settings:** Copy a remote machine's MCP configuration from settings

### Fixes

- **remote:** Update the machine's daemon once it becomes idle
- **remote:** Keep the agent token out of shared folders and screenshots
- **remote:** Ask before opening the home and never lose work to an update
- **remote:** Let settings enable agents and always close the home again
- **remote:** Keep retrying folders disable could not check

## [0.46.1] - 2026-11-25

### Fixes

- **claude:** Keep image conversations resumable
- **claude:** Keep earlier image conversations from repeating tool results on resume
- **claude:** Keep earlier tool images when the same message also attached a large image

## [0.46.0] - 2026-11-25

### New

- **remote:** Let agents on a remote machine open and follow workspaces over mcp
- **workspaces:** Remove workspace stages
- **platform:** Drop windows support, prometeu now runs on macos and linux only
- **remote:** Show on the board the workspaces agents create on a machine

### Fixes

- **terminal:** Stop claude conversations with image attachments from locking up
- **remote:** Keep unpushed work and cut off old tokens for agent clients
- **windows:** Explain pending runtime upgrades
- **windows:** Correct runtime upgrade instructions
- **windows:** Explain how to release the old runtime
- **windows:** Keep complete runtime upgrade steps visible
- **launcher:** Allow keyboard scrolling through long errors
- **dialogs:** Keep footer buttons reachable by keyboard in webkit
- **remote:** Keep agent messages whole and prompting conversations on the desktop
- **remote:** Probe the agent socket without blocking
- **remote:** Protect branch commits, updates and the agent token
- **remote:** Let rootless clients check the host and close renamed branches
- **remote:** Never delete an unchecked branch or drop the host check silently
- **remote:** Adopt running agent conversations and keep adoption to this machine
- **remote:** Keep removed machine projects off the board

## [0.45.0] - 2026-11-24

### New

- **launcher:** Put run on, project and base branch on one row

### Fixes

- **launcher:** Point empty machines to settings before asking for a branch
- **terminal:** Log why terminal tabs stop and fail to resume
- **terminal:** Keep diagnostic logging from blocking cleanup
- **terminal:** Keep a stalled stderr from blocking agent cleanup
- **terminal:** Keep the last stop reasons in the log when quitting

## [0.44.0] - 2026-11-23

### New

- **projects:** Manage projects per computer in a dedicated settings page

## [0.43.0] - 2026-11-23

### New

- **remote:** Run workspaces on your own machines over ssh

### Fixes

- **remote:** Keep the end of remote work and start it without local claude
- **remote:** Deliver prompts and reattach before claude's first hook
- **terminal:** Send prompts to claude running with bypassed permissions

## [0.42.2] - 2026-11-21

### Fixes

- **terminal:** Open pr from a terminal tab instead of doing nothing
- **terminal:** Resume an exited terminal agent when opening a pr

### Performance

- **terminal:** Make agent and shell terminals responsive

## [0.42.1] - 2026-11-20

### Fixes

- **codex:** Stop rejecting newer codex versions in terminal mode
- **terminal:** Keep terminal mode working on newer agent cli releases
- **terminal:** Reject prereleases of the verified cli version

## [0.42.0] - 2026-11-19

### New

- **chat:** Run agent conversations in the native terminal

### Fixes

- **notifications:** Stop "not a WebviewWindow" errors while a page is open
- **cleanup:** Delete archived worktrees without asking when auto cleanup is on
- **cleanup:** Turn automatic cleanup off for people who opted in before it forced
- **chat:** Keep the window responsive while terminal tabs resume

## [0.41.2] - 2026-11-17

### Fixes

- **window:** Stop crashes when maximizing the window

## [0.41.1] - 2026-11-17

### Fixes

- **attachments:** Prevent crashes when dropping screenshots

## [0.41.0] - 2026-11-16

### New

- **cleanup:** Optionally clean archived worktrees automatically
- **sidebar:** Allow resizing the left sidebar

### Fixes

- **cleanup:** Wait for archive scripts before removing worktrees
- **cleanup:** Stop agents before teardown and defer archive hooks
- **cleanup:** Block agent restarts during archive teardown
- **sidebar:** Keep conversation visible when panels widen

## [0.40.1] - 2026-11-08

### New

- **workspaces:** Group delegated work into sub-workspaces

### Fixes

- **workspaces:** Reveal pinned sub-workspaces and child attention
- **cloud:** Quiet transient cloud blips instead of invalid-response toasts
- **browser:** Prevent crashes when preview url is unavailable
- **sidebar:** Keep update actions inside footer
- **sidebar:** Align footer focus with visual order

## [0.40.0] - 2026-11-08

### New

- **mcp:** Delegate to codex or antigravity workers from any agent
- **Breaking:** **mcp:** Require choosing the worker provider when delegating
- **plugins:** Install skill-bundle repositories as portable packages

### Fixes

- **mcp:** Show worker settings and check efforts against the worker's model
- **mcp:** Keep the ultra effort of older codex conversations in delegation
- **mcp:** Reject unavailable providers when delegating to an explicit project
- **plugins:** Harden skill-bundle install against clone escapes
- **plugins:** Keep unregistered sibling packages after removal
- **plugins:** Reject skill link cycles and stale package updates
- **plugins:** Keep shared package sources when update drops a skill

## [0.39.0] - 2026-11-01

### New

- **cursor:** Use hub MCP servers in conversations
- **analytics:** Explore token usage and session details

### Fixes

- **docs:** Validate titles and rendered index links
- **analytics:** Refresh session names in open details

## [0.38.0] - 2026-10-30

### New

- **notifications:** Mark notch island activity as read on hover

### Fixes

- **sidebar:** Scroll a long sidebar instead of squeezing its rows
- **notifications:** Read only what the notch island shows on hover
- **notifications:** Read a github notice hovered while its sound plays

## [0.37.0] - 2026-10-29

### New

- **analytics:** Record when usage sharing is turned on
- **terminal:** Open terminal sessions without a workspace or project
- **app:** Ask before quitting or restarting while work is still running

### Fixes

- **windows:** Connect to wsl from checkouts made on windows
- **terminal:** Stop a project's shells when the project is removed
- **terminal:** Stop a shell that exited off screen from coming back as a tab
- **windows:** Keep a closed shell tab from coming back
- **terminal:** Stop a shell that starts while its project is removed
- **terminal:** Stay in the workspace when a terminal session closes in the background
- **terminal:** Show a terminal session as running only when its shell started
- **app:** Ask before quitting while a terminal runs a command started with exec
- **review:** Fold a file's diff when it is marked reviewed
- **review:** Fold files marked in bulk and reopen changed files after filtering
- **review:** Reopen bulk-reviewed files that change while filtered out

## [0.36.0] - 2026-10-26

### New

- **tasks:** Organize issues and pull requests as tasks

## [0.35.0] - 2026-10-25

### New

- **cursor:** Add cli sessions and account quotas
- **analytics:** Ask before sharing usage data
- **Breaking:** **scripts:** Require prometeu project settings

### Fixes

- **cursor:** Restore retries and correct tool and answer selections

## [0.34.0] - 2026-10-25

### New

- **analytics:** Measure conversation activity
- **analytics:** Track named controls and feature use
- **privacy:** Make usage analytics opt-in

### Fixes

- **privacy:** Stop stale sends and preserve settings focus
- **analytics:** Count plan and island responses

## [0.33.0] - 2026-10-24

### New

- **projects:** Create local git projects

### Fixes

- **launcher:** Restore choices when switching projects
- **launcher:** Preserve choices during branch discovery

## [0.32.0] - 2026-10-24

### New

- **sidebar:** Group projects into collapsible folders and filter the list
- **team:** Leave a shared workspace you no longer want to follow

### Fixes

- **analytics:** Identify clicks on workspaces, tabs and files
- **sidebar:** Show filter matches inside collapsed projects and sets
- **team:** Keep the conversation open when leaving a share fails

## [0.31.0] - 2026-10-23

### New

- **analytics:** Send anonymous usage events to understand which features are used

## [0.29.1] - 2026-10-15

### Fixes

- **cleanup:** Keep a worktree whose git status fails instead of removing it as clean
- **conversation:** Show a tab running again as soon as its question or approval is answered
- **conversation:** Show a turn cut off by quitting or updating as interrupted, with continue
- **conversation:** Keep a cut-off turn marked after continuing and reopening
- **notifications:** Quit when the main window closes while the notch island is on
- **board:** Keep unreadable workspace files and say when the list was restored or reset
- **board:** Keep an unreadable workspace backup when the main list still loads
- **terminal:** Stop dock terminals from inheriting the launching terminal and agent session
- **statusbar:** Number dock shells in the resource list as their tabs do
- **linux:** Show the app icon in the dock instead of a gear when running the AppImage
- **windows:** Open the installed app instead of failing to prepare WSL

## [0.29.0] - 2026-10-10

### New

- **team:** Run remote messages and control only from devices you allow
- **team:** Choose per person who may message or control a shared agent
- **team:** Hold a teammate's message until you send, edit or discard it

### Fixes

- **notifications:** Keep the notch island in place when displays change
- **team:** Never carry a device approval into another organization or lose it on reconnect
- **ui:** Open submenus on the left when the window edge has no room
- **team:** Keep a newly granted teammate's controls when people have left the organization
- **team:** Send a waiting message once and keep it when editing during dictation
- **notifications:** Move the notch island with the main window
- **notifications:** Use the app mark with an execution sweep in the island
- **notifications:** Scale the mark into the icon box and keep the sweep in phase

## [0.28.1] - 2026-10-07

### Fixes

- **notifications:** Shrink the idle notch island to fit its flame and count

## [0.28.0] - 2026-10-07

### New

- **notifications:** Open github notifications on github, with workspace and details actions
- **notifications:** Follow agents, approve and answer from the notch island

### Fixes

- **notifications:** Keep github notification icons off the left edge
- **notifications:** Find the workspace again when its notification action is clicked
- **notifications:** Keep notch island answers and typing reliable
- **windows:** Wait longer for a closing shell before reporting it stuck

## [0.27.0] - 2026-10-06

### New

- **notifications:** Render github comments as formatted markdown
- **notifications:** Group github notifications by pull request or issue
- **github:** Show the CI status of open PRs

### Fixes

- **notifications:** Keep opened threads read and show failed event details
- **notifications:** Keep encoded links and image labels intact in github comments
- **notifications:** Scroll long html code blocks inside github comments

## [0.26.0] - 2026-10-06

### New

- **github:** Connect github directly and get pr and issue notifications

### Fixes

- **actions:** Settle tasks left waiting by the removed pr monitor
- **github:** Keep notifications and issue lists scoped to the connected account
- **github:** Recheck notification titles after switching accounts

## [0.25.0] - 2026-10-04

### New

- **issues:** Open workspaces from github issues and pull requests

### Fixes

- **issues:** Share controls and preserve focus across provider tabs
- **github:** Load every issue and pull request tab on open
- **github:** Validate accounts after parallel inbox loads

## [0.24.0] - 2026-10-04

### New

- **linear:** Claim unassigned team issues

### Fixes

- **mcp:** Preserve connector selection across account failures
- **linear:** Preserve issue lists during reauthorization
- **linear:** Keep assigned issues when discovery fails
- **linear:** Keep issue lists current during refreshes
- **linear:** Show cached issues during refresh

## [0.23.1] - 2026-10-03

### Fixes

- **release:** Restore Linux package builds

## [0.23.0] - 2026-10-03

### New

- **windows:** Run the existing desktop with codex in wsl
- **windows:** Include installer in desktop releases

### Fixes

- **wsl:** Preserve startup errors and keep resident connections open
- **auth:** Wait for complete oauth callback requests
- **auth:** Accept oauth callbacks behind large localhost cookies

## [0.22.0] - 2026-10-02

### New

- **usage:** Show local token usage and context insights

### Fixes

- **mcp:** Let the MCP picker scroll when your account has many connectors
- **mcp:** Resume arrow keys from the row you just chose in the tool picker
- **mcp:** Keep the chosen action selected when labels collide
- **usage:** Distinguish providers and refresh context actions
- **desk:** Stop selecting text while dragging a conversation
- **desk:** Preserve selected text when clicking conversation handles

## [0.21.0] - 2026-09-29

### New

- **viewer:** Show changed lines in the editor gutter
- **sidebar:** Reorder projects by dragging them

### Fixes

- **sidebar:** Keep project drags stable across redraws and cancels
- **sidebar:** Restore project focus only if it was not moved elsewhere
- **chat:** Fold long subagent reports into a readable card
- **chat:** Show the subagent report and keep background labels on one line
- **chat:** Mark cut background commands in the activity label
- **mcp:** Show your claude.ai connectors in the MCP picker and keep them when a conversation starts

### Performance

- **viewer:** Keep the change gutter cheap on large edits

## [0.19.0] - 2026-09-27

### New

- **app:** Share window and power activity context
- **app:** Allow display sleep during active agents
- **review:** Annotate diffs and send review notes in one batch

### Fixes

- **git:** Preserve file rows during refresh
- **git:** Keep commits limited to the files shown as staged
- **linux:** Use plugged-in refresh budgets while on external power
- **status:** Keep resource, terminal and port readings current
- **chat:** Keep following responses in a visible window without focus
- **files:** Show files an agent creates in the file tree
- **github:** Refresh pull requests after agent turns instead of every app switch
- Refresh quotas, ports and pull requests after state changes
- **review:** Preserve current patches and concurrent note edits
- **review:** Retain draft edits and focus across workspace changes
- **review:** Place inline notes within their anchored hunk

### Performance

- **accounts:** Budget quota probes by account interest
- **status:** Sample resources when visible or requested
- **git:** Coalesce workspace status refreshes
- **github:** Budget general pull request discovery
- **chat:** Avoid unchanged streaming and preview paints

## [0.18.2] - 2026-09-26

### Fixes

- **chat:** Remove bright outline while typing

## [0.18.1] - 2026-09-26

### Fixes

- **design-system:** Show expandable work cards in the gallery
- **resources:** Keep plugin installation busy until confirmation closes

## [0.18.0] - 2026-09-25

### New

- **viewer:** Preview workspace images
- **resources:** List each resource once with every catalog that offers it

### Fixes

- **viewer:** Preserve SVG editing with image preview
- **catalog:** Keep non-GitHub plugin sources exact when comparing

## [0.17.0] - 2026-09-25

### New

- **chat:** Show sent attachments as numbered image tags
- **telemetry:** Add local usage history with export and deletion
- **workspace:** Open worktrees on existing branches

### Fixes

- **linux:** Attach screenshots pasted into the chat
- **linux:** Read pasted screenshots from the gtk clipboard
- **linux:** Keep screenshot paste responsive
- **chat:** Keep sent attachment tags inside the bubble on desktop and mobile
- **telemetry:** Keep local history accurate and responsive
- **telemetry:** Preserve existing files when export fails
- **telemetry:** Persist export replacements before reporting success
- **telemetry:** Record archive transitions after board persistence
- **workspace:** Keep archiving responsive during telemetry save
- **workspace:** Preserve branch ownership per repository

## [0.16.0] - 2026-09-24

### New

- **files:** Create, rename, trash and restore files from the file tree

### Fixes

- **files:** Protect git metadata, keep staged edits on restore and allow case-only renames
- **files:** Keep concurrent case-only renames from replacing each other
- **linux:** Open the AppImage on current Mesa instead of a black window
- **linux:** Keep the libwayland check from passing on a closed pipe

## [0.15.0] - 2026-09-24

### New

- **files:** Mark new, modified and conflicted files in the file tree
- **files:** Tint changed files and show deleted ones struck through
- **files:** Right-click a file in the tree to send it to the conversation
- **viewer:** Preview markdown files in reader mode
- **changes:** Right-click a changed file to open, stage, discard or copy its path
- **launcher:** Start a conversation from a skill with a project-declared artifact path
- **viewer:** Find text in the open file and quick-open files by name

### Fixes

- **terminal:** Stop duplicating dead-key characters on linux
- **files:** Keep ignored files in new folders unmarked in the file tree
- **files:** Keep the file tree on the workspace on screen
- **files:** Announce a copied path only when the clipboard took it
- **tabs:** Prevent desk labels from overlapping
- **clipboard:** Report success only after copying
- **clipboard:** Translate workspace path copy errors
- **viewer:** Refresh markdown preview when discarding draft
- **chat:** Keep the conversation working until its subagents finish
- **chat:** Stop a resumed turn from settling on its subagents
- **changes:** Recheck git availability when a menu item runs
- **launcher:** Keep the chosen skill across provider switches and resumes
- **viewer:** Keep quick open and find results accurate while typing and editing
- **files:** Highlight the file the viewer is showing in the tree
- **files:** Show staged-then-deleted files in the tree and keep its marks current

### Performance

- **files:** Keep file tree git scans off the main thread

## [0.14.1] - 2026-09-23

### Fixes

- **release:** Keep linux downloads at their documented address

## [0.14.0] - 2026-09-23

### New

- **desktop:** Run on linux with freedesktop integrations
- **ui:** Show ctrl shortcuts and neutral wording outside macos
- **release:** Offer linux downloads and updates

### Fixes

- **release:** Verify updater release notes

## [0.13.0] - 2026-09-23

### New

- **notifications:** Add opt-in mac alerts with independent sound
- **settings:** Simplify settings navigation

### Fixes

- **notifications:** Refine notch and clarify banner authorization
- **notifications:** Sign development bundles for native authorization

## [0.12.1] - 2026-09-22

### Fixes

- **cleanup:** Clarify worktree retention after archiving

## [0.12.0] - 2026-09-22

### New

- **feedback:** Support native image drops

### Fixes

- **feedback:** Keep pending images in sync with the form
- **dictation:** Allow microphone access on macos
- **browser:** Deny remote media capture
- **mcp:** Expose connection checks and local login
- **mcp:** Guard refreshes and avoid redundant login
- **catalog:** Avoid duplicate local installs
- **catalog:** Keep duplicate checks responsive and consistent
- **projects:** Serialize local changes with catalog installs

## [0.11.0] - 2026-09-21

### New

- **chat:** Copy complete code blocks

### Fixes

- **antigravity:** Scope sessions to worktree
- **antigravity:** Normalize workspace path
- **chat:** Keep copy confirmation during streaming
- **chat:** Preserve newer status after copying

## [0.10.0] - 2026-09-20

### New

- **models:** Add searchable live catalogs and favorites

### Fixes

- **ui:** Improve workspace and dialog layouts
- **ui:** Align accounts and space model favorites

## [0.9.0] - 2026-09-20

### New

- **accounts:** Manage authentication methods in shared account settings
- **gemini:** Run conversations with isolated google and api key accounts
- **antigravity:** Replace the discontinued gemini cli integration
- **antigravity:** Show account quota usage by model group
- **projects:** Clone and register catalog repositories

### Fixes

- **accounts:** Preserve unknown provider entries
- **gemini:** Open google login directly in the browser
- **antigravity:** Explain denied commands instead of reporting success
- **antigravity:** Allow automatic execution in ordinary conversations

## [0.8.0] - 2026-09-19

### New

- **feedback:** Add public bug reporting

### Fixes

- **chat:** Preserve request kinds and per-tab transcripts
- **cleanup:** Warn before deleting ignored files
- **files:** Clarify the finder button tooltip
- **settings:** Remove duplicate tool defaults

## [0.7.8] - 2026-09-18

### New

- **mcp:** Delegate tasks to agents in isolated workspaces
- **mcp:** Run workspace scripts and open previews
- **mcp:** Support external local agents

### Fixes

- **update:** Keep offered release current
- **relay:** Preserve requests after oversized input

## [0.7.7] - 2026-09-17

### New

- **workspaces:** Offer cleanup after archiving

### Fixes

- **chat:** Stop unresponsive dictation

## [0.7.6] - 2026-09-16

### New

- **tools:** Complete layered selection with project trust and provenance
- **tools:** Show the CLI's MCP servers as the picker's inherited base

### Fixes

- **tools:** Harden layered selection after adversarial review
- **tools:** Preserve inheritance and project trust

## [0.7.5] - 2026-09-15

### New

- **team:** Organization tab lists people and adopts a peer's new key automatically
- **chat:** Dictate messages through the microphone in the message box

## [0.7.4] - 2026-09-11

### New

- **open source:** Source code is public under MIT and updates now come from prometeucorp/prometeu

## [0.7.3] - 2026-09-11

### New

- **catalog:** Installs organization tools directly on desktop

## [0.7.2] - 2026-09-11

### New

- **settings:** Removes the Prometheus migration
- **browser:** Integrates browsing and element selection into chat

## [0.7.1] - 2026-09-10

### New

- **team:** A second Mac on the same account shares as your own device

## [0.7.0] - 2026-09-10

### New

- **feedback:** Asks for a connected account to send reports
- **attachments:** Pastes clipboard images into chat and workspace creation

### Fixes

- **tabs:** Selects the remaining conversation when a tab closes
- **pairing:** Stabilizes connections and improves mobile messaging

## [0.6.2] - 2026-09-10

### New

- **feedback:** Allows sending feedback with images and screen captures

### Fixes

- **chat:** Organizes controls in the conversation footer
- **tabs:** Keeps conversations accessible when opening a workspace after project files

## [0.6.1] - 2026-09-09

### New

- **remote control:** Lets you control workspaces from mobile devices

### Fixes

- **alerts:** Remove completion and comment sounds

## [0.6.0] - 2026-09-08

### New

- **collaboration:** Follow shared conversations from your phone

## [0.5.13] - 2026-09-08

### New

- **organizations:** Joins the only organization automatically

### Fixes

- **alerts:** Plays completion sound once per run

## [0.5.12] - 2026-09-08

### New

- **collaboration:** Protects shared content with end-to-end encryption
- **changes:** Makes reviewing diffs and preparing commits easier

### Fixes

- Preserves edits and sessions during concurrent operations

## [0.5.11] - 2026-09-07

### New

- **projects:** A folder without git can be a project too
- **ui:** Tabs, menu separators and compact density in the design system
- **ui:** Avatar with photo or glyph in the account menu and identity blocks
- **organizations:** Shares workspaces through Cloud organizations

### Fixes

- **changes:** Clicking a file no longer pushes the app header off screen
- **tabs:** Preserves clicks during workspace updates

## [0.5.10] - 2026-09-07

### New

- **catalog:** Share plugins, MCPs and skills by choice
- **sidebar:** Agent rows in the list fit on a single line

## [0.5.9] - 2026-09-07

### New

- **changes:** Shows the whole group's diff in one scroll
- **cloud:** Plugins, MCP and Actions follow your account across Macs

### Fixes

- **account:** Sidebar account button is compact

## [0.5.8] - 2026-09-07

### Fixes

- **chat:** Supports dragging screenshot thumbnails into conversations

## [0.5.7] - 2026-09-07

### New

- **account:** Connects an optional account through the browser
- **projects:** Opens the project files without creating a workspace

## [0.5.6] - 2026-09-06

### New

- **sidebar:** Multi-repo workspaces get a Sets group with a sliced avatar
- **terminal:** Free terminal becomes a center tab
- **changes:** Changes tab only shows up when you open it
- **actions:** Adds reusable agents and shared interface components
- **accounts:** Manages Claude and Codex accounts from the footer

### Fixes

- **alerts:** Prevents repeated sounds while agents are running

## [0.5.5] - 2026-09-05

### New

- **board:** Unnamed tabs show the model and what the agent is doing

### Fixes

- **conversation:** Stops repeating the first message when launching a workspace
- **conversation:** Bell stops ringing while Codex is still working

## [0.5.4] - 2026-09-05

### New

- **git:** Manage staging, commits and branches in the changes panel
- **sidebar:** Shows agents and their status per workspace
- **team:** Ships with a default relay for joining a team
- **workspaces:** Expands variety of generated branch names

### Fixes

- **desk:** Centers empty state on screen
- **codex:** Hides experimental feature warning when starting a session

## [0.5.3] - 2026-09-05

### New

- **distribution:** Signs app and publishes notes in both languages
- **collaboration:** Keeps comments beside shared sessions

## [0.5.2] - 2026-09-04

### New

- **projetos:** Permite remover projeto
- **conversa:** Mostra tokens acumulados por sessão
- **marca:** Adota nova identidade visual
- **sidebar:** Usa marca oficial e oculta etapa
- **mesa:** Mostra todas as conversas de pé na tela inicial

### Fixes

- **migração:** Mantém o texto da confirmação dentro da caixa
- **conversa:** Recolhe erros técnicos contínuos

## [0.5.1] - 2026-09-04

### New

- **migração:** Importa dados do Prometheus

## [0.5.0] - 2026-09-04

### New

- **Breaking:** **marca:** Apresenta o Prometeu como aplicativo independente
- **plugins:** Leva o marketplace de workspace ao Codex

### Fixes

- **cotas:** Exibe limites do codex por modelo
- **linear:** Usa cadastro OAuth do Prometeu

## [0.4.19] - 2026-09-04

### New

- **sidebar:** Mostra o provedor dos workspaces
- **viewer:** Abrir PDF e CSV na tela, direto da árvore de arquivos

### Fixes

- **viewer:** Trocar de PDF para CSV não deixa o PDF em cima da tabela
- **viewer:** Cabeçalho do CSV gruda no topo sem linha passando por cima
- **viewer:** Some a fresta de 1px acima do cabeçalho do CSV ao rolar
- **viewer:** PDF e CSV mostram só o conteúdo, e reabrir o CSV começa do topo

## [0.4.18] - 2026-09-03

### New

- **configurações:** Escolher o modelo, o esforço, os MCP e os plugins padrão

### Fixes

- **conversa:** Arrastar arquivos para o chat volta a funcionar

## [0.4.17] - 2026-09-03

### New

- **conversa:** Trocar o modelo e o esforço sem abrir conversa nova
- **plugins:** Instalar plugin pelo endereço do repositório, sem passar pelo CLI

### Fixes

- **conversa:** Marcar plugin ou MCP responde na hora, em vez de parecer travado

## [0.4.15] - 2026-09-02

### New

- **rodapé:** A cota aparece atualizada desde que o app abre, sem esperar conversa
- **ferramentas:** Cadastrar servidor de MCP em dois passos, vendo cada etapa
- **ferramentas:** Escolher por workspace quais plugins o agente carrega
- **issues:** Filtrar a lista por time

### Fixes

- **rodapé:** Manter a tela e o Mac acordados de verdade
- **conversa:** O que o app põe no ambiente do agente para de ser apagado
- **conversa:** Pergunta com opção longa não escapa mais do card
- **lançador:** Mantém controles dentro da caixa com branches longas
- **lançador:** Lista de issues volta a caber e mostrar os títulos

## [0.4.14] - 2026-09-02

### New

- **ferramentas:** A escolha de MCP passa a valer também nas abas do Codex
- **lançador:** Modelos do Claude Code acompanham o catálogo da conta

### Fixes

- **navegador:** Janelas do app aparecem por cima da aba de navegador
- **navegador:** Endereço digitado não escapa para o Chrome no primeiro redirecionamento
- **navegador:** A aba navega de verdade, sem despejar os anúncios da página no navegador do computador

## [0.4.13] - 2026-09-01

### New

- **ferramentas:** O app cadastra servidores de MCP, testa e entra nos que pedem login
- **ferramentas:** Escolha quais MCP o agente enxerga, e Configurações vira páginas
- **conversa:** O "+" abre o Finder e o arquivo vira anexo da fala

## [0.4.12] - 2026-09-01

### New

- **conversa:** Um "+" na caixa aponta um arquivo do workspace
- **lançador:** A branch do workspace novo tem nome de palavras, sem data e hora

### Fixes

- **conversa:** O rascunho da fala fica na aba em que foi escrito

## [0.4.11] - 2026-09-01

### New

- **navegador:** Botões de voltar e avançar na barra da aba

### Fixes

- **atalhos:** Funcionam com o cursor dentro da página, e ⌘W fecha a aba
- **lançador:** A branch já aberta em outro workspace avisa antes de criar

## [0.4.10] - 2026-09-01

### New

- **rodapé:** Quanto da cota de cada agente já foi, na barra de baixo
- **rodapé:** Memória, terminais e portas do app na barra de baixo
- **rodapé:** Escolher quando o Mac não pode dormir

### Fixes

- **rodapé:** A cota some da barra antes da primeira resposta do agente
- **rodapé:** Esclarece cotas e quando o Mac fica acordado

## [0.4.9] - 2026-08-31

### New

- **novidades:** O que mudou no app aparece dentro dele, e não só na página de releases

### Fixes

- **quadro:** PR continua aparecendo quando a branch do worktree foi renomeada
- **quadro:** Repositório some da lista de mudanças quando o filtro está ligado

## [0.4.8] - 2026-08-31

### New

- **arquivos:** Editar e salvar o arquivo aberto sem passar pelo agente
- **mudanças:** Duplo clique num arquivo mudado abre ele para editar
- **arquivos:** O arquivo abre pronto para escrever, e continua colorido
- **conversa:** O @ na caixa completa o caminho de um arquivo do workspace
- **conversa:** A lista do @ acerta melhor, e o arquivo recém-mexido vem na frente

### Fixes

- **conversa:** Mensagens não ficam presas ao retomar uma aba

### Performance

- **conversa:** A lista do @ aguenta um monorepo

## [0.4.7] - 2026-08-31

### Fixes

- **mudanças:** Arquivo não passa mais por cima do cabeçalho do repositório
- **barra:** Simplifica o topo e estabiliza seus estados
- **time:** Aviso de workspace fora do time não aparece mais sozinho

## [0.4.6] - 2026-08-30

### New

- **conversa:** Aba nova pode falar com outro modelo, sem sair do workspace
- **lançador:** A lista de modelos não tem mais "Modelo padrão" — escolhe-se sempre um
- **mudanças:** O painel diz se os commits já foram para o remoto
- **barra:** Um botão de PR só, com os PRs de cada repositório num menu

### Fixes

- **navegador:** Link clicado abre no navegador do computador, e a aba de dentro fica só no Run
- **lançador:** Branch do workspace novo leva o dia, e não repete nome já usado
- **mudanças:** Commit feito no terminal some da lista sem esperar o agente

### Performance

- **mudanças:** Workspace com muitos arquivos abre na hora e rola liso

## [0.4.5] - 2026-08-30

### New

- **mudanças:** Workspace com mais de um repositório mostra as mudanças de todos, uma seção por repo
- **mudanças:** A tela mostra a branch inteira contra a base, com "visto" por arquivo e filtro do que está fora de commit
- **lançador:** Workspace com mais de um repositório tem um PR por repo, e "Concluir" só quando todos entraram

### Fixes

- **mudanças:** As linhas de contexto do diff voltam a ser linhas, e não caixas
- **segurança:** Protege projetos, sessões e colaboração
- **interface:** Remove confirmação e recolhe erros técnicos

## [0.4.4] - 2026-08-29

### New

- **lançador:** Um workspace pode juntar mais de um repositório, cada um num worktree na mesma branch

## [0.4.3] - 2026-08-29

### New

- **conversa:** Escrever / na caixa lista os comandos e skills da sessão

## [0.4.2] - 2026-08-28

### New

- **quadro:** Compartilhar um workspace só com alguns colegas do time

### Fixes

- **conversa:** O texto da skill fica dentro do card dela, não como mensagem

## [0.4.1] - 2026-08-28

### New

- **quadro:** Pling e bolinha no Dock quando um agente para ou uma nota te marca

### Fixes

- **quadro:** Escolher um nome na lista do @ troca o que foi digitado em vez de repetir
- **chat:** Nota nova rola a conversa até o fim

## [0.4.0] - 2026-08-28

### New

- **Breaking:** **quadro:** Remove o Kanban e usa Issues como tela inicial
- **conversa:** A conversa e o painel ganharam um novo desenho

### Fixes

- **codex:** Aceita caminhos absolutos e omite logs duplicados
- **conversa:** Cada workspace lembra se a caixa estava em fala ou nota
- **setup:** Preparar um worktree novo não quebra mais no meio

## [0.3.1] - 2026-08-28

### New

- **conversa:** O trabalho seguido do agente vira um cartão só

### Fixes

- **time:** Digitar @ na nota escreve o @, e escolher o nome completa ele
- **time:** Nota que não sai avisa, em vez de sumir com o que você escreveu

## [0.3.0] - 2026-08-28

### New

- **quadro:** Marcar o vermelho na limpeza apaga o worktree do mesmo jeito
- **lançador:** Escolher um modelo GPT roda a sessão no Codex
- **conversa:** A conversa vira chat desenhado pelo app, com plano, pergunta e notas do time dentro dela
- **time:** Quem abre a conversa de um colega recebe a conversa inteira, não só o fim
- **conversa:** Perguntas do agente em abas, uma por pergunta, como na TUI
- **conversa:** A fala em espera do setup, o que roda em segundo plano, a compactação e o diff aparecem na tela
- **conversa:** /context vira um painel — barra por categoria e seções dobradas por servidor
- **conversa:** Escolher um GPT abre a conversa no Codex, com o mesmo chat
- **conversa:** O Codex faz pergunta com card, como o Claude Code

### Fixes

- **conversa:** A primeira fala vai assim que a conversa sobe, e as seguintes não ficam presas
- **conversa:** O texto do agente quebra linha, chega sem tremer e mostra que está trabalhando
- **conversa:** Abrir "Pensando…" mostra o pensamento
- **conversa:** O caret some quando a mensagem termina, e "Pensou" perde a moldura tracejada
- **conversa:** Reabrir uma conversa não deixa a última mensagem "chegando"

### Performance

- **lançador:** Criar sessão abre na hora e o worktree prepara por trás

## [0.1.14] - 2026-08-26

### New

- **time:** Criar um time, entrar com o código e ver quem está online, em Configurações
- **quadro:** Compartilhar um workspace com o time, e ver quem está olhando
- **terminal:** Abrir a conversa de um colega ao vivo, com a rolagem inteira e o teclado liberado
- **notas:** Comentar uma sessão — a sua ou a de um colega — citando o trecho do terminal
- **quadro:** Os arquivados saem da barra e ganham uma tela com busca
- **dock:** Open abre o run numa janela do próprio app, e ⌥-clique no navegador
- **quadro:** O Run abre numa aba de navegador, ao lado da conversa
- **quadro:** A aba de navegador ganha barra de endereço
- **quadro:** Pergunta, plano e permissão ficam no terminal, sem card por cima

### Fixes

- **time:** Dono que volta acorda o que compartilhou, e id de colega não colide com o seu
- **quadro:** Limpar worktrees abre na hora e deixa de listar quem roda no próprio clone
- **dock:** A porta reservada nunca cai numa que o navegador recusa

## [0.1.13] - 2026-08-26

### New

- **workspace:** Worktree novo já nasce com o .env do projeto
- **workspace:** PR aberto da branch aparece na barra e leva até ele no navegador
- **lançador:** Workspace novo ganha nome escrito pelo agente
- **quadro:** O PR que entrou vira "Concluir", e a barra devolve os worktrees ao disco

### Fixes

- **quadro:** "Devolver worktrees" vira linha da barra, em vez de ícone que só o mouse achava
- **quadro:** A limpeza de worktree se chama "Limpar worktrees" na tela inteira

## [0.1.12] - 2026-08-25

### New

- **quadro:** Barra lateral agrupa os workspaces por projeto, com a etapa na linha

## [0.1.11] - 2026-08-25

### New

- **dock:** Worktree herda o settings.toml do clone, e a porta do Run não se repete entre worktrees
- **idioma:** O app fala inglês, e começa no idioma do computador
- **issues:** Recolher grupo de issues, e o grupo fechado continua fechado
- **updater:** Botão "Buscar atualizações" em Configurações, com a versão e a hora da última busca

## [0.1.10] - 2026-08-24

### New

- **painel:** Arrastar a borda esquerda muda a largura do painel da direita
- **dock:** Botão Open abre o run no navegador enquanto ele está de pé
- **workspace:** Botão Open PR pede o pull request à conversa ativa

## [0.1.9] - 2026-08-24

### New

- **configurações:** Conectar o Linear pela nova tela de configurações
- **issues:** Aba com as issues do Linear no seu nome, e criar workspace a partir de uma
- **lançador:** Sem a seção Detalhes — nome, branch e etapa saem sozinhos
- **lançador:** Escolher uma issue do Linear no próprio lançador

### Fixes

- **updater:** Clicar em reiniciar depois de baixar a atualização reinicia o app de verdade

## [0.1.8] - 2026-08-23

### Other

- Tira o aviso de "solto no seu clone" do rodapé
- O card mostra quantos tokens de contexto a conversa tem

## [0.1.7] - 2026-08-23

### Other

- Arrastar card entre colunas volta a funcionar
- Marcar o package-lock junto com o package.json
- Modelo, esforço e plan mode no rodapé, e sempre solto
