# AEM Web Solutions - Brutalist Portfolio

A modern, high-performance portfolio website for a full-stack web development agency. Designed using the Brutalist/Neo-Brutalist aesthetic, featuring a fully custom frontend UI and a Node.js Express backend for lead generation.

## Features
- **Neo-Brutalist Design**: High contrast, bold typography, unapologetic borders, and flat colors.
- **Custom Cursor**: Custom interactive cursor blending with the background.
- **Dual-Theme Split**: 40/60 Hero layout with a live Yellow/Blue mode toggle.
- **Responsive Layouts**: Features horizontal scroll mechanics mapping to grid layouts on desktop.
- **Lead Capture Backend**: Node.js and Express backend handling contact form inquiries asynchronously.
- **Automated Email Notifications**: Nodemailer integration routing client form details directly to the assigned inbox.

## Project Structure
- `/` - Frontend vanilla HTML/CSS/JS files
- `/assets` - Design assets and raw imagery 
- `/aem-package` - Architecture specs and legacy AEM mockup configurations
- `/backend` - Express REST API that handles `/api/contact` routing

## How to Run locally

### 1. Frontend
You can launch the frontend by simply opening `index.html` in your browser. For a better experience routing backend requests, run it on a local dev server (e.g., Live Server extension in VS Code).

### 2. Backend
To run the backend server, make sure you have Node.js installed on your machine.
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your Gmail App Password for Nodemailer:
   - Create a file named `.env` in the `backend/` folder (or copy from `.env.example` if available).
   - Add your Google App Password logic:
     ```
     GMAIL_USER=aem.solutions26@gmail.com
     GMAIL_PASS=your_16_digit_app_password
     ```
4. Start the server:
   ```bash
   node server.js
   ```

The backend server will automatically spin up on `http://localhost:3000` and start logging leads to `leads.json` while sending email notifications.
