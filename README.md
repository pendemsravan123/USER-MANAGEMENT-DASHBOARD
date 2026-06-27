# User Management Directory (Angular Technical Assessment)

A high-performance, single-page user directory built using modern **Angular (v17/18+) Standalone Components** and **Native CSS**. This application communicates with a mock REST architecture via the JSONPlaceholder API to execute seamless CRUD operations, client-side pagination, sorting, and advanced multi-field filtering.

---

## 🛠️ Features Implemented

- **Angular Routing & Standalone Architecture**: Utilizes functional routing configs and modular standalone components for robust scaling.
- **Pure Native CSS Grid & Flexbox**: Entirely decoupled from third-party UI frameworks (like Tailwind or Bootstrap). Written with raw, responsive structural stylesheets.
- **Complete CRUD Lifecycle**: Simulates server persistence locally inside reactive subscribe pipelines upon successful mock API responses (`GET`, `POST`, `PUT`, `DELETE`).
- **Dynamic Multi-Field Filter Popup**: A separate criteria modal that isolates target metrics dynamically alongside a global fast-search match.
- **Client-Side Slicing Pagination**: Custom mathematical page slicing handling explicit item view thresholds ($10, 25, 50, 100$).
- **Granular Error Scaffolding**: Graceful application error boundaries that catch network/system interruptions and deliver fallback alerts.

---

## 🚀 Execution & Setup Guide

Ensure you have the latest version of [Node.js](https://nodejs.org/) installed, then execute these commands in your command line:

```bash
# 1. Clone the repository down to your local system
git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
cd YOUR_REPOSITORY_NAME

# 2. Pull down all necessary development and runtime dependencies
npm install

# 3. Serve the application locally on a development server
ng serve