# Cell-Based Anti-Aging Serum Recommendation Survey

A personalized anti-aging serum recommendation tool that analyzes your unique skin profile and recommends the best cell-based serums for your specific needs.

## Features

- **8 Comprehensive Questions**: Covers age, skin type, concerns, lifestyle, and preferences
- **Smart Recommendation Algorithm**: Analyzes your responses to provide personalized matches
- **Top 3 Recommendations**: Get your best serum matches ranked by compatibility
- **10 Premium Serums**: Database includes various formulations from retinol to growth factors
- **Match Score**: See how well each serum matches your profile (percentage-based)
- **Detailed Information**: View key ingredients, benefits, and price ranges for each recommendation
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations

## How to Use

### Option 1: Open Directly in Browser
1. Simply open `index.html` in any modern web browser
2. No installation or build process required
3. Works offline - no internet connection needed

### Option 2: Serve with Local Server (Optional)
If you prefer to run with a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Survey Questions

The survey covers 8 key areas:

1. **Age Range** - Different age groups have different cellular aging patterns
2. **Skin Type** - Determines the right serum texture and formula
3. **Primary Concerns** - Your specific aging concerns (multiple selection)
4. **Sun Exposure** - UV damage is a major factor in skin aging
5. **Skincare Experience** - Helps gauge the right potency for you
6. **Lifestyle Factors** - Stress, sleep, smoking, pollution, exercise (multiple selection)
7. **Budget Range** - From budget-friendly to luxury options
8. **Ingredient Preference** - Natural, scientific, or no preference

## Serum Database

The tool recommends from 10 different cell-based anti-aging serums:

1. **Retinol Renewal Cell Serum** - Retinoid-based for collagen production
2. **Vitamin C Brightening Cell Booster** - Antioxidant for brightening
3. **Advanced Peptide Firming Complex** - Peptides for firmness and lifting
4. **Multi-Weight Hyaluronic Hydration Serum** - Deep hydration
5. **Niacinamide Cell Balance Serum** - Multi-functional for pores and texture
6. **Bio-Engineered Growth Factor Serum** - Advanced growth factors
7. **Gentle Bakuchiol Cell Renewal Serum** - Natural retinol alternative
8. **Ultimate Antioxidant Defense Serum** - Environmental protection
9. **AHA/BHA Cell Surface Renewal Serum** - Chemical exfoliation
10. **Luxury Caviar Cell Extract Serum** - Premium nourishment

## Recommendation Algorithm

The algorithm uses a weighted scoring system:

- **Primary Concerns**: 30% weight (most important)
- **Age Range**: 25% weight
- **Skin Type**: 20% weight
- **Budget**: 15% weight
- **Lifestyle Factors**: 10% weight
- **Experience Level**: 10% weight
- **Sun Exposure**: 10% weight
- **Ingredient Preference**: 5% weight

Each serum is scored based on how well it matches your profile, and the top 3 matches are presented with detailed information.

## Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript**: No frameworks or dependencies required
- **Progressive Enhancement**: Works on all modern browsers

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure

```
├── index.html          # Main HTML structure with survey questions
├── styles.css          # All styling and responsive design
├── script.js           # Survey logic and recommendation algorithm
└── README.md          # This file
```

## Customization

### Adding New Serums

To add a new serum to the database, edit `script.js` and add a new object to the `serumDatabase` array:

```javascript
{
    id: 'unique-id',
    name: 'Serum Name',
    type: 'Serum Type',
    description: 'Detailed description...',
    ingredients: ['Ingredient 1', 'Ingredient 2'],
    benefits: ['Benefit 1', 'Benefit 2'],
    price: '$XX',
    priceValue: XX,
    suitableFor: {
        age: ['age-range'],
        skinType: ['skin-types'],
        concerns: ['concerns'],
        // ... other criteria
    }
}
```

### Modifying Questions

Questions can be modified in `index.html`. Each question is wrapped in a `<div class="question">` element.

### Adjusting Algorithm Weights

To change how the algorithm prioritizes different factors, modify the `weights` object in the `calculateSerumScore` function in `script.js`.

## Design Philosophy

This survey is designed to be:
- **User-friendly**: Clear questions with helpful descriptions
- **Fast**: Completes in approximately 2 minutes
- **Accurate**: Comprehensive algorithm for precise matching
- **Educational**: Users learn about different serum types and ingredients
- **Actionable**: Provides specific product recommendations with details

## Future Enhancements

Potential improvements for future versions:
- Save results to local storage
- Email results functionality
- Product availability and purchase links
- More detailed ingredient education
- Skin concerns severity rating
- Before/after photo comparison tool
- Integration with dermatologist consultations

## License

This project is open source and available for personal and commercial use.

## Support

For questions or issues, please refer to the code comments in the source files.

---

**Note**: This is a recommendation tool and should not replace professional dermatological advice. Always patch test new products and consult with a dermatologist for serious skin concerns.
