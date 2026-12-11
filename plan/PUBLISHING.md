# Publishing: step-by-step (your part of Phase 0)

**Change from the earlier plan:** you do **not** need an `NPM_TOKEN` secret. npm now supports **trusted publishing**: GitHub Actions proves who it is to npm with a short-lived OIDC token, so no long-lived npm token is stored anywhere. It's safer, and it gives every release a provenance badge.

The catch: a package must **already exist on npm** before you can attach a trusted publisher to it. So the order is:

1. Create the GitHub repo.
2. Publish the 5 placeholder packages **once, from your computer**.
3. On npmjs.com, connect each package to the GitHub release workflow.
4. Lock the packages so only GitHub Actions can publish them.

From then on, every release happens automatically from GitHub.

---

## Step 1: Create the GitHub repo

1. Go to https://github.com/organizations/formyn-ui/repositories/new
2. Repository name: **`formyn`**. Visibility: **Public**. Do **not** add a README, .gitignore or license (the project already has them).
3. Click **Create repository**.

(Alternatively, tell me "create the repo and push", and I'll do it with the GitHub CLI, which is already logged in on this machine as `Vishal-1756`.)

## Step 2: Push the code

If I'm not doing it, run these from `C:\dev\formyn-ui`:

```powershell
git remote add origin https://github.com/formyn-ui/formyn.git
```

```powershell
git push -u origin main
```

## Step 3: Log in to npm on your computer

```powershell
npm login
```

A browser window opens. Sign in as the **`formyn`** npm account (the one that owns `@formyn`) and finish 2FA. Check it worked:

```powershell
npm whoami
```

It should print `formyn`.

## Step 4: Publish the 5 placeholders (one time only)

From `C:\dev\formyn-ui`:

```powershell
pnpm build
```

```powershell
pnpm -r --filter "./packages/*" --filter "./tooling/*" --filter "./ai/*" publish --access public --no-git-checks
```

This publishes version `0.0.1` of:

| Package                | Folder                  |
| ---------------------- | ----------------------- |
| `@formyn/tokens`       | `packages/tokens`       |
| `@formyn/registry-kit` | `packages/registry-kit` |
| `formyn`               | `tooling/cli`           |
| `create-formyn`        | `tooling/create-formyn` |
| `@formyn/mcp`          | `ai/mcp`                |

npm may ask for a 2FA code for each package. Check them at https://www.npmjs.com/~formyn.

> If `formyn` or `create-formyn` fails with "name too similar to an existing package", tell me and we'll choose a fallback name.

## Step 5: Connect each package to GitHub Actions (trusted publisher)

Repeat for **each of the 5 packages**:

1. Open `https://www.npmjs.com/package/<name>/access`, for example https://www.npmjs.com/package/@formyn/mcp/access
2. Find **Trusted Publisher** and choose **GitHub Actions**.
3. Fill in:
   - Organization or user: **`formyn-ui`**
   - Repository: **`formyn`**
   - Workflow filename: **`release.yml`**
   - Environment: leave empty
4. Save.

## Step 6: Lock publishing to GitHub only

On the same **access** page for each package, under **Publishing access**, choose **"Require two-factor authentication and disallow tokens"** and save. After this, the only way to publish is the GitHub workflow (or you, with 2FA).

## Step 7: Log out locally (optional, recommended)

```powershell
npm logout
```

---

## How releases work after this

1. When a change touches a package, the PR includes a changeset (`pnpm changeset`).
2. After merge, the **Release** workflow opens a "chore: version packages" PR.
3. When you merge that PR, the workflow publishes the new versions to npm with provenance. No tokens are involved.

I'll check the first automated release once a real package change lands in Phase 1. Trusted publishing through pnpm and Changesets is the part to confirm.

## GitHub org settings worth turning on (2 minutes)

At https://github.com/organizations/formyn-ui/settings:

- **Authentication security:** require 2FA for members.
- In the repo's **Settings → Code security**: enable private vulnerability reporting, Dependabot alerts and secret scanning.
- **Settings → Branches:** add a ruleset for `main` that requires a pull request and the **CI / check** status.

## Turn on the Release workflow

The Release workflow is skipped until the repository variable `NPM_PUBLISHING` is `on`. Set it after the trusted publishers exist:

```bash
gh variable set NPM_PUBLISHING --body on -R formyn-ui/formyn
```
