# User Status Manager

A modern, interactive React application for managing and displaying user status states. Built with Redux Toolkit for efficient state management and featuring a beautiful glassmorphism UI design.

## Project Description

User Status Manager is a lightweight, single-page application that allows users to easily toggle between different status states (Online, Offline, and Busy). The application demonstrates modern React development practices with Redux Toolkit for state management, providing a clean and intuitive user interface.

**Problem it solves:**
- Provides a simple interface for status management
- Demonstrates Redux Toolkit integration in React applications
- Showcases modern UI/UX design patterns

**Target users:**
- Developers learning React and Redux
- Teams needing a status management component
- Anyone interested in modern frontend development practices

## Features

- ✨ **Status Management** - Toggle between Online, Offline, and Busy states
- 🎨 **Modern UI Design** - Beautiful glassmorphism design with gradient backgrounds
- 🔄 **Redux State Management** - Efficient state handling with Redux Toolkit
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds
- 📱 **Responsive Design** - Clean, centered layout that works across devices
- 🎯 **Visual Feedback** - Color-coded status indicators and smooth button animations

## Tech Stack

### Frontend
- **React** (v19.2.0) - UI library
- **React DOM** (v19.2.0) - React rendering
- **Redux Toolkit** (v2.11.2) - State management
- **React-Redux** (v9.2.0) - React bindings for Redux

### Build Tools & Development
- **Vite** (v7.3.1) - Build tool and dev server
- **ESLint** (v9.39.1) - Code linting
- **@vitejs/plugin-react** (v5.1.1) - React plugin for Vite

### Styling
- **CSS3** - Custom styles with glassmorphism effects
- Modern CSS features: backdrop-filter, gradients, transitions

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16.0.0 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (v7.0.0 or higher) - Comes with Node.js, or use **yarn** as an alternative
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## Installation & Setup

Follow these steps to get the project running on your local machine:

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "User Status Manager"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The application will be available at `http://localhost:5173` (or the port shown in your terminal)
   - The page will automatically reload when you make changes to the code

### Additional Commands

- **Build for production**
  ```bash
  npm run build
  ```

- **Preview production build**
  ```bash
  npm run preview
  ```

- **Run ESLint**
  ```bash
  npm run lint
  ```

## Environment Variables

This project does not require any environment variables as it's a pure frontend application with no backend dependencies. All state is managed client-side using Redux.

If you plan to extend the project with backend functionality, you might need:

```env
# Example .env file (not currently required)
# VITE_API_URL=http://localhost:3000/api
# VITE_APP_NAME=User Status Manager
```

## Project Structure

```
User Status Manager/
├── public/
│   └── vite.svg              # Vite logo
├── src/
│   ├── app/
│   │   └── store/
│   │       └── store.js      # Redux store configuration
│   ├── features/
│   │   └── user/
│   │       └── userSlice.js  # Redux slice for user status
│   ├── assets/
│   │   └── react.svg         # React logo
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── index.css             # Global styles
│   └── main.jsx              # Application entry point
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML template
├── package.json              # Project dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # Project documentation
```

### Key Files Explained

- **`src/main.jsx`** - Application entry point, sets up Redux Provider
- **`src/App.jsx`** - Main component with status UI and controls
- **`src/features/user/userSlice.js`** - Redux slice managing status state
- **`src/app/store/store.js`** - Redux store configuration
- **`src/App.css`** - Component-specific styles with glassmorphism effects

## Screenshots / Demo

### Status Display
The application features a centered card with:
- Current status indicator (color-coded: green for Online, red for Offline, orange for Busy)
- Three action buttons to change status
- Smooth animations and hover effects

### Demo
You can view a live demo by running `npm run dev` and opening the application in your browser.

*Note: Add screenshots or a demo link here once deployed.*

## How to Use

1. **View Current Status**
   - The current status is displayed prominently in the center of the card
   - Status colors: Green (Online), Red (Offline), Orange (Busy)

2. **Change Status**
   - Click the **Online** button to set status to Online
   - Click the **Offline** button to set status to Offline
   - Click the **Busy** button to set status to Busy

3. **Visual Feedback**
   - Status updates immediately when you click a button
   - Buttons have hover effects for better user experience
   - Status indicator changes color based on the selected state


## Contributing

Contributions are welcome! If you'd like to contribute to this project, please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Ensure your code passes ESLint checks

4. **Test your changes**
   ```bash
   npm run lint
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: description of your feature"
   ```

6. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Provide a clear description of your changes
   - Reference any related issues

### Code Style Guidelines
- Use functional components with hooks
- Follow React best practices
- Keep components small and focused
- Use meaningful variable and function names
- Add comments for complex logic

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React and Redux Toolkit**

For questions or support, please open an issue on GitHub.
