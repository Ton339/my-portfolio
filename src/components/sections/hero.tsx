"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const links = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/Ton339",
    external: true,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sithachad-krachaisri-654574411/",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:sithachad.krachaisri@gmail.com",
    external: false,
  },
  { icon: Phone, label: "Phone", href: "tel:0806101617", external: false },
];

// Two-sided layout from 768px up; stacked below that
const display =
  "font-display uppercase leading-[0.9] tracking-tight text-5xl sm:text-7xl md:text-[4rem] min-[900px]:text-[5rem] lg:text-[6.5rem] xl:text-[9rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]";

export function HeroSection() {
  return (
    <section id="hero">
      {/* Full-screen field with the original background decoration */}
      <div className="relative overflow-hidden md:h-screen md:min-h-[680px] md:max-h-[860px] lg:max-h-none">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-blue/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-violet/20 rounded-full blur-[128px]" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-6 pt-28 sm:px-10 md:block md:px-6 md:pt-0 lg:px-12">
          {/* Role, left, behind the portrait */}
          <p
            className={`${display} relative z-20 order-1 md:absolute md:top-32 md:left-6 md:z-20 lg:left-12`}
          >
            Business
            <br />
            <span className="gradient-text">Analyst</span>
          </p>

          {/* Portrait, center, runs off the bottom edge */}
          <Image
            src="/portrait.webp"
            alt="Portrait of Sithachad Krachaisri"
            width={1000}
            height={1414}
            priority
            className="relative z-10 order-2 mx-auto -mt-10 h-auto w-72 max-w-full self-center [mask-image:linear-gradient(to_bottom,#000_85%,transparent)] sm:w-80 md:absolute md:bottom-0 md:left-1/2 md:z-10 md:mt-0 md:h-[68%] min-[900px]:h-[74%] md:w-auto md:-translate-x-1/2 md:[mask-image:none] xl:h-[80%]"
          />

          {/* Role, right, behind the portrait */}
          <p
            className={`${display} relative z-20 order-3 -mt-28 text-right sm:-mt-36 md:mt-0 md:absolute md:right-6 md:bottom-12 md:z-20 md:text-right lg:right-12`}
          >
            Full
            <br />
            Stack
            <br />
            <span className="gradient-text">Developer</span>
          </p>

          {/* Intro, bottom left */}
          <div className="order-4 mt-10 max-w-[19rem] md:mt-0 md:absolute md:bottom-16 md:left-6 md:z-20 md:max-w-[11rem] lg:left-12 lg:max-w-[14rem] xl:max-w-[19rem]">
            <p className="font-mono text-sm text-muted-foreground">Hi, I&apos;m</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              <span className="gradient-text">Sithachad Krachaisri</span>
            </h1>
            <p className="mb-4 text-base text-muted-foreground">
              <span lang="th">สิษฐเชษฐ์ กระจายศรี</span>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-xs xl:text-sm">
              Versatile Full-Stack Developer and Business Analyst experienced in
              end-to-end web development, database optimization, and UX/UI
              design. Strong capabilities in requirement gathering and SRS
              documentation with a fast-learning and collaborative mindset.
            </p>
          </div>

          {/* Links, top right */}
          <div className="order-5 mt-8 pb-12 md:absolute md:top-32 md:right-6 md:z-20 md:p-0 lg:right-12">
            <p className="mb-3 font-mono text-sm text-muted-foreground md:text-right">
              Find me
            </p>
            <ul className="flex gap-3 md:justify-end">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    className="glass flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-accent-blue"
                  >
                    <link.icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
