# Spectrum Connect + Earn — Referral Landing Page

A professional landing page for the Spectrum **Connect + Earn** referral program.  
Earn **$150** per new internet customer you refer (virtual prepaid Mastercard®, paid 60 days after activation).

---

## Referral Link

```
https://connectandearn.spectrum.com/SHASHIKANT!72ae1d66b3!a
```

---

## Project Structure

```
my_referal_code/
│
├── dist/                        ← Deploy THIS folder to Netlify
│   ├── index.html               ← Full landing page (self-contained)
│   └── qr_code.png              ← QR code image
│
├── referral/                    ← Django app
│   ├── templates/referral/
│   │   └── index.html           ← Django template version
│   └── views.py
│
├── spectrum_referral/           ← Django project config
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── static/referral/
│   ├── style.css                ← Stylesheet
│   └── qr_code.png
│
├── manage.py
├── requirements.txt
├── netlify.toml                 ← Netlify config (publish = "dist")
└── README.md
```

---

## Deploy to Netlify (Recommended — Static)

1. Go to [netlify.com](https://netlify.com) and log in / create a free account.
2. Click **"Add new site" → "Import an existing project"** (or drag & drop).
3. Connect your GitHub repo **or** use **"Deploy manually"** by dragging the `dist/` folder directly onto the Netlify dashboard.
4. Netlify will publish it immediately at a free `.netlify.app` URL.
5. Optionally add a custom domain in Site Settings → Domain Management.

> **That's it.** No build step needed — `netlify.toml` already points to `dist/`.

---

## Run Django Locally (Optional)

```bash
pip install -r requirements.txt
python manage.py runserver
```

Then open http://127.0.0.1:8000

---

## Customization

- Change text or styles in `dist/index.html` (single self-contained file).
- Update the referral URL in `referral/views.py` if it ever changes.
