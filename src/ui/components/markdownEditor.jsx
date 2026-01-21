import { Streamdown } from "streamdown";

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
