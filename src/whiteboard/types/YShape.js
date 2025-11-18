import { AbstractType, typeListInsertGenerics, typeListPushGenerics, typeListDelete, typeListMap, transact } from '../../internals.js'
import { ObservableV2 } from 'lib0/observable'

/**
 * 基础图形类型
 * @extends {AbstractType}
 */
export class YShape extends AbstractType {
  constructor(type, x = 0, y = 0, width = 100, height = 100, strokeColor = '#000000', fillColor = 'transparent') {
    super()
    this.type = type // 'rect', 'circle', 'line', etc.
    this.x = x
    this.y = y
    this.width = width
    this.height = height
    this.strokeColor = strokeColor
    this.fillColor = fillColor
    this.strokeWidth = 1
    this.strokeStyle = 'solid'
    this.rotation = 0
    this.opacity = 1
    this.zIndex = 0
  }

  /**
   * 更新图形属性
   * @param {Object} props
   */
  update(props) {
    Object.assign(this, props)
    // TODO: 触发更新事件
  }

  /**
   * 转换为JSON格式
   * @return {Object}
   */
  toJSON() {
    return {
      type: this.type,
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
      strokeColor: this.strokeColor,
      fillColor: this.fillColor,
      strokeWidth: this.strokeWidth,
      strokeStyle: this.strokeStyle,
      rotation: this.rotation,
      opacity: this.opacity,
      zIndex: this.zIndex
    }
  }
}
