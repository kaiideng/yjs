import { AbstractType, transact, UpdateDecoderV1, UpdateDecoderV2, UpdateEncoderV1, UpdateEncoderV2, Doc, Item } from '../internals.js'
import * as iterator from 'lib0/iterator'

/**
 * @module YWhiteboardItem
 */

export class YWhiteboardItem extends AbstractType {
  /**
   * @param {Doc} [doc]
   * @param {Object} [data]
   */
  constructor (doc, data = {}) {
    super(doc)
    /**
     * @type {Map<string, any>}
     */
    this._prelimContent = new Map()
    
    // Initialize with default values
    this.type = data.type || 'rectangle'
    this.x = data.x || 0
    this.y = data.y || 0
    this.width = data.width || 100
    this.height = data.height || 100
    this.fill = data.fill || '#ffffff'
    this.stroke = data.stroke || '#000000'
    this.strokeWidth = data.strokeWidth || 1
    this.opacity = data.opacity || 1
    this.rotation = data.rotation || 0
    this.scaleX = data.scaleX || 1
    this.scaleY = data.scaleY || 1
    this.skewX = data.skewX || 0
    this.skewY = data.skewY || 0
    this.transformOrigin = data.transformOrigin || 'center'
    this.zIndex = data.zIndex || 0
    this.visible = data.visible !== undefined ? data.visible : true
    this.locked = data.locked || false
    this.data = data.data || {}
    this.children = data.children || []
  }

  /**
   * @param {string} key
   * @param {any} value
   */
  set (key, value) {
    if (this.doc !== null) {
      transact(this.doc, transaction => {
        typeMapSet(transaction, this, key, value)
      })
    } else {
      /** @type {Map<string, any>} */ (this._prelimContent).set(key, value)
    }
  }

  /**
   * @param {string} key
   * @return {any}
   */
  get (key) {
    if (this.doc !== null) {
      return typeMapGet(this, key)
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).get(key)
    }
  }

  /**
   * @param {string} key
   * @return {boolean}
   */
  has (key) {
    if (this.doc !== null) {
      return typeMapHas(this, key)
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).has(key)
    }
  }

  /**
   * @param {string} key
   */
  delete (key) {
    if (this.doc !== null) {
      transact(this.doc, transaction => {
        typeMapDelete(transaction, this, key)
      })
    } else {
      /** @type {Map<string, any>} */ (this._prelimContent).delete(key)
    }
  }

  /**
   * @return {IterableIterator<string>}
   */
  keys () {
    if (this.doc !== null) {
      return createMapIterator(this, true)
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).keys()
    }
  }

  /**
   * @return {IterableIterator<any>}
   */
  values () {
    if (this.doc !== null) {
      return createMapIterator(this, false)
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).values()
    }
  }

  /**
   * @return {IterableIterator<[string, any]>}
   */
  entries () {
    if (this.doc !== null) {
      return createMapIterator(this)
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).entries()
    }
  }

  /**
   * @return {IterableIterator<[string, any]>}
   */
  [Symbol.iterator] () {
    return this.entries()
  }

  /**
   * @return {number}
   */
  get size () {
    if (this.doc !== null) {
      let size = 0
      const it = createMapIterator(this)
      while (it.next().done === false) {
        size++
      }
      return size
    } else {
      return /** @type {Map<string, any>} */ (this._prelimContent).size
    }
  }

  /**
   * @param {function(any, string, YWhiteboardItem):void} f
   * @param {any} [thisArg]
   */
  forEach (f, thisArg = undefined) {
    if (thisArg !== undefined) {
      f = f.bind(thisArg)
    }
    if (this.doc !== null) {
      const it = createMapIterator(this)
      let entry
      while ((entry = it.next()).done === false) {
        f(entry.value[1], entry.value[0], this)
      }
    } else {
      /** @type {Map<string, any>} */ (this._prelimContent).forEach(f)
    }
  }

  // Getters and setters for common properties
  get type () { return this.get('type') }
  set type (value) { this.set('type', value) }
  
  get x () { return this.get('x') }
  set x (value) { this.set('x', value) }
  
  get y () { return this.get('y') }
  set y (value) { this.set('y', value) }
  
  get width () { return this.get('width') }
  set width (value) { this.set('width', value) }
  
  get height () { return this.get('height') }
  set height (value) { this.set('height', value) }
  
  get fill () { return this.get('fill') }
  set fill (value) { this.set('fill', value) }
  
  get stroke () { return this.get('stroke') }
  set stroke (value) { this.set('stroke', value) }
  
  get strokeWidth () { return this.get('strokeWidth') }
  set strokeWidth (value) { this.set('strokeWidth', value) }
  
  get opacity () { return this.get('opacity') }
  set opacity (value) { this.set('opacity', value) }
  
  get rotation () { return this.get('rotation') }
  set rotation (value) { this.set('rotation', value) }
  
  get scaleX () { return this.get('scaleX') }
  set scaleX (value) { this.set('scaleX', value) }
  
  get scaleY () { return this.get('scaleY') }
  set scaleY (value) { this.set('scaleY', value) }
  
  get skewX () { return this.get('skewX') }
  set skewX (value) { this.set('skewX', value) }
  
  get skewY () { return this.get('skewY') }
  set skewY (value) { this.set('skewY', value) }
  
  get transformOrigin () { return this.get('transformOrigin') }
  set transformOrigin (value) { this.set('transformOrigin', value) }
  
  get zIndex () { return this.get('zIndex') }
  set zIndex (value) { this.set('zIndex', value) }
  
  get visible () { return this.get('visible') }
  set visible (value) { this.set('visible', value) }
  
  get locked () { return this.get('locked') }
  set locked (value) { this.set('locked', value) }
  
  get data () { return this.get('data') }
  set data (value) { this.set('data', value) }
  
  get children () { return this.get('children') }
  set children (value) { this.set('children', value) }

  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write (encoder) {
    encoder.writeTypeRef(8) // YWhiteboardItemRefID is 8 in ContentType.js
  }
}

/**
 * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
 * @param {YWhiteboardItem} item
 * @private
 */
export const writeYWhiteboardItem = (encoder, item) => {
  // Write the number of entries
  encoder.writeVarUint(item.size)
  // Write each entry
  for (const [key, value] of item.entries()) {
    encoder.writeVarString(key)
    encoder.writeAny(value)
  }
}

/**
 * @param {UpdateDecoderV1 | UpdateDecoderV2} decoder
 * @return {YWhiteboardItem}
 * @private
 */
export const readYWhiteboardItem = (decoder) => {
  const item = new YWhiteboardItem()
  const size = decoder.readVarUint()
  for (let i = 0; i < size; i++) {
    const key = decoder.readVarString()
    const value = decoder.readAny()
    item.set(key, value)
  }
  return item
}
