# Modern Portfolio Website

A modern, responsive portfolio website built with React and Vite. Showcasing projects, skills, and experience as a Fullstack Developer and UI/UX Designer.

## Features

- 🎨 Modern, responsive design
- 🚀 Fast performance with Vite
- 📱 Mobile-friendly interface
- 💼 Project showcase
- 🛠️ Skills display with icons
- 📧 Contact form with EmailJS integration
- ✨ Smooth animations and transitions

## Technologies Used

- React 19
- Vite
- React Icons
- EmailJS (for contact form)
- CSS3 with modern animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-modern-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## EmailJS Setup (Optional)

To enable the contact form to send emails directly:

1. Create an account on [EmailJS](https://www.emailjs.com/)

2. Create a new service (Gmail, Outlook, etc.)

3. Create an email template with the following variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Email message
   - `{{to_email}}` - Recipient email (medagedararrbm@gmail.com)

4. Create a `.env` file in the root directory:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

5. Replace the values with your EmailJS credentials

**Note:** If EmailJS is not configured, the contact form will use a mailto link as a fallback.

## Project Structure

```
my-modern-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
└── package.json
```

## Customization

### Update Personal Information

1. **Home Section** (`src/components/Home.jsx`):
   - Update name, title, and description
   - Add social media links
   - Upload profile photo

2. **About Section** (`src/components/About.jsx`):
   - Update bio and qualifications
   - Add education details

3. **Skills Section** (`src/components/Skills.jsx`):
   - Add or remove skills
   - Update skill icons and colors

4. **Projects Section** (`src/components/Projects.jsx`):
   - Add or update projects
   - Add project links and images
   - Update technologies used

5. **Contact Section** (`src/components/Contact.jsx`):
   - Update email address
   - Add social media links
   - Configure EmailJS (optional)

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Email: medagedararrbm@gmail.com

---

Made with 💙 by Fullstack Developer
