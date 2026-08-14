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



## Features Included
- **Dashboard Statistics**: Automatically calculates total PDFs and total storage used.
- **Sorting Options**: Sort documents by Date, Size, or Alphabetical order.
- **In-Browser Preview**: Open PDFs in a new tab without downloading them.
- **Upload PDFs**: Metadata extraction and local storage.
- **Search**: Filter by Title or Category.
- **Rename & Categorize**: Edit metadata for existing PDFs.
- **Full Deletion**: Removes PDFs completely from both Storage and Database.
- **Download**: Save PDF directly to your device.
