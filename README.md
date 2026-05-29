# 3 Diva's Lechon House 🔥

A responsive e-commerce website for **3 Diva's Lechon House**, a premium Filipino lechon (roasted pig) delivery service based in Danao, Cebu.

![Mobile Responsive](https://img.shields.io/badge/Mobile-Responsive-brightgreen)
![Live Demo](https://img.shields.io/badge/Demo-Live-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

- **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- **Product Showcase** - Beautiful gallery of lechon packages
  - 🐷 Lechon Belly Packages (B1-B4)
  - 👑 Whole Lechon Packages (L1-L6)
- **Shopping Cart** - Add items, adjust quantities, view totals
- **Price List** - Comprehensive pricing with portion sizes
- **Mobile Navigation** - Bottom navigation for easy mobile browsing
- **Smooth Animations** - Polished UX with fade and slide animations
- **Local Storage** - Cart persists across browser sessions
- **Touch-Friendly** - Optimized buttons and form inputs for mobile

## 📱 Mobile Design

The website is fully optimized for mobile devices with:
- **Responsive breakpoints** at 768px and 480px
- **Touch-friendly buttons** (minimum 44px height)
- **Bottom navigation bar** for easy access
- **Optimized images** for faster loading
- **Improved typography** for readability

## 🎨 Design

- **Color Scheme**: Gold (#d4af37), Red (#b8202b), Dark (#1a1a1a), Cream (#f5f1e8)
- **Fonts**: Playfair Display (headings), DM Sans (body), Bebas Neue (accents)
- **Brand**: Fire emoji icon (🔥) with three divas theme

## 🚀 Getting Started

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- No build tools required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/3divs-lechon-house.git
   cd 3divs-lechon-house
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local development server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (using http-server)
     npx http-server
     ```

3. **Visit the site**
   - http://localhost:8000

## 📁 Project Structure

```
3divs-lechon-house/
├── index.html                 # Main HTML file
├── main.js                    # JavaScript functionality
├── style.css                  # CSS styles (mobile-responsive)
├── README.md                  # This file
├── .gitignore                 # Git ignore rules
└── asset/
    ├── Belly/                 # Lechon belly product images
    │   ├── b1.png
    │   ├── B2.png
    │   ├── b3.png
    │   └── b4.png
    └── Lechon/                # Whole lechon product images
        ├── L1.png
        ├── L2.png
        ├── L3.png
        ├── L4.png
        ├── L5.png
        └── L6.png
```

## 💻 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Responsive design, animations, flexbox/grid
- **Vanilla JavaScript** - No frameworks required
- **Local Storage API** - Client-side cart persistence
- **Google Fonts** - Playfair Display, DM Sans, Bebas Neue

## 📊 Pages & Sections

1. **Hero** - Eye-catching introduction with CTA buttons
2. **Menu** - Complete price menu image display
3. **Products** - Product grid with two categories
   - Lechon Belly Packages
   - Whole Lechon Packages
4. **Price List** - Detailed pricing tables
5. **About** - Story and perks (free dinuguan, free delivery, contact)

## 🛒 Shopping Cart Features

- ✅ Add items to cart
- ✅ Adjust quantities
- ✅ Remove items
- ✅ View subtotal
- ✅ Persistent storage (Local Storage)
- ✅ Quick access cart badge
- ✅ Mobile-optimized modal

## 📞 Contact & Order

- **Phone**: 09633241610
- **WhatsApp**: 09633241610
- **Facebook**: [3 Diva's Lechon House](https://www.facebook.com/3DivasLechonHouse)
- **Location**: Danao, Cebu, Philippines

## 🎯 Pricing

### Lechon Belly Packages
| Package | Price | Weight | Servings |
|---------|-------|--------|----------|
| B1      | ₱3,650 | 3 KLS | 10-15 pax |
| B2      | ₱4,530 | 3 KLS | 15-20 pax |
| B3      | ₱5,100 | 4 KLS | 20-25 pax |
| B4      | ₱6,380 | 5 KLS | 25-30 pax |

### Whole Lechon Packages
| Package | Price | Weight | Servings |
|---------|-------|--------|----------|
| L1      | ₱8,950 | 10-12 KLS | 45-50 pax |
| L2      | ₱9,680 | 10-12 KLS | 50-55 pax |
| L3      | ₱12,130 | 13-14 KLS | 60-70 pax |
| L4      | ₱18,440 | 13-14 KLS x2 | 120-140 pax |
| L5      | ₱11,300 | 10-12 KLS | 50-60 pax |
| L6      | ₱11,950 | 15-18 KLS | 70-80 pax |

*All orders include free dinuguan and free delivery!*

## 🔧 Development

### Browser Console Logs
Open browser DevTools (F12) to see:
- Application initialization logs
- Cart operations
- Error messages (if any)

### Local Storage
Cart data is automatically saved to local storage under key: `3_divas_lechon_cart`

To clear cart:
```javascript
localStorage.removeItem('3_divas_lechon_cart');
```

## 📱 Responsive Breakpoints

- **Desktop**: Full layout (≥769px)
- **Tablet**: Optimized for 481px - 768px
- **Mobile**: Mobile-first approach (<480px)

## 🎨 CSS Animation Effects

- **Fade In**: Logo, menu items
- **Slide In**: Product cards, table rows
- **Bounce**: Scroll indicator
- **Hover Effects**: Smooth transforms on buttons and links

## ✨ Features per Device

### Mobile (< 480px)
- Hidden desktop navigation
- Bottom navigation bar visible
- Single-column product grid
- Full-width buttons
- Optimized modal for mobile
- Enhanced touch targets

### Tablet (481px - 768px)
- Responsive navigation
- 2-column product grid
- Improved spacing
- Optimized images

### Desktop (≥ 769px)
- Full navigation menu
- Multi-column product grid
- Sidebar opportunities
- Maximum content width

## 🐛 Testing

The website has been tested on:
- ✅ Chrome (Desktop & Mobile)
- ✅ Firefox (Desktop & Mobile)
- ✅ Safari (Desktop & iOS)
- ✅ Edge (Desktop)
- ✅ Samsung Internet (Mobile)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Credits

**3 Diva's Lechon House Team**
- Three passionate Filipinas dedicated to authentic lechon
- Serving Danao, Cebu and surrounding areas
- Built with ❤️ for lechon lovers everywhere

## 🚀 Deployment

Ready to deploy on:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

### GitHub Pages Deployment

1. Push to your repository
2. Go to Settings > Pages
3. Select main/master branch as source
4. Your site will be live at `https://yourusername.github.io/3divs-lechon-house`

## 📈 Performance

- **No external dependencies** - Pure HTML, CSS, JavaScript
- **Lightweight** - All code optimized for performance
- **Fast loading** - No build step required
- **Optimized images** - Use PNG format for product images
- **Mobile-first CSS** - Efficient media queries

## 🔐 Privacy

- No data collection
- No analytics tracking
- Cart stored locally on user device
- All processing happens client-side

## 📞 Support

For issues or questions:
1. Check the JavaScript console (F12) for error messages
2. Clear your browser cache
3. Contact via Facebook or phone

## 🎉 Version History

### v1.0 (Current)
- Initial release
- Full mobile responsiveness
- Shopping cart functionality
- Product showcase
- Price list display

---

**Made with 🔥 by 3 Diva's Lechon House**

*Crispy on the outside, juicy on the inside!*
