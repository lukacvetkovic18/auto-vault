# AutoVault

A minimalistic vehicle management application with a .NET 9 (ASP.NET Core) backend and a modern React frontend.

---

## Project Overview

**AutoVault** is a full-stack application that allows administrators to manage vehicle brands (makes) and their models, including features like searching, sorting, filtering, paging, and authentication/authorization for protected actions.

---

## Features

- **CRUD operations** for vehicle makes (`BMW`, `Audi`, etc.) and vehicle models (`A4`, `X5`, etc.)
- **Filtering, sorting, paging** for both makes and models
- **Country** field added to makes for enhanced filtering
- **Production Start Year** field added to models for historical queries
- **JWT-based authentication/authorization** for secure add/edit/delete operations
- **Modern React frontend** for all administration views (no server-side views)
- **Protected endpoints** (create, update, delete) require login as an authorized user

---

## Technologies Used

- **Backend:** ASP.NET Core 9, Entity Framework Core (Code-First), Autofac (dependency injection), AutoMapper, JWT Authentication
- **Frontend:** React (Vite, TypeScript, CSS Modules)
- **Database:** MySQL
- **API:** Swagger/OpenAPI (`Scalar.AspNetCore`)
- **Other:** DotNetEnv for config variables

---

## Project Structure

/client-app # React frontend (src, public, assets...)
/Project.MVC # ASP.NET Core API (controllers, startup, etc.)
/Project.Service # Models, DTOs, Data layer, Business logic, Services
/Data # DbContext, migrations
/Dtos # Data transfer objects (paging, requests, responses)
/Mappings # AutoMapper profiles
/Models # EF Entities (VehicleMake, VehicleModel, User)
/Services # Service interfaces/implementations
Project.sln # Visual Studio Solution file


---

## Why Some Features Differ from the Original Task

### Dependency Injection: Autofac vs. Ninject

- **Autofac** is used instead of Ninject because **Ninject is not supported on .NET 9**. Autofac is a modern, robust, and actively-supported IoC container that integrates well with .NET Core's pipeline, fulfilling all dependency injection requirements cleanly.

### Frontend with React instead of Server-Side Views

- **React** is used for the frontend instead of Razor views or server-side rendering. This offers:
  - Modern, fast UI and SPA (Single-Page Application) experience
  - Easier development and testing of UI features
  - API-first development—allowing frontend and backend to evolve independently

### Authorization for Sensitive Operations

- **JWT-based Authorization** has been implemented for `add`, `edit`, and `delete` operations on makes and models.
  - Only authenticated and authorized users can perform these critical actions.
  - This matches best practices for API security, even though the original task did not explicitly require authentication/authorization.

### Additional Fields: Country and Production Start Year

- **Country** field for vehicle makes allows for better filtering and realistic, useful data queries.
- **Production Start Year** for models adds business relevance and enables users to filter or sort models historically.
  - These fields provide clearer data structure and UX, making the app useful for real-world scenarios (e.g., selecting models by era or searching for models by make and year).

---

## How to Run

### Backend Setup

1. **Restore packages:**  
   Run `dotnet restore` in the solution directory.
2. **Set up database:**  
   - Set your connection string in the environment (via `.env` or as an environment variable).
   - Run EF migrations:  
     `dotnet ef database update`
3. **Run the API:**  
   From `/Project.MVC`, use `dotnet run`.

### Frontend Setup (`client-app`)

1. **Install dependencies:**  
   `npm install`
2. **Start the dev server:**  
   `npm run dev`
3. The React app will open at `http://localhost:5173` by default.

### Authentication

- Accessing add/edit/delete requires authentication.
- Use the registration and login screens in the frontend; tokens are handled via JWT.

---

## Additional Notes

- **Code is fully async/await.**
- Layered abstraction via interfaces (testability-first design).
- Paging, sorting, and filtering robustly implemented on both entities (`make`, `model`).
- OpenAPI schema and optional developer UI via `Scalar.AspNetCore`.

---

## Contact / Credits

- Project by [Luka Cvetković]
- Questions/Issues: [luka.cvetkovic456@gmail.com]

---

**This project demonstrates a modern .NET backend + React frontend with complete administrative management, strong validation, and security, following industry best practices and scalable code structure.**
