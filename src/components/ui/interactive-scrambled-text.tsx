'use client';

import {
  useEffect,
  useRef,
  FC,
  ReactNode,
  CSSProperties,
} from 'react';

// We'll create a fallback version since GSAP premium plugins might not be available
interface InteractiveScrambledTextProps {
  /** The radius of the scramble effect around the pointer. */
  radius?: number;
  /** The duration of the scramble animation. */
  duration?: number;
  /** The speed of the character scrambling. */
  speed?: number;
  /** The characters to use for the scramble effect. */
  scrambleChars?: string;
  /** Additional CSS classes to apply to the container. */
  className?: string;
  /** Inline CSS styles to apply to the container. */
  style?: CSSProperties;
  /** The text content to be animated. */
  children: ReactNode;
}

const InteractiveScrambledText: FC<InteractiveScrambledTextProps> = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  className = '',
  style = {},
  children,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current || !children) return;

    const container = rootRef.current;
    const paragraph = container.querySelector('p');
    if (!paragraph) return;

    // Get the original text content
    const text = typeof children === 'string' ? children : paragraph.textContent || '';
    
    // Clear the paragraph but keep its styling
    paragraph.innerHTML = '';
    paragraph.style.whiteSpace = 'pre-line';
    paragraph.style.margin = '0';
    
    const charSpans: HTMLSpanElement[] = [];
    
    // Process each character while preserving spaces and line breaks
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const span = document.createElement('span');
      
      if (char === '\n') {
        // For line breaks, create a <br> element instead
        const br = document.createElement('br');
        paragraph.appendChild(br);
        continue;
      } else if (char === ' ') {
        // For spaces, use non-breaking space to preserve spacing
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      
      span.className = 'inline-block';
      span.dataset.original = char;
      paragraph.appendChild(span);
      charSpans.push(span);
    }

    const scrambleChar = (span: HTMLSpanElement) => {
      const original = span.dataset.original || '';
      if (original === ' ' || original === '\n') return;
      
      const randomChar = scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
      span.textContent = randomChar;
      
      // Restore original character after duration
      setTimeout(() => {
        if (original === ' ') {
          span.innerHTML = '&nbsp;';
        } else {
          span.textContent = original;
        }
      }, duration * 1000);
    };

    const handlePointerMove = (e: PointerEvent) => {
      charSpans.forEach((span) => {
        const rect = span.getBoundingClientRect();
        const charCenterX = rect.left + rect.width / 2;
        const charCenterY = rect.top + rect.height / 2;
        const distance = Math.hypot(e.clientX - charCenterX, e.clientY - charCenterY);

        if (distance < radius) {
          scrambleChar(span);
        }
      });
    };

    container.addEventListener('pointermove', handlePointerMove);

    // Cleanup function
    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
    };
  }, [radius, duration, speed, scrambleChars, children]);

  return (
    <div
      ref={rootRef}
      className={`font-mono transition-colors duration-300 ${className}`}
      style={{ whiteSpace: 'pre-line', ...style }}
    >
      <p style={{ whiteSpace: 'pre-line', margin: 0 }}>{children}</p>
    </div>
  );
};

export default InteractiveScrambledText;
