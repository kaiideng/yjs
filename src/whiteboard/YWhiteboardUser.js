import { AbstractType, transact, UpdateDecoderV1, UpdateDecoderV2, UpdateEncoderV1, UpdateEncoderV2, Doc, Item } from '../internals.js'
import * as iterator from 'lib0/iterator'

/**
 * @module YWhiteboardUser
 */

export class YWhiteboardUser extends AbstractType {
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
    this.id = data.id || ''
    this.name = data.name || 'Anonymous'
    this.color = data.color || '#000000'
    this.cursor = data.cursor || { x: 0, y: 0 }
    this.pen = data.pen || { color: '#000000', size: 2, type: 'pen' }
    this.isActive = data.isActive !== undefined ? data.isActive : true
    this.lastActive = data.lastActive || Date.now()
    this.trajectory = data.trajectory || []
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
   * @param {function(any, string, YWhiteboardUser):void} f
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
  get id () { return this.get('id') }
  set id (value) { this.set('id', value) }
  
  get name () { return this.get('name') }
  set name (value) { this.set('name', value) }
  
  get color () { return this.get('color') }
  set color (value) { this.set('color', value) }
  
  get cursor () { return this.get('cursor') }
  set cursor (value) { this.set('cursor', value) }
  
  get pen () { return this.get('pen') }
  set pen (value) { this.set('pen', value) }
  
  get isActive () { return this.get('isActive') }
  set isActive (value) { this.set('isActive', value) }
  
  get lastActive () { return this.get('lastActive') }
  set lastActive (value) { this.set('lastActive', value) }
  
  get trajectory () { return this.get('trajectory') }
  set trajectory (value) { this.set('trajectory', value) }
  
  /**
   * Add a point to the user's trajectory
   * @param {Object} point - { x, y, timestamp }
   */
  addTrajectoryPoint (point) {
    const trajectory = this.trajectory || []
    trajectory.push(point)
    // Limit the trajectory length to 100 points to save space
    if (trajectory.length > 100) {
      trajectory.shift()
    }
    this.trajectory = trajectory
  }
  
  /**
   * Update the user's cursor position
   * @param {Object} position - { x, y }
   */
  updateCursor (position) {
    this.cursor = position
    this.lastActive = Date.now()
    this.addTrajectoryPoint({ ...position, timestamp: Date.now() })
  }

  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write (encoder) {
    encoder.writeTypeRef(9) // YWhiteboardUserRefID is 9 in ContentType.js
  }
}

/**
 * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
 * @param {YWhiteboardUser} user
 * @private
 */
export const writeYWhiteboardUser = (encoder, user) => {
  // Write the number of entries
  encoder.writeVarUint(user.size)
  // Write each entry
  for (const [key, value] of user.entries()) {
    encoder.writeVarString(key)
    encoder.writeAny(value)
  }
}

/**
 * @param {UpdateDecoderV1 | UpdateDecoderV2} decoder
 * @return {YWhiteboardUser}
 * @private
 */
export const readYWhiteboardUser = (decoder) => {
  const user = new YWhiteboardUser()
  const size = decoder.readVarUint()
  for (let i = 0; i < size; i++) {
    const key = decoder.readVarString()
    const value = decoder.readAny()
    user.set(key, value)
  }
  return user
}
