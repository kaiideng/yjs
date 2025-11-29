import React from 'react';
import './Toolbar.css';

const Toolbar = ({ currentTool, currentColor, currentWidth, onToolChange, onColorChange, onWidthChange }) => {
  const tools = [
    { id: 'select', icon: '🖱️' },
    { id: 'pen', icon: '✏️' },
    { id: 'eraser', icon: '🧹' },
    { id: 'rectangle', icon: '⬜' },
    { id: 'circle', icon: '⭕' },
    { id: 'line', icon: '📏' },
    { id: 'text', icon: '📝' },
    { id: 'image', icon: '🖼️' },
  ];

  return (
    <div className="toolbar">
      <div className="tools">
        {tools.map((tool) => (
          <button
            key={tool.id}
            className={`tool-button ${currentTool === tool.id ? 'active' : ''}`}
            onClick={() => onToolChange(tool.id)}
            title={tool.id}
          >
            {tool.icon}
          </button>
        ))}
      </div>
      
      <div className="settings">
        <div className="color-picker">
          <label htmlFor="color">Color:</label>
          <input
            id="color"
            type="color"
            value={currentColor}
            onChange={(e) => onColorChange(e.target.value)}
          />
        </div>
        
        <div className="width-selector">
          <label htmlFor="width">Width:</label>
          <select
            id="width"
            value={currentWidth}
            onChange={(e) => onWidthChange(parseInt(e.target.value))}
          >
            <option value={1}>1px</option>
            <option value={2}>2px</option>
            <option value={3}>3px</option>
            <option value={5}>5px</option>
            <option value={10}>10px</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
