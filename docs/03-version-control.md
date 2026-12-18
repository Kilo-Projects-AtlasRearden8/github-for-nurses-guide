# 3. Version Control for Personal Documents

The most valuable thing about GitHub is not storage. It is history. Every time you commit, Git saves a snapshot of your files exactly as they were at that moment. You can look back at any past snapshot, compare it to the current version, and restore an old version if something goes wrong.

This guide shows you how to edit a document, view its history, see what changed, and go back to an older version.

## Step 1: Edit an existing shift note

Open your latest shift note in a text editor and add a new handoff item:

```
- Room 405: discharge papers ready for pickup.
```

Save the file. Nothing has been uploaded to GitHub yet — the change exists only on your computer until you commit it.

## Step 2: Commit the change

```bash
git add shift-note-2026-12-18.md
git commit -m "Add discharge item to Dec 18 note"
git push origin main
```

Now GitHub has both versions: the one from before your edit and the one after.

## Step 3: View your commit history

To see every save you have ever made:

```bash
git log
```

You will see output like this:

```
commit a1b2c3d4e5f6...
Author: Your Name <you@example.com>
Date:   Fri Dec 18 09:00:00 2026 -0500

    Add discharge item to Dec 18 note

commit f7e6d5c4b3a2...
Author: Your Name <you@example.com>
Date:   Fri Dec 18 07:00:00 2026 -0500

    Add first shift note for December 18
```

Each commit has a long ID (like `a1b2c3d4`), an author, a date, and your message. Press `q` to exit the log view.

On GitHub.com, click the **commits** link on your repository page to see the same history in your browser.

## Step 4: See exactly what changed

To compare two versions of a file:

```bash
git diff f7e6d5c4 a1b2c3d4 -- shift-note-2026-12-18.md
```

Replace the IDs with the first few characters of the actual commit IDs from your `git log`. Git shows lines added (with `+`) and lines removed (with `-`).

On GitHub.com, open any commit and click the file name to see the same comparison visually, with green for additions and red for removals.

## Step 5: Restore an older version

Suppose you accidentally deleted an important handoff item and want yesterday's version back.

First, see what the old version contained:

```bash
git show f7e6d5c4:shift-note-2026-12-18.md
```

To restore the old version into your current file:

```bash
git checkout f7e6d5c4 -- shift-note-2026-12-18.md
git commit -m "Restore Dec 18 note to earlier version"
git push origin main
```

Your file now matches the older snapshot, and the restoration itself is saved as a new commit. You never lose history by going back — Git keeps both the old version and the record that you restored it.

## Step 6: Undo a commit you just made

If you committed something by mistake and have not pushed yet:

```bash
git reset --soft HEAD~1
```

This un-commits the change but keeps your file edits. You can edit, recommit, and push when ready.

If you already pushed, do not use `reset`. Instead, make a new commit that fixes the mistake:

```bash
git commit -m "Fix wrong medication dose in Dec 18 note"
git push origin main
```

Adding a fixing commit is safer than rewriting history, because anyone who already downloaded the repository will not get confused.

## Step 7: Why this matters for healthcare notes

You might think version control is overkill for personal notes, but consider these situations:

- You overwrite a discharge checklist template and realize a week later that you removed a step you need. With `git log` and `git checkout`, you can find the template as it was before the overwrite and restore it.
- You edit a shift note at home, then open an older copy on a work computer and wonder which one is newest. `git pull` and `git log` settle the question instantly.
- You want to show a preceptor or supervisor how your documentation has improved over time. Your commit history is a dated record of your work.

## Privacy reminder

GitHub repositories can be private or public. Patient names, room numbers, and other identifiable details should never go into a public repository. If you are practicing with this guide, use made-up names and details. If you store real shift notes, keep the repository private and do not share your personal access token with anyone.

This guide is educational only. It is not medical advice and not a substitute for your facility's documentation policies.

---

**You have finished this guide when:** you can view your commit history, compare two versions of a file, and restore an older version of a document.
