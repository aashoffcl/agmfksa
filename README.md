# AGMF website

Company website of Arabian Gulf Metal Factory (AGMF), Al-Ahsa, Saudi Arabia.
Plain HTML, CSS and JavaScript — no build step. Works on GitHub Pages as it is.

## Folder structure

```
agmf-website/
├── index.html          the page
├── favicon.ico         browser tab icon
├── .nojekyll           tells GitHub Pages to serve files as they are
├── README.md           this file
├── css/style.css       all styles
├── js/main.js          menu, animations, gallery, products, contact form
├── js/models.js        interactive 3D models (uses three.js from cdnjs)
├── images/             logo, icons and all photos
└── video/             hx.mp4 · vessel.mp4 · tank.mp4 · stack.mp4 · superheater.mp4 (the five films) + eng_loop.mp4 (engineering loop)
```

## Publish on GitHub Pages

1. Sign in to github.com and click **New repository**. Name it `agmf-website`, set it to **Public**, and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Open the `agmf-website` folder on your computer, select **everything inside it** (including the `css`, `js`, `images` and `video` folders) and drag it into the browser. GitHub keeps the folders.
   - `.nojekyll` is a hidden file. If your computer hides it, the site still works.
4. Click **Commit changes** and wait for the upload to finish.
5. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
6. After 1–2 minutes the site is live at `https://YOUR-GITHUB-NAME.github.io/agmf-website/`.

## Switch on the contact form (one time only)

The form sends every enquiry (Name, Purpose, Contact) to **agmf1@fahadkgroup.com.sa** through the free FormSubmit service.

1. Open the live site and send one test message from the Contact form.
2. FormSubmit emails an **activation link** to agmf1@fahadkgroup.com.sa. Someone with access to that inbox clicks **Activate Form**.
3. From then on every enquiry arrives in that inbox automatically.

Until it is activated, the form shows the visitor their message with a Copy button and the email address, so no enquiry is lost.

## Use www.agmf.com.sa (optional)

In **Settings → Pages → Custom domain**, enter `www.agmf.com.sa` and save. Then ask whoever manages the domain to add a CNAME record pointing `www` to `YOUR-GITHUB-NAME.github.io`. Tick **Enforce HTTPS** once it appears.

## Common edits

| To change | Edit |
|---|---|
| Text, headings, contact details | `index.html` |
| Colours (`--blue`, `--sun`, `--sky`) | top of `css/style.css` |
| Gallery photos and their titles | list `G` in `js/main.js` |
| Products, photos and captions | list `P` in `js/main.js` |
| Client names | lists `own` and `epc` in `js/main.js` |
| Logo | replace `images/logo.png` with a high-resolution file of the same name |

After editing a file on GitHub, click **Commit changes**. The site updates in about a minute.

## Before going live

- Confirm the LinkedIn link: https://www.linkedin.com/company/arabian-gulf-metal-factory
- Confirm with management the client names and the project names shown under products.
- Confirm the design codes shown (ASME VIII Div. 1 & 2, TEMA, API 650).


## Certificates

The certificate wall shows real AGMF certificates (ASME U, U2, S, PP, National Board NB and R, ISO 9001:2015), taken from agmf.com.sa.

- Picture shown on the page: `images/certs/<name>.jpg`, thumbnail `images/certs/<name>_t.jpg`
- PDF offered for download: `docs/AGMF-certificate-<NAME>.pdf`

When a certificate is renewed, replace those three files **with the same file names** — nothing else needs to change.
