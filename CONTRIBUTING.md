# Contributing to SkillSwap

Thank you for your interest in contributing to SkillSwap! This document provides guidelines and instructions for contributing to the project.

## 🤝 Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## 📋 How to Contribute

### 1. **Report Bugs**

- Use the issue tracker
- Describe the bug clearly
- Include steps to reproduce
- Provide expected vs. actual behavior
- Add screenshots if applicable

### 2. **Suggest Enhancements**

- Open a new issue with the enhancement tag
- Describe the feature clearly
- Explain why this enhancement would be useful
- Provide mockups if applicable

### 3. **Submit Code Changes**

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following the coding standards
4. Test your changes thoroughly
5. Commit with clear messages: `git commit -m "Add feature: description"`
6. Push to your branch: `git push origin feature/your-feature-name`
7. Submit a Pull Request

## 🎨 Coding Standards

### CSS

- Use CSS custom properties for colors and spacing
- Follow the modular structure (files in `/css` folder)
- Add comments for complex styles
- Test on mobile devices (max-width: 576px)

### JavaScript

- Use ES6+ syntax
- Create modular classes and functions
- Add JSDoc comments for complex functions
- Test in multiple browsers
- Avoid global variables

### HTML

- Use semantic HTML5 elements
- Add proper meta tags
- Include accessibility attributes
- Validate HTML structure

### General

- Keep lines under 100 characters
- Use meaningful variable/class names
- Add comments for non-obvious code
- Document complex logic

## 📝 Commit Message Format

```
type(scope): subject

body

footer
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: CSS styling
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Adding tests
- `ci`: CI configuration

**Example:**

```
feat(theme): add dark mode toggle

- Toggle button in navbar
- Persistent theme preference
- Smooth transitions between themes

Closes #123
```

## 🧪 Testing Checklist

Before submitting a PR, ensure:

- [ ] Code works on desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] Code is responsive on mobile devices
- [ ] Dark mode works correctly
- [ ] No console errors
- [ ] Forms validate properly
- [ ] Links navigate correctly
- [ ] Performance is acceptable
- [ ] Code follows standards
- [ ] Comments are clear
- [ ] No conflicts with main branch

## 📁 Project Structure

When adding new features:

- CSS goes in `/css` folder in appropriate file
- JavaScript goes in `/js` folder
- Images go in `/assets` folder
- HTML pages in root directory
- Documentation in root directory

## 🚀 Development Tips

### Local Testing

```bash
# Using Python (built-in)
python3 -m http.server 8000

# Then navigate to http://localhost:8000
```

### Using CSS Variables

```css
/* Always use variables for consistency */
background: var(--bg);
color: var(--text);
padding: var(--spacing-lg);
```

### Testing Dark Mode

1. Click theme toggle in navbar
2. Verify all colors are correct
3. Check that preference is saved locally
4. Test on different pages

### Testing Responsiveness

1. Open DevTools (F12)
2. Click device toolbar (mobile view)
3. Test at breakpoints: 576px, 768px, 1200px
4. Test landscape and portrait orientations

## 📚 Documentation

- Keep README.md updated
- Document complex features in comments
- Update IMPROVEMENTS.md when making significant changes
- Add JSDoc comments to functions

## 🔄 Pull Request Process

1. Update README if needed
2. Follow coding standards
3. Pass all testing
4. Request review from maintainers
5. Respond to feedback promptly
6. Get approval before merging

## 📞 Questions?

- Check existing issues and discussions
- Review README.md and documentation
- Ask in comments on related issues
- Be respectful and patient

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making SkillSwap better! 🎉

**Happy Contributing!** 💻✨
