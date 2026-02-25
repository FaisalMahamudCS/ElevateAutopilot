# Resume AI - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables

Create a `.env.local` file in the project root:

```env
# OpenAI API Key (required for AI features)
OPENAI_API_KEY=sk-your-api-key-here
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser

---

## 📋 Key Features to Try

### Hero Section
- Eye-catching headline with animated backgrounds
- Click "Upload Your Resume" to jump to upload section
- Click "See Demo" for feature overview

### How It Works
- **Interactive Cards**: Hover over each step to see animations
- Shows 3-step process: Upload → AI Enhancement → Download

### Professional Templates
- **Browse Templates**: Choose from Modern, Executive, Creative designs
- **Template Preview**: See live resume layout
- **Navigation**: Use arrows or click template names to switch

### AI Resume Analyzer
- **Drag & Drop**: Drag resume file to upload area
- **File Support**: PDF, DOCX, DOC, TXT (max 5MB)
- **Processing**: Watch 4-stage progress (Upload → Extract → Analyze → Generate)
- **Results**: View AI analysis in preview modal

### Features Showcase
- 6 core features with hover animations
- "NEW" badge on AI Agent feature
- Spotlight section explaining AI capabilities

---

## 🔧 Customization

### Change Colors

Edit `/app/globals.css` to modify the color tokens:

```css
:root {
  --primary: oklch(0.45 0.18 270);      /* Change primary color */
  --secondary: oklch(0.3 0.15 40);      /* Change secondary color */
  --accent: oklch(0.55 0.18 270);       /* Change accent color */
}
```

### Adjust Animations

Modify animation timing in `/components`:

```typescript
// In hero.tsx - Change animation delay
style={{ animationDelay: '0.1s' }}  // Increase for slower reveal

// In how-it-works.tsx - Change hover duration
transition-all duration-300  // Change 300 to faster/slower
```

### Update Resume Templates

Edit `/components/resume-preview.tsx`:

```typescript
const templates = [
  {
    id: 'custom-name',
    name: 'Your Template Name',
    description: 'Your description',
    preview: (
      <div className="...">
        {/* Your template design */}
      </div>
    ),
  },
  // Add more templates...
];
```

---

## 🧪 Testing the AI Features

### Test with Sample Resume

```text
John Doe
San Francisco, CA
john@example.com | (415) 555-0123

Senior Product Designer
TechCorp Inc. (2021-Present)
- Led design of customer dashboard used by 500K+ users
- Increased conversion by 34% through UX optimization
- Built design system with 150+ components

Product Designer
StartupXYZ (2018-2021)
- Designed mobile app used by 100K+ users
- Improved app performance metrics by 45%

Education:
B.S. Computer Science, Stanford University (2018)

Skills:
Figma, Prototyping, User Research, Design Systems, Wireframing
```

### Upload Instructions
1. Copy above text to a `.txt` file
2. Drag & drop into upload area
3. Watch processing stages
4. View generated analysis

---

## 📱 Responsive Testing

### Mobile View
```bash
# In DevTools, select device emulation
- iPhone 12: 390x844
- iPad: 768x1024
```

### Test Breakpoints
- **Small**: < 640px (mobile)
- **Medium**: 640px - 1024px (tablet)
- **Large**: > 1024px (desktop)

---

## 🐛 Troubleshooting

### Issue: "OPENAI_API_KEY is not set"

**Solution**: Add API key to `.env.local`

```env
OPENAI_API_KEY=sk-...
```

Then restart dev server: `npm run dev`

### Issue: Animations not smooth

**Solution**: 
1. Check browser performance settings
2. Disable browser extensions
3. Clear browser cache
4. Try in incognito mode

### Issue: File upload not working

**Solution**:
1. Check file size (max 5MB)
2. Verify file type (PDF, DOCX, DOC, TXT)
3. Check console for error messages
4. Try different file format

### Issue: AI analysis returns empty

**Solution**:
1. Verify `OPENAI_API_KEY` is valid
2. Check OpenAI API quota
3. Try shorter resume text
4. Check browser console for errors

---

## 📊 Project Structure

```
/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles & animations
│   └── api/
│       └── extract-resume/
│           └── route.ts      # AI resume analysis endpoint
│
├── components/
│   ├── header.tsx            # Navigation header
│   ├── hero.tsx              # Hero section
│   ├── how-it-works.tsx      # How it works steps
│   ├── features.tsx          # Features grid
│   ├── ai-resume-analyzer.tsx # Main AI upload component
│   ├── resume-preview.tsx    # Resume template showcase
│   ├── social-proof.tsx      # Testimonials
│   └── footer.tsx            # Footer
│
├── public/
│   └── ai-agent-showcase.jpg # Feature image
│
├── QUICK_START.md            # This file
├── FEATURES.md               # Detailed features
├── IMPLEMENTATION_SUMMARY.md # What was built
└── API_DOCUMENTATION.md      # API reference
```

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit"
git push

# 2. Import to Vercel
# Visit vercel.com/new and connect your repo

# 3. Add environment variables
# In Vercel dashboard → Settings → Environment Variables
OPENAI_API_KEY=sk-...

# 4. Deploy
# Vercel auto-deploys on push
```

### Deploy to Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start

# Or use Docker
docker build -t resume-ai .
docker run -p 3000:3000 resume-ai
```

---

## 💡 Pro Tips

### Performance
- Use dark mode for reduced eye strain
- Enable browser caching for faster loads
- Use modern browser (Chrome, Firefox, Safari)

### Best Practices
- Keep resumes under 1 page for faster processing
- Use clear formatting in original resume
- Include quantifiable achievements
- Test on mobile before sharing

### Development
- Use React DevTools for component inspection
- Check Network tab for API performance
- Use Console for debugging
- Enable Dark Mode for testing dark theme

---

## 📚 Learn More

- **Features**: See `/FEATURES.md`
- **Implementation**: See `/IMPLEMENTATION_SUMMARY.md`
- **API**: See `/API_DOCUMENTATION.md`
- **Code**: Check component files for detailed comments

---

## 🤝 Contributing

Ideas for improvement?
1. Check existing code patterns
2. Follow component structure
3. Add animations using CSS keyframes
4. Test on mobile and desktop
5. Update documentation

---

## ❓ FAQ

**Q: Will my resume data be saved?**
A: No. Your data is processed in memory and deleted immediately after analysis.

**Q: What AI model is used?**
A: OpenAI's GPT-4 Turbo for intelligent resume analysis.

**Q: How long does analysis take?**
A: Typically 2-5 seconds, depending on resume length.

**Q: Can I edit the AI output?**
A: Yes, the modal shows the analysis which you can copy and edit.

**Q: Is this free?**
A: The UI is free. AI processing uses your OpenAI API credits.

**Q: What file formats are supported?**
A: PDF, DOCX, DOC, and TXT files (max 5MB).

---

## 📞 Getting Help

1. **Check Console**: Browser DevTools → Console for error messages
2. **Check Network**: See API responses and errors
3. **Read Docs**: Check `/API_DOCUMENTATION.md`
4. **Review Code**: Comments in components explain functionality

---

## 🎉 What's Next?

After testing the app:
1. Customize colors and fonts
2. Add your branding
3. Deploy to production
4. Add authentication for user accounts
5. Integrate database for saved resumes
6. Add email delivery
7. Build admin dashboard

---

**Happy coding! 🚀**

Last Updated: January 2026
