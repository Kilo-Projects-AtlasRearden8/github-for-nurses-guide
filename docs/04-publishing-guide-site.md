# 4. Publishing a Simple Guide Site

GitHub Pages is a free service that turns files in a repository into a website. You can publish the HTML version of this manual, your own notes, or anything else you want to share. No hosting fees, no domain name required.

This guide shows you how to add a simple HTML site to your repository and publish it online.

## Step 1: Add the site files

Inside your `shift-notes` folder, create the following files. You can copy them from the `site/` folder of this manual, or create them yourself with a text editor.

**index.html** — your homepage:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Shift Notes Guide</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>My Shift Notes Guide</h1>
    <p>A beginner's guide to storing shift documents on GitHub.</p>
  </header>
  <nav>
    <a href="index.html">Home</a>
    <a href="templates.html">Templates</a>
  </nav>
  <main>
    <h2>Welcome</h2>
    <p>This site was built with GitHub Pages and stored in a GitHub repository.</p>
  </main>
</body>
</html>
```

**templates.html** — your templates page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Templates</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Templates</h1>
  </header>
  <nav>
    <a href="index.html">Home</a>
    <a href="templates.html">Templates</a>
  </nav>
  <main>
    <h2>Medication Reconciliation Template</h2>
    <p>Copy this into a Markdown file and fill it in each shift.</p>
    <pre># Medication Reconciliation Template

Patient name: ____________________
Allergies: ________________________
Medications:
1. ____________________</pre>
  </main>
</body>
</html>
```

**style.css** — simple styling:

```css
body {
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  max-width: 700px;
  margin: 0 auto;
  padding: 1rem;
}
header {
  border-bottom: 2px solid #2c3e50;
  padding-bottom: 1rem;
}
nav a {
  margin-right: 1rem;
  text-decoration: none;
  color: #2c3e50;
}
pre {
  background: #f4f4f4;
  padding: 1rem;
  border-radius: 4px;
}
```

Save all three files inside your repository folder.

## Step 2: Commit and push

```bash
git add index.html templates.html style.css
git commit -m "Add simple HTML guide site"
git push origin main
```

## Step 3: Turn on GitHub Pages

1. Go to your repository page on GitHub.com.
2. Click the **Settings** tab near the top right.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, find **Source**. Select **Deploy from a branch**.
5. Under **Branch**, choose `main`. Under **Folder**, choose `/ (root)`.
6. Click **Save**.

GitHub will start building your site. This usually takes a minute or two. Refresh the Pages settings page until you see a green checkmark and a link like:

```
https://YOUR-USERNAME.github.io/shift-notes/
```

Click that link to visit your live site. You should see your homepage with the navigation and welcome message.

## Step 4: Update your site later

Whenever you want to change the site, edit the HTML or CSS files on your computer:

```bash
git add index.html
git commit -m "Update homepage text"
git push origin main
```

GitHub Pages automatically rebuilds the site after each push. Give it a minute, then refresh your browser.

## Step 5: Keep it private if you prefer

GitHub Pages sites are public by default. If your notes contain real patient details or anything private, do not publish them with Pages. Use Pages only for practice content, general guides, or templates with no real names. For private notes, keep them in a private repository and read them locally.

---

**You have finished this guide when:** your HTML files are on GitHub and your site is live at a `github.io` address.
