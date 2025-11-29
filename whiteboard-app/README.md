# Collaborative Whiteboard App

A real-time collaborative digital whiteboard application built with Y.js, React, Fabric.js, and Socket.IO.

## Features

- **Real-time Collaboration**: Multiple users can edit the whiteboard simultaneously with changes synced in real-time.
- **Vector Graphics**: Support for drawing various vector graphics including lines, rectangles, circles, and freehand drawings.
- **Text and Images**: Add text and images to the whiteboard.
- **Toolbar**: Comprehensive toolbar with tools for selecting, drawing, erasing, and changing colors and line widths.
- **User Panel**: Display the list of online users with their avatars and colors.
- **Cross-device Support**: Works on PC, tablet, and mobile devices.

## Tech Stack

- **Frontend**: React, Fabric.js, Vite
- **Backend**: Node.js, Socket.IO
- **Real-time Collaboration**: Y.js

## Installation

1. Install dependencies for the Y.js library:
```bash
cd ..
npm install
```

2. Install dependencies for the whiteboard app:
```bash
cd whiteboard-app
npm install
```

## Running the Application

1. Start the backend server:
```bash
npm run server
```

The server will run on port 3001.

2. In a new terminal, start the frontend development server:
```bash
npm run dev
```

The application will be available at http://localhost:3000.

3. Open multiple browser windows or tabs to test real-time collaboration.

## Building for Production

To build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Usage

- **Select Tool**: Click and drag to select objects on the whiteboard.
- **Pen Tool**: Click and drag to draw freehand.
- **Eraser Tool**: Click and drag to erase parts of drawings.
- **Rectangle Tool**: Click and drag to draw a rectangle.
- **Circle Tool**: Click and drag to draw a circle.
- **Line Tool**: Click and drag to draw a straight line.
- **Text Tool**: Click on the whiteboard to add text.
- **Image Tool**: Click on the whiteboard to add an image.

## License

MIT
