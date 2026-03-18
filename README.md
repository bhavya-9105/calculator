# Advanced Calculator Website

A modern, feature-rich calculator application with calculation history and unit conversions.

## Features

- **Full Calculator** - Basic arithmetic operations (+, −, ×, ÷, %), sign toggle
- **Calculation History** - View and reuse previous calculations (saved in browser)
- **Unit Conversions** - Convert between:
  - Length (Meters ↔ Feet)
  - Weight (Kilograms ↔ Pounds)
  - Temperature (Celsius ↔ Fahrenheit)
  - Volume (Liters ↔ Gallons)
- **Keyboard Support** - Use your keyboard for quick calculations
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Data Persistence** - History is saved in local storage

## Project Structure

```
calculator/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use Locally

1. Clone or download this project
2. Open `index.html` in your web browser
3. Start calculating!

No build process or dependencies needed - it's pure HTML, CSS, and JavaScript.

## Deployment Options

### Option 1: GitHub Pages (Free & Easy)

1. Create a GitHub account if you don't have one
2. Create a new repository named `calculator` (or any name you prefer)
3. Upload these files to the repository
4. Go to Settings → Pages
5. Set the source to "main" branch
6. Your site will be live at `https://yourusername.github.io/calculator`

### Option 2: Vercel (Free & Fast)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import this repository
5. Deploy with one click
6. Your site will be live at a Vercel URL

### Option 3: Netlify (Free & Simple)

1. Go to [netlify.com](https://netlify.com)
2. Sign up
3. Drag and drop your project folder
4. Netlify automatically deploys it
5. Your site is live immediately

### Option 4: Traditional Web Hosting

Upload the three files to any web hosting service using FTP/SFTP and access via your domain.

## Features Explained

### Calculator
- Click buttons or use your keyboard to enter numbers
- Operations: +, −, ×, ÷, %
- +/− button to toggle negative/positive
- AC to clear

### History Tab
- Shows your last 20 calculations
- Click any calculation to use its result
- Clear all history with the button

### Converter Tab
- Enter a value in any field to auto-convert
- Real-time conversion as you type
- Currently supports 4 unit types

### Keyboard Shortcuts
- Numbers: 0-9
- Decimal: .
- Operations: +, -, *, /
- Calculate: Enter
- Delete: Backspace

## Browser Support

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Customization

### Change Colors
Edit `styles.css` and modify the color values:
- Display gradient: `#667eea` and `#764ba2`
- Operator buttons: `#667eea`
- Equals button: `#48bb78`
- Clear button: `#f56565`

### Add More Conversions
In `script.js`, add new converter functions and HTML inputs in `index.html`

### Modify Calculator Layout
The buttons are in a 4-column grid in `index.html`. Adjust grid-template-columns in CSS to change the layout.

## License

Free to use and modify for personal or commercial projects.

## Tips for Success

1. **Start simple** - Get comfortable with basic calculations first
2. **Use history** - Click previous calculations to build on them
3. **Keyboard input** - It's faster than clicking buttons
4. **Save bookmarks** - Once deployed, bookmark your site for quick access

Enjoy your advanced calculator! 🎉
