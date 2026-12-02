"use client";

import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";
import { SpotlightCard } from "@/components/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { Layers, Code2, MonitorSmartphone, Server, Database, Terminal, Palette } from "lucide-react";

const skillCategories = [
  {
    id: "languages",
    label: "Languages",
    icon: Code2,
    skills: [
      { name: "JavaScript", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
      { name: "TypeScript", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
      { name: "Java", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
      { name: "PHP", color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
      { name: "SQL", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
      { name: "HTML", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
      { name: "CSS", color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: MonitorSmartphone,
    skills: [
      { name: "Next.js", color: "bg-foreground/10 text-foreground" },
      { name: "Tailwind CSS", color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
      { name: "DaisyUI", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
      { name: "shadcn/ui", color: "bg-foreground/10 text-foreground" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    skills: [
      { name: "NestJS", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
      { name: "Laravel", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
    ],
  },
  {
    id: "database",
    label: "Database & ORM",
    icon: Database,
    skills: [
      { name: "PostgreSQL", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
      { name: "MySQL", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
      { name: "Prisma", color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
      { name: "TypeORM", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
    ],
  },
  {
    id: "devops",
    label: "DevOps & API",
    icon: Terminal,
    skills: [
      { name: "Docker", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
      { name: "Postman", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
      { name: "Git", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
      { name: "GitHub", color: "bg-foreground/10 text-foreground" },
    ],
  },
  {
    id: "design",
    label: "Design",
    icon: Palette,
    skills: [
      { name: "Figma", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
      { name: "Adobe Photoshop", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
      { name: "Adobe Premiere Pro", color: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
      { name: "Photography", color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
      { name: "Videography", color: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          icon={Layers}
          title="Tech Stack"
          description="Tools I use across development, data and design"
        />

        <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <StaggerItem key={cat.id} className="h-full">
              <SpotlightCard className="h-full py-0">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue shrink-0">
                      <cat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{cat.label}</h3>
                      <p className="text-xs text-muted-foreground">
                        {cat.skills.length} technologies
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="secondary"
                        className={`${skill.color} px-3 py-1.5 text-sm font-medium border-0`}
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
