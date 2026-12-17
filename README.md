

# Alan Raj | Personal Portfolio

A responsive portfolio website for a 1st-year BCA Design Technology student at Jain University, Kochi. Built with HTML5, CSS3 and vanilla JavaScript.

## Features

- Sections for About, Skills, Achievements, Projects, Certifications, Activities, Education and Contact
- Achievement category filters and certificate preview
- Dark and light mode
- Typing animation, scroll reveal and active navigation highlighting
- Mobile menu and back-to-top button
- Contact form validation

## Folder structure

```
portfolio/
├── index.html      Page structure and personal details
├── css/style.css   Colours, layout and animations
├── js/script.js    Content lists and interactivity
└── README.md
```

## How to run

Unzip the folder and open `index.html` in a browser. No installation is needed. The Sora font loads from Google Fonts; offline, a system font is used.

## How to customise

| Change | File | How |
|---|---|---|
| Name, About, Education, Contact | `index.html` | Edit the text and replace items in `[brackets]` |
| Email, GitHub, LinkedIn | `index.html` | Replace the example links |
| Photo | `index.html` | Add `src="photo.jpg"` and delete `data-placeholder` |
| Resume | `index.html` | Set `data-file="resume.pdf"` |
| Skills, achievements, projects, certificates, activities | `js/script.js` | Edit the lists at the top |
| Colours | `css/style.css` | Edit the values under `:root` |

Put your photo, resume and other images beside `index.html`.

## Before publishing

- [ ] Replace or delete all sample achievements, projects, certificates and activities
- [ ] Set `sample: false` only on genuine achievements
- [ ] Keep only skills you have started learning
- [ ] Check the About text is true for you
- [ ] Add your real email and profile links

## Limitation

The contact form checks the input but does not send messages, because there is no backend.
