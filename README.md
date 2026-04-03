# Johurul Portfolio

Personal portfolio website for Md. Johurul Islam. This project is a static frontend site built with plain HTML, CSS, and JavaScript.

## Project Type

- Static website
- No framework
- No package manager required
- No build step required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (`Poppins`)

## Project Structure

```text
JohurulPortfolio/
|-- index.html
|-- styles.css
|-- script.js
|-- johurul-image.jpg
`-- README.md
```

## Features

- Responsive portfolio layout
- Sticky navigation bar
- Mobile menu toggle
- Animated counters
- Sections for About, Experience, Resume, Services, Skills, Projects, and Contact
- Download CV / Resume links
- Contact information and social/profile links

## Requirements

You only need one of the following:

- A web browser, if opening the site directly
- A local static server, if you want cleaner local testing
- Python 3, if you want to use Python's built-in HTTP server
- VS Code Live Server, if you prefer editor-based preview

## Installation

There is no dependency installation for this project.

Clone or download the repository:

```powershell
git clone <your-repository-url>
cd JohurulPortfolio
```

If the project already exists on your machine, just move into the folder:

```powershell
cd C:\Users\HP\Documents\LatestPortfolioCollection\JohurulPortfolio
```

## How To Run

### Option 1: Open directly in browser

Open `index.html` in any browser.

PowerShell:

```powershell
start index.html
```

This is the simplest way because the site is fully static.

### Option 2: Run with Python HTTP server

If Python is installed:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

If `python` does not work, try:

```powershell
py -m http.server 8000
```

### Option 3: Run with VS Code Live Server

1. Open the folder in VS Code.
2. Install the `Live Server` extension.
3. Right-click `index.html`.
4. Click `Open with Live Server`.

## Development Workflow

Since this is a plain static site, development is simple:

1. Edit `index.html` for content and layout.
2. Edit `styles.css` for design and responsiveness.
3. Edit `script.js` for interactions.
4. Refresh the browser to see changes.

## Main Files

### `index.html`

Contains:

- Page structure
- Navigation menu
- Hero section
- About section
- Experience section
- Resume section
- Services section
- Skills section
- Projects section
- Contact section
- Footer

### `styles.css`

Contains:

- Color variables
- Layout styles
- Responsive design rules
- Cards, buttons, grids, and section styling
- Mobile breakpoints

### `script.js`

Contains:

- Mobile menu open/close behavior
- Auto-close menu after nav click
- Counter animation using `IntersectionObserver`
- Dynamic current year in footer

## How To Customize

### Update personal information

Edit `index.html` and replace:

- Name
- Role/title
- About text
- Address
- Email
- Phone number
- Experience
- Education
- Skills
- Project details
- Resume/CV links
- Social links

### Update profile image

Replace:

```text
johurul-image.jpg
```

If you use a different file name, also update the `img` tag inside `index.html`.

### Update colors and styling

Edit the CSS variables at the top of `styles.css`:

```css
:root {
  --bg: #050816;
  --primary: #ff8a1d;
}
```

You can change:

- Background colors
- Primary accent color
- Text colors
- Card appearance
- Spacing
- Typography scale

## Contact Form Note

The current contact form is frontend-only. It does not send messages anywhere yet.

If you want the form to work, connect it to one of these:

- Formspree
- Netlify Forms
- EmailJS
- A custom backend API

## Deployment

This site can be deployed on any static hosting platform.

Common options:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting
- cPanel shared hosting

## Deploy To GitHub Pages

Basic example:

1. Push the project to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings`.
4. Open `Pages`.
5. Select the branch to publish.
6. Save.

After that, GitHub will provide a public URL.

## Useful Commands

### Open project folder

```powershell
cd C:\Users\HP\Documents\LatestPortfolioCollection\JohurulPortfolio
```

### Open in browser

```powershell
start index.html
```

### Run local server with Python

```powershell
python -m http.server 8000
```

### Run local server with `py`

```powershell
py -m http.server 8000
```

## Troubleshooting

### Images not loading

- Confirm `johurul-image.jpg` exists in the project root
- Confirm the file name matches the reference in `index.html`

### Styles not applying

- Confirm `styles.css` is in the same folder as `index.html`
- Confirm the stylesheet link is correct

### JavaScript not working

- Confirm `script.js` is in the same folder as `index.html`
- Check browser console for errors

### Python command not found

Try:

```powershell
py -m http.server 8000
```

If that also fails, install Python from the official website and enable the option to add Python to `PATH`.

## Future Improvements

- Add working contact form integration
- Add project detail pages
- Add downloadable assets from the project itself
- Improve SEO meta tags
- Add favicon
- Add animations on section reveal
- Add accessibility improvements

## License

This project is for personal portfolio use. Add a license file if you want to define reuse permissions explicitly.
