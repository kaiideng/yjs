import { Doc } from '../../utils/Doc.js'
import { YWhiteboard } from '../types/YWhiteboard.js'
import { encodeStateAsUpdate, applyUpdate } from '../../utils/updates.js'

/**
 * 白板管理器（后端）
 */
export class WhiteboardManager {
  constructor() {
    this.whiteboards = new Map() // 白板ID到白板的映射
    this.versions = new Map() // 白板ID到版本历史的映射
    this.offlineCaches = new Map() // 用户ID到离线缓存的映射
    this.collaborationHeatmaps = new Map() // 白板ID到热力图的映射
  }

  /**
   * 创建新白板
   * @param {string} whiteboardId
   * @param {Object} opts
   * @return {Doc}
   */
  createWhiteboard(whiteboardId, opts = {}) {
    const yDoc = new Doc()
    const yWhiteboard = yDoc.getMap('whiteboard')
    
    // 初始化白板属性
    yWhiteboard.set('width', opts.width || 1920)
    yWhiteboard.set('height', opts.height || 1080)
    yWhiteboard.set('background', opts.background || '#ffffff')
    yWhiteboard.set('layers', new yDoc.getArray('layers'))
    
    this.whiteboards.set(whiteboardId, yDoc)
    this.versions.set(whiteboardId, [])
    this.collaborationHeatmaps.set(whiteboardId, [])
    
    return yDoc
  }

  /**
   * 获取白板
   * @param {string} whiteboardId
   * @return {Doc|null}
   */
  getWhiteboard(whiteboardId) {
    return this.whiteboards.get(whiteboardId) || null
  }

  /**
   * 删除白板
   * @param {string} whiteboardId
   */
  deleteWhiteboard(whiteboardId) {
    this.whiteboards.delete(whiteboardId)
    this.versions.delete(whiteboardId)
    this.collaborationHeatmaps.delete(whiteboardId)
  }

  /**
   * 保存版本
   * @param {string} whiteboardId
   * @param {string} versionName
   * @param {string} description
   */
  saveVersion(whiteboardId, versionName, description) {
    const yDoc = this.getWhiteboard(whiteboardId)
    if (!yDoc) return

    const update = encodeStateAsUpdate(yDoc)
    const version = {
      id: Date.now().toString(),
      name: versionName,
      description: description,
      timestamp: Date.now(),
      update: update
    }

    const versions = this.versions.get(whiteboardId) || []
    versions.push(version)
    this.versions.set(whiteboardId, versions)
  }

  /**
   * 恢复版本
   * @param {string} whiteboardId
   * @param {string} versionId
   */
  restoreVersion(whiteboardId, versionId) {
    const yDoc = this.getWhiteboard(whiteboardId)
    if (!yDoc) return

    const versions = this.versions.get(whiteboardId) || []
    const version = versions.find(v => v.id === versionId)
    if (!version) return

    // 应用版本更新
    applyUpdate(yDoc, version.update)
  }

  /**
   * 获取版本历史
   * @param {string} whiteboardId
   * @return {Array}
   */
  getVersionHistory(whiteboardId) {
    return this.versions.get(whiteboardId) || []
  }

  /**
   * 缓存离线操作
   * @param {string} userId
   * @param {string} whiteboardId
   * @param {Uint8Array} update
   */
  cacheOfflineOperation(userId, whiteboardId, update) {
    const cacheKey = `${userId}-${whiteboardId}`
    const cache = this.offlineCaches.get(cacheKey) || []
    cache.push(update)
    this.offlineCaches.set(cacheKey, cache)
  }

  /**
   * 应用离线操作
   * @param {string} userId
   * @param {string} whiteboardId
   * @return {boolean}
   */
  applyOfflineOperations(userId, whiteboardId) {
    const yDoc = this.getWhiteboard(whiteboardId)
    if (!yDoc) return false

    const cacheKey = `${userId}-${whiteboardId}`
    const cache = this.offlineCaches.get(cacheKey) || []
    
    cache.forEach(update => {
      applyUpdate(yDoc, update)
    })
    
    this.offlineCaches.delete(cacheKey)
    return true
  }

  /**
   * 更新协作热力图
   * @param {string} whiteboardId
   * @param {Object} heatmapData
   */
  updateCollaborationHeatmap(whiteboardId, heatmapData) {
    const heatmaps = this.collaborationHeatmaps.get(whiteboardId) || []
    heatmaps.push(heatmapData)
    // 保留最近的热力图数据
    if (heatmaps.length > 1000) {
      heatmaps.shift()
    }
    this.collaborationHeatmaps.set(whiteboardId, heatmaps)
  }

  /**
   * 获取协作热力图
   * @param {string} whiteboardId
   * @param {number} limit
   * @return {Array}
   */
  getCollaborationHeatmap(whiteboardId, limit = 100) {
    const heatmaps = this.collaborationHeatmaps.get(whiteboardId) || []
    return heatmaps.slice(-limit)
  }

  /**
   * 处理组件变更请求
   * @param {string} whiteboardId
   * @param {Uint8Array} update
   * @return {boolean}
   */
  handleComponentChange(whiteboardId, update) {
    const yDoc = this.getWhiteboard(whiteboardId)
    if (!yDoc) return false

    // 应用更新
    applyUpdate(yDoc, update)
    
    // 更新热力图
    this.updateCollaborationHeatmap(whiteboardId, {
      timestamp: Date.now(),
      type: 'component-change',
      data: { size: update.length }
    })
    
    return true
  }
}
