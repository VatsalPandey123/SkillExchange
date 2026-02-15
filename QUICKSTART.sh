#!/bin/bash

# SkillSwap Quick Start Setup Script
# This script helps you get started with the project

echo "🚀 SkillSwap - Quick Start Setup"
echo "=================================="
echo ""

# Check if Python is installed (optional, for local server)
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 is installed"
    echo ""
    echo "📱 To run a local server:"
    echo "   python3 -m http.server 8000"
    echo ""
    echo "   Then open: http://localhost:8000"
elif command -v python &> /dev/null; then
    echo "✅ Python is installed"
    echo ""
    echo "📱 To run a local server:"
    echo "   python -m SimpleHTTPServer 8000"
    echo ""
    echo "   Then open: http://localhost:8000"
else
    echo "⚠️  Python not found, but that's okay!"
    echo "   You can use any static server or open index.html directly in your browser"
fi

echo ""
echo "📁 Project Structure:"
echo "   css/          - All stylesheets (organized)"
echo "   js/           - All JavaScript (modular)"
echo "   assets/       - Images and media"
echo ""

echo "📚 Documentation:"
echo "   README.md     - Project overview"
echo "   IMPROVEMENTS.md - What's new and improved"
echo ""

echo "🌐 Quick Links:"
echo "   🏠 Home:           index.html"
echo "   🔐 Login:          login.html"
echo "   📝 Signup:         signup.html"
echo "   👤 Profile:        profile.html"
echo "   ⭐ Skills:         skills.html"
echo "   🔗 Matches:        matches.html"
echo "   📊 Dashboard:      dashboard.html"
echo ""

echo "✨ Features:"
echo "   ✓ Dark mode support"
echo "   ✓ Responsive design (mobile-friendly)"
echo "   ✓ Smooth animations"
echo "   ✓ Skill management"
echo "   ✓ User matching"
echo ""

echo "🎨 CSS Organization:"
echo "   main.css           - Master stylesheet"
echo "   variables.css      - Colors & spacing"
echo "   base.css           - Global styles"
echo "   animations.css     - Animations"
echo "   components.css     - UI components"
echo "   layout.css         - Layouts"
echo "   sections.css       - Page sections"
echo "   responsive.css     - Mobile-friendly"
echo ""

echo "🤝 Next Steps:"
echo "   1. Open index.html in your browser"
echo "   2. Test the dark mode toggle"
echo "   3. Navigate through different pages"
echo "   4. Test responsive design (resize browser)"
echo ""

echo "✅ Setup complete! Happy coding! 🎉"
