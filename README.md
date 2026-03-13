# Todo App Frontend

Frontend for a full-stack Todo application built with Next.js and deployed on Vercel. This project connects to a live FastAPI backend and a live PostgreSQL database hosted in the cloud. The main goal of this project was to learn how a frontend connects to a deployed backend, how environment variables are used in deployment, and how a full-stack application is made accessible online.

## Project Purpose

This project was completed as part of a learning process focused on full-stack deployment. Before building this frontend, I had already completed the Next.js introduction course, and this project helped me apply that foundational knowledge in a more practical setting. The course provided the main application code structure, and the key objective was to understand how to run the frontend locally, connect it to the backend server, configure environment variables correctly, upload the project to GitHub, and deploy it successfully on Vercel.

## What I Learned

Before this project, I completed an introductory Next.js course. Working on this frontend helped me apply that knowledge practically by seeing how a frontend project is structured, run locally, configured with environment variables, and connected to a backend service.

While building and deploying this frontend, I learned how frontend and backend services communicate after both are hosted on cloud platforms. I also learned how package installation issues can affect a project, especially when dependencies are installed in the wrong environment or when unnecessary packages are included from a course-provided requirements file. To fix this, I became more comfortable using the command line to manage dependencies, clean up unnecessary packages, and work more efficiently from the terminal instead of relying only on manual file navigation through the Windows interface.

I also learned how to connect a deployed frontend to a deployed backend using environment variables, and how deployment platforms such as Vercel rely on correct project configuration to make the application work online. In addition, this project was my first experience using Codex as a coding agent, which I used to beautify and improve the frontend UI.

## Tech Stack

- Next.js
- React
- JavaScript / TypeScript
- Vercel
- FastAPI backend
- PostgreSQL database
- Git
- GitHub
- Codex

## Notes About Development

The frontend deployment process involved making sure the application could successfully communicate with the backend after both services were live on separate cloud platforms. A major practical challenge during the project was resolving dependency issues caused by package installation across different environments and removing unnecessary packages that were originally included from the course material. These steps helped make the project cleaner and easier to run.

This project also helped bridge theory and practice. Concepts learned earlier in the Next.js introduction course became clearer when applied to a real deployed project. The frontend UI was later improved using Codex, which was used to beautify parts of the interface. This was also my first hands-on experience working with a coding agent during development.

## Live Demo

[View Live Frontend](https://todo-app-frontend-blond.vercel.app/)

## Frontend Repository

[Todo App Frontend](https://github.com/arnavarora903-ship-it/Todo-App-Frontend)

## Backend Repository

[Todo App Backend](https://github.com/arnavarora903-ship-it/Todo-App-Backend)

## Run Locally

Clone the repository:

```bash
git clone https://github.com/arnavarora903-ship-it/Todo-App-Frontend.git
cd Todo-App-Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file and add your backend API URL:

```env
NEXT_PUBLIC_API_URL=https://todo-app-backend-hn3r.onrender.com
```

Start the development server:

```bash
npm run dev
```

Then open the app in your browser at:

```bash
http://localhost:3000
```

## Acknowledgment

The base project structure and core application code were provided through the course. The main purpose of this project was to gain practical experience with frontend setup, environment variable configuration, frontend-backend integration, GitHub workflow, and deployment on Vercel.




