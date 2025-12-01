import { Streamdown } from "streamdown";


/**
 * MarkdownEditor Component
 *
 * High-performance markdown renderer optimized for AI streaming responses.
 * Built with Streamdown for 8x faster rendering compared to react-markdown.
 *
 * Features:
 * - Auto-completes incomplete formatting during streaming
 * - Syntax highlighting with Shiki
 * - Support for code blocks, tables, math, and ASCII diagrams
 * - Memoized rendering for optimal performance
 */
export const MarkdownEditor = ({
  className = '',
  status = 'idle'
}) => {
  return (
    <div className={`markdown-editor ${className}`}>
      <Streamdown
        isAnimating={status === 'streaming'}
      >
        
      </Streamdown>
    </div>
  );
};
