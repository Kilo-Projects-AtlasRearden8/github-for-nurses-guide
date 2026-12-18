# GitHub for Nurses: A Beginner's Manual

A plain-English, step-by-step guide for nurses and healthcare staff who are new to GitHub. Learn how to store shift notes and form templates, track versions of personal documents, and publish a simple guide site — all without emailing documents to yourself.

Written in the warm, non-condescending style of **Asdale Dynamics, LLC** (Dylan Asdale, registered nurse turned AI author, Indiana). Part of the Asdale Dynamics library of beginner-friendly AI education, books, and practical tools.

## The problem this solves

If you're like many nurses and healthcare staff, you probably email your shift notes, handoff templates, and unit forms to yourself so you'll have them later. It works — until it doesn't. You overwrite a template, can't find the latest version, or lose a note when your inbox fills up. There's no history, no backup, and no way to see what changed from one shift to the next.

GitHub is a free, simple place to keep those documents instead. It saves every version automatically, so you can always go back to an older copy. It works on your phone, your work computer, and your home computer. And unlike email, nothing gets buried or lost.

This manual walks you through it one step at a time, like a friend would — no jargon, no assumptions, no condescension.

## Who this is for

- Nurses, CNAs, and healthcare support staff who keep shift documents in email inboxes
- Anyone who has never used GitHub and wants a simple, free, local-first place for personal notes and templates
- Asdale Dynamics readers who want practical, tested tools they can actually use

## What you will learn

1. Set up a GitHub account and create your first repository
2. Store shift notes and form templates in that repository
3. Use version control for personal documents so you never lose an edit
4. Publish a simple static HTML guide site with GitHub Pages

## Usage

Follow the manual in order. Each step contains copy-paste commands you can run in your terminal.

### Step 0: Read the manual

```bash
ls docs/
cat docs/01-getting-started.md
```

### Step 1: Create a GitHub account

1. Open https://github.com/signup in your browser.
2. Choose a username, enter your email, and create a password.
3. Verify your email address.

### Step 2: Create your first repository

1. Sign in to GitHub.
2. Click the "+" icon in the top right and choose **New repository**.
3. Name it `shift-notes` (or any name you like).
4. Choose **Public** or **Private** — private keeps your documents to yourself.
5. Do **not** check "Add a README file" for now; we will add one ourselves.
6. Click **Create repository**.

### Step 3: Clone the repository to your computer

Open your terminal (Command Prompt, PowerShell, or Terminal) and run:

```bash
git clone https://github.com/YOUR-USERNAME/shift-notes.git
cd shift-notes
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### Step 4: Add your first shift note

Create a file called `shift-note-2026-12-18.md`:

```bash
echo "# Shift Note — December 18, 2026

## Summary
Quiet day shift on the med-surg unit. Two admissions, three discharges.

## Handoff items
- Room 312: new medication reconciliation needed before evening med pass.
- Room 208: follow up on wound care consult.

## Templates used
- Medication reconciliation form
- Discharge checklist
" > shift-note-2026-12-18.md
```

### Step 5: Save your work with a commit

```bash
git add shift-note-2026-12-18.md
git commit -m "Add first shift note"
```

### Step 6: Upload your changes to GitHub

```bash
git push origin main
```

Refresh your repository page on GitHub to see your shift note.

### Step 7: Publish a simple guide site

Copy the files from the `site/` folder into your repository root, then:

```bash
git add .
git commit -m "Add guide site"
git push origin main
```

On GitHub, go to **Settings → Pages**, set the build source to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then click **Save**. Your site will be live at `https://YOUR-USERNAME.github.io/shift-notes/`.

## Repository contents

| Folder/File | Purpose |
|-------------|---------|
| `docs/` | The beginner manual (step-by-step Markdown guides) |
| `site/` | A simple static HTML version of the guide |
| `test/` | Automated offline tests |
| `LICENSE` | MIT License |
| `idea.md` | Project idea and quality-gate verdict |
| `STATUS.md` | What was built and how it was verified |

## Credit

Written and maintained by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Learn more at dylanasdale.github.io and read The Massive AI Manual.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
