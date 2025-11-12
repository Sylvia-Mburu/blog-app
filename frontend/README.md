MERN Blog Application

This is a full-stack MERN (MongoDB, Express, React, Node.js) blog application built as part of the MERN Stack Integration Assignment. It allows users to create, read, update, and delete blog posts. User authentication is handled with Clerk.

Features

User authentication with Clerk

Create, read, update, and delete blogs

Responsive React frontend

RESTful API built with Express and MongoDB

Organized component-based architecture
deployment=
mern-stack-integration-Sylvia-Mburu/
│
├── frontend/               # React front-end
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # API calls and utilities
│   │   └── main.jsx       # App entry point
│   └── package.json
│
├── backend/                # Express back-end
│   ├── config/             # Configuration files
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── server.js           # Main server entry
│   └── package.json
│
└── README.md
Dependencies

Backend:

express

mongoose

cors

dotenv

Frontend:

react

react-dom

@clerk/clerk-react

@radix-ui/react-dialog
Author
Sylvia Mburu
