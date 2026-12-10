import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { TECH_META } from '@/content/tech'
import type { Dictionary, ProjectId } from '@/content/types'
import { useI18n } from '@/features/i18n/i18n-context'
import { useTilt } from '@/hooks/useTilt'
import { cn } from '@/lib/cn'

/** All four demos are served by one container; each app lives under its own path. */
const DEMO_BASE_URL = 'https://lautaro-demos.onrender.com'

interface ProjectMeta {
  image: string
  githubUrl?: string
  demoUrl?: string
  stack: string[]
}

const PROJECT_META: Record<ProjectId, ProjectMeta> = {
  comanda: {
    image: '/projects/comanda-cover.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
  },
  eventflow: {
    image: '/projects/eventflow-cover.webp',
    githubUrl: 'https://github.com/Lauti04/DAW/tree/master/Projects/EventFlow',
    demoUrl: `${DEMO_BASE_URL}/eventflow/`,
    stack: ['PHP', 'MySQL', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  dulceEncanto: {
    image: '/projects/dulce-encanto-cover.webp',
    githubUrl:
      'https://github.com/Lauti04/DAW/tree/master/Projects/ProyectoPasteleria',
    demoUrl: `${DEMO_BASE_URL}/dulce-encanto/`,
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
  },
  happyPaws: {
    image: '/projects/happy-paws-cover.webp',
    githubUrl: 'https://github.com/Lauti04/DAW/tree/master/Projects/HappyPaws',
    demoUrl: `${DEMO_BASE_URL}/happy-paws/`,
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  malagaSupercars: {
    image: '/projects/malaga-supercars-cover.webp',
    githubUrl:
      'https://github.com/Lauti04/DAW/tree/master/Projects/Examen%203%C2%BA%20evaluaci%C3%B3n',
    demoUrl: `${DEMO_BASE_URL}/malaga-supercars/`,
    stack: ['HTML', 'CSS', 'PHP', 'MySQL'],
  },
}

type ProjectEntry = Dictionary['projects']['items'][number]

/** A small tech chip with the technology's own brand-colored icon. */
function TechChip({ name }: { name: string }) {
  const meta = TECH_META[name]
  const Icon = meta?.icon

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1.5 text-xs text-foreground">
      {Icon && <Icon size={14} style={{ color: meta.color }} aria-hidden="true" />}
      {name}
    </span>
  )
}

/** One project card: cover image, title, description, tech chips, live demo and code links. */
function ProjectCard({
  entry,
  viewCodeLabel,
  viewDemoLabel,
}: {
  entry: ProjectEntry
  viewCodeLabel: string
  viewDemoLabel: string
}) {
  const meta = PROJECT_META[entry.id]
  const { ref, isInteractive } = useTilt<HTMLElement>()

  return (
    <article
      ref={ref}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card',
        isInteractive &&
          '[transform:perspective(1000px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] [transition:translate_200ms_ease-out,transform_var(--tilt-duration,0s)_ease-out,border-color_200ms_ease-out,box-shadow_200ms_ease-out] hover:-translate-y-1 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/15',
      )}
    >
      <div className="aspect-[3/2] w-full overflow-hidden bg-muted">
        <img
          src={meta.image}
          alt={entry.title}
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
          className={cn(
            'h-full w-full object-cover transition-transform duration-300',
            isInteractive && 'group-hover:scale-[1.02]',
          )}
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {entry.title}
          </h3>
          {entry.status && (
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-foreground">
              {entry.status}
            </span>
          )}
        </div>
        <p className="flex-1 text-sm text-muted-foreground">
          {entry.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {meta.stack.map((item) => (
            <TechChip key={item} name={item} />
          ))}
        </div>
        {(meta.demoUrl || meta.githubUrl) && (
          <div className="mt-1 flex flex-wrap gap-2">
            {meta.demoUrl && (
              <Button
                href={meta.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="primary"
                aria-label={`${viewDemoLabel}: ${entry.title}`}
              >
                <IconExternalLink size={16} className="shrink-0" />
                {viewDemoLabel}
              </Button>
            )}
            {meta.githubUrl && (
              <Button
                href={meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="outline"
                aria-label={`${viewCodeLabel}: ${entry.title}`}
              >
                <IconBrandGithub size={16} className="shrink-0" />
                {viewCodeLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const { t } = useI18n()

  return (
    <Section id="projects" ariaLabelledby="projects-heading">
      <Container>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-0.5 w-2.5 rounded-full bg-accent" />
          <h2
            id="projects-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            {t.projects.heading}
          </h2>
        </div>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">
          {t.projects.subheading}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.projects.items.map((entry, index) => (
            <Reveal key={entry.id} delay={(index % 2) * 80}>
              <ProjectCard
                entry={entry}
                viewCodeLabel={t.projects.viewCode}
                viewDemoLabel={t.projects.viewDemo}
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-[70ch] text-sm text-muted-foreground">
          {t.projects.demoNote}
        </p>
      </Container>
    </Section>
  )
}
