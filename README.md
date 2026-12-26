# Dave’s Rental — Responsive Car Rental Website

A responsive, accessible 7-page static website built for **Dave’s Rental** during a web development internship at **Shrivastav Web Studio**. The site showcases vehicle classes, rental packages, an interactive FAQ accordion, quick-contact actions, and validated demonstration booking/enquiry forms.

## Developer Information
- **Developer:** Chukwunonso-Okafor Joseph Chukwudumebi
- **Role:** Web Development Intern, Shrivastav Web Studio
- **Project Status:** Educational / Internship Demonstration (Non-Commercial)

## Technologies Used
- **HTML5:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), accessible ARIA attributes, and SEO metadata.
- **CSS3:** Mobile-first responsive design (`390px`, `768px`, `1440px`), CSS Custom Properties (`:root`), Flexbox, CSS Grid (`minmax(0, 1fr)`), and sticky navigation.
- **Vanilla JavaScript (ES6+):** Mobile hamburger menu toggle, automatic active-link highlighting, dynamic copyright year, URL-encoded WhatsApp/email link helpers, live-filtered FAQ accordion, and client-side form validation.
- **QA & Auditing Tools:** Google Chrome DevTools, Chrome Lighthouse, and Squoosh image optimization.

## Key Features
- **7 Complete Pages:** Home (`index.html`), About Us (`about.html`), Services & FAQs (`services.html`), Fleet Gallery (`gallery.html`), Contact & Reservations (`contact.html`), Privacy Policy (`privacy.html`), and Terms & Conditions (`terms.html`).
- **Responsive Navigation:** Sticky header with a hamburger dropdown drawer on mobile (`0–390px`) and a flexed horizontal navigation bar on tablet (`768px`) and desktop (`1440px`), keeping **Dave’s Rental** visible at every breakpoint.
- **Interactive Services & Fleet:** Uniformly sized `16:10` fleet gallery cards (`800px` optimized images) and a 10-question FAQ accordion with real-time keyword search.
- **Dual Demonstration Forms:** Separate **Booking Request** and **General Rental Enquiry** forms with live field-level validation, accessible error messages, and zero data persistence.
- **Direct Contact & Location:** Pre-filled WhatsApp (`wa.me`), click-to-call (`tel:`), email (`mailto:`), social media icon links, and an office location preview using safe demonstration placeholders.
- **SEO & Accessibility:** Unique `<title>` and `<meta name="description">` per page, custom SVG favicon, `sitemap.xml`, `robots.txt` (`Disallow: /` for demo safety), and 100 Lighthouse scores across Performance, Accessibility, Best Practices, and SEO.

## Folder Structure
```text
daves_rental/
├── index.html
├── about.html
├── services.html
├── gallery.html
├── contact.html
├── privacy.html
├── terms.html
├── robots.txt
├── sitemap.xml
├── README.md
├── .gitignore
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── images/
    ├── favicon.svg
    ├── sedan_silver.jpg
    ├── range_rover.jpg
    ├── luxury_sedan.jpg
    ├── toyota_sienna.jpg
    ├── toyota_hilux.jpg
    └── sprinter.jpg
```

## Installation & Local Run Steps
1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/JosephChukwunonso-Okafor/daves-rental-website.git
   cd daves-rental-website
   ```
2. **Run locally (choose either method):**
   - **Option A (VS Code Live Server):** Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
   - **Option B (XAMPP / Local Apache):** Place the `daves_rental` folder inside `htdocs/`, start Apache, and visit `http://localhost/daves_rental/index.html`.

## Deployment Process (GitHub Pages)
1. Push all project files to the `main` branch on GitHub.
2. Open the repository on GitHub and click **Settings** → **Pages** (in the left sidebar).
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the **Pages** tab to view the live URL (`https://JosephChukwunonso-Okafor.github.io/daves-rental-website/`).

*(Note: Keep `<meta name="robots" content="noindex, nofollow" />` and `Disallow: /` in `robots.txt` while hosted as a student/intern demonstration.)*

## AI Tools Used
- **Google Gemini:** Used as an interactive web development tutor during the Shrivastav Web Studio internship to learn HTML/CSS/JS patterns, debug responsive breakpoints and form validation, structure educational legal drafts, and organize Lighthouse QA improvements. All code was reviewed, tested, and verified manually by the developer.

## Licenses & Attributions
- **Project Source Code:** Licensed under the **MIT License** for educational and portfolio demonstration purposes.
- **Legal Page Disclaimers:** The Privacy Policy (`privacy.html`) and Terms & Conditions (`terms.html`) contain educational placeholder text created for demonstration only and require review by a qualified legal professional prior to commercial use.
- **Media Assets:** Vehicle gallery images are demonstration placeholders; replace with verified photography owned by Dave’s Rental before commercial launch.
