import { useEffect, useState } from 'react'

type DSLDragDropHookProps = {
  onDSLFileDropped: (file: File) => void // 当拖拽并放下符合条件的文件时回调
  containerRef: React.RefObject<HTMLDivElement | null> // 拖拽区域的 DOM 引用（React ref）
  enabled?: boolean // 是否启用拖拽功能
}

export const useDSLDragDrop = ({ onDSLFileDropped, containerRef, enabled = true }: DSLDragDropHookProps) => {
  const [dragging, setDragging] = useState(false)

  const handleDragEnter = (e: DragEvent) => {
    // 当拖拽文件进入容器时触发
    e.preventDefault()
    e.stopPropagation()
    if (e.dataTransfer?.types.includes('Files'))
      // 如果拖入的是文件，把 dragging 设为 true。
      setDragging(true)
  }

  const handleDragOver = (e: DragEvent) => {
    // 拖拽悬停在容器上时触发
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDragLeave = (e: DragEvent) => {
    // 拖拽元素离开容器时触发
    e.preventDefault()
    e.stopPropagation()
    if (e.relatedTarget === null || !containerRef.current?.contains(e.relatedTarget as Node))
      setDragging(false)
  }

  const handleDrop = (e: DragEvent) => {
    // 当文件放下时触发
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)

    if (!e.dataTransfer)
      return

    const files = Array.from(e.dataTransfer.files)
    if (files.length === 0)
      return

    const file = files[0]
    if (file.name.toLowerCase().endsWith('.yaml') || file.name.toLowerCase().endsWith('.yml'))
      onDSLFileDropped(file)
  }

  useEffect(() => {
    if (!enabled)
      return

    const current = containerRef.current
    if (current) {
      current.addEventListener('dragenter', handleDragEnter)
      current.addEventListener('dragover', handleDragOver)
      current.addEventListener('dragleave', handleDragLeave)
      current.addEventListener('drop', handleDrop)
    }
    return () => {
      if (current) {
        current.removeEventListener('dragenter', handleDragEnter)
        current.removeEventListener('dragover', handleDragOver)
        current.removeEventListener('dragleave', handleDragLeave)
        current.removeEventListener('drop', handleDrop)
      }
    }
  }, [containerRef, enabled])

  return {
    dragging: enabled ? dragging : false,
  }
}
