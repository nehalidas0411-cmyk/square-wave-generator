# Square Wave Generator — µA741 Op-Amp

Project website with Express.js backend for the Square Wave Generator experiment report.

## Project Structure

```
swg-project/
├── public/
│   └── index.html       ← the complete frontend
├── server.js            ← Express server
├── package.json
└── README.md
```

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
# Production
npm start

# Development (auto-restarts on file changes)
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

## API Endpoints

| Method | Route           | Description                        |
|--------|-----------------|------------------------------------|
| GET    | /               | Serves the main project website    |
| GET    | /api/project    | Project metadata as JSON           |
| GET    | /api/results    | Experimental observations as JSON  |
| GET    | /api/health     | Server health check                |

## Adding Your QR Code

1. Open the site in your browser
2. Navigate to the **Simulation** section (Section III)
3. Click **"Upload QR Image"** and select your QR code image file
4. The QR code will appear in place of the placeholder

To make the QR code permanent (so it loads automatically), save your QR image as:
```
public/qr-simulation.png
```
Then in `public/index.html`, replace the `<img class="qr-img" id="qrImage" .../>` tag with:
```html
<img class="qr-img" id="qrImage" src="/qr-simulation.png" alt="Simulation QR Code" style="display:block;" />
```
And remove the placeholder `<div id="qrPlaceholder">` block.

## Deployment

The site can be deployed on any Node.js host (Railway, Render, Fly.io, Vercel, etc.).  
Set the `PORT` environment variable if needed — defaults to **3000**.

### Environment variables
| Variable | Default | Description           |
|----------|---------|-----------------------|
| `PORT`   | `3000`  | Port the server binds |
