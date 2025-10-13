# 3D Portfolio - Cyber Security Expert & MERN Developer

A modern, responsive portfolio website featuring 3D animations, cyberpunk aesthetics, and interactive elements built with HTML5, CSS3, JavaScript, Three.js, and GSAP.

## 🚀 Features

- **3D Particle Background** - Interactive Three.js particle system
- **Smooth Animations** - GSAP-powered scroll animations and transitions
- **Responsive Design** - Mobile-first approach with modern CSS Grid and Flexbox
- **Interactive Elements** - Custom cursor, hover effects, and project filtering
- **Contact Form** - Functional contact form with email integration
- **Modern UI/UX** - Cyberpunk theme with neon colors and glitch effects

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics**: Three.js
- **Animations**: GSAP (GreenSock)
- **Backend**: Node.js, Express.js
- **Email Service**: Nodemailer
- **Deployment**: Vercel

## 📁 Project Structure

```
3d-portfolio-html/
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js           # JavaScript functionality
├── img/                  # Images directory (add your images here)
├── index.html            # Main HTML file
├── server.js             # Express server
├── package.json          # Dependencies
├── vercel.json           # Vercel deployment config
├── config.example.js     # Configuration template
└── resume.pdf            # Resume/CV file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 3d-portfolio-html
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure email service**
   - Copy `config.example.js` to `config.js`
   - Update email configuration with your credentials
   - For Gmail, use App Password instead of regular password

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📧 Email Configuration

To enable the contact form, configure your email service:

1. **Gmail Setup**:
   - Enable 2-Factor Authentication
   - Generate App Password
   - Use App Password in configuration

2. **Other Email Services**:
   - Update `EMAIL_SERVICE` in config
   - Provide appropriate credentials

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set Environment Variables** in Vercel Dashboard:
   - `EMAIL_SERVICE`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `EMAIL_RECIPIENT`

### Other Platforms

- **Netlify**: Drag and drop the project folder
- **GitHub Pages**: Push to GitHub and enable Pages
- **Heroku**: Use the included `package.json`

## 🎨 Customization

### Personal Information
Update the following in `index.html`:
- Name and title
- Contact information
- Social media links
- Project details
- Resume/CV file

### Styling
Modify `css/style.css`:
- Color scheme in `:root` variables
- Typography and fonts
- Layout and spacing
- Animation timings

### 3D Background
Customize in `js/main.js`:
- Particle count and size
- Colors and materials
- Animation speed
- Mouse interaction

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

**Chandan Pandey**
- Email: chandanabhay458@gmail.com
- GitHub: [@thecnical](https://github.com/thecnical)
- LinkedIn: [chandan-pandey](https://linkedin.com/in/chandan-pandey)

## 🙏 Acknowledgments

- Three.js for 3D graphics
- GSAP for animations
- Font Awesome for icons
- Google Fonts for typography