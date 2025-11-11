# Wants - Voice-Based Tracking App

A web application that allows you to record what you want using voice input and tracks the frequency of each want.

## Features

- **Push-to-Talk Recording**: Press and hold a button to speak what you want
- **Voice Recognition**: Uses Web Speech API for accurate speech-to-text conversion
- **Frequency Tracking**: Automatically tracks how many times you've said each want
- **Beautiful UI**: Modern, responsive design with gradient backgrounds and smooth animations
- **Data Persistence**: All wants are stored in a SQLite database

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Web Speech API

### Backend
- Node.js
- Express
- TypeScript
- SQLite (better-sqlite3)

## Prerequisites

- Node.js 18+ and npm
- A modern browser that supports Web Speech API (Chrome, Edge, Safari)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wants
```

2. Install dependencies for both frontend and backend:
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
cd ..
```

## Running the Application

### Option 1: Run Both Frontend and Backend Together (Recommended)

From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3001
- Frontend development server on http://localhost:3000

### Option 2: Run Frontend and Backend Separately

In one terminal, start the backend:
```bash
cd backend
npm run dev
```

In another terminal, start the frontend:
```bash
cd frontend
npm run dev
```

## Usage

1. Open your browser and navigate to http://localhost:3000
2. Click and hold the microphone button
3. Say what you want while holding the button
4. Release the button when done speaking
5. Your want will be automatically saved and displayed below
6. If you say the same want again, the frequency count will increase

## Browser Compatibility

The Web Speech API is required for voice recognition. Supported browsers:
- Chrome/Chromium (recommended)
- Microsoft Edge
- Safari 14.1+

**Note**: Firefox does not currently support the Web Speech API.

## API Endpoints

### GET /api/wants
Get all recorded wants, ordered by frequency (descending)

### POST /api/wants
Add a new want or increment the count if it already exists
```json
{
  "phrase": "a new car"
}
```

### DELETE /api/wants/:id
Delete a specific want by ID

## Project Structure

```
wants/
├── backend/
│   ├── src/
│   │   ├── index.ts       # Express server
│   │   └── database.ts    # SQLite database layer
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── App.css        # App styles
│   │   ├── api.ts         # API client
│   │   ├── main.tsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json
└── README.md
```

## Building for Production

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Build the backend:
```bash
cd backend
npm run build
```

3. Start the production server:
```bash
cd backend
npm start
```

The production build will serve the frontend from the backend server.

## Troubleshooting

### "Speech recognition is not supported in your browser"
- Make sure you're using Chrome, Edge, or Safari
- Check that you're accessing the site via HTTPS or localhost

### Microphone not working
- Check browser permissions and allow microphone access
- Ensure your microphone is properly connected and working

### Backend connection issues
- Verify the backend is running on port 3001
- Check for any firewall or antivirus blocking the connection

## License

MIT

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
