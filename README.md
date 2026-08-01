# Cloud PDF Organizer

A stunning, full-stack application to upload, organize, search, rename, delete, preview, and download PDF files.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + Framer Motion
- **Backend:** Node.js + Express
- **Database:** MySQL (local)
- **ORM:** Sequelize

## Prerequisites
- Node.js (v16+)
- MySQL Server running locally (without password for `root`)

---

## 👨‍🏫 Teacher Demo Instructions

If your teacher asks you to show them the project running on your computer, follow these exact steps:

1. **Start your local MySQL Server**
   Make sure your local MySQL service is running in the background and you have created the database `pdf_organizer` using the command `CREATE DATABASE pdf_organizer;`.

2. **Open your Terminal**
   Navigate to the root folder of this project (`pdf organizer`).

3. **Install Dependencies (First time only)**
   ```bash
   npm run install:all
   ```

4. **Start the Application**
   Run the following command to start both the backend server and the frontend UI at the same time:
   ```bash
   npm run dev
   ```

5. **Open the Website**
   Open your browser and navigate to: [http://localhost:5173](http://localhost:5173)

---

## 🚀 How to Push to GitHub

To show off your code on GitHub, follow these steps in your terminal from the root folder of the project:

1. **Initialize Git**
   ```bash
   git init
   ```

2. **Create a `.gitignore` file** (to avoid uploading heavy modules)
   ```bash
   echo "node_modules/" > .gitignore
   echo "backend/node_modules/" >> .gitignore
   echo "frontend/node_modules/" >> .gitignore
   echo ".env" >> .gitignore
   echo "backend/uploads/" >> .gitignore
   ```

3. **Add and Commit your files**
   ```bash
   git add .
   git commit -m "Initial commit: Cloud PDF Organizer"
   ```

4. **Link to GitHub and Push**
   - Go to [GitHub](https://github.com/) and create a new repository (do not add a README or .gitignore there).
   - Copy the URL of your new repository.
   - Run these commands, replacing `<YOUR_REPO_URL>` with the link you copied:
   ```bash
   git remote add origin <YOUR_REPO_URL>
   git branch -M main
   git push -u origin main
   ```

---

## Features Included
- **Dashboard Statistics**: Automatically calculates total PDFs and total storage used.
- **Sorting Options**: Sort documents by Date, Size, or Alphabetical order.
- **In-Browser Preview**: Open PDFs in a new tab without downloading them.
- **Upload PDFs**: Metadata extraction and local storage.
- **Search**: Filter by Title or Category.
- **Rename & Categorize**: Edit metadata for existing PDFs.
- **Full Deletion**: Removes PDFs completely from both Storage and Database.
- **Download**: Save PDF directly to your device.
