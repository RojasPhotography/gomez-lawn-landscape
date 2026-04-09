# Image Guide for Gomez Lawn & Landscape

## Current Placeholder Images

I've added placeholder images from Unsplash to your site. These are temporary and should be replaced with your own photos or professional stock images.

### Images Currently Used:

1. **Hero Background** (page.tsx line ~123)
   - Current: Lawn/landscape photo from Unsplash
   - Recommended size: 1920x1080px or larger
   - What to shoot: Wide shot of beautiful lawn, landscape work, or your team in action

2. **About Section** (page.tsx line ~267)
   - Current: Lawn care equipment photo from Unsplash
   - Recommended size: 800x1000px (portrait orientation)
   - What to shoot: Team photo, equipment, or your best landscape project

## Free Stock Photo Sites (Commercial Use OK)

### 1. **Unsplash** - https://unsplash.com
   - Best quality, professional photos
   - 100% free, no attribution required
   - Search terms to try:
     - "lawn mowing"
     - "landscape design"
     - "lawn care"
     - "garden maintenance"
     - "irrigation system"
     - "landscaping"

### 2. **Pexels** - https://pexels.com
   - Great variety, free commercial use
   - Search the same terms as above

### 3. **Pixabay** - https://pixabay.com
   - Large library, free commercial use
   - Good for generic lawn/garden images

## Images You Should Get/Take

### Priority 1 (Most Important)
- [ ] **Hero background** - Your best landscape work or beautiful lawn (wide shot)
- [ ] **About section** - Team photo or you with equipment
- [ ] **Service examples** - Before/after shots of your actual work

### Priority 2 (Nice to Have)
- [ ] Individual service photos (mowing, design, irrigation, etc.)
- [ ] Equipment shots (professional-looking mower, truck with logo)
- [ ] Happy customer testimonials (with permission)

### Priority 3 (Future Enhancement)
- [ ] Gallery section with 6-12 best projects
- [ ] Video background for hero section
- [ ] Team individual headshots

## How to Replace Placeholder Images

### Option 1: Use Your Own Photos
1. Take/select your photo
2. Resize to recommended dimensions (use Photoshop, Canva, or online tools)
3. Save to `/public/images/` folder
4. Update the `backgroundImage` URL in page.tsx

Example:
```tsx
// Change this:
backgroundImage: 'url(https://images.unsplash.com/photo-xxx)',

// To this:
backgroundImage: 'url(/images/hero-lawn.jpg)',
```

### Option 2: Download from Stock Sites
1. Go to Unsplash/Pexels/Pixabay
2. Search for relevant terms
3. Download the image (choose "Large" or "Original" size)
4. Save to `/public/images/` folder
5. Update the URL in page.tsx

## Image Optimization Tips

- **Format**: Use JPG for photos, PNG for logos
- **Size**: Compress images before uploading (use TinyPNG.com or Squoosh.app)
- **Dimensions**: 
  - Hero: 1920x1080px minimum
  - About: 800x1000px
  - Services: 600x600px
  - Gallery: 1200x800px

## Quick Links to Specific Searches

- [Unsplash: Lawn Mowing](https://unsplash.com/s/photos/lawn-mowing)
- [Unsplash: Landscape Design](https://unsplash.com/s/photos/landscape-design)
- [Unsplash: Lawn Care](https://unsplash.com/s/photos/lawn-care)
- [Pexels: Landscaping](https://www.pexels.com/search/landscaping/)
- [Pexels: Lawn Care](https://www.pexels.com/search/lawn%20care/)

## Need Help?

The placeholder images will work fine until you get your own photos. The site looks professional with them, but using your actual work will be much more powerful for potential customers.

---

**Next Steps:**
1. Browse the stock sites above and download 2-3 images you like
2. OR take photos of your best work this week
3. Replace the Unsplash URLs in page.tsx with your own images
4. Ask me if you need help with the technical parts!
