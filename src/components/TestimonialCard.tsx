import { VerifiedReview } from '@/src/data/testimonials';
import { MotionCard3D } from './MotionCard3D';

interface TestimonialCardProps {
  review: VerifiedReview;
}

export function TestimonialCard({ review }: TestimonialCardProps) {
  return (
    <MotionCard3D className="flex">
      <article className="w-full bg-white border border-[#DCE4EE] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#365E84]/50 transition-colors">
        <blockquote className="text-[15px] leading-relaxed text-[#162235]">
          “{review.quote}”
        </blockquote>
        <footer className="pt-3 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-2 text-xs text-[#546375]">
          <div className="font-semibold text-[#162235]">
            {review.author}
            <span className="font-normal text-[#546375]"> · {review.serviceType}</span>
          </div>
          <div className="font-mono-spec text-[11px]">
            {review.projectCost && <span>{review.projectCost} · </span>}
            <span>{review.source}, {review.date}</span>
          </div>
        </footer>
      </article>
    </MotionCard3D>
  );
}
