import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Terminal } from 'lucide-react';
import { journey, type JourneyItem } from '../data/profile';
import { fadeUp, stagger, viewport } from '../lib/animations';
import CertificateGallery from './CertificateGallery';
import SectionHeading from './SectionHeading';

const iconMap: Record<NonNullable<JourneyItem['kind']>, typeof GraduationCap> = {
  education: GraduationCap,
  internship: Briefcase,
  project: Terminal,
  certification: Award,
};

export default function Journey() {
  return (
    <section id="journey" className="section">
      <SectionHeading eyebrow="04 / Journey" title="The Journey" align="center" />

      <div className="relative mx-auto max-w-4xl">
        {/* Vertical centre line (desktop) / left line (mobile) */}
        <motion.span
          aria-hidden
          className="absolute left-[18px] top-0 h-full w-px origin-top bg-gradient-to-b from-neon via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.ol
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="flex flex-col gap-12"
        >
          {journey.map((item, i) => {
            const isLeft = i % 2 === 0;
            const Icon = item.kind ? iconMap[item.kind] : Terminal;
            return (
              <motion.li
                key={`${item.year}-${item.title}`}
                variants={fadeUp}
                className={`group relative grid pl-14 md:w-1/2 md:pl-0 ${
                  isLeft ? 'md:mr-auto md:pr-12 md:text-right' : 'md:ml-auto md:pl-12 md:text-left'
                }`}
              >
                {/* Crisp icon node on the timeline */}
                <span
                  aria-hidden
                  className={`absolute left-0 top-0.5 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-charcoal-900 text-neon ring-4 ring-charcoal-950 transition-colors duration-300 group-hover:border-neon/50 ${
                    isLeft ? 'md:-right-[18px] md:left-auto' : 'md:-left-[18px]'
                  }`}
                >
                  <Icon size={16} strokeWidth={1.75} />
                </span>

                <div className="glass p-5 text-left transition-colors duration-300 group-hover:border-neon/40">
                  <span className="font-mono text-xs font-semibold tracking-widest text-neon">
                    {item.year}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                  {item.certificates && item.certificates.length > 0 && (
                    <CertificateGallery certificates={item.certificates} />
                  )}
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
