<!--
All release notes live in this file, newest version on top.

One section per version, with the heading always written as "## <version> · <YYYY-MM-DD>".
Under it, plain Markdown: "-" for bullets, **bold** for emphasis, and small headings such as
"### New" / "### Improved" / "### Fixed" to group the changes. To add a release, copy this
block and paste it at the very top of the file:

## 0.4.18 · 2026-12-05
### New
- Something new
### Fixed
- Something old

Versions 0.4.7, 0.4.8 and 0.4.10 were never released on their own: their changes
shipped inside 0.4.9 and 0.4.11, which is why the list skips those numbers.
-->

## 0.4.21 · 2026-12-08

### New
- Rewrite review: the toolbar adds "Rewrite whole document", and selected text offers "AI rewrite selection". The AI only proposes changes; you weigh them in the body, where the original is struck through and the proposal underlined.
- Each change can be accepted, rejected, rewritten or refined; a whole document can be accepted in one edit that undoes in one step.
- Proposals are saved with the document, so closing the review or reopening the document picks up where you left off. A spot whose text, formatting or comments changed underneath is marked "Needs check" instead of being written.
- The Agent gains a "Review edits" permission: it touches only the document you referenced and opened, and only proposes rewrites. The other two levels are now "Confirm before changes" and "Full access".
- Long conversations compact themselves: near the context limit, history becomes a handover summary that keeps goals, settled decisions and open items, so the task continues. Old tool results leave the context and are re-read by range when needed.
- The per-turn usage panel shows input, output, cache hits, reasoning, model requests, context compactions and time.
- Services that only expose the Responses API work now: point the Base URL at `/v1/responses` and requests switch to that protocol.
- The AI image workbench is rebuilt: tasks show progress and saved count, and you can stop one, keep partial results, reuse its settings or regenerate. Images land in the asset library.
- Model settings take several models at once, or every model the endpoint returns, with context capacity bounded by the limit the API reports.
- The Agent composer inserts prompt templates from the prompt library, and a referenced file opens in the creation area with one click.

### Improved
- Agent tool arguments are validated against the full JSON Schema (enums, ranges, lengths, patterns, oneOf and more), with every problem listed at once. Canvas batches report style errors by operation index and still commit as one transaction.
- Reading a Word document beyond the byte budget returns a structural preview plus a continuation link, instead of a half-cut node.
- Web fetch returns the complete extracted text by default and continues by offset when a range is requested.
- The third-party model notice is a hint in settings now, not a checkbox required before every use.
- Connection and context-limit messages are one line each, and an unknown limit says plainly to enter the capacity the service actually runs.

### Fixed
- Fixed code block cards being nearly invisible in the light Breeze Magazine theme.
- Fixed a missing npm reporting only a generic error; it now shows the actual path and the error output.

## 0.4.20 · 2026-12-05

### New
- Keep window on top: a pin button in the window controls holds the current window above other apps, so you can check references without switching back and forth. In a Wayland session the system window menu handles this instead.
- The text editor can set a Chinese font and a Latin/number font separately — Songti for Chinese with a monospaced font for code and numbers, for example; "Reset typography" goes back to following the editor.
- The text editor can format code: JSON and XML are re-indented, and bracketed languages such as Java, Go, Rust and CSS are re-indented to the current indent width. Invalid content gets a message and the text is left untouched.
- The browser's default favorites add WeChat Official Account and Bilibili.

### Improved
- Plugin views now open beside the editor on the right by default, so you see the result as you write; switch to a separate window once under Plugins → Entry points and display.
- Closing a side-by-side or popup plugin view now hides the window before tearing it down, so no error frame flashes.

### Fixed
- Fixed weak contrast on some text, borders and dividers in the dark theme.
- Fixed mind maps embedded in a dark document being drawn with the light palette (a row of white second-level nodes); they now follow the app appearance unless "follow appearance" is turned off in the map.

## 0.4.19 · 2026-12-03

### New
- The article editor gains block handles: drag one to move a whole block (arrow keys work too), and collapse or expand everything under a heading from the handle on its left, which makes long documents easier to navigate.
- Settings → About updates adds "Release notes", which opens the changelog on the official site in your system browser.

