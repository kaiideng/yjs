import { YWhiteboard } from '../types/YWhiteboard.js'
import { YOperationTrace } from '../types/YOperationTrace.js'

/**
 * 白板画布组件
 */
export class WhiteboardCanvas {
  constructor(container, yWhiteboard, yDoc) {
    this.container = container
    this.yWhiteboard = yWhiteboard
    this.yDoc = yDoc
    this.canvas = null
    this.ctx = null
    this.selectedElement = null
    this.isDragging = false
    this.isResizing = false
    this.operationTraces = []
    this.users = new Map() // 用户信息映射
    this.init()
  }

  /**
   * 初始化画布
   */
  init() {
    // 创建canvas元素
    this.canvas = document.createElement('canvas')
    this.canvas.width = this.yWhiteboard.width
    this.canvas.height = this.yWhiteboard.height
    this.canvas.style.background = this.yWhiteboard.background
    this.container.appendChild(this.canvas)

    this.ctx = this.canvas.getContext('2d')

    // 绑定事件
    this.bindEvents()

    // 渲染初始内容
    this.render()

    // 监听Yjs更新
    this.listenToUpdates()
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    // 鼠标事件
    this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this))
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this))
    this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this))
    this.canvas.addEventListener('mouseleave', this.handleMouseUp.bind(this))

    // 触摸事件（移动端）
    this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this))
    this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this))
    this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this))
  }

  /**
   * 处理鼠标按下事件
   * @param {MouseEvent} e
   */
  handleMouseDown(e) {
    // TODO: 实现鼠标按下逻辑
    const { offsetX, offsetY } = e
    // 查找点击的元素
  }

  /**
   * 处理鼠标移动事件
   * @param {MouseEvent} e
   */
  handleMouseMove(e) {
    // TODO: 实现鼠标移动逻辑
    if (this.isDragging && this.selectedElement) {
      // 更新元素位置
    }
  }

  /**
   * 处理鼠标释放事件
   * @param {MouseEvent} e
   */
  handleMouseUp(e) {
    // TODO: 实现鼠标释放逻辑
    this.isDragging = false
    this.isResizing = false
  }

  /**
   * 处理触摸开始事件
   * @param {TouchEvent} e
   */
  handleTouchStart(e) {
    // TODO: 实现触摸开始逻辑
  }

  /**
   * 处理触摸移动事件
   * @param {TouchEvent} e
   */
  handleTouchMove(e) {
    // TODO: 实现触摸移动逻辑
  }

  /**
   * 处理触摸结束事件
   * @param {TouchEvent} e
   */
  handleTouchEnd(e) {
    // TODO: 实现触摸结束逻辑
  }

  /**
   * 监听Yjs更新
   */
  listenToUpdates() {
    // 监听图层变化
    this.yWhiteboard.layers.observe(() => {
      this.render()
    })

    // 监听操作轨迹变化
    // TODO: 实现操作轨迹监听
  }

  /**
   * 渲染画布内容
   */
  render() {
    // 清空画布
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // 渲染所有图层
    this.yWhiteboard.layers.toArray().forEach(layer => {
      if (layer.visible) {
        this.renderLayer(layer)
      }
    })

    // 渲染操作轨迹
    this.renderOperationTraces()
  }

  /**
   * 渲染图层
   * @param {YLayer} layer
   */
  renderLayer(layer) {
    // 渲染图层中的所有元素
    layer.elements.toArray().forEach(element => {
      this.renderElement(element)
    })
  }

  /**
   * 渲染元素
   * @param {YShape | YPicture | YLayer} element
   */
  renderElement(element) {
    if (element instanceof YLayer) {
      this.renderLayer(element)
      return
    }

    this.ctx.save()
    this.ctx.globalAlpha = element.opacity
    this.ctx.translate(element.x + element.width / 2, element.y + element.height / 2)
    this.ctx.rotate((element.rotation * Math.PI) / 180)

    // 设置描边和填充样式
    this.ctx.strokeStyle = element.strokeColor
    this.ctx.fillStyle = element.fillColor
    this.ctx.lineWidth = element.strokeWidth

    // 根据元素类型渲染
    if (element.type === 'rect') {
      this.ctx.strokeRect(-element.width / 2, -element.height / 2, element.width, element.height)
      this.ctx.fillRect(-element.width / 2, -element.height / 2, element.width, element.height)
    } else if (element.type === 'circle') {
      this.ctx.beginPath()
      this.ctx.arc(0, 0, Math.min(element.width, element.height) / 2, 0, Math.PI * 2)
      this.ctx.stroke()
      this.ctx.fill()
    } else if (element.type === 'line') {
      // TODO: 实现线条渲染
    } else if (element.type === 'picture') {
      // TODO: 实现图片渲染
      const img = new Image()
      img.onload = () => {
        this.ctx.drawImage(img, -element.width / 2, -element.height / 2, element.width, element.height)
      }
      img.src = element.src
    }

    this.ctx.restore()
  }

  /**
   * 渲染操作轨迹
   */
  renderOperationTraces() {
    // TODO: 实现操作轨迹渲染
    // 渲染最近的操作轨迹，限制数量
  }

  /**
   * 添加用户信息
   * @param {string} userId
   * @param {Object} userInfo
   */
  addUser(userId, userInfo) {
    this.users.set(userId, userInfo)
  }

  /**
   * 移除用户信息
   * @param {string} userId
   */
  removeUser(userId) {
    this.users.delete(userId)
  }
}
