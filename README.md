# Image Search Application

A responsive React application built with **Vite** that allows users to search for images using the **Unsplash API**. This project demonstrates handling HTTP requests, managing complex component states, and implementing UI elements like modals and infinite loading.

---

## 🚀 Live Demo
* **Vercel Deployment:** [Your Vercel Link Here]
* **Source Code:** [GitHub Repository Link](https://github.com/EmineAcici/goit-react-hw-04)

---

## 🛠 Features
* **Search:** Fetch images from Unsplash based on keywords.
* **Validation:** Empty searches are blocked with a toast notification.
* **Pagination:** "Load More" button to fetch the next page of results.
* **Modal:** View high-resolution images in a lightbox modal.
* **Loading States:** Smooth transitions with a spinner during data fetching.
* **Error Handling:** User-friendly error messages when requests fail.

---

## 📁 Project Structure
The project follows a strict component-based architecture. Each component is located in its own folder within `src/components/`, containing its `.jsx` and `.module.css` files.

```text
src/
├── components/
│   ├── SearchBar/           # Search input and form handling
│   ├── ImageGallery/        # List container for image cards
│   ├── ImageCard/           # Individual image item
│   ├── Loader/              # Loading spinner (react-loader-spinner)
│   ├── ErrorMessage/        # Error display component
│   ├── LoadMoreBtn/         # Button to fetch more data
│   └── ImageModal/          # Full-screen image modal (react-modal)
├── App.jsx                  # Main application logic and state
└── main.jsx                 # Entry point