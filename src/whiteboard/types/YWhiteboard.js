import { YMap, YArray } from '../../types/index.js'
import { YLayer } from './YLayer.js'
import { YShape } from './YShape.js'
import { YPicture } from './YPicture.js'

/**
 * 白板类型
 * @extends {YMap}
 */
export class YWhiteboard extends YMap {
  constructor(width = 1920, height = 1080, background = '#ffffff') {
    super()
    this.set('width', width)
    this.set('height', height)
    this.set('background', background)
    this.set('layers', new YArray())
  }

  /**
   * 添加新图层
   * @param {string} name
   * @return {YLayer}
   */
  addLayer(name) {
    const layer = new YLayer(name)
    /** @type {YArray<YLayer>} */
    const layers = this.get('layers')
    layers.push([layer])
    return layer
  }

  /**
   * 移除图层
   * @param {number} index
   */
  removeLayer(index) {
    /** @type {YArray<YLayer>} */
    const layers = this.get('layers')
    layers.delete(index, 1)
  }

  /**
   * 创建新图形
   * @param {string} type
   * @param {{x?: number, y?: number, width?: number, height?: number, [key: string]: any}} props
   * @return {YShape}
   */
  createShape(type, props) {
    const shape = new YShape(type, props.x, props.y, props.width, props.height)
    Object.assign(shape, props)
    return shape
  }

  /**
   * 创建新图片
   * @param {{src: string, x?: number, y?: number, width?: number, height?: number, [key: string]: any}} props
   * @return {YPicture}
   */
  createPicture(props) {
    const picture = new YPicture(props.src, props.x, props.y, props.width, props.height)
    Object.assign(picture, props)
    return picture
  }

  /**
   * 转换为JSON格式
   * @return {Object}
   */
  toJSON() {
    /** @type {YArray<YLayer>} */
    const layers = this.get('layers')
    /** @type {import('./YLayer.js').LayerProps[]} */
    const layerJSON = layers?.toArray()?.map(/** @param {import('./YLayer.js').YLayer} layer */ (layer) => layer.toJSON()) || []
    return {
      width: this.get('width'),
      height: this.get('height'),
      background: this.get('background'),
      layers: layerJSON
    }
  }
}
