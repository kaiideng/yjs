import { Doc } from '../src/utils/Doc.js'
import { YWhiteboard } from '../src/whiteboard/types/YWhiteboard.js'
import { YLayer } from '../src/whiteboard/types/YLayer.js'
import { YShape } from '../src/whiteboard/types/YShape.js'
import { YPicture } from '../src/whiteboard/types/YPicture.js'
import { test } from 'lib0/testing.js'

export const testWhiteboard = () => {
  test('should create a whiteboard with default values', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    test.assert(whiteboard.get('width') === 1920)
    test.assert(whiteboard.get('height') === 1080)
    test.assert(whiteboard.get('background') === '#ffffff')
    test.assert(whiteboard.get('layers') !== undefined)
    test.assert(whiteboard.get('layers').toArray().length === 0)
  })
  
  test('should add a layer', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    const layer = whiteboard.addLayer('Layer 1')
    const layers = whiteboard.get('layers')
    
    test.assert(layers.length === 1)
    test.assert(layers.get(0) === layer)
  })
  
  test('should remove a layer', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    whiteboard.addLayer('Layer 1')
    whiteboard.removeLayer(0)
    const layers = whiteboard.get('layers')
    
    test.assert(layers.length === 0)
  })
  
  test('should create a shape', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    const shapeProps = { x: 100, y: 100, width: 50, height: 50, fillColor: '#ff0000' }
    const shape = whiteboard.createShape('rect', shapeProps)
    
    test.assert(shape.type === 'rect')
    test.assert(shape.x === 100)
    test.assert(shape.y === 100)
    test.assert(shape.width === 50)
    test.assert(shape.height === 50)
    test.assert(shape.fillColor === '#ff0000')
  })
  
  test('should create a picture', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    const pictureProps = { src: 'image.jpg', x: 200, y: 200, width: 100, height: 100 }
    const picture = whiteboard.createPicture(pictureProps)
    
    test.assert(picture.type === 'picture')
    test.assert(picture.src === 'image.jpg')
    test.assert(picture.x === 200)
    test.assert(picture.y === 200)
    test.assert(picture.width === 100)
    test.assert(picture.height === 100)
  })
  
  test('should convert to JSON correctly', () => {
    const doc = new Doc()
    const whiteboard = new YWhiteboard(1920, 1080, '#ffffff')
    
    const layer1 = whiteboard.addLayer('Layer 1')
    const shape = new YShape('rect', 100, 100, 50, 50)
    layer1.addElement(shape)
    const json = whiteboard.toJSON()
    
    test.assert(json.width === 1920)
    test.assert(json.height === 1080)
    test.assert(json.background === '#ffffff')
    test.assert(json.layers.length === 1)
    test.assert(json.layers[0].name === 'Layer 1')
    test.assert(json.layers[0].visible === true)
    test.assert(json.layers[0].locked === false)
    test.assert(json.layers[0].elements.length === 1)
  })
}
