/** 
 * Highly inspired by Mikhail Bespalov's codepen
 * https://codepen.io/Mikhail-Bespalov/pen/yLmpxOG
*/

import { useRef, type PropsWithChildren } from 'react';
import {
  motion as m,
  useAnimate,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';

const DURATION_SECONDS = 2.0;
const MAX_DISPLACEMENT = 800;
const OPACITY_CHANGE_START = 0.2;
const transition = {
  duration: DURATION_SECONDS,
  ease: (time: number) => 1 - Math.pow(1 - time, 2), // More aggressive easing
};

export function ThanosSnapEffect({ children, onClick }: PropsWithChildren<{ onClick?: () => void }>) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const displacementMapRef = useRef<SVGFEDisplacementMapElement>(null);
  const dissolveTargetRef = useRef<HTMLDivElement>(null);
  const displacement = useMotionValue(0);

  useMotionValueEvent(displacement, "change", (latest: number) => {
    displacementMapRef.current?.setAttribute('scale', latest.toString());
  });

  const handleClick = async () => {
    if (scope.current.dataset.isAnimating === 'true') return;
    scope.current.dataset.isAnimating = 'true';

    // Call the external onClick first
    if (onClick) {
      onClick();
    }

    await Promise.all([
      animate(
        dissolveTargetRef.current!,
        { scale: 1.5, opacity: [1, 1, 0] },
        { ...transition, times: [0, OPACITY_CHANGE_START, 1] }
      ),
      animate(displacement, MAX_DISPLACEMENT, transition)
    ]);

    setTimeout(() => {
      animate(dissolveTargetRef.current!, { scale: 1, opacity: 1 }, { duration: 0 });
      displacement.set(0);
      scope.current.dataset.isAnimating = 'false';
    }, 2000);
  };

  return (
    <div ref={scope}>
      <m.div
        ref={dissolveTargetRef}
        onClick={handleClick}
        className="cursor-pointer filter-[url(#dissolve-filter)]"
      >
        {children}
      </m.div>

      <svg width="0" height="0" className="absolute -z-1">
        <defs>
          <filter
            id="dissolve-filter"
            x="-500%"
            y="-500%"
            width="1000%"
            height="1000%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.05"
              numOctaves="4"
              result="bigNoise"
            />
            <feComponentTransfer
              in="bigNoise"
              result="bigNoiseAdjusted"
            >
              <feFuncR type="linear" slope="2" intercept="0" />
              <feFuncG type="linear" slope="6" intercept="-1.5" />
            </feComponentTransfer>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.3"
              numOctaves="4"
              result="fineNoise"
            />
            <feMerge result="combinedNoise">
              <feMergeNode in="bigNoiseAdjusted" />
              <feMergeNode in="fineNoise" />
            </feMerge>
            <feDisplacementMap
              ref={displacementMapRef}
              in="SourceGraphic"
              in2="combinedNoise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
