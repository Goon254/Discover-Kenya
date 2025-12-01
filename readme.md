# Kenya Travel Guide Website

A comprehensive, professional website showcasing Kenya's beauty, culture, wildlife, and travel opportunities. This multi-page website provides travelers with essential information about Kenya's destinations, cuisine, culture, and practical travel tips.

## 🌍 Project Overview

The Kenya Travel Guide is a fully responsive, accessible website designed to help travelers discover and plan their journey to Kenya. The site features stunning imagery, informative content, and interactive elements that provide a complete guide to Kenya's diverse attractions.

## ✨ Key Features

### Pages
- **Home Page** (`index.html`) - Welcome page with hero section, highlights, video embed, and external links
- **Discover Kenya** (`about-kenya.html`) - Comprehensive information about Kenya's geography, history, people, and national symbols
- **Top Destinations** (`top-destinations.html`) - Showcase of must-visit locations across Kenya
- **Kenyan Cuisine** (`kenyan-cuisine.html`) - Traditional dishes and culinary culture
- **Culture & Traditions** (`culture-traditions.html`) - Music, dance, clothing, crafts, festivals, and customs
- **Travel Tips** (`travel-tips.html`) - Essential travel information including climate, safety, transportation, and packing checklist
- **Plan Your Trip** (`plan-your-trip.html`) - Interactive trip planning form
- **Gallery** (`gallery.html`) - Visual journey with interactive slideshow and photo collection
- **Contact** (`contact.html`) - Contact information, emergency contacts table, and video embed

### Interactive Features
- **Image Slideshow** - Auto-cycling slideshow featuring all images from the gallery
- **Photo Collection Lightbox** - Clickable gallery grid with full-screen lightbox viewer
- **Keyboard Navigation** - Arrow keys and Escape key support for lightbox navigation
- **Responsive Design** - Fully responsive layout that adapts to all screen sizes

### Accessibility Features
- **Section 508 / WCAG 2.0 Compliance** - Full accessibility standards implementation
- **Skip Links** - Skip to main content links on all pages
- **ARIA Labels** - Proper ARIA attributes for screen readers
- **Semantic HTML** - Proper use of semantic HTML5 elements
- **Alt Text** - Descriptive alt text for all images
- **Keyboard Navigation** - Full keyboard accessibility

## 🛠️ Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)** - Interactive functionality for slideshow and lightbox
- **SVG** - Scalable vector graphics for logo
- **Responsive Design** - Media queries for mobile, tablet, and desktop

## 📁 Project Structure

```
Final/
├── index.html                  # Home page
├── about-kenya.html            # Discover Kenya page
├── top-destinations.html       # Top destinations page
├── kenyan-cuisine.html         # Cuisine page
├── culture-traditions.html     # Culture & traditions page
├── travel-tips.html            # Travel tips page
├── plan-your-trip.html         # Trip planning form page
├── gallery.html                # Gallery with slideshow and lightbox
├── contact.html                # Contact page
├── Final.css                   # Main stylesheet
├── readme.md                   # Project documentation
└── Assets/
    ├── logo.svg                # Website logo
    ├── main.js                 # JavaScript for slideshow and lightbox
    └── [images]/               # All image assets (wildlife, landscapes, culture, cuisine)
```

## 🎨 Design Features

### Color Scheme
- **Black** (`#1a1a1a`) - Primary text and dark elements
- **Red** (`#C8102E`) - Accent color, links, and highlights
- **Green** (`#006B3C`) - Secondary accent and nature elements
- **Yellow** (`#FCD116`) - Highlights and call-to-action elements
- **White** (`#FFFFFF`) - Background and text contrast

### Typography
- **Playfair Display** - Elegant serif for headings
- **Raleway** - Modern sans-serif for subheadings
- **Open Sans** - Clean, readable sans-serif for body text

### Layout
- Fixed navigation header with logo
- Responsive grid layouts
- Consistent spacing and typography
- Smooth transitions and hover effects

