import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { CityData } from '@/src/data/cities';
import { MotionCard3D } from './MotionCard3D';

interface ServiceAreaCardProps {
  city: CityData;
}

export function ServiceAreaCard({ city }: ServiceAreaCardProps) {
  return (
    <MotionCard3D className="flex">
      <article className="w-full bg-white border border-[#DCE4EE] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#365E84]/55 transition-colors">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#546375] mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#365E84]" aria-hidden="true" />
            <span>Oregon · Within 35-Mile Radius</span>
          </div>
          <h3 className="text-lg font-bold text-[#162235]">
            <Link to={city.path} className="hover:text-[#365E84] transition-colors">
              {city.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#546375]">{city.hubTagline}</p>
        </div>
        <div className="pt-3 border-t border-[#DCE4EE]">
          <Link
            to={city.path}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162235] hover:text-[#365E84] transition-colors whitespace-nowrap"
          >
            <span>Drywall Services in {city.name}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </MotionCard3D>
  );
}