### Improved
- Online updates are steadier: update information comes from a single source, and a failed check now says "Update check failed" and offers a "Download the latest version from the website" link instead of a generic error.
- Folders are read on demand: entries load when you expand a folder, a failed read can be retried, and long folders offer "Show more".

## 0.4.18 · 2026-12-03

### New
- Plugins can sit beside the editor on the right, so you can write and review at once; the main window reopens the last document after a restart.
- Plugin API revision 9: a plugin view can bind to the current document and open next to the editor or in its own window, with document and selection review plus range rewrites that the host verifies before writing back.
- The plugin page gains "Entry points and display": choose how document views open and where plugin feature entries appear; changes apply the next time.

### Improved
- Opening a document no longer rescans the whole folder.
- The writing area scrolls with the cursor.
- Input methods and windows: the AI dialog popup is positioned more accurately, window dragging and resizing are steadier, and plugin windows handle display and renderer failures more reliably.

### Fixed
- Wiki links no longer trigger completion inside code blocks, and completion no longer closes by mistake.
- Web search and page reading: queries are no longer pulled off course by generic words such as "official site" or "download", and pages are decoded using the encoding they declare.

Plugins that use revision 9 must declare a minimum client version of 0.4.18; existing plugins keep their behaviour.

## 0.4.17 · 2026-11-30

### New
- PDF: "Protect document" sets an open password and a permissions password, with separate switches for printing, copying, editing, annotating, filling forms and page assembly.
- PDF: "Remove encryption" lifts protection after the current password is verified.
- Android builds can now update in place, using the same release feed and signature checks as the desktop app.

### Improved
- Redaction now removes content instead of hiding it: text and images inside the marked area are deleted from the page, so copying and searching no longer recover them.
- The PDF toolbar groups protect and remove-encryption under "Document", with icons and hints matching the other document actions.

### Fixed
- Edited PDFs are saved next to the original file instead of always landing in the "PDF" folder.
- Fixed an export being skipped when the result was byte-identical to an existing file.

## 0.4.16 · 2026-11-30

### New
- Creation-area folders can be reordered by dragging: drop on the insertion line, or hover a target folder in the sidebar to move and reorder in one gesture.

### Improved
- Custom order syncs with the workspace; renaming keeps the position, files added outside the app append to the end, and editing never reshuffles the list.
- AI can do more with mind maps and canvases: deep-merge node properties (notes, links, icons, images, formulas, summaries, relations), switch view themes, delete whole branches, and edit or delete existing connectors.
- Vim mode can return to normal mode with Esc while a Chinese IME composition is still active.

### Fixed
- Fixed documents occasionally opening in the wrong pane when switching between split views and windows.

## 0.4.15 · 2026-11-29

### New
- Word documents: create or import `.docx` files and edit them with Home / Insert / Layout / References / Review / View tabs, including image sizing and wrapping, cropping, captions, links, and full table formatting.
- Document export: send a document to Word, PDF, images and more straight from the creation area, keeping heading levels, tables and image layout.
- Word and PDF translations: a translated PDF can be saved as a real Word file inside the workspace for further editing, Q&A and export.
- Plain-text writing: a new TXT file opens a full-page editor with autosave, comments, version history, AI rewriting, Vim and flow mode.
- Creation-area file preview: text files (including extensionless files recognised by content) open the editor directly; other formats show file details plus "Open with default app" and "Show in file manager".

### Improved
- New files with a duplicate name are numbered automatically, for articles, folders and Word documents alike.
- The text editor writes back using the file's original encoding and line endings, with a hash as an optimistic lock so outside edits are never silently overwritten.
- The PDF translation menu and reader toolbar were reorganised, making it easier to switch between the original page and its translation.

## 0.4.14 · 2026-11-27

### New
- Device review for licences: when you switch machines or exceed the device limit, you can submit a review from the licence page instead of reinstalling everything.

### Improved
- PDF translations split image regions more accurately, so figures and captions stay in one piece.
- The release pipeline now verifies installers and download links, failing at build time when a file is missing or a link is dead.

### Fixed
- Fixed licence verification failing on Linux, where an installed app could not be activated.

## 0.4.13 · 2026-11-26

