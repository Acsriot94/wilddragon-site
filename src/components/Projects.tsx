import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function Projects() {
  return (
    <section id="projects" aria-label="Selected projects" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
                Projects
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-primary leading-tight">
                Selected work.
              </h2>
            </div>
            <p className="text-muted mt-4 md:mt-0 max-w-md">
              Broadcast facility design and systems integration for enterprise,
              sports, aerospace, and financial services clients.
            </p>
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 80}>
              <Link
                href={`/projects/${project.slug}`}
                className={`group relative block bg-white rounded-lg overflow-hidden border border-neutral-200 hover:border-accent/30 hover:shadow-lg transition-all duration-300 ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >
                {/* Thumbnail image */}
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? "h-64 md:h-80" : "h-48 md:h-56"
                  }`}
                >
                  <Image
                    src={project.thumbnail}
                    alt={`${project.client} — ${project.category} broadcast facility`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes={index === 0 ? "100vw" : "50vw"}
                  />
                  {/* Dark overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs tracking-wider uppercase text-accent">
                      {project.category}
                    </span>
                    <span className="text-neutral-300">|</span>
                    <span className="font-mono text-xs text-muted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors">
                    {project.client}
                  </h3>

                  <p className="text-muted leading-relaxed mb-4 line-clamp-2">
                    {project.summary}
                  </p>

                  <div className="flex items-center text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    View Case Study
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
