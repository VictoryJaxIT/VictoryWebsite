# Victory Lutheran Church — public baseline

Faithful public-site migration from https://victorylutheran.org/ into Next.js App Router / TypeScript. Read [AGENTS.md](AGENTS.md) before editing.

For shared development, follow [CONTRIBUTING.md](CONTRIBUTING.md). Every reusable component owns a folder, and shared formatting commands keep changes consistent across developers.

**New to the codebase? Start with the [developer index](docs/README.md)** for section ownership, direct page links, and where to make common changes.

Navigation sections own their page components under [features/](features/README.md). See the [route ownership map](docs/architecture/route-map.md) to find the folder for any public page.

Before launch, review the [dependency and integration audit](docs/architecture/dependencies-and-integrations.md) for API requirements, provider ownership, registration/podcast gaps and dependency security findings. The current baseline requires no API keys.

## Styling conventions: Tailwind going forward

Keep Tailwind and its PostCSS integration as development dependencies. **Tailwind utilities in JSX are the default for new or substantially updated components**, including layout, spacing, typography, colors and responsive behavior. This keeps everyday presentation visible alongside the component structure.

- Every component still owns its own folder. Tailwind does not change the project's feature/component organization, and a separate CSS file is optional.
- Use colocated CSS Modules for complex animations, specialized selectors, or styling that is clearer in CSS. Avoid defining the same property in both utilities and a CSS Module on the same element.
- Keep fonts, global resets and accessibility defaults shared. Captured migration layout CSS is no longer shipped; use the shared TSX/Tailwind components for public layouts.
- Reuse the shared colors, fonts and spacing conventions. Existing design tokens live in `styles/globals.css`; connect Tailwind theme values to those shared tokens rather than maintaining a second, conflicting palette.
- Check affected pages at desktop and mobile sizes when changing styling, especially where utilities meet existing unlayered migration CSS.

**Current setup:** Tailwind is active through `styles/tailwind.css`, imported last by `styles/index.css`. Use prefixed utilities such as `tw:flex`, `tw:md:grid-cols-2`, and `tw:bg-victory-gold`. The theme reuses existing color and width tokens. Preflight is intentionally omitted to preserve the migrated pages. Utilities are unlayered so they can override the existing unlayered base rules through normal specificity; the `tw:` prefix avoids legacy class-name collisions. The homepage body uses Tailwind; the hero retains CSS Modules for its crossfade and specialized layout.

