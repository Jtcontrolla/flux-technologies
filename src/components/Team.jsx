import React, { useMemo } from "react";

import { motion } from "framer-motion";
import Team1 from "../assets/team/David1.png";
import Team2 from "../assets/team/Daisy1.png";
import Team3 from "../assets/team/Ella1.png";
import Team4 from "../assets/team/John1.png";
import Team5 from "../assets/team/Melody1.png";
import Team6 from "../assets/team/Amarachi1.png";
import Team7 from "../assets/team/Aminat1.png";
import Team8 from "../assets/team/CEO.jpg";
import Team9 from "../assets/team/DavidClev.png";
import Team10 from "../assets/team/Dominic1.png";
import Team11 from "../assets/team/Ifeanyi.png";



function SocialIcon({ href, label, children }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/0 backdrop-blur transition duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF]/70"
    >
      <span className="text-white/80 transition duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-[linear-gradient(135deg,#4F8CFF_0%,#7B61FF_50%,#FF4FD8_100%)]">
        {children}
      </span>
    </a>
  );
}

export default function Team() {
  const team = useMemo(() => {
    // Explicit mapping (simple + predictable). No filename parsing.
    // NOTE: you only have 6 images right now, but you want 12 logical members.
    // So we duplicate images with different labels/roles.
    const base = [
      {
        id: "founder-0",
        image: Team8,
        name: "Timothy",
        role: "Founder & CEO",
        bio: "Driving innovation, strategy, and execution to transform ambitious ideas into impactful digital products.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "marketing-0",
        image: Team3,
        name: "Emmanuela Jaja",
        role: "Head of Marketing",
        bio: "Leading brand growth, audience engagement, and strategic marketing initiatives across the Flux ecosystem.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "hr-0",
        image: Team2,
        name: "Daisy Omoruyi",
        role: "Admin & Head of HR",
        bio: "Building an efficient, people-first culture while ensuring smooth team operations and organizational excellence.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "design-0",
        image: Team1,
        name: "David Effiong",
        role: "Head of Design",
        bio: "Crafting exceptional digital experiences, visual identities, and creative systems that bring ideas to life.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "intern-0",
        image: Team6,
        name: "Amarachi Igweonu",
        role: "Intern Coordinator & Marketing Lead",
        bio: "Supporting talent development while helping drive campaigns that connect, engage, and inspire.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "fullstack-0",
        image: Team4,
        name: "Ahiakwo John",
        role: "Full Stack Engineer & Mobile Developer",
        bio: "Building scalable web and mobile solutions with a focus on performance, reliability, and user experience.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
    ];

    // Duplicate with different labels/roles so the UI shows 12 members.
    const extra = [
      {
        id: "ai-1",
        image: Team11,
        name: "Ifeanyi Nneji",
        role: "AI, Machine Learning & Backend Engineer",
        bio: "Developing intelligent systems and robust backend architectures that power next-generation products.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "mobile-1",
        image: Team10,
        name: "Divine Dominic",
        role: "Mobile App Developer",
        bio: "Creating seamless, user-focused mobile experiences that combine functionality with modern design.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "software-1",
        image: Team7,
        name: "Abidemi Aminat",
        role: "Software Developer",
        bio: "Developing reliable software solutions that combine clean code, functionality, and scalability.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "product-1",
        image: Team5,
        name: "Agbaje Omobobola",
        role: "Product Manager & Community Lead",
        bio: "Bridging product strategy and community growth to create meaningful experiences and lasting impact.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
      {
        id: "legal-1",
        image: Team9,
        name: "David Clev",
        role: "Legal & Compliance Manager",
        bio: "Ensuring operational integrity, regulatory compliance, and legal excellence across the organization.",
        social: {
          linkedin: "https://www.linkedin.com/",
          x: "https://x.com/",
        },
      },
    ];

    return [...base, ...extra];
  }, []);

  return (
    <section aria-labelledby="flux-team-title" className="relative overflow-hidden bg-[#050505]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-180px] top-[90px] h-[260px] w-[260px] rounded-full bg-gradient-to-br from-[#4F8CFF] via-[#7B61FF] to-[#FF4FD8] opacity-15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-220px] top-[50px] h-[300px] w-[300px] rounded-full bg-gradient-to-br from-[#4F8CFF] via-[#7B61FF] to-[#FF4FD8] opacity-10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <p className="mx-auto w-fit rounded-full border border-white/10 bg-white/0 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-white/80 backdrop-blur">
            OUR TEAM
          </p>

          <h2
            id="flux-team-title"
            className="mt-6 font-barlow text-3xl font-700 tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Meet the Team Behind Flux
          </h2>

          <p className="mx-auto mt-5 max-w-3xl font-inter text-base font-400 leading-relaxed text-[#B8B8B8] sm:text-lg">
            A multidisciplinary team of designers, developers, strategists, educators, and innovators building impactful digital experiences and empowering the next generation of tech talent.
          </p>
        </motion.div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl border border-white/8 bg-white/3 p-5 backdrop-blur transition duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12051F]/40">
                    <div className="relative">
                      <img
                        src={member.image}
                        alt={`${member.name} profile`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full aspect-[1/1] object-cover transition duration-700 will-change-transform group-hover:scale-110"
                      />

                      {/* Gradient edge accent */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(79,140,255,0.18) 0%, rgba(123,97,255,0.12) 50%, rgba(255,79,216,0.16) 100%)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 text-left">
                    <h3 className="font-barlow text-lg font-700 text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-inter text-sm font-600 text-white/70">{member.role}</p>
                    <p className="mt-3 font-inter text-sm leading-relaxed text-[#B8B8B8]">
                      {member.bio}
                    </p>

                    <div className="mt-5 mr-13 flex items-center gap-3">
                      <div className="flex-1" />
                      <SocialIcon href={member.social.linkedin} label={`${member.name} on LinkedIn`}>
                        <span aria-hidden="true" className="text-white/80 group-hover:text-transparent">in</span>
                      </SocialIcon>
                      <SocialIcon href={member.social.x} label={`${member.name} on X (Twitter)`}>
                        <span aria-hidden="true" className="text-white/80 group-hover:text-transparent">x</span>
                      </SocialIcon>

                    </div>
                  </div>
                </div>


              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

