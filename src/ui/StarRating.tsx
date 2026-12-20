import { Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type StarRatingSize = 'sm' | 'md' | 'lg';

export interface StarRatingProps {
  rating: number;
  max?: number;
  size?: StarRatingSize;
  animate?: boolean;
  onChange?: (nextRating: number) => void;
  className?: string;
}

const ICON_SIZES: Record<StarRatingSize, string> = {
  sm: 'h-5 w-5',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
};

export function StarRating({
  rating,
  max = 3,
  size = 'md',
  animate = false,
  onChange,
  className,
}: StarRatingProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeRating = Math.max(0, Math.min(max, Math.round(rating)));

  return (
    <div
      role="img"
      aria-label={COPY.ui.starAria(safeRating, max)}
      className={cn('inline-flex items-center gap-1.5', className)}
    >
      {Array.from({ length: max }, (_, idx) => {
        const starIndex = idx + 1;
        const filled = starIndex <= safeRating;
        const shouldPop = animate && filled && !prefersReducedMotion;

        const starSvg = (
          <Star
            className={cn(
              ICON_SIZES[size],
              filled
                ? 'fill-accent text-accent'
                : 'fill-transparent text-line',
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
        );

        const content = shouldPop ? (
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: idx * 0.14,
              type: 'spring',
              stiffness: 380,
              damping: 18,
            }}
            className="inline-flex"
          >
            {starSvg}
          </motion.span>
        ) : (
          <span className="inline-flex">{starSvg}</span>
        );

        if (onChange) {
          return (
            <button
              key={starIndex}
              type="button"
              onClick={() => onChange(starIndex)}
              aria-label={COPY.ui.starAria(starIndex, max)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-button transition-transform hover:scale-110 active:scale-95"
            >
              {content}
            </button>
          );
        }

        return <span key={starIndex}>{content}</span>;
      })}
    </div>
  );
}
