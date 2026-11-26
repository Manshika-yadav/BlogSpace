
# BlogSpace – Blogging Platform

BlogSpace is a modern and responsive blogging platform built with React, JavaScript, Tailwind CSS, Appwrite, and Redux Toolkit. It allows users to create, publish, edit, and explore blog posts through a clean and user-friendly interface.

## Features

- **User Authentication** – Sign up, login, and logout functionality.
- **Create Posts** – Write and publish blog posts using a rich-text editor.
- **Post Management** – Edit and manage your published content.
- **Explore Blogs** – Browse blog posts and view individual post details.
- **Image Uploads** – Upload featured images for blog posts.
- **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- **State Management** – Manage authentication state using Redux Toolkit.
- **Protected Routes** – Restrict access to authenticated-only pages.
- **Rich Text Editing** – Format blog content using TinyMCE.

## Tech Stack

- **React.js** – Frontend UI development
- **JavaScript** – Application logic
- **Tailwind CSS** – Styling and responsive design
- **Appwrite** – Backend services, authentication, database, and file storage
- **Redux Toolkit** – State management
- **React Router** – Client-side routing
- **React Hook Form** – Form handling and validation
- **TinyMCE** – Rich-text content editing
- **Vite** – Development server and build tool

## Getting Started

Follow these instructions to set up and run BlogSpace locally.

### Prerequisites

- Node.js installed
- npm installed
- An Appwrite account and project

### 1. Clone the Repository

```bash
git clone https://github.com/Manshika-yadav/BlogSpace.git
```

### 2. Navigate to the Project Directory

```bash
cd BlogSpace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following Appwrite configuration:

```env
VITE_APPWRITE_URL=your_appwrite_endpoint
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

Replace the placeholder values with your Appwrite project configuration. Make sure the environment variable names match those used in your application.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser to access BlogSpace.
