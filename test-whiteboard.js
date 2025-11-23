import * as Y from './src/index.js'

// Create a new Y.Doc
const doc = new Y.Doc()

// Create a shared whiteboard
const whiteboard = doc.get('whiteboard', Y.Whiteboard)

// Add some shapes to the whiteboard
whiteboard.push([
  { type: 'rectangle', x: 100, y: 100, width: 200, height: 150, fill: 'blue' },
  { type: 'circle', x: 300, y: 300, radius: 100, fill: 'red' },
  { type: 'text', x: 200, y: 250, text: 'Hello World', fontSize: 24, color: 'black' }
])

// Log the current state
console.log('Initial whiteboard state:', whiteboard.toArray())

// Modify a shape
const circle = whiteboard.get(1)
circle.radius = 120
circle.fill = 'green'

// Log the updated state
console.log('Updated whiteboard state:', whiteboard.toArray())

// Delete a shape
whiteboard.delete(0)

// Log the final state
console.log('Final whiteboard state:', whiteboard.toArray())

// Add an observer to track changes
whiteboard.observe((event) => {
  console.log('Whiteboard changes:', event)
})

// Make another change
whiteboard.push([
  { type: 'line', x1: 100, y1: 100, x2: 400, y2: 400, stroke: 'purple', strokeWidth: 5 }
])