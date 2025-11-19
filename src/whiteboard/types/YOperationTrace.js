import { AbstractType } from '../../internals.js'

/**
 * 用户操作轨迹类型
 * @extends {AbstractType}
 */
export class YOperationTrace extends AbstractType {
  constructor(userId, type, targetId, timestamp, data, deviceType = 'pc') {
    super()
    this.userId = userId
    this.type = type // 'drag', 'resize', 'rotate', 'draw', etc.
    this.targetId = targetId
    this.timestamp = timestamp || Date.now()
    this.data = data || {} // 包含操作的具体数据
    this.deviceType = deviceType // 'pc' or 'mobile'
  }

  /**
   * 更新轨迹数据
   * @param {Object} data
   */
  updateData(data) {
    Object.assign(this.data, data)
  }

  /**
   * 转换为JSON格式
   * @return {Object}
   */
  toJSON() {
    return {
      userId: this.userId,
      type: this.type,
      targetId: this.targetId,
      timestamp: this.timestamp,
      data: this.data,
      deviceType: this.deviceType
    }
  }
}
