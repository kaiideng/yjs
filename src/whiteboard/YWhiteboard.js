import { AbstractType, typeMapDelete, typeMapSet, typeMapGet, typeMapHas, createMapIterator, transact, warnPrematureAccess, UpdateDecoderV1, UpdateDecoderV2, UpdateEncoderV1, UpdateEncoderV2, Doc, Item } from '../internals.js'
import * as iterator from 'lib0/iterator'

/**
 * @module YWhiteboard
 */

export class YWhiteboard extends AbstractType {
  /**
   * @param {Doc} [doc]
   */
  constructor (doc) {
    super(doc)
    /**
     * @type {Map<string, any>}
     */
    this._prelimContent = new Map()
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
   * @param {function(any, string, YWhiteboard):void} f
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

  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write (encoder) {
    encoder.writeTypeRef(7) // YWhiteboardRefID is 7 in ContentType.js
  }
}

/**
 * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
 * @param {YWhiteboard} whiteboard
 * @private
 */
export const writeYWhiteboard = (encoder, whiteboard) => {
  // Write the number of entries
  encoder.writeVarUint(whiteboard.size)
  // Write each entry
  for (const [key, value] of whiteboard.entries()) {
    encoder.writeVarString(key)
    encoder.writeAny(value)
  }
}

/**
 * @param {UpdateDecoderV1 | UpdateDecoderV2} decoder
 * @return {YWhiteboard}
 * @private
 */
export const readYWhiteboard = (decoder) => {
  const whiteboard = new YWhiteboard()
  const size = decoder.readVarUint()
  for (let i = 0; i < size; i++) {
    const key = decoder.readVarString()
    const value = decoder.readAny()
    whiteboard.set(key, value)
  }
  return whiteboard
}
