# Swal-Sone-Service Official Website

A responsive static website for event management, race timing, registrations and race results.

## Deploy with GitHub Pages
1. Upload all files and folders in this project to the repository root.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. Your site will be published at `https://swalsoneserviceweb-lab.github.io/swal-sone-service/`.

## Customize content
Edit `js/config.js`:
- `email`: your public contact email.
- `events`: add upcoming events with `status: "upcoming"` or past events with `status: "past"`.
- `registrations`: add registration links.
- `results`: add result links (Google Sheets, PDFs or result websites).

Example event:
```js
{ title: "Bagan Marathon 2027", date: "2027-11-21", location: "Bagan, Myanmar", status: "upcoming", registrationUrl: "https://example.com/register", description: "Join us." }
```

The `python/manage_data.py` file is an optional local JSON validation helper. GitHub Pages hosts static HTML/CSS/JavaScript and does not execute Python server-side.

## Assets
Replace `assets/logo.webp` with your preferred logo file and update the image path in `index.html` if its filename changes.
