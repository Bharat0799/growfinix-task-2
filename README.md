# Smart FAQ Accordion - FAQHub

A modern, interactive FAQ accordion application with intelligent categorization, search functionality, and beautiful animations. Built with vanilla JavaScript, Tailwind CSS, and HTML5.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

## 🌟 Features

- **Smart Accordion Interface**: Smooth expand/collapse animations with intuitive interactions
- **Category Filtering**: Organize FAQs by categories (General, Billing, Technical, Account, Privacy)
- **Search Functionality**: Real-time search to find FAQs instantly
- **Dark/Light Mode**: Beautiful theme toggle with system preference detection
- **Responsive Design**: Fully responsive layout that works on all devices
- **Loading Animation**: Elegant loading screen with custom animations
- **Glassmorphism UI**: Modern glass-effect design elements
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Beautiful Typography**: Custom fonts (Space Grotesk, DM Sans) with Google Fonts
- **Icon Integration**: Font Awesome icons for enhanced visual experience

## 🛠️ Technologies Used

- **Frontend Framework**: Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome 6.5.1
- **Typography**: Google Fonts (Space Grotesk, DM Sans)
- **HTML5**: Modern semantic markup
- **CSS3**: Advanced animations and transitions

## 📁 Project Structure

```
growfinix-task-2/
├── index.html          # Main HTML file with structure and Tailwind configuration
├── script.js           # JavaScript logic and FAQ data
├── styles.css          # Custom CSS animations and theme variables
├── README.md           # This file
└── LICENSE             # License information
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required (fully client-side)

### Installation

1. **Clone or Download** the repository:
   ```bash
   git clone <repository-url>
   cd growfinix-task-2
   ```

2. **Open in Browser**:
   - Simply double-click `index.html` or
   - Right-click → Open with → Your preferred browser or
   - Use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server
   ```

3. **Access the Application**:
   - Open your browser and navigate to `http://localhost:8000` (if using server)
   - Or directly open the `index.html` file

## 💻 Usage

### Basic Usage

1. **Browse FAQs**: Scroll through the list of frequently asked questions
2. **Expand/Collapse**: Click on any FAQ item to expand and view the full answer
3. **Search**: Use the search bar to filter FAQs by keywords
4. **Filter by Category**: Click on category buttons to view FAQs in specific categories
5. **Toggle Theme**: Click the theme toggle button to switch between light and dark modes

### Adding New FAQs

Edit the `faqData` array in `script.js`:

```javascript
const faqData = [
    {
        id: 9,
        category: 'general',
        question: 'Your question here?',
        answer: 'Your detailed answer here.'
    },
    // Add more FAQs as needed
];
```

### Customizing Categories

To add new categories, modify the category filter in `script.js` and ensure FAQs reference the new category in their `category` field.

## 🎨 Customization

### Theme Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --accent: #FF6B4A;           /* Primary accent color */
    --bg: #F8F7F4;               /* Background color */
    --fg: #1A1A1F;               /* Foreground/text color */
    /* ... more variables */
}
```

### Tailwind Configuration

Modify the Tailwind config in `index.html`:

```javascript
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                accent: {
                    DEFAULT: '#FF6B4A',
                    light: '#FF8A6A',
                    dark: '#E5553A',
                }
            }
        }
    }
}
```

## 📋 FAQ Categories

- **General**: General information about the service
- **Billing**: Payment and subscription questions
- **Technical**: Integration and technical support
- **Account**: Account management and security
- **Privacy**: Data privacy and security policies

## 🎯 Key Features Explained

### Search Functionality
- Real-time filtering as you type
- Searches both questions and answers
- Case-insensitive matching
- Instant results update

### Category Filtering
- Quick access to FAQs by topic
- "All" option to view entire FAQ list
- Active category highlighting

### Dark Mode
- Automatic detection of system preference
- Manual toggle available
- Persistent state using localStorage
- Smooth transitions between themes

### Animations
- Smooth accordion expand/collapse
- Loading screen animation
- Hover effects and transitions
- Theme transition animations

## 🔧 Development

### File Structure Details

**index.html**
- Tailwind CSS CDT configuration
- Google Fonts import
- Font Awesome icon library
- Main application structure

**script.js**
- FAQ data array
- DOM manipulation functions
- Search functionality
- Category filtering logic
- Theme toggle logic

**styles.css**
- CSS custom properties (variables)
- Custom animations
- Loading screen styling
- Dark mode implementation
- Responsive utilities

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- **Zero Backend Dependencies**: Runs entirely client-side
- **Fast Load Time**: Minimal CSS/JS payload
- **Optimized Animations**: Hardware-accelerated CSS animations
- **Responsive**: Smooth performance on all devices

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🐛 Known Limitations

- Local storage limited to ~5MB per domain
- Search is case-insensitive only
- No real-time backend sync

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support & Contact

For questions, suggestions, or issues:
- Open an issue on GitHub
- Contact: [Your contact information]
- Documentation: See comments in code files

## 🎓 Learning Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN Web Docs - CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Font Awesome Icons](https://fontawesome.com/icons)

## 📈 Future Enhancements

- [ ] Backend integration for dynamic FAQ management
- [ ] Multi-language support
- [ ] Export FAQs to PDF
- [ ] Analytics dashboard
- [ ] User feedback system
- [ ] FAQ rating system
- [ ] Related articles suggestions
- [ ] AI-powered search improvements

## 🙏 Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Font Awesome](https://fontawesome.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Inspired by modern design principles

---

**Made with ❤️ by the Development Team**

Last Updated: May 2026
