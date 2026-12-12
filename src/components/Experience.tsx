import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Terminal } from 'lucide-react';
import { education, milestones, type Certificate, type Milestone } from '../data/profile';
import { fadeUp, stagger, viewport } from '../lib/animations';
import CertificateGallery from './CertificateGallery';
import SectionHeading from './SectionHeading';

type Item = {
  icon: typeof GraduationCap;
  kicker: string;
  title: string;
  text: string;
  certificates?: Certificate[];
};

const iconForKind: Record<NonNullable<Milestone['kind']>, { icon: typeof GraduationCap; kicker: string }> = {
  internship: { icon: Briefcase, kicker: 'Internship' },
  project: { icon: Terminal, kicker: 'Project milestone' },
  certification: { icon: Award, kicker: 'Certification' },
};

const items: Item[] = [
  {
    icon: GraduationCap,
    kicker: 'Education',
    title: education.degree,
    text: `${education.institution}. ${education.summary}`,
  },
  ...milestones.map((m) => {
    const meta = m.kind ? iconForKind[m.kind] : { icon: Terminal, kicker: 'Project milestone' };
    return {
      icon: meta.icon,
      kicker: meta.kicker,
      title: m.title,
      text: m.text,
      certificates: m.certificates,
    };
  }),
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="04 / Journey"
        title="Education and the projects that shaped me."
        description="A timeline of my learning, certifications and the products I have built along the way."
      />

      <motion.ol
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative ml-4 border-l border-white/10 pl-8 sm:ml-5 sm:pl-10"
      >
        <motion.span
          aria-hidden
          className="absolute -left-px top-0 w-px origin-top bg-gradient-to-b from-neon via-neon/50 to-transparent"
          style={{ height: '100%' }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewport}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.li key={`${item.kicker}-${i}`} variants={fadeUp} className="group relative pb-10 last:pb-0">
              <span className="absolute -left-[calc(2rem+18px)] top-1 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-charcoal-900 text-neon ring-4 ring-charcoal-950 transition-colors duration-300 group-hover:border-neon/50 sm:-left-[calc(2.5rem+18px)]">
                <Icon size={16} strokeWidth={1.75} aria-hidden />
              </span>
              <div className="glass p-5 transition-colors duration-300 group-hover:border-neon/40 sm:p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon">{item.kicker}</span>
                <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                {item.certificates && item.certificates.length > 0 && (
                  <CertificateGallery certificates={item.certificates} />
                )}
              </div>
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
}
