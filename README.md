# 🏫 School Catalog

A full‑stack **Next.js** application for adding and browsing schools.  
Built with **React JS**, **Tailwind CSS** and **MySQL**.

---

## ✨ Features
- Add new schools with details (name, address, city, state, contact, email, image).
- Browse all listed schools in a responsive grid layout.
- File upload support for school images.
- Serverless‑friendly MySQL connection pooling.

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/school-catalog.git
cd school-catalog
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a .env.local file in the root.

### 4. Run the dev server
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000).

---

## 🗄️ Database Setup

Create a new database (e.g. `schooldb`).

```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  contact VARCHAR(50),
  email_id VARCHAR(255),
  image VARCHAR(255)
);
```

---

## 🛠️ Tech Stack
- [Next.js](https://nextjs.org/) (App Router, Server Components)
- [React Hook Form](https://react-hook-form.com/) for form handling
- [MySQL](https://www.mysql.com/) for data storage
- [Tailwind CSS](https://tailwindcss.com/) for styling

---