## 📋 Requirements Met

### Required Elements
✅ **Tables** - Emergency contacts table (contact.html), packing checklist table (travel-tips.html)  
✅ **Videos** - YouTube embeds on multiple pages  
✅ **Email Links** - Contact email link (contact.html)  
✅ **External Links** - Official tourism resources link (index.html)  
✅ **Forms** - Comprehensive trip planning form (plan-your-trip.html)  
✅ **Meta Tags** - SEO and accessibility meta tags on all pages  
✅ **Accessibility** - Section 508 / WCAG 2.0 compliant  

### Interactive Features
✅ **Image Slideshow** - Auto-cycling slideshow with pause on hover  
✅ **Photo Gallery** - Clickable grid with lightbox viewer  
✅ **Navigation Controls** - Previous/next buttons and keyboard support  
✅ **Performance Optimized** - Lazy loading, image preloading, throttled events  

## 🚀 Usage

### Viewing the Website
1. Open `index.html` in a modern web browser
2. Navigate through pages using the navigation menu
3. Explore the gallery with interactive slideshow and lightbox
4. Use the trip planning form to plan your journey

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 📱 Features by Page

### Home Page
- Hero section with welcome message
- Quick highlights cards
- Embedded YouTube video
- External link to official tourism resources

### Gallery Page
- **Featured Images Slideshow**: Auto-cycling slideshow displaying all images
- **Photo Collection**: Interactive grid with clickable images
- **Lightbox Viewer**: Full-screen image viewer with:
  - Previous/Next navigation buttons
  - Keyboard controls (Arrow keys, Escape)
  - Click outside to close
  - Image captions

### Contact Page
- Email contact link
- Emergency contacts table
- Business hours information
- Embedded video

### Plan Your Trip Page
- Comprehensive form with:
  - Text inputs
  - Email input
  - Date picker
  - Number inputs
  - Select dropdowns
  - Textarea
  - Checkboxes
  - Radio buttons
  - Fieldset grouping

## ♿ Accessibility

- **Skip Links** - Allow keyboard users to skip navigation
- **ARIA Labels** - Screen reader support throughout
- **Semantic HTML** - Proper use of `<nav>`, `<main>`, `<section>`, `<article>`, etc.
- **Alt Text** - All images have descriptive alt attributes
- **Keyboard Navigation** - Full keyboard support for all interactive elements
- **Focus Indicators** - Visible focus states for keyboard navigation
- **Color Contrast** - WCAG AA compliant color combinations

## 🎯 Performance Optimizations

- **Lazy Loading** - Images load only when needed
- **Image Preloading** - Adjacent images preloaded for smooth transitions
- **Event Throttling** - Optimized event handlers for better performance
- **RequestAnimationFrame** - Smooth animations using browser optimization
- **Conditional JavaScript** - Scripts only load on pages that need them

## 📝 Code Organization

- **External Stylesheet** - All CSS in `Final.css`
- **External JavaScript** - Gallery functionality in `Assets/main.js`
- **Modular Structure** - Clean separation of concerns
- **Comments** - Well-commented code for maintainability

## 🔧 Customization

### Adding New Images to Gallery
1. Add image files to the `Assets/` folder
2. Add slide divs to the slideshow section in `gallery.html`
3. Add gallery items to the photo collection grid
4. Ensure images have descriptive alt text

### Modifying Colors
Edit CSS custom properties in `Final.css`:
```css
:root {
    --color-black: #1a1a1a;
    --color-red: #C8102E;
    --color-green: #006B3C;
    --color-yellow: #FCD116;
}
```

## 📄 License

This project is created for educational purposes as part of a web development course.

## 👤 Author

Kenya Travel Guide

---

**Note**: This website is a comprehensive travel guide showcasing Kenya's beauty, culture, and attractions. All content is designed to help travelers plan and enjoy their journey to Kenya.
