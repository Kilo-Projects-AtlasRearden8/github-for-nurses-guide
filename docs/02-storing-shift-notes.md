# 2. Storing Shift Notes and Form Templates

Now that your repository is ready, let us put something useful in it. This guide shows you how to create shift notes, how to store blank form templates you can fill out later, and how to keep everything organized with folders.

Write these notes in plain language, the way you would write them for yourself at the end of a shift. You do not need perfect formatting. Markdown (the plain-text format GitHub uses) handles simple headings, lists, and bold text automatically.

## Step 1: Create your first shift note

Inside your `shift-notes` folder, create a new file. On Windows in Command Prompt:

```bash
echo "# Shift Note — December 18, 2026

## Shift
Days, 7:00 AM – 3:00 PM, Med-Surg Unit

## Summary
Quiet day shift. Two admissions, three discharges, no falls.

## Handoff items
- Room 312: new medication reconciliation needed before evening med pass.
- Room 208: follow up on wound care consult after lunch.
- Room 405: patient requesting discharge papers by 2:00 PM.

## Templates used
- Medication reconciliation form
- Discharge checklist
- Fall risk assessment
" > shift-note-2026-12-18.md
```

On PowerShell or Mac Terminal, it is easier to open a text editor (Notepad, TextEdit, VS Code, or any editor you like), paste the text above, and save the file as `shift-note-2026-12-18.md` inside your `shift-notes` folder.

The `.md` extension tells GitHub and your computer that this is a Markdown file. GitHub renders Markdown as nicely formatted text when you view it on the website.

## Step 2: Save the note with a commit

In Git, saving your work is called **committing**. A commit is like putting a dated cover sheet on a folder of papers. Each commit has a message describing what you changed.

Run these commands inside your `shift-notes` folder:

```bash
git add shift-note-2026-12-18.md
git commit -m "Add first shift note for December 18"
```

- `git add` tells Git to include this file in the next save.
- `git commit -m "..."` creates the save with your message.

If this is your first commit on this computer, Git may ask you to confirm your name and email. That is the `git config` step from the previous guide.

## Step 3: Upload to GitHub

Your note is saved on your computer now, but not yet on GitHub. To upload it:

```bash
git push origin main
```

`origin` is the nickname for your GitHub repository. `main` is the main branch, which is like the master copy of your folder. After this runs, refresh your repository page on GitHub and you will see `shift-note-2026-12-18.md` listed there. Click it to read your note in nicely formatted form.

## Step 4: Create form templates

Blank forms are just as useful as filled-in notes. Create a folder for templates:

```bash
mkdir templates
```

Inside it, create a medication reconciliation template:

```
# Medication Reconciliation Template

Patient name: ____________________    Date: ___________

Allergies: ____________________________________________

Current medications:
1. ____________________  Dose: ____  Frequency: ____
2. ____________________  Dose: ____  Frequency: ____
3. ____________________  Dose: ____  Frequency: ____

Verified by: ____________________    Signature: ___________
```

Save this as `templates/med-rec-template.md`. Then:

```bash
git add templates/med-rec-template.md
git commit -m "Add medication reconciliation template"
git push origin main
```

You can add as many templates as you want: discharge checklists, fall risk assessments, wound care logs, or anything you use regularly. Keeping them in a `templates/` folder keeps your repo tidy.

## Step 5: Organize with folders and dates

As you add more notes, name them by date so they sort naturally:

- `shift-note-2026-12-18.md`
- `shift-note-2026-12-19.md`
- `shift-note-2026-12-20.md`

Year-month-day order means your computer lists them in chronological order. You can also group notes by month:

```
shift-notes/
├── 2026-12/
│   ├── shift-note-2026-12-18.md
│   └── shift-note-2026-12-19.md
└── templates/
    └── med-rec-template.md
```

Folders are optional. Start simple with one flat list, and add folders only when you have enough files that scrolling gets annoying.

## Step 6: Download a note back to read or edit

If you are on a different computer and want your notes, clone the repository again:

```bash
git clone https://github.com/YOUR-USERNAME/shift-notes.git
```

If you already have the folder, pull the latest changes:

```bash
cd shift-notes
git pull origin main
```

`git pull` downloads anything you uploaded from other devices.

---

**You have finished this guide when:** you have at least one shift note and one template stored in your repository, and you can see them both on GitHub.com.
