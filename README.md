Image Search Application
A responsive React application built with Vite that allows users to search for images using the Unsplash API. This project demonstrates handling HTTP requests, managing complex component states, and implementing UI elements like modals and infinite loading.

🚀 Live Demo
Vercel Deployment: [Your Vercel Link Here]

Source Code: GitHub Repository Link

🛠 Features
Search: Fetch images from Unsplash based on keywords.

Validation: Empty searches are blocked with a toast notification.

Pagination: "Load More" button to fetch the next page of results.

Modal: View high-resolution images in a lightbox modal.

Loading States: Smooth transitions with a spinner during data fetching.

Error Handling: User-friendly error messages when requests fail.

📁 Project Structure
The project follows a strict component-based architecture. Each component is located in its own folder within src/components/, containing its .jsx and .module.css files.

Plaintext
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
🔧 Technical Stack
Framework: React (Vite)

HTTP Client: Axios (used for the fetching logic)

Styling: CSS Modules

Notifications: react-hot-toast

Modal: react-modal

Icons/Spinners: react-loader-spinner

📖 Setup Instructions
Clone the repository:

Bash
git clone https://github.com/EmineAcici/goit-react-hw-04.git
Install dependencies:

Bash
npm install
API Key Configuration:

Create a project on the Unsplash Developer Portal.

Get your Access Key.

Ensure your fetch function uses this key in the headers or as a query parameter.

Run the app:

Bash
npm run dev
📝 Requirements & Rules
All components use Default Export.

Prettier is used for clean and consistent code formatting.

No console errors or warnings are present in the final build.

The "Load More" button only appears when there are search results and more pages to fetch.

API Usage Note
This application uses the Unsplash Demo API, which is limited to 50 requests per hour. Please keep this in mind during testing.