# 📖 DWS Blog

[![Author](https://img.shields.io/badge/author-lcsdiniz-6DB33F)](https://www.linkedin.com/in/lcsdiniz/)  
[![Tech](https://img.shields.io/badge/tech-React+TypeScript+SCSS-6DB33F)](#)  
[![Status](https://img.shields.io/badge/status-challenge--solution-6DB33F)](#)

---

## ℹ️ Overview

**DWS Blog** is a fully responsive blog application built as part of the **DWS Frontend Technical Challenge**.  
The goal of the project is to deliver a **pixel-perfect**, **mobile-first**, and **well-structured** solution using pure **React + TypeScript + SCSS**.

The application includes:

- A homepage that lists all blog posts  
- A post details page  
- Global filter management using React Context  
- Clean architecture with reusable components and hooks  
- Data fetched directly from the official DWS API  
- Custom styling built entirely with SCSS

---

## 🎯 Challenge Summary

This project was developed according to the challenge requirements:

- ✔️ Pure **React**  
- ✔️ **Mobile-first** UI development  
- ✔️ **Pixel-perfect** fidelity to the provided design  
- ✔️ **No UI libraries**   
- ✔️ Global state management (Context API)  
- ✔️ Clean code, modularization, and reusable components  
- ✔️ Real API integration with Posts, Authors, and Categories  

---

## 🛠 Technologies

- **React 18 + Vite** – fast development environment  
- **TypeScript** – strict typing and better DX  
- **SCSS** – modular, scalable styling without external UI libs  
- **React Context API** – lightweight global state handling  
- **React Router DOM** – routing between pages    

---

## 🧩 Features

### 📌 Posts List  
- Fetches posts directly from the DWS API  
- Displays thumbnail, title, author, date, and categories  
- Applies global filters from context  
- Fully responsive grid layout  

### 🔍 Global Filters (Context API)  
- Filter by **categories**  
- Filter by **authors**  
- Changes are stored in context  
- Filtering is only applied when the user clicks **Apply Filters**  
- Supports both mobile and desktop filter components  

### 📰 Post Details Page  
- Fetches and displays a single post by ID  
- Shows author information, categories, and formatted date  
- Structured layout matching the design specification  
- Responsive typography and spacing  

---

## 🌐 API Endpoints

Base URL: `https://tech-test-backend.dwsbrazil.io/`

```
GET /posts
GET /posts/{id}

GET /authors
GET /authors/{id}

GET /categories
GET /categories/{id}
```

## 🚀 Getting Started

### Requirements
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repository
git clone https://github.com/lcsdiniz/dws-blog.git

cd dws-blog

# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# or
yarn dev
```

Visit **http://localhost:5173** in your browser.

---
