import React, { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import './Whiteboard.css';

const Whiteboard = ({ doc, whiteboard, currentTool, currentColor, currentWidth, socket }) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const currentObjectRef = useRef(null);

  useEffect(() => {
    // Initialize Fabric.js canvas
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#ffffff',
    });

    fabricCanvasRef.current = canvas;

    // Load existing objects from Y.js
    const loadObjects = () => {
      const objects = whiteboard.toArray();
      canvas.clear();
      
      objects.forEach((objData) => {
        fabric.util.enlivenObjects([objData], (enlivenedObjects) => {
          enlivenedObjects.forEach((obj) => {
            canvas.add(obj);
          });
          canvas.renderAll();
        });
      });
    };

    loadObjects();

    // Observe changes in Y.js whiteboard
    whiteboard.observe(() => {
      loadObjects();
    });

    // Handle canvas events
    canvas.on('mouse:down', (e) => {
      if (currentTool === 'pen' || currentTool === 'eraser') {
        isDrawingRef.current = true;
        const pointer = canvas.getPointer(e.e);
        
        const path = new fabric.Path(`M ${pointer.x} ${pointer.y}`, {
          stroke: currentTool === 'pen' ? currentColor : '#ffffff',
          strokeWidth: currentWidth,
          fill: '',
          strokeLineCap: 'round',
          strokeLineJoin: 'round',
        });
        
        canvas.add(path);
        currentObjectRef.current = path;
      } else if (currentTool === 'select') {
        // Select tool handled by Fabric.js
      } else {
        // Other shape tools
        isDrawingRef.current = true;
        const pointer = canvas.getPointer(e.e);
        currentObjectRef.current = { x: pointer.x, y: pointer.y };
      }
    });

    canvas.on('mouse:move', (e) => {
      if (!isDrawingRef.current) return;

      if (currentTool === 'pen' || currentTool === 'eraser') {
        const pointer = canvas.getPointer(e.e);
        const path = currentObjectRef.current;
        path.path.push(['L', pointer.x, pointer.y]);
        path.set({ path: path.path });
        canvas.renderAll();
      } else if (currentTool !== 'select') {
        const pointer = canvas.getPointer(e.e);
        const startX = currentObjectRef.current.x;
        const startY = currentObjectRef.current.y;
        const width = pointer.x - startX;
        const height = pointer.y - startY;

        // Remove previous temporary object
        if (currentObjectRef.current.object) {
          canvas.remove(currentObjectRef.current.object);
        }

        // Create new temporary object
        let obj;
        switch (currentTool) {
          case 'rectangle':
            obj = new fabric.Rect({
              left: startX,
              top: startY,
              width: width,
              height: height,
              fill: currentColor,
              stroke: currentColor,
              strokeWidth: currentWidth,
            });
            break;
          case 'circle':
            const radius = Math.sqrt(width * width + height * height) / 2;
            obj = new fabric.Circle({
              left: startX,
              top: startY,
              radius: radius,
              fill: currentColor,
              stroke: currentColor,
              strokeWidth: currentWidth,
            });
            break;
          case 'line':
            obj = new fabric.Line([startX, startY, pointer.x, pointer.y], {
              stroke: currentColor,
              strokeWidth: currentWidth,
            });
            break;
          default:
            return;
        }

        canvas.add(obj);
        currentObjectRef.current.object = obj;
        canvas.renderAll();
      }
    });

    canvas.on('mouse:up', () => {
      if (isDrawingRef.current) {
        isDrawingRef.current = false;

        // Save the new object to Y.js
        const objects = canvas.getObjects();
        const objectData = objects.map((obj) => obj.toJSON());
        
        doc.transact(() => {
          whiteboard.delete(0, whiteboard.length);
          whiteboard.push(objectData);
        });

        currentObjectRef.current = null;
      }
    });

    // Handle window resize
    const handleResize = () => {
      canvas.setWidth(window.innerWidth);
      canvas.setHeight(window.innerHeight);
      canvas.renderAll();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.dispose();
    };
  }, [doc, whiteboard, currentTool, currentColor, currentWidth, socket]);

  return (
    <div className="whiteboard">
      <canvas ref={canvasRef} id="whiteboard-canvas" />
    </div>
  );
};

export default Whiteboard;
