import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";

interface ProjectCardProps {
  title: string;
  category: string;
  location: string;
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
}

export default function ProjectCard({
  title,
  category,
  location,
  image,
  imageAlt,
  href,
  featured = false,
}: ProjectCardProps) {
  return (
    <article className="card group">
      <Link
        href={href}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        aria-label={`View project: ${title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-accent mb-3">
            <span>{category}</span>
            <span className="text-fg-subtle">·</span>
            <span className="text-fg-muted">{location}</span>
          </div>
          <h3 className="font-display font-semibold text-xl md:text-2xl tracking-tight text-fg mb-2 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-fg-muted group-hover:text-accent transition-colors">
            <span className="text-sm font-medium">View Project</span>
            <ArrowRight size={16} weight="bold" />
          </div>
        </div>
      </Link>
    </article>
  );
}