### Improved
- Interface details: small issues in creation cards, the writing heatmap, translated PDF pages and virtual scrolling.
- The updater and shutdown sequence now wait for saves and background tasks to finish, so an update is no longer interrupted halfway.

### Fixed
- Fixed missing runtime dependencies in the Linux package, which made activation fail after installing.

## 0.4.12 · 2026-11-25

### New
- Multiple workspaces: open any ordinary folder as a workspace and switch between them, each keeping its own sync and display settings.
- Custom ordering in the creation area: files and folders at the same level mix in your own order, synced with the workspace.
- PDF bookmarks: build an outline from heading levels and write it back into the PDF, or edit bookmarks by hand.
- AI can now read and write files across the workspace, not just a single article.

### Improved
- Licences are verified by device signature, so activation on the desktop matches your account on the website.
- The Windows installer pages were rebuilt; install, cancel and silent install are all more reliable.
- PDF citation jumps are more precise: clicking a page number in an AI answer lands on that page with the source highlighted.

### Fixed
- Fixed favourites, tags and ordering leaking between workspaces.

## 0.4.11 · 2026-11-22

### New
- Renamed to BigLazyCat Writer (大懒猫写作), with the new name in the splash screen, installers and interface.
- PDF margin notes: jot notes in the blank area beside a page, saved automatically, with a one-click show/hide for the whole document.
- Underlining joins highlighting as a markup style for selected PDF text; "Add to note" creates and opens the note right next to the passage.
- Ask AI about a PDF with a scope: selection, current page, a page range or the whole document. Page citations in answers are clickable, checked against the source first and marked "unverified" when they do not match.
- A mind-map panel in the article editor (Ctrl+Shift+M) builds a read-only map from headings, paragraphs, lists and tables in real time.
- Code blocks became cards: pick or auto-detect the highlighting language, copy in one click, toggle wrapping.
- The slash menu was redesigned: common inserts sit in a basic group with colour icons, and keyboard movement across the multi-column grid is smoother.
- Plugins can declare their own icon; plugin details gain "Where it appears", letting you place each feature in the editor toolbar, context menu or side panel with its own shortcut.

### Improved
- The old "AI reading" sidebar inside the PDF reader is gone; PDF Q&A is handled by the AI assistant on the right, and old note drafts convert to margin notes automatically.
- Before AI changes an article's status, synopsis, properties or tags, you see an old → new comparison per article, with batch cleanup by folder.
- Content below the cursor transitions smoothly when typing changes the text above it; repeated Ctrl+A progressive selection is off by default.
- The built-in browser start page links to the official site, and the activation page and read-only purchase prompt point to the official store.

### Fixed
- Fixed some external AI (MCP) clients failing to connect, and added PDF reading tools for them.
- Filled in missing English translations for update prompts, editor theme names, the AI panel and licence messages.

## 0.4.9 · 2026-11-20

### New
- To-dos: inbox, this week and today, with steps, notes, due dates, reminders, repeats and priorities.
- To-dos and writing connect: link an article to a task, turn selected editor text into a to-do, and start a pomodoro on a task.
- Quick add understands "tomorrow", "Wed", "!!" and "#tag"; task rows can be dragged into order.
- Plugin store: browse, install and update plugins inside the app, with a compact multi-column layout.
- Voice workshop plugin: read articles aloud with on-device voices and turn them into a podcast.
- Local OCR and translation plugins: recognise text in images and PDFs, keep paragraph positions and translate between Chinese and English.
- Mobile: bottom navigation and a to-do page, with reminders and batch actions.

### Improved
- Plugins can request OCR document, translation and speech capabilities from the desktop app, so scanned PDF pages get OCR previews too.
- AI entry points now share a single four-point sparkle icon.

## 0.4.6 · 2026-11-16

### Improved
- Newspaper theme chapter titles use a single underline; tag input accepts candidates outside the library and no longer misfires during IME composition.
- Mobile multi-select is consolidated into one shared toolbar, with the pin icon as its own component.
- The portal download area uses fixed GitHub / Gitee direct links, and the help centre gained plugin and SDK reference pages.

### Fixed
- Fixed blank previews for Chinese code blocks.
- Fixed the selection bubble popping up when switching chapters.
- Fixed assorted layout and packaging issues.

