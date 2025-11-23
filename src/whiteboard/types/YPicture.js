import { YShape } from './YShape.js'

/**
 * 图片组件类型
 * @extends {YShape}
 */
export class YPicture extends YShape {
  constructor(src = '', x = 0, y = 0, width = 200, height = 200, alt = '') {
    super('picture', x, y, width, height)
    this.src = src
    this.alt = alt
    this.scaleX = 1
    this.scaleY = 1
  }

  /**
   * 更新图片属性
   * @param {Object} props
   */
  update(props) {
    super.update(props)
    // TODO: 处理图片加载和更新
  }

  /**
   * 转换为JSON格式
   * @return {Object}
   */
  toJSON() {
    return {
      ...super.toJSON(),
      type: 'picture',
      src: this.src,
      alt: this.alt || '',
      scaleX: this.scaleX,
      scaleY: this.scaleY    }
  }
}
