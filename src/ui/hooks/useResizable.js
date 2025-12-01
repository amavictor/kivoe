import { useState, useCallback } from 'react';

export const useResizable = (initialSize = { width: 600, height: 400 }) => {
  const [size, setSize] = useState(initialSize);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState(null);

  const handleResizeStart = useCallback((e, direction) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
  }, []);

  const handleResizeMove = useCallback((e) => {
    if (!isResizing || !resizeDirection) return;

    const rect = e.currentTarget?.getBoundingClientRect?.();
    if (!rect) return;

    setSize(prevSize => {
      let newWidth = prevSize.width;
      let newHeight = prevSize.height;

      if (resizeDirection.includes('right')) {
        newWidth = Math.max(300, e.clientX - rect.left);
      }
      if (resizeDirection.includes('left')) {
        newWidth = Math.max(300, rect.right - e.clientX);
      }
      if (resizeDirection.includes('bottom')) {
        newHeight = Math.max(200, e.clientY - rect.top);
      }
      if (resizeDirection.includes('top')) {
        newHeight = Math.max(200, rect.bottom - e.clientY);
      }

      return { width: newWidth, height: newHeight };
    });
  }, [isResizing, resizeDirection]);

  const handleResizeEnd = useCallback(() => {
    setIsResizing(false);
    setResizeDirection(null);
  }, []);

  return {
    size,
    isResizing,
    handleResizeStart,
    handleResizeMove,
    handleResizeEnd,
  };
};
