# 🌳 Save Tree Web Work

A full-stack website with three sections — **Home**, **Founders**, and **Contact Form** —
built with React.js (frontend) and Node.js / Express (backend).
All contact form submissions are saved in a human-readable plain-text file called
**"team of tree saver.txt"**.

---

## 📁 Project Structure

```
save-tree-web-work/
├── package.json              ← root coordinator scripts
│
├── server/                   ← Node.js + Express backend
│   ├── index.js              ← main server with all security middleware
│   ├── package.json
│   ├── .env                  ← environment variables (port, secrets)
│   └── team of tree saver.txt  ← auto-created on first submission
│
└── client/                   ← React.js frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── index.css         ← global design system
        ├── App.js            ← nav + section router
        ├── pages/
        │   ├── Home.js       ← hero section
        │   ├── Founders.js   ← team cards
        │   └── Contact.js    ← form with validation
        └── utils/
            └── security.js   ← client-side sanitisation & validation
```

---

## 🚀 Steps to Run

### Prerequisites
Make sure you have these installed:
- **Node.js** v18 or higher → https://nodejs.org
- **npm** v9 or higher (comes with Node.js)

Check your versions:
```bash
node -v
npm -v
```

---

### Step 1 — Download / clone the project
Place the `save-tree-web-work` folder anywhere on your computer.

---

### Step 2 — Install dependencies

Open a terminal in the `save-tree-web-work` folder and run:

```bash
# Install server packages
cd server
npm install

# Install client packages
cd ../client
npm install

# Go back to root
cd ..
```

---

### Step 3 — Configure environment (optional)

The file `server/.env` contains:

```
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
ADMIN_SECRET=savetree-admin-2024
```

You can change `ADMIN_SECRET` to anything you like. This secret is used to view
all form submissions via the API.

---

### Step 4 — Start the backend server

Open **Terminal 1**:

```bash
cd save-tree-web-work/server
npm start
```

You should see:
```
🌳 Save Tree server running on http://localhost:5000
📄 Data file: .../server/team of tree saver.txt
```

---

### Step 5 — Start the frontend (React)

Open **Terminal 2**:

```bash
cd save-tree-web-work/client
npm start
```

The browser will open automatically at **http://localhost:3000** 🎉

---

## 🗂 Viewing Saved Form Submissions

All contact form entries are stored in:
```
server/team of tree saver.txt
```

You can open it with any text editor (Notepad, VS Code, etc.).
Each submission looks like:

```
-----------------------------------------
  Submission ID : a3f2c1d4-...
  Date & Time   : 29 May 2025, 10:30:00 IST
-----------------------------------------
  Full Name     : Arjun Mehta
  Email Address : arjun@example.com
  Phone Number  : +91 9876543210
  Subject       : Volunteer inquiry
  Message       :
      I would love to join your mission...
-----------------------------------------
```

You can also retrieve all entries via the API (for admin use):

```bash
curl -H "x-admin-secret: savetree-admin-2024" http://localhost:5000/api/entries
```

---

## 🔒 Security Features

| Feature | Details |
|---|---|
| Helmet.js | Sets secure HTTP headers (XSS protection, CSP, etc.) |
| Rate limiting | Max 100 req / 15 min globally; max 5 form submissions / hour per IP |
| Input validation | Server-side via express-validator (length, format, type checks) |
| XSS sanitisation | All user input is sanitised with the `xss` library before saving |
| CORS | Only allows requests from `http://localhost:3000` |
| Payload limit | JSON body capped at 10 KB to prevent large-payload attacks |
| Client validation | UX-level checks in `security.js` before the request is even sent |

> The text file stores data in **plain readable text** — no encryption —
> as requested. Security is enforced at the network and server layer instead.

---

## 🌐 Sections

| Section | Route | Description |
|---|---|---|
| Home | `/#home` | Hero banner with stats and call-to-action |
| Founders | `/#founders` | Six founder cards with bios |
| Contact | `/#contact` | Form → saves to text file via API |

Smooth scrolling and active-link highlighting connect all three sections via
the fixed navigation bar.

---

## 📬 API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Server health check |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/entries` | View all entries (requires `x-admin-secret` header) |

---

Made with 💚 for our forests.
