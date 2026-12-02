import Section from '../ui/Section'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Proyek"
      title="Karya pilihan"
      subtitle="Beberapa proyek yang mewakili kemampuan teknis saya."
    >
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} index={i} {...p} />
        ))}
      </div>
    </Section>
  )
}