See [CONTRIBUTING.md](CONTRIBUTING.md#where-code-belongs) for folder conventions. PostCSS remains part of the CSS build tooling; it is not an alternative to colocated CSS or Tailwind.

## Developer setup: first time

### Install the tools

1. Install [Git](https://git-scm.com/downloads).
2. Install [Node.js 24 LTS](https://nodejs.org/en/download), which includes npm. The project requires Node.js 24+; use version 24 for consistency with the baseline.
3. Install [Visual Studio Code](https://code.visualstudio.com/download). On Windows, enable the installer option to add VS Code to PATH, then restart your terminal. See the [Windows setup guide](https://code.visualstudio.com/docs/setup/windows).
4. Make sure your GitHub account has access to `victorylutheranjax/victory-website`. Accept any repository invitation before cloning.

Open PowerShell or a terminal and verify:

```sh
git --version
node --version
npm --version
code --version
```

Set your commit identity once on your computer. Replace these examples with your name and your GitHub-associated email (or GitHub's private noreply email):

```sh
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

These settings identify commits; they do not sign you in to GitHub. Complete the Git credential manager/browser sign-in when prompted during clone or push.

### Connect your GitHub account

Each developer must use their own GitHub account with access to this repository. For the HTTPS clone workflow below, use Git's credential-manager browser sign-in. If that is unavailable or the saved login has expired, install [GitHub CLI](https://cli.github.com/) and run:

```sh
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git --hostname github.com
gh auth status
```

Complete the browser sign-in using the correct account. `setup-git` configures Git to use the CLI's credentials for HTTPS. See the official [login](https://cli.github.com/manual/gh_auth_login) and [Git credential setup](https://cli.github.com/manual/gh_auth_setup-git) instructions. Do not put a token in a remote URL, README or chat.

If your existing checkout uses SSH, HTTPS login does not unlock its SSH key. Either keep the working SSH configuration or deliberately switch that checkout to HTTPS:

```sh
git remote -v
# Only when choosing HTTPS for this existing checkout:
git remote set-url origin https://github.com/victorylutheranjax/victory-website.git
```

For an existing `github-church` SSH alias, test with `ssh -T git@github-church`; standard GitHub SSH uses `ssh -T git@github.com`. The success message identifies the authenticated account and says GitHub does not provide shell access; exit code 1 is normal for this test. See [GitHub's SSH test guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection). Each developer needs their own registered key; the alias and key filename are machine-specific.

### Clone and open the repository

In a terminal, navigate to the parent folder where you keep projects, then run:

```sh
git clone https://github.com/victorylutheranjax/victory-website.git
cd victory-website
git switch main
git pull --ff-only origin main
code .
```

Clone only once. On later visits, open the existing `victory-website` folder in VS Code. If `code .` is unavailable, use **File → Open Folder** instead. On macOS, the Command Palette has **Shell Command: Install 'code' command in PATH**; see the [VS Code setup instructions](https://code.visualstudio.com/docs/setup/mac).

Use the HTTPS clone URL above for a new checkout. The original developer's remote uses the local SSH alias `github-church`, which requires that developer's SSH configuration and is not needed on your computer. The initial download includes local media, so allow time for approximately 464 MB of application assets.

**Before editing or starting development, [switch to your own branch](#switch-to-your-own-branch-before-editing).** The clone steps only prepare the shared baseline on `main`.

### Set up VS Code and dependencies

Open **Terminal → New Terminal** in VS Code. Make sure it is in the repository root, where `package.json` is located. Install these optional editor extensions from the Extensions view:

- **ESLint** (`dbaeumer.vscode-eslint`) for code diagnostics.
- **Prettier - Code formatter** (`esbenp.prettier-vscode`) for the checked-in formatting rules.
- **EditorConfig for VS Code** (`EditorConfig.EditorConfig`) for shared indentation and line endings.

If using format on save, choose Prettier as the default formatter. The project includes `.editorconfig`, `.prettierrc.json` and `.prettierignore`; keep these shared settings consistent. Read [AGENTS.md](AGENTS.md) and the [developer index](docs/README.md) before editing.

```sh
npm ci
npm run dev
```

`npm ci` installs the exact dependency versions in `package-lock.json`. Use it for initial setup and after pulling dependency changes. A global Next.js or TypeScript installation is not required.

Open http://localhost:3000. Save an edited file to see the development server update the page. Keep that terminal running; use a second terminal for Git and checks. Press **Ctrl+C** to stop the server. For a production preview, stop the development server first, then run:

```sh
npm run lint
npm run build
npm start
```

No environment variables, database, authentication, admin portal or CMS are required. The application uses checked-in static content, local images/fonts/documents/audio, and original external integration URLs. It does not fetch WordPress during builds or requests.

## Daily Git workflow

Each developer works on their own branch and opens a pull request into `main`. The examples use `brendan`; replace it with your own branch name, such as `jarrett`, throughout. Coordinate edits to shared files even when working on separate branches.

| Developer | Local working branch | Remote tracking branch | Pull from        | Push to          |
| --------- | -------------------- | ---------------------- | ---------------- | ---------------- |
| Brendan   | `brendan`            | `origin/brendan`       | `origin brendan` | `origin brendan` |
| Jarrett   | `jarrett`            | `origin/jarrett`       | `origin jarrett` | `origin jarrett` |

These are the agreed branch names, not a claim that every remote branch already exists. Create or track your branch using the matching case below. Never run the other developer's example unchanged. `git pull origin brendan` integrates into whichever branch is currently checked out; it does **not** switch branches for you.

### Switch to your own branch before editing

After cloning, or when returning to the project, check your working tree and discover available branches:

```sh
git status
git fetch origin
git branch --all
```

Commit unfinished work on its intended branch or stash it before switching. Uncommitted edits can otherwise follow you to another branch. Stop the development server before switching and restart it afterward.

**If your branch already exists locally:**

```sh
git switch brendan
git pull --ff-only origin brendan
```

**If it exists on GitHub as `origin/brendan`, but not locally:**

```sh
git switch --track origin/brendan
```

This creates a local copy of the existing remote branch and sets up tracking. Choose only the case that applies.

**If your branch does not exist anywhere yet**, create it from the latest shared baseline with a clean working tree:

```sh
git switch main
git pull --ff-only origin main
git switch -c brendan
git push -u origin brendan
```

`-c` creates and switches to the branch. `-u` sets its remote upstream for future pulls and pushes. Jarrett would use `jarrett` instead of `brendan`. Do not create a new branch if your branch already exists.

Before making changes, verify:

```sh
git branch --show-current
git status
```

The active branch should be yours, not `main` or the other developer's branch. In VS Code, you can also click the branch name in the bottom-left status bar to select an existing branch. Confirm the result in the terminal.

### Before starting work: pull the latest code

```sh
git status
git switch brendan
git branch --show-current
git pull --ff-only origin brendan
git fetch origin
git merge origin/main
```

Confirm you are on your own branch and the working tree is clean. Pull updates your branch from its remote copy; merging `origin/main` brings in reviewed work without rewriting already-published commits. Resolve conflicts before continuing. If the fast-forward pull reports divergent history, inspect it with the other developer instead of forcing it. After dependency changes, stop the server and run `npm ci` again.

### Review, validate and commit your work

Use VS Code's **Source Control** view to inspect file diffs, or run:

```sh
git status
git diff
npm run format
npm run format:check
npm run lint
npm run build
```

Run the relevant [content/browser checks](docs/migration/validation.md) when changing pages, navigation or content. Stop the development server before building, since both use `.next/`, then restart it afterward.

Stage only the files intended for this commit. Replace the example paths with the actual files you changed:

```sh
git add "features/about/pages/StaffPage/StaffPage.tsx" "README.md"
git diff --cached
git commit -m "Describe the change clearly"
```

`git add` selects changes for a commit; `git commit` saves them locally. Review untracked files in `git status` too: they do not appear in ordinary `git diff`. Keep related source, styles and documentation together. Do not stage credentials, `.env` files, `node_modules`, `.next`, or raw `mirror/` captures.

### Pull again and push your commit

After committing, with a clean working tree:

```sh
git switch brendan
git branch --show-current
git pull --ff-only origin brendan
git push -u origin brendan
git status
```

If pulling changes files, rerun the relevant checks before pushing. After the first upstream push, `git push` is sufficient. Push uploads committed work to GitHub; it does not upload uncommitted edits or itself deploy the website. Do not force-push to resolve a rejected push.

On GitHub, open **Pull requests → New pull request**, choose **base: main** and **compare: brendan** (or your branch), review the diff, describe the change and checks, and request review from the other developer. Merge through the team's review process. Do not push development work directly to `main`. After the pull request is merged, repeat the daily update steps on your branch before starting more work.

For Jarrett, the corresponding update/push commands are below. Run them from a clean working tree, and validate any incoming changes before pushing:

```sh
git switch jarrett
git pull --ff-only origin jarrett
git fetch origin
git merge origin/main
# After reviewing, validating and committing your changes:
git push -u origin jarrett
```

Check `git branch -vv` after setup: Brendan's branch should track `[origin/brendan]`, and Jarrett's should track `[origin/jarrett]`. Plain `git pull` and `git push` are appropriate only after verifying that upstream. Pulling your own branch and merging `origin/main` are separate operations; merging does not switch you onto `main`.

### Temporarily save unfinished edits

```sh
git stash push -u -m "Work in progress before pulling"
git pull --ff-only origin brendan
git fetch origin
git merge origin/main
git stash pop
```

Stash saves unfinished tracked and untracked edits locally; `pop` reapplies them. It is not a remote backup. Run each step only after the previous one succeeds. If you stashed to switch branches, return to the original branch before popping that stash. Resolve any reported conflicts before continuing.

### If a merge reports conflicts

Run `git status`, open each conflicted file in VS Code, and use the merge editor or edit the conflict markers manually. Preserve the intended changes from both developers, then stage each resolved file:

```sh
git add "path/to/resolved-file"
git merge --continue
```

Once the merge finishes, validate and push your branch. To stop an in-progress merge and return to its starting state, use `git merge --abort`. Stash conflicts are resolved and staged normally; they do not use `git merge --continue`. Ask the other developer when the intended combined change is unclear.

### Quick command reference

| Command                             | Purpose                                       |
| ----------------------------------- | --------------------------------------------- |
| `git status`                        | See branch, changed files and staged changes  |
| `git diff`                          | Review unstaged tracked changes               |
| `git diff --cached`                 | Review staged changes                         |
| `git switch brendan`                | Switch to your existing local branch          |
| `git switch --track origin/brendan` | Check out your existing remote branch locally |
| `git switch -c brendan`             | Create your branch from the current commit    |
| `git branch --show-current`         | Confirm the active branch                     |
| `git pull --ff-only origin brendan` | Update your branch from its remote copy       |
| `git add "path/to/file"`            | Stage a specific file                         |
| `git commit -m "Message"`           | Save a local commit                           |
| `git fetch origin`                  | Refresh remote branch information             |
| `git merge origin/main`             | Bring the shared baseline into your branch    |
| `git push -u origin brendan`        | Publish your branch and set its upstream      |
| `git log --oneline -5`              | See the five most recent commits              |

VS Code also provides diff review, staging and commits through its [built-in Source Control view](https://code.visualstudio.com/docs/sourcecontrol/overview).

## Setup troubleshooting

- **Repository not found / permission denied:** verify your GitHub account has access and that you cloned the HTTPS URL above. For an existing checkout, inspect its URL with `git remote -v`.
- **`npm.ps1` cannot run in PowerShell:** use `npm.cmd ci` / `npm.cmd run dev`, or choose Command Prompt from VS Code's terminal dropdown. No machine-wide execution-policy change is needed.
- **`node`, `git` or `code` is not recognized:** restart VS Code and your terminal after installing the tool, then check its PATH setup.
- **Port 3000 is busy:** stop the other local server or run `npm run dev -- --port 3001`, then visit http://localhost:3001.
- **Dependency errors after pulling:** verify `node --version` is 24 or newer, stop the server, and run `npm ci`.
- **Browser validation cannot launch:** `check:browser` and `check:pages` use installed Microsoft Edge. Start the site first and use `SITE_URL` as shown in the [validation guide](docs/migration/validation.md).

## Migration reference

```sh
npm run mirror
# Quick live page/style discovery check, reusing captured media:
npm run mirror -- --refresh-pages
# Fetch a fresh snapshot instead of reusing successful captures:
npm run mirror -- --refresh
```

Raw reference files are stored in ignored `mirror/`. The mirror is sequential, rate-limited, rerunnable and restricted to the Victory domain. Third-party services are documented rather than mirrored. Read [the utility guide](tools/site-mirror/README.md).

To deliberately replace the generated application snapshot after a completed mirror:

```sh
npm run migrate:extract
npm run migration:docs
npm run check:content
```

Those commands overwrite reference content and font files, not hand-authored page configs or layouts. Normal development does not require them. Local assets include sermon MP3s, so the repository's asset folder is approximately 464 MB. Byte-identical download/player aliases share files.

## Review and validation

- [Complete site inventory](docs/migration/site-inventory.md): 48 discovered URL spellings, 47 local routes, 45 distinct production destinations.
- [Issues and cutover review](docs/migration/issues.md): exact partial features, legacy forms, source failures and external dependencies.
- [Component model](docs/architecture/component-map.md): reusable components, source design patterns and content structure.
- [Project structure](docs/architecture/project-structure.md): component folders, file ownership and collaboration conventions.
- [Validation evidence](docs/migration/validation.md): commands, route checks, navigation and screenshots.
- [Latest mirror audit](docs/migration/mirror-audit.md): additional archive/assets captured and code organization checks.

With the site running, `npm run check:browser` uses installed Microsoft Edge for read-only Playwright checks. `SITE_URL` can select a different local port. It never submits a form or donation.

This baseline preserves public content; it is not a production deployment. Resolve the documented legacy form fallbacks and podcast feed continuity before switching the live domain. The baseline was assembled on `main`; ongoing development takes place on each developer's own branch and reaches `main` through reviewed pull requests.

### Site-wide Tailwind migration status

Shared buttons, sections, accordions, tables, embeds, calendars, documents and media controls use Tailwind in TSX. The legacy renderer and generated reference layout CSS have been removed. EditorialPage owns page framing, EditorialContent owns lists, and EditorialNode owns semantic content and integrations. Fonts, global resets/accessibility and the coordinated slideshow crossfade remain CSS by design.

## Modern public-page editing

All public pages now use the shared TSX/Tailwind design. For a dedicated page, edit its named section folders. For an informational page, article or archive, edit `features/<feature>/pages/<PageName>/config/content.ts`; shared layout lives in `components/content/EditorialPage`, and semantic content/integration behavior in `EditorialNode`. Sermon-library aliases share `features/worship/config/sermonLibrary.ts`.

The mirror remains historical reference. `npm run migrate:extract` refreshes reference data/assets/fonts, not hand-authored page content or styling. Captured layout CSS is no longer shipped. Review dated events, staff details and legacy external form destinations before production cutover. See `docs/architecture/component-map.md` for the current ownership map.

Run `npm run check:modernization` against a production preview on port 3001 (or set `SITE_URL`) to check all 47 routes, images, FAQ keyboard behavior, responsive calendar, audio controls and representative Firefox/WebKit layouts. External provider frames are fixtures; no submissions or meetings are triggered.

## Browser-only slideshow editor pilot

See [staff pilot setup and Netlify flag](docs/staff/slideshow-pilot.md). Run `/edit-website` locally; test publications stay in browser storage and never change the public homepage.

The expanded [website editor workspace](docs/staff/page-editor.md) adds page content, photo, link, section and shared header/footer preview controls. It remains a browser-only test editor, not a shared publishing backend.