## 0.4.5 · 2026-11-14

### New
- Plugin system: plugins can add editors, toolbar buttons, panels and background capabilities, declaring permissions and menu entries in a manifest.
- Typesetting export and WeChat Official Account publishing became separate, installable plugins.
- Plugin SDK, plugin template project and user guide ship alongside.

### Improved
- Node access is scoped per plugin on the desktop, so a plugin can only call the interfaces it declared.

## 0.4.4 · 2026-11-12

### Improved
- Consistent icons across the interface, including a dedicated PDF file icon, with the AI panel, mind map and image library brought in line.
- The creation tree remembers its expanded state and display preferences.
- AI web fetch and search prefer the built-in browser engine, with no extra Chromium or search API key required.
- The update panel and installer cancellation flow are more reliable.

### Fixed
- Fixed remote sync not shutting down cleanly after switching workspaces.

## 0.4.3 · 2026-11-11

### New
- AI chat accepts images and can cite articles as context.
- Use `@` in AI chat to point at a document, folder or asset.
- Article properties: status, synopsis, tags and custom properties in one place, with AI able to batch-edit them on request.

### Improved
- Stronger online retrieval for the built-in AI.
- The update panel was rebuilt with clearer release notes and download progress.

## 0.4.2 · 2026-11-10

### Improved
- The installer stays sharp at any display scale, the progress bar keeps moving while unpacking, and the window is no longer flagged as unresponsive or raised above other apps.
- Windows ships both installer and portable builds, Linux both deb and AppImage, macOS separate builds for Apple silicon and Intel, all under 100MB.
- Mobile multi-select shares one entry point for pinning and favourites.

### Fixed
- Fixed a blank line before a code block refusing to delete with backspace.

## 0.4.1 · 2026-11-09

### Improved
- Reworked the layout and spacing of the creation tree, the move dialog and settings, so narrow windows read more clearly.
- The move dialog can search target folders and create new ones.
- Linux gains a deb updater that follows the system package manager.

### Fixed
- Corrected workspace file scanning and sync scope, fixing files that were skipped or processed twice across Git / WebDAV / S3.

## 0.4.0 · 2026-11-08

### New
- Favourites: star a work card to save it, review them all on one page, with guidance when the list is empty.
- Pinning: pinned files and folders come before unpinned entries while keeping their relative order, and can be unpinned at any time.
- Favourites and pins live inside the workspace and sync to other devices over Git, WebDAV or S3.

### Improved
- Marks follow a work when it is renamed or moved, and are cleared when it is deleted.
- Updates prefer GitHub and fall back to Gitee, with SHA-256 and Ed25519 signature verification.

## 0.3.2 · 2026-11-08

- Windows updates prefer GitHub and switch to Gitee when the check or download fails.
- A download that receives no data for 30 seconds switches sources and restarts with the full package.
- Both sources use the same package, SHA-256 digest and Ed25519 signature; mismatched versions or files are rejected on switch.
- The background job only checks for updates; downloading and restarting still need your confirmation.

## 0.3.1 · 2026-11-08

- Windows can check for updates from Settings → About or the tray menu.
- Update packages are verified with SHA-256 and an independent Ed25519 signature; downloads save your work and apply on restart.
- A version can be skipped; the daily background check never downloads on its own.
- The Windows Claude host component updates together with the app.

## 0.3.0 · 2026-08-11

The first release, which set the shape everything later builds on:

- Local Markdown writing: a multi-tab editor, chapter and folder tree, backlinks, full-text search and tags.
- Creation area: articles, images, canvases, mind maps and decks in one place, with import and export.
- AI assistant: reads and writes articles, searches the web, rewrites through prompt templates, and exposes MCP to external AI clients.
- PDF reader: annotations, translation and OCR, connected to the writing area.
- Typesetting and publishing: one-click layout, export to Word / PDF / images, and direct publishing to WeChat Official Accounts.
- Sync across devices over Git, WebDAV or S3, sharing one workspace between desktop and mobile.
- Themes and focused writing: multiple themes and wallpapers, focus mode, pomodoro, Vim keybindings.
- Desktop on Windows, macOS and Linux, plus a mobile app for writing and reading.
