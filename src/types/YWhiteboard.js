/**
 * @module YWhiteboard
 */

import {
  AbstractType,
  YWhiteboardRefID,
  transact,
  warnPrematureAccess,
  UpdateDecoderV1,
  UpdateDecoderV2,
  UpdateEncoderV1,
  UpdateEncoderV2,
  Doc,
  Item,
  typeListInsertGenerics,
  typeListPushGenerics,
  typeListDelete,
  typeListGet,
  typeListToArray,
  typeListForEach,
  typeListCreateIterator,
  typeListMap,
  typeListSlice,
  ArraySearchMarker
} from '../internals.js'

/**
 * A shared Whiteboard implementation that supports vector graphics, text, images, and layer nesting.
 * @template {import('../utils/types.js').YValue} T
 * @extends {AbstractType<any, YWhiteboard<T>>}
 * @implements {Iterable<T>}
 */
// @ts-ignore
export class YWhiteboard extends AbstractType {
  constructor() {
    super()
    /**
     * @type {Array<any>?}
     * @private
     */
    this._prelimContent = []
    /**
     * @type {Array<ArraySearchMarker>}
     */
    this._searchMarker = []
  }

  /**
   * Construct a new YWhiteboard containing the specified items.
   * @template {import('../utils/types.js').YValue} T
   * @param {Array<T>} items
   * @return {YWhiteboard<T>}
   */
  static from(items) {
    /**
     * @type {YWhiteboard<T>}
     */
    const wb = new YWhiteboard()
    wb.push(items)
    return wb
  }

  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item?} item
   */
  _integrate(y, item) {
    super._integrate(y, item)
    this.insert(0, /** @type {Array<any>} */ (this._prelimContent))
    this._prelimContent = null
  }

  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YWhiteboard<T>}
   */
  clone() {
    /**
     * @type {this}
     */
    const wb = /** @type {this} */ (new YWhiteboard())
    wb.insert(0, this.toArray().map(el =>
      // @ts-ignore
      el instanceof AbstractType ? /** @type {any} */ (el.clone()) : el
    ))
    return wb
  }

  get length() {
    this.doc ?? warnPrematureAccess()
    return this._length
  }

  /**
   * Inserts new content at an index.
   *
   * @param {number} index The index to insert content at.
   * @param {Array<T>} content The array of content to insert
   */
  insert(index, content) {
    if (this.doc !== null) {
      transact(this.doc, transaction => {
        typeListInsertGenerics(transaction, this, index, /** @type {any} */ (content))
      })
    } else {
      /** @type {Array<any>} */ (this._prelimContent).splice(index, 0, ...content)
    }
  }

  /**
   * Appends content to this YWhiteboard.
   *
   * @param {Array<T>} content Array of content to append.
   */
  push(content) {
    if (this.doc !== null) {
      transact(this.doc, transaction => {
        typeListPushGenerics(transaction, this, /** @type {any} */ (content))
      })
    } else {
      /** @type {Array<any>} */ (this._prelimContent).push(...content)
    }
  }

  /**
   * Prepends content to this YWhiteboard.
   *
   * @param {Array<T>} content Array of content to prepend.
   */
  unshift(content) {
    this.insert(0, content)
  }

  /**
   * Deletes elements starting from an index.
   *
   * @param {number} index Index at which to start deleting elements
   * @param {number} length The number of elements to remove. Defaults to 1.
   */
  delete(index, length = 1) {
    if (this.doc !== null) {
      transact(this.doc, transaction => {
        typeListDelete(transaction, this, index, length)
      })
    } else {
      /** @type {Array<any>} */ (this._prelimContent).splice(index, length)
    }
  }

  /**
   * Returns the i-th element from a YWhiteboard.
   *
   * @param {number} index The index of the element to return from the YWhiteboard
   * @return {T}
   */
  get(index) {
    return typeListGet(this, index)
  }

  /**
   * Transforms this YWhiteboard to a JavaScript Array.
   *
   * @return {Array<T>}
   */
  toArray() {
    return typeListToArray(this)
  }

  /**
   * Returns a portion of this YWhiteboard into a JavaScript Array selected
   * from start to end (end not included).
   *
   * @param {number} [start]
   * @param {number} [end]
   * @return {Array<T>}
   */
  slice(start = 0, end = this.length) {
    return typeListSlice(this, start, end)
  }

  /**
   * Transforms this Shared Type to a JSON object.
   *
   * @return {Array<any>}
   */
  toJSON() {
    return this.map(c => c instanceof AbstractType ? c.toJSON() : c)
  }

  /**
   * Returns an Array with the result of calling a provided function on every
   * element of this YWhiteboard.
   *
   * @template M
   * @param {function(T, number, YWhiteboard<T>): M} f Function that produces an element of the new Array
   * @return {Array<M>} A new array with each element being the result of the
   *                 callback function
   */
  map(f) {
    return typeListMap(this, /** @type {any} */ (f))
  }

  /**
   * Executes a provided function once on every element of this YWhiteboard.
   *
   * @param {function(T, number, YWhiteboard<T>): void} f A function to execute on every element of this YWhiteboard.
   */
  forEach(f) {
    typeListForEach(this, f)
  }

  /**
   * @return {IterableIterator<T>}
   */
  [Symbol.iterator]() {
    return typeListCreateIterator(this)
  }

  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write(encoder) {
    encoder.writeTypeRef(YWhiteboardRefID)
  }
}

/**
 * @param {UpdateDecoderV1 | UpdateDecoderV2} _decoder
 * @return {import('../utils/types.js').YType}
 *
 * @private
 * @function
 */
export const readYWhiteboard = _decoder => new YWhiteboard()