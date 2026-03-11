class TooltipManager {
  // 鼠标悬停 A tooltip → 调用 register(closeA)
  // 再悬停 B tooltip → register(closeB) → 自动关闭 A tooltip
  // 鼠标离开 B 或组件卸载 → clear(closeB)
  // 点击空白处 → closeActiveTooltip() 关闭当前 tooltip
  private activeCloser: (() => void) | null = null

  register(closeFn: () => void) {
    if (this.activeCloser)
      this.activeCloser()
    this.activeCloser = closeFn
  }

  clear(closeFn: () => void) {
    if (this.activeCloser === closeFn)
      this.activeCloser = null
  }

  /**
   * Closes the currently active tooltip by calling its closer function
   * and clearing the reference to it
   */
  closeActiveTooltip() {
    if (this.activeCloser) {
      this.activeCloser()
      this.activeCloser = null
    }
  }
}

export const tooltipManager = new TooltipManager()
