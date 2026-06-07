# LNMIIT C-CELL Admission Window Tracker

This is a futuristic, dark-themed, highly interactive admission checklist and progress tracker designed for the **LNMIIT C-CELL Admission Window**. It is built using clean **HTML5**, **Vanilla CSS**, and **Vanilla JavaScript** (no external framework build step needed!), making it easy to merge directly into your existing college website.

---

## 🚀 Key Features

1. **Futuristic HUD UI**: A premium dark theme (obsidian background and neon blue glowing accents) featuring clean Google Typography (`Rajdhani` & `Inter`) and glassmorphism.
2. **E-Commerce Style Progress Timeline**: Interactive vertical timeline mapping the 8 core checkpoints from the official admission checklist sheet.
3. **Desk Verification Code System**: Complete verification flow where entering a 4-digit code given at a station marks that node complete, saves state, and unlocks the next node.
4. **Holographic Digital ID Pass**: Updates dynamically based on student milestones (e.g. documents verified, email generated, biometrics registered). The card has a **3D tilt and glare effect** reacting to mouse movements.
5. **Web Audio Synthesized SFX**: Sound feedback (click, biometric scan sweep, error vibration, success chime) synthesised purely in code via the Web Audio API (no broken audio asset links!).
6. **Onboarding Customization**: Dynamic entry form at launch lets users type their own Name, Application ID, and Branch, making the demo completely customizable without hardcoded personal details.
7. **Interactive C-CELL Admin Drawer**: A slide-out panel allowing seniors/reviewers to reveal bypass codes, trigger error buzzing, reset progress, or autocomplete the entire flow to test the completion celebration screen.

---

## 🔑 Bypass Verification Codes

Use the following codes at the desk stations to verify the stages:

| Step | Station Name | Location | Bypass Code |
|:---:|:---|:---|:---:|
| **1** | Hostel Allotment | Hostel Office / Room A-220 | `2081` |
| **2** | JEE Verification | Lecture Hall 1 / LH 2 | `3042` |
| **3** | Document Verification | Lecture Hall 1 / LH 2 | `5891` |
| **4** | Email & Network Credentials | Lecture Hall 3 | `4156` |
| **5** | ID Card Data Verification | Lecture Hall 3 / CP-2 | `7289` |
| **6** | Biometric Registration | Lecture Hall 9 | `9912` |
| **7** | Anti-Ragging Registration | CP Lab 2 | `8834` |
| **8** | ID Card Printing and Handover | CP Lab 1 | `1054` |

---

## 🛠️ How to Merge With Your Website

This application is built with vanilla files to make integration as simple as possible.

### Option 1: Direct Integration (Recommended)
1. Copy the stylesheet links from the `<head>` of `index.html` to your site.
2. Embed the page using a responsive `<iframe>`:
   ```html
   <iframe src="path/to/lnmiit-admission-tracker/index.html" 
           style="width: 100%; height: 100vh; border: none; background: #060913;" 
           allow="autoplay; receiver;">
   </iframe>
   ```

### Option 2: Copy Code Snippets
- **HTML Structure**: Copy the contents of `<body>` in [index.html](file:///C:/Users/agarw/.gemini/antigravity/scratch/lnmiit-admission-tracker/index.html) into your template. Make sure to load the Lucide Icons script: `<script src="https://unpkg.com/lucide@latest"></script>`.
- **Styling**: Merge the CSS custom properties and styles from [style.css](file:///C:/Users/agarw/.gemini/antigravity/scratch/lnmiit-admission-tracker/style.css) into your app's stylesheet.
- **Interactivity**: Add the code from [app.js](file:///C:/Users/agarw/.gemini/antigravity/scratch/lnmiit-admission-tracker/app.js) to your site's scripts.

### Option 3: React / Next.js Component Wrapping
For modern framework architectures, you can easily wrap this flow in a component:
- Put the CSS into your CSS Modules or global stylesheet.
- Convert the event listeners in `app.js` to React hooks (`useEffect`) and bind elements using JSX refs or React state management.

---

## 📂 File Structure

* `index.html` - Semantic HUD grid container, modal templates, and control anchors.
* `style.css` - Custom variables, glass effects, timeline alignment, and glare tilt CSS transitions.
* `app.js` - Dynamic checklists rendering, Web Audio synthesis, LocalStorage state controls, and validation listeners.
