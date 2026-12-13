import { useState } from 'react';
import type { ReactNode } from 'react';
import { Clock, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { BulletList } from '@/components/ui/BulletList';
import { PlaceholderText } from '@/components/ui/Placeholder';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { academy } from '@/content/academy';
import { courses } from '@/content/courses';
import type { BrandFront, TrainingCourse, TrainingModality } from '@/content/types';
import { FilterGroup } from './FilterGroup';

const ALL = 'Todas';
const FRONTS: BrandFront[] = ['Wolf', 'Flow', 'Flower'];
const MODALITIES: TrainingModality[] = ['Online', 'Presencial', 'In Company'];

interface CourseCatalogProps {
  onRequestCourse: (courseTitle: string) => void;
}

export function CourseCatalog({ onRequestCourse }: CourseCatalogProps) {
  const [front, setFront] = useState<BrandFront | typeof ALL>(ALL);
  const [modality, setModality] = useState<TrainingModality | typeof ALL>(ALL);

  const visibleCourses = courses.filter(
    (course) =>
      (front === ALL || course.front === front) &&
      (modality === ALL || course.modalities.includes(modality))
  );

  return (
    <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="catalogo-title">
      <div className="wf-container">
        <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="catalogo-title" className="text-[var(--text-heading)]">
              {academy.catalog.title}
            </h2>
            <p className="mt-2 text-[var(--text-secondary)]">{academy.catalog.subtitle}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <FilterGroup
              label="Filtrar por frente"
              options={[ALL, ...FRONTS]}
              allLabel="Todas as frentes"
              selected={front}
              onSelect={setFront}
              selectedStyles="bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
            />
            <FilterGroup
              label="Filtrar por modalidade"
              options={[ALL, ...MODALITIES]}
              allLabel="Todas modalidades"
              selected={modality}
              onSelect={setModality}
              selectedStyles="border border-[var(--border-subtle)] bg-[var(--btn-surface-bg)] text-[var(--btn-surface-text)]"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onRequest={() => onRequestCourse(course.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CourseCardProps {
  course: TrainingCourse;
  onRequest: () => void;
}

function CourseCard({ course, onRequest }: CourseCardProps) {
  return (
    <article className="wf-card flex flex-col justify-between p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--text-gold)]">
          <span className="uppercase">{course.frontLabel}</span>
          <span className="text-[var(--text-link)]">{course.modalities.join(' · ')}</span>
        </div>

        <h3 className="mt-3 font-display text-[22px] font-semibold text-[var(--text-heading)]">
          {course.title}
        </h3>

        <div className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
          <CourseDetail icon={Users} label="Público">
            {course.audience}
          </CourseDetail>
          <CourseDetail icon={Clock} label="Carga horária">
            <PlaceholderText text={course.workload} />
          </CourseDetail>
        </div>

        <BulletList
          items={course.topics}
          className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4"
        />
      </div>

      <div className="mt-6 pt-2">
        <button type="button" onClick={onRequest} className={buttonStyles()}>
          <span>Quero este treinamento</span>
          <ArrowIcon />
        </button>
      </div>
    </article>
  );
}

interface CourseDetailProps {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}

function CourseDetail({ icon: Icon, label, children }: CourseDetailProps) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-link)]" aria-hidden="true" />
      <span>
        <strong className="text-[var(--text-heading)]">{label}: </strong>
        {children}
      </span>
    </div>
  );
}
