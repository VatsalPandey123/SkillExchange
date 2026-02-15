# 🎨 SkillSwap - Quick Reference Card

## 🎯 CSS Quick Reference

### Using CSS Variables

```css
/* Colors */
background: var(--bg);
color: var(--text);
border: 1px solid var(--primary);

/* Spacing */
padding: var(--spacing-lg);
margin: var(--spacing-md);
gap: var(--spacing-xl);

/* Sizes */
border-radius: var(--radius-lg);
font-size: var(--font-size-lg);
transition: var(--transition);
```

### Common Components

#### Buttons

```html
<button class="btn">Primary Button</button>
<button class="cta-btn">Call-to-Action</button>
<button class="add-skill-btn">Add Skill</button>
```

#### Cards

```html
<div class="skill-card">💻 Coding</div>
<div class="match-card">
  <h3>John Doe</h3>
  <button>Connect</button>
</div>
```

#### Forms

```html
<div class="form-group">
  <label for="email">Email</label>
  <input type="email" id="email" />
</div>
```

### Animation Classes

```html
<div class="fade-in">Fades in</div>
<div class="float">Floats around</div>
<div class="pulse">Pulses</div>
```

---

## 🔧 JavaScript Quick Reference

### Theme Manager

```javascript
// Automatically initialized
// User can toggle via button click

// Check current theme
const isDark = document.body.classList.contains("dark-theme");

// Change theme programmatically
document.body.classList.toggle("dark-theme");
localStorage.setItem("theme", isDark ? "dark" : "light");
```

### Skill Manager

```javascript
// Add skill (auto-initialized with HTML id="addSkillBtn")
// Just use the form in skills.html

// Manual addition
const skillInput = document.getElementById("skillInput");
const skillValue = skillInput.value.trim();
// Rest of logic in js/main.js SkillManager class
```

### Connection Manager

```javascript
// Connect button click (auto-initialized)
// Shows message when connection requested

// Manual message
showMessage("🎉 Connection request sent!");
```

### Notification

```javascript
// Show notification
showMessage("✨ Success!", 2000); // 2000ms duration

// Validate email
validateEmail("user@example.com"); // true/false

// Format date
formatDate(new Date()); // "February 16, 2026"
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First - Start here! */
@media (max-width: 576px) {
  /* Small phones */
}

@media (max-width: 768px) {
  /* Tablets */
}

@media (min-width: 1200px) {
  /* Desktops */
}
```

### Common adjustments

```css
/* Stack items vertically on mobile */
.grid {
  grid-template-columns: 1fr;
}

/* Full width on mobile */
.modal {
  width: 90%;
  max-width: 350px;
}

/* Larger touch targets */
button {
  padding: var(--spacing-lg);
}

/* Responsive text */
h1 {
  font-size: var(--font-size-2xl);
}
```

---

## 🎨 Color Reference

### Light Theme

```css
--bg: #ffffff (Background) --text: #333333 (Text) --primary: #6c63ff
  (Main - Purple) --secondary: #836fff (Secondary - Light Purple)
  --accent: #ff6cab (Accent - Pink) --card-bg: #f5f5f5 (Card Background);
```

### Dark Theme

```css
--bg: #1e1e1e (Dark Background) --text: #f5f5f5 (Light Text) --primary: #ff9800
  (Main - Orange) --secondary: #ffb84d (Secondary - Light Orange)
  --accent: #00c3ff (Accent - Cyan) --card-bg: #2c2c2c (Card Background);
```

---

## 📐 Spacing Scale

```
xs: 5px      → Micro details
sm: 10px     → Small gaps
md: 15px     → Default gap
lg: 20px     → Standard padding
xl: 30px     → Large padding
2xl: 50px    → Section margin
3xl: 100px   → Hero section
```

---

## 📏 Font Sizes

```
sm: 14px     → Small text
base: 16px   → Body text
lg: 18px     → Large text
xl: 24px     → Headings
2xl: 28px    → Section headings
3xl: 40px    → Hero heading
```

---

## 🎬 Animations

| Name      | Effect                 | Duration | Use Case   |
| --------- | ---------------------- | -------- | ---------- |
| `fadeIn`  | Fade in from invisible | 0.6s     | Page load  |
| `fadeUp`  | Slide up + fade        | 0.8s     | Card entry |
| `slideUp` | Vertical slide         | 0.5s     | Form entry |
| `float`   | Floating motion        | 3s       | Decorative |
| `popUp`   | Scale + fade           | 0.6s     | Modal open |
| `bounce`  | Bouncing motion        | 1s       | Attention  |
| `pulse`   | Opacity pulse          | 2s       | Loading    |

