# 🖥 Evergreen Academy Frontend

Static HTML/CSS/JavaScript frontend for the Evergreen Academy school management system.

---

## 📁 Structure

```text
frontend-flat-files/
├── index.html               # Public school website landing page
├── admissions.html          # Admission form page
├── login.html               # Portal login page
├── student-dashboard.html   # Student portal dashboard
├── parent-dashboard.html    # Parent portal dashboard
├── teacher-dashboard.html   # Teacher portal dashboard
├── admin-dashboard.html     # Admin portal dashboard
├── style.css                # Shared styles
├── app.js                   # Shared UI interactions
└── README.md
```

---

## ▶ Run Frontend

Option 1:
- Open `index.html` directly in your browser.

Option 2 (recommended):
- Serve the folder with a local static server.

```bash
cd frontend-flat-files
python -m http.server 5500
```

Then open `http://localhost:5500`.

---

## 🔗 Backend Connection

Set backend API base URL in [`site-config.js`](/home/panda2812/Documents/school management-20260224T065553Z-1-001/frontend-flat-files/site-config.js):

```javascript
window.APP_CONFIG = {
  API_BASE_URL: "http://localhost:8000"
};
```

If `API_BASE_URL` is blank:
- login falls back to demo dashboards
- admissions uses a demo confirmation number
- reset password is disabled

If `API_BASE_URL` points to a deployed backend:
- login calls `/api/auth/login`
- admissions calls `/api/admissions/apply`
- reset password calls `/api/auth/reset-password`

Make sure backend CORS allows your Netlify domain before testing authenticated pages.

---

## ☁️ Netlify

This frontend is ready to publish on Netlify through the repo root `netlify.toml`.

Recommended Netlify settings:
- Base directory: leave empty
- Publish directory: `frontend-flat-files`
- Build command: leave empty

---

## 📌 Notes

- This frontend is file-based (no build step required).
- Dashboard pages rely on shared `style.css` and `app.js`.
- `reset-password.html` is included for backend password reset emails.
