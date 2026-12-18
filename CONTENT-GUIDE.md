# CONTENT GUIDE — LOSERR EDIT

You only need two things to manage this website:

1. **One text file:** `src/data/siteConfig.js` (your details, text and projects)
2. **One folder:** `public/` (your logo, photo and videos)

You never need to edit the other files in `src/components`.

---

## Where everything goes

```
public/
  logo.png            ← your logo (optional)
  profile.jpg         ← your photograph
  videos/
    showreel.mp4      ← your showreel (hero background + "Play showreel")
    project-01.mp4    ← your individual reels / projects
    project-02.mp4
    project-03.mp4
  thumbnails/
    project-01.jpg    ← thumbnail for each project
    project-02.jpg
    project-03.jpg
```

Use exactly these names and folders, or change the paths in `siteConfig.js`.
Until a file exists, the website shows a clean placeholder, so nothing looks broken.

| What you want to add | Put the file here | Notes |
|---|---|---|
| Logo | `public/logo.png` | Transparent PNG, light/white artwork works best on the black design. If missing, the text "LOSERR EDIT" is used. |
| Profile photo | `public/profile.jpg` | Portrait, about 4:5 ratio (for example 1200 × 1500 px). Shown in black and white, colour on hover. |
| Showreel | `public/videos/showreel.mp4` | Plays muted as the hero background. Keep it under about 15 MB (see "Video tips"). |
| Individual reels | `public/videos/project-01.mp4` and so on | One file per project. |
| Reel thumbnails | `public/thumbnails/project-01.jpg` and so on | 1600 × 1000 px works well. Under 300 KB. |

---

## Change your details

Open `src/data/siteConfig.js`. Every value has a label. Edit the text between the quotes.

| What | Field in siteConfig.js | Example |
|---|---|---|
| Brand name | `brandName` | `'LOSERR EDIT'` |
| Your name | `personalName` | `'ANSAR VHORA'` |
| Professional title | `professionalTitle` | `'Video Editor'` |
| Short biography | `shortBio` | your intro paragraph |
| Location | `location` | `'Anand, Gujarat, India'` |
| **Phone number** | `phone` | `'+91 98752 70436'` |
| **WhatsApp number** | `whatsappNumber` | `'919875270436'` (country code and digits only, no `+` or spaces) |
| **Email** | `email` | `'you@example.com'` |
| **Instagram URL** | `instagramUrl` | `'https://www.instagram.com/yourname/'` |
| YouTube URL | `youtubeUrl` | `'https://youtube.com/@yourchannel'` |
| Availability | `availability` | `'available'`, `'limited'` or `'booked'` |
| Extra availability line | `availabilityNote` | `'Replies within 24 hours'` (or `''` to hide) |

The website builds all links from these values, so the buttons, the contact section,
the footer, the form's WhatsApp and email options all update together.

Your current phone, WhatsApp, email, Instagram and YouTube details are already filled in.

### Other text you can change in the same file
- Homepage headline and subtitle: `hero`
- "The Editor Behind the Story" heading: `about.heading`
- Contact heading and intro line: `contactSection`
- Skills list: `skills`
- Services: `services`
- Process steps: `process`
- Search result title and description: `seo`

---

## Your 5 personal videos

Your five personal edits are already listed in `src/data/siteConfig.js` under the category **Personal Projects**:

| Title | File (put it in `public/videos/`) |
|---|---|
| Personal Edit 01 | `personal-creative-1-edit.mp4` |
| Personal Edit 02 | `personal-creative-2-edit.mp4` |
| Personal Edit 03 | `personal-creative-3-edit.mp4` |
| Personal Edit 04 | `personal-creative-4-edit.mp4` |
| Personal Edit 05 | `personal-creative-5-edit.mp4` |

File names must match exactly (lowercase). Nothing else needs changing.

- **Previews:** these entries have no `thumbnail`, so each card shows a real frame taken from the video itself (no stock images). To use a custom image instead, add `thumbnail: '/thumbnails/your-image.jpg'` to the entry.
- **Fullscreen player:** clicking a card opens the modal player; use the Fullscreen button, the arrow keys or Prev/Next to move between videos. Vertical (9:16) videos get a portrait-shaped frame automatically.
- **If a video will not play:** the usual cause is the codec. Re-encode it:
  `ffmpeg -i input.mp4 -c:v libx264 -c:a aac -movflags +faststart output.mp4`

## Add or edit projects

In `siteConfig.js`, find the `projects` list. Each project is one block:

```js
{
  id: 'project-04',                       // any unique name
  title: 'Your Project Title',
  category: 'automotive',                 // see the list below
  description: 'One short sentence about the project.',
  video: 'videos/project-04.mp4',         // file inside public/
  thumbnail: 'thumbnails/project-04.jpg', // file inside public/
},
```

**To add a project:** copy a block, change the `id`, `title`, `description` and file names, then put
the video and thumbnail files in `public/videos/` and `public/thumbnails/`.
**To remove a project:** delete its block.

Category keys: `automotive`, `commercial`, `promotional`, `reels`, `experiments`.
To rename or add a category, edit the `categories` list in the same file.

The three projects included are **example slots, not real work**. Replace them with your own.

**How previews work:** hover a card on desktop (or scroll it into view on a phone) and its video plays
as a muted preview with a progress bar. Clicking opens the fullscreen player, where visitors can step
between your projects with the Prev / Next buttons or the left and right arrow keys.
The first project in the list is shown as a large featured piece, so put your strongest work first.

**Optional hover clip:** add `preview: 'videos/project-04-preview.mp4'` to a project to use a short,
light clip (3 to 6 seconds, under 2 MB) for the hover preview. If you skip it, the main video is used.

---

## Contact form

The form checks the name, email address and message before it does anything.

- **Default (no setup needed):** after a valid submit it shows the message and lets the visitor send it
  to you by email, by WhatsApp, or copy it. Messages are not stored on any server.
- **Receive messages directly:** create a free form endpoint (for example at formspree.io), then paste its
  URL into `formEndpoint` in `siteConfig.js`. Submissions will then go straight to your inbox.

---

## Video tips (for fast loading)

- Format: MP4, H.264 video, AAC audio.
- Showreel (hero background): 1080p, 15 to 30 seconds, under about 15 MB.
- Project videos: 1080p. Keep each under about 50 MB. Free hosts limit file sizes, so for longer films
  consider uploading to YouTube and keeping short cuts here.
- Vertical reels (9:16) work fine and play in the same viewer.
- Free converter: HandBrake (handbrake.fr), preset "Fast 1080p30", web optimised on.

---

## Run the website on your computer

1. Install Node.js 18 or newer from https://nodejs.org
2. Open a terminal in the project folder (the one containing `package.json`).
3. Run these two commands:

```bash
npm install
npm run dev
```

4. Open the address shown (usually http://localhost:5173). Changes you save appear instantly.

## Publish it online

```bash
npm run build
```

This creates a `dist` folder. Upload that folder to any static host.

- **Netlify (easiest):** go to https://app.netlify.com/drop and drag the `dist` folder onto the page.
- **Vercel or Cloudflare Pages:** upload the project to GitHub, import it, use build command
  `npm run build` and output folder `dist`.

Every time you change content, run `npm run build` again and upload the new `dist` folder.

---

## Quick checklist before you publish

- [ ] `public/profile.jpg` added
- [ ] `public/videos/showreel.mp4` added
- [ ] Real project titles, descriptions, videos and thumbnails in `siteConfig.js`
- [ ] Example projects removed or replaced
- [ ] Availability status set
- [ ] `npm run build` runs without errors
