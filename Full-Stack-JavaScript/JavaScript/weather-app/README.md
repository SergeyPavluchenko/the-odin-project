## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Crossing API key

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory of the project and add your Visual Crossing API key:

```env
API_KEY=your_visual_crossing_api_key
```

Replace `your_visual_crossing_api_key` with your actual API key.

**Important:** Never commit your `.env` file to the repository. Make sure `.env` is included in `.gitignore` to prevent exposing your API key.

### 4. Start the application

The application requires both the backend and frontend servers to run simultaneously.

**Terminal 1 — Start the backend server:**

```bash
npm run server
```

The Express server runs on `http://localhost:3000` and handles weather API requests.

**Terminal 2 — Start the frontend development server:**

```bash
npm run dev
```

Webpack Dev Server starts the frontend application and proxies `/api` requests to the backend server.

Open the application in your browser at the URL provided by Webpack Dev Server.

### Production Deployment

The application uses an Express backend to handle API requests and keep the API key out of the frontend bundle.

For production deployment, both the frontend and backend must be hosted and properly configured. The API key should be stored as an environment variable on the backend hosting platform, never exposed in the frontend code.
