# Social Pretzel Website

A clean, easily-updatable website for Social Pretzel built with vanilla HTML, CSS, and JavaScript.

## 🎨 Design Features

- **Cream background** (#FFF3E0) with generous white space
- **Pretzel orange accent** (#F07C27) for buttons and highlights
- **Clean typography**: Inter for body text, Quicksand for headings
- **Subtle animations**: Gentle hover effects and smooth transitions
- **Fully responsive** design for all devices

## 🎮 Interactive Features

### Salt Tap Game
- Interactive pretzel with 35 salt crystals to tap
- Keyboard accessible (Tab, Enter, Space)
- Confetti animation when completed
- Reveals CTA card with contact options

### Projects Carousel
- Swipeable/draggable carousel
- Touch and mouse support
- Keyboard navigation (arrow keys)
- Reads from JSON data file

## 📁 File Structure

```
social-pretzel/
├── index.html              # Main HTML file
├── style.css              # All styles and animations
├── script.js              # JavaScript functionality
├── README.md              # This file
├── public/
│   └── images/           # Add your images here
│       ├── logo.png      # Your logo (56-72px tall)
│       ├── valentines-museum.jpg
│       ├── ccd-smiles.jpg
│       ├── tuttle-twins.jpg
│       └── streets-and-beats.jpg
└── src/
    └── data/
        └── projects.json  # Project data (easy to edit)
```

## 🔧 How to Update Content

### 1. Update Projects
Edit `/src/data/projects.json` to change project information:

```json
[
  {
    "title": "Your Project Title",
    "description": "Your project description",
    "image": "/images/your-image.jpg"
  }
]
```

### 2. Add/Replace Images
1. Place your images in `/public/images/`
2. Update the image paths in `projects.json`
3. Make sure images are optimized (recommended: 16:9 ratio, max 800px wide)

### 3. Update Tagline
Edit the tagline in `index.html`:
```html
<div class="tagline">
    <h1>Your new tagline here</h1>
</div>
```

### 4. Update Footer Bio
Edit the bio in `index.html`:
```html
<div class="footer-bio">
    <p>Your updated bio here</p>
</div>
```

### 5. Update Social Links
Edit the social media URLs in `index.html`:
```html
<a href="https://your-linkedin.com" target="_blank" rel="noopener noreferrer">
<a href="https://your-instagram.com" target="_blank" rel="noopener noreferrer">
<a href="https://your-tiktok.com" target="_blank" rel="noopener noreferrer">
```

### 6. Update Email
Change the email address in `index.html`:
```html
<a href="mailto:your-email@domain.com">
```

## 🚀 Running the Site

### Local Development
1. Open `index.html` in your browser
2. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### Production Deployment
- Upload all files to your web server
- Ensure the file structure is maintained
- Test all interactive features

## 🎯 Key Features

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

### Performance
- Lazy loading for images
- Optimized animations
- Minimal JavaScript
- Fast loading times

### Mobile Responsive
- Touch-friendly interactions
- Responsive typography
- Optimized for all screen sizes

## 🎨 Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
    --cream: #FFF3E0;
    --pretzel-orange: #F07C27;
    --text-dark: #111;
}
```

### Fonts
The site uses Google Fonts:
- **Inter** for body text
- **Quicksand** for headings

### Animations
All animations use CSS transitions with the `--transition` variable for consistency.

## 🔍 Troubleshooting

### Images Not Loading
- Check file paths in `projects.json`
- Ensure images are in `/public/images/`
- Verify image file names match exactly

### Salt Game Not Working
- Check browser console for JavaScript errors
- Ensure all CSS classes are present
- Verify DOM elements exist

### Carousel Issues
- Check that all project data is valid JSON
- Ensure images are properly sized
- Test on different devices

## 📞 Support

For questions or issues:
1. Check the browser console for errors
2. Verify all file paths are correct
3. Test on different browsers/devices
4. Ensure all images are properly formatted

## 🎉 Features Summary

✅ Clean, modern design with cream background  
✅ Interactive salt tap game with confetti  
✅ Swipeable projects carousel  
✅ Fully responsive design  
✅ Keyboard accessible  
✅ Easy content updates via JSON  
✅ Social media integration  
✅ Contact email integration  
✅ Smooth animations and transitions  

The site is designed to be easily maintainable - you can update content without touching any code by simply editing the JSON file and swapping images!