---

## 🔗 File Structure Reference

```
css/
├── main.css          ← Import order
├── variables.css     ← Edit for theme
├── base.css          ← Global styles
├── animations.css    ← Add animations
├── components.css    ← Component styles
├── layout.css        ← Layouts
├── sections.css      ← Page sections
└── responsive.css    ← Mobile styles

js/
├── main.js          ← Core logic
└── auth.js          ← Authentication
```

---

## 💾 HTML Template

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="..." />
    <title>SkillSwap - Page Title</title>
    <link rel="stylesheet" href="css/main.css" />
  </head>
  <body>
    <header class="navbar">
      <!-- Navigation -->
    </header>

    <main>
      <!-- Main content -->
    </main>

    <footer>
      <!-- Footer -->
    </footer>

    <script src="js/main.js"></script>
    <!-- Additional JS if needed -->
  </body>
</html>
```

---

## 🔍 Common CSS Patterns

### Centered Container

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}
```

### Flex Center

```css
display: flex;
justify-content: center;
align-items: center;
```

### Grid Auto

```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: var(--spacing-lg);
```

### Smooth Transition

```css
transition: var(--transition);
```

### Focus State

```css
input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
}
```

---

## ⌨️ HTML Form Pattern

```html
<form id="myForm">
  <div class="form-group">
    <label for="email">Email</label>
    <input
      type="email"
      id="email"
      name="email"
      placeholder="Enter email"
      required
    />
  </div>

  <div class="form-group">
    <label for="password">Password</label>
    <input
      type="password"
      id="password"
      name="password"
      placeholder="Enter password"
      required
    />
  </div>

  <button type="submit">Submit</button>
</form>
```

---

## 🎯 Dev Tips

### Testing Theme

1. Open DevTools → Application
2. Check localStorage for "theme" key
3. Click theme toggle to test
4. Refresh page to verify persistence

### Testing Mobile

1. DevTools → Toggle device toolbar
2. Select mobile device size
3. Test at 375px and 768px
4. Check landscape orientation

### Testing Forms

1. Tab through inputs (keyboard)
2. Check focus states
3. Test validation
4. Try mobile keyboard appearance

### Testing Colors

1. Use contrast checker
2. Test in both themes
3. Verify button states
4. Check link colors

---

## 🚀 Common Tasks

### Add New Color

Edit `css/variables.css`:

```css
:root {
  --new-color: #hexcode;
}
.dark-theme {
  --new-color: #darkHexcode;
}
```

### Add New Animation

Edit `css/animations.css`:

```css
@keyframes newAnimation {
  from {
    /* start */
  }
  to {
    /* end */
  }
}
.new-class {
  animation: newAnimation 1s ease;
}
```

### Add New Component

1. Create HTML class in page
2. Add CSS to `css/components.css`
3. Add JS logic if needed to `js/main.js`
4. Test responsive at breakpoints

### Update Spacing

Change in `css/variables.css`:

```css
--spacing-lg: 25px; /* was 20px */
```

All components update automatically!

---

## 📞 Quick Help

**Where to edit:**

- 🎨 Colors → `css/variables.css`
- 📐 Spacing → `css/variables.css`
- ✨ Animations → `css/animations.css`
- 🎭 Components → `css/components.css`
- 📱 Mobile → `css/responsive.css`
- ⚙️ Logic → `js/main.js` or `js/auth.js`

**How to use:**

- 🎨 Apply colors → `background: var(--primary);`
- 📐 Use spacing → `padding: var(--spacing-lg);`
- ✨ Add animation → `animation: fadeIn;` or `class="fade-in"`
- 📱 Mobile styles → `@media (max-width: 768px) { }`

---

## 📚 Documentation

- **README.md** - Get started
- **IMPROVEMENTS.md** - What's new
- **CONTRIBUTING.md** - How to contribute
- **COMPLETE_GUIDE.md** - Full overview
- **This File** - Quick reference

---

**Print this page for quick reference while coding!** 🖨️

---

**SkillSwap - Quick Reference**  
_Version 2.0 - Production Ready_ ✅
