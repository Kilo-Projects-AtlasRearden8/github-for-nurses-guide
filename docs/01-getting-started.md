# 1. Getting Started with GitHub

Welcome. If you have never touched GitHub before, you are in the right place. This guide walks you through every click, every field, and every command you need to set up your first repository. Nothing here assumes you are a programmer.

You probably email your shift notes, handoff templates, and unit forms to yourself so you'll have them later. It works — until it doesn't. You overwrite a template, can't find the latest version, or lose a note when your inbox fills up. There's no history, no backup, and no way to see what changed from one shift to the next.

GitHub is a free place to keep those documents instead. Think of it like a filing cabinet that automatically saves every version of every paper you ever put in it. You can look back at last month's version of a shift note, see exactly what changed, and restore an older version if you need to. It works on your phone, your work computer, and your home computer. Nothing gets buried or lost. Best of all, the basic features are free.

This manual was written by Asdale Dynamics, LLC, for healthcare workers who want practical tools without the jargon.

## Step 1: Create your GitHub account

1. Open your web browser and go to https://github.com/signup
2. Enter an email address you check regularly. GitHub will send a verification message there.
3. Choose a password. Make it something you can remember but that others cannot guess.
4. Choose a username. This is the name people will see on your profile and in your website address. Something like your first name and last initial works well.
5. Complete the puzzle or verification step GitHub shows you.
6. Click Create account.

GitHub will send you an email. Open it and click the verify button. Without verifying your email, you will not be able to create repositories or upload files.

## Step 2: Sign in

Go to https://github.com and sign in with your username or email and your password. You should see your dashboard, which is GitHub's home page. It shows your repositories, activity, and suggestions.

## Step 3: Create your first repository

A repository (or "repo" for short) is just a folder that lives on GitHub. It can hold documents, notes, templates, images, and more.

1. In the top right corner of the page, click the plus sign (+) and choose **New repository**.
2. Under **Repository name**, type something descriptive. For this guide, we will use `shift-notes`. You can rename it later.
3. Add a short description if you like, such as "My personal shift notes and form templates."
4. Choose **Private** if you want only yourself to see these documents. Choose **Public** if you are comfortable with anyone on the internet being able to read them. For personal healthcare notes, Private is usually the better choice.
5. You will see options to initialize the repository with a README, .gitignore, or license. Leave all of these unchecked for now. We will add our own files ourselves so you learn how each step works.
6. Click the green **Create repository** button.

GitHub will take you to your new repository page. It will look mostly empty because it is. That is fine — we are about to fill it.

## Step 4: Tell Git who you are

Before you save anything, Git (the tool underneath GitHub) needs to know your name and email so it can label each save with who made it. You only have to do this once per computer.

Open your terminal. On Windows, that is Command Prompt or PowerShell. On a Mac, it is Terminal. Then run these two commands, replacing the name and email with your own:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

The `--global` flag means this setting applies to every project on your computer, not just this one.

You can check that it worked by running:

```bash
git config --global --list
```

You should see your name and email listed.

## Step 5: Download (clone) your repository to your computer

Working directly in the browser is possible, but it is much easier to keep files on your own computer and upload them when you are ready. This is called cloning.

1. On your repository page on GitHub, click the green **Code** button near the top.
2. Copy the URL shown under **HTTPS**. It looks like `https://github.com/YOUR-USERNAME/shift-notes.git`
3. In your terminal, run:

```bash
git clone https://github.com/YOUR-USERNAME/shift-notes.git
cd shift-notes
```

Replace `YOUR-USERNAME` with your actual GitHub username.

The `cd shift-notes` command moves you into the folder that was just created. From now on, run all commands from inside this folder.

If GitHub asks for your username and password, use your GitHub username and a personal access token instead of your regular password. GitHub no longer accepts account passwords for command-line uploads. You can create a token under **Settings → Developer settings → Personal access tokens → Fine-grained tokens**. Choose **Read and write** access for repository contents, copy the token, and paste it when GitHub asks for a password. Paste carefully — tokens do not show on screen as you type.

## Step 6: Look around your folder

Run:

```bash
ls -la
```

You should see a hidden folder called `.git`. That folder stores your history. You do not need to open it or edit anything inside it. Just leave it alone.

## Tips for your first weeks

- Pick one thing at a time. Create your account today, your repository tomorrow, and add your first note the day after that.
- Keep a sticky note on your monitor with your GitHub username and the URL of your repository until you remember them by heart.
- If you share a computer at work, always sign out of GitHub when you are done so no one else can access your account.
- Your personal access token is like a password. Never email it, text it, or write it on a sticky note where others can see it.
- Private repositories are free on GitHub. Use a private repository for any notes that mention real patients, units, or facilities.

Your repository is now ready for files. In the next guide, we will add your first shift note.

---

**You have finished this guide when:** you have a GitHub account, a repository called `shift-notes`, and a local copy of it on your computer.
