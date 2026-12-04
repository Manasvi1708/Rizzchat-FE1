# 💬 RizzChat – React Frontend

A modern, interactive chat application frontend built using React and Vite. RizzChat provides the user interface for real-time communication and media-related interactions, connecting with its backend services.

## 🚀 Overview

RizzChat is a chat application project designed to provide users with an interactive messaging experience.

This repository contains the frontend application, responsible for rendering the user interface, managing client-side interactions, and communicating with backend services.

## ✨ Features

- **Interactive Chat Interface:** User-friendly messaging interface.
- **Real-Time Communication:** Socket.IO client integration for real-time messaging.
- **Navigation:** Client-side routing using React Router.
- **Firebase Integration:** Firebase dependency available for application integration.
- **Media Communication:** Supports integration with backend media-upload functionality.
- **HTTP Requests:** Axios for communicating with backend APIs.
- **Icon Library:** React Icons for interface elements.
- **Modern Development Environment:** Vite for fast development and builds.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| React Router DOM | Client-side navigation |
| Axios | HTTP communication |
| Socket.IO Client | Real-time communication |
| Firebase | Firebase integration |
| React Icons | UI icons |
| ESLint | Code quality |

## 📂 Project Structure

```text
Rizzchat-FE1/
│
├── public/
├── src/
│   └── Application source files
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (compatible with the installed Vite version)
- npm
- Git
- Code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Manasvi1708/Rizzchat-FE1.git
```

### 2. Navigate to the Project

```bash
cd Rizzchat-FE1
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Backend Connection

Ensure the RizzChat backend is running.

Check the frontend source files for the backend API URL and Socket.IO server URL. Update the configuration to point to your backend address.

For local development, the backend currently listens on:

```text
http://localhost:3000
```

If your frontend uses Firebase, configure the required Firebase project settings according to the application source.

Do not commit private credentials or secret configuration values.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🏗️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |

## 🔗 Backend Integration

The frontend is designed to work with the separate RizzChat backend repository.

**Backend Repository:**  
https://github.com/Manasvi1708/Rizzchat-BE1

The backend provides HTTP endpoints and Socket.IO communication for messaging and media-related operations.

## 🔄 Application Workflow

1. User opens the RizzChat frontend.
2. React renders the application interface.
3. The frontend communicates with backend services.
4. Socket.IO provides real-time messaging communication.
5. HTTP requests handle supported backend operations.
6. The interface displays the available application data.

## 🚀 Production Build

To generate the production build:

```bash
npm run build
```

The generated production files are placed in the `dist/` directory.

## 🔮 Future Enhancements

- Improved chat experience.
- Enhanced mobile responsiveness.
- Better error handling and loading states.
- Improved frontend performance.
- Additional user interface improvements.
- Enhanced authentication and user experience.

## 👩‍💻 Author

**Manasvi Mahesh Gome**

Computer Engineering Student

GitHub: [@Manasvi1708](https://github.com/Manasvi1708)

## 📄 License

Developed for educational and learning purposes.
