import { YMap, YArray } from '../../types/index.js'
import { YShape } from './YShape.js'
import { YPicture } from './YPicture.js'

/**
 * 图层类型
 * @extends {YMap}
 */
export class YLayer extends YMap {
  constructor(name = 'Layer', visible = true, locked = false) {
    super()
    this.name = name
    this.visible = visible
    this.locked = locked
    this.elements = new YArray()
  }

  /**
 * 添加元素到图层
 * @param {YShape | YPicture | YLayer} element
 */
  addElement(element) {
    this.elements.push([element])
  }

  /**
   * 从图层移除元素
   * @param {number} index
   */
  removeElement(index) {
    this.elements.delete(index, 1)
  }

  /**
   * 转换为JSON格式
   * @return {Object}
   */
  toJSON() {
    return {
      name: this.name,
      visible: this.visible,
      locked: this.locked,
      elements: this.elements.toArray().map(el => el.toJSON())
    }
  }
}
