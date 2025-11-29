import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import * as Y from 'yjs';
import Whiteboard from './components/Whiteboard';
import Toolbar from './components/Toolbar';
import UsersPanel from './components/UsersPanel';
import './App.css';

function App() {
  const [doc, setDoc] = useState(null);
  const [whiteboard, setWhiteboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [currentTool, setCurrentTool] = useState('select');
  const [currentColor, setCurrentColor] = useState('#000000');
  const [currentWidth, setCurrentWidth] = useState(2);
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize Y.js document
    const ydoc = new Y.Doc();
    const ywhiteboard = ydoc.get('whiteboard', Y.Whiteboard);
    
    setDoc(ydoc);
    setWhiteboard(ywhiteboard);

    // Connect to WebSocket server
    const socket = io('http://localhost:3001');
    socketRef.current = socket;

    // Handle user join/leave
    socket.on('user-joined', (user) => {
      setUsers((prev) => [...prev, user]);
    });

    socket.on('user-left', (userId) => {
      setUsers((prev) => prev.filter((user) => user.id !== userId));
    });

    socket.on('users-list', (usersList) => {
      setUsers(usersList);
    });

    // Join the room
    socket.emit('join-room', 'whiteboard-1');

    return () => {
      ydoc.destroy();
      socket.disconnect();
    };
  }, []);

  const handleToolChange = (tool) => {
    setCurrentTool(tool);
  };

  const handleColorChange = (color) => {
    setCurrentColor(color);
  };

  const handleWidthChange = (width) => {
    setCurrentWidth(width);
  };

  if (!doc || !whiteboard) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <Toolbar
        currentTool={currentTool}
        currentColor={currentColor}
        currentWidth={currentWidth}
        onToolChange={handleToolChange}
        onColorChange={handleColorChange}
        onWidthChange={handleWidthChange}
      />
      <UsersPanel users={users} />
      <Whiteboard
        doc={doc}
        whiteboard={whiteboard}
        currentTool={currentTool}
        currentColor={currentColor}
        currentWidth={currentWidth}
        socket={socketRef.current}
      />
    </div>
  );
}

export default App;
