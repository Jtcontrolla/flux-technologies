import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";





const IMG_BASE_PATH = "/assets/team";

function getTeamMetaFromFilename(filename) {
  const base = filename.replace(/\.(png|jpe?g|webp|svg)$/i, "");
  const normalized = base.toLowerCase();

  const fallback = {
    name: base,
    role: "Team Member",
    bio: "Engineering-inspired thinkers building impactful digital experiences.",
  };

  const map = {
     Timothy: {
      name: "Founder & CEO",
      role: "Vision & Leadership",
      bio: "Leads Flux Creative Technologies with a technical, outcome-driven approach.",
    },
    emmanuella: {
      role: "Head of Marketing",
      bio: "Translates ideas into actionable roadmaps and supports the next generation of talent.",
    },
    daisy: {
      role: "Admin | Head of HR",
      bio: "Builds fast, accessible UI with an engineering mindset and clean code standards.",
    },
    amara: {
      role: "Intern Cordinator",
      bio: "Designs interfaces that balance clarity, accessibility, and brand presence.",
    },
    david: {
      role: "Design Lead",
      bio: "Develops scalable systems for modern platforms and reliable digital experiences.",
    },
    john: {
      role: "Full-Stack Engineer | Mobile Developer",
      bio: "Ships production-ready features end-to-end, from architecture to deployment.",
    },
    Dominic: {
      role: "Mobile App Developer",
      bio: "Ships production-ready features end-to-end, from architecture to deployment.",
    },
    Fejiro: {
      role: "Full-Stack Web Developer | Hardware Engineer",
      bio: "Builds fast, accessible UI with an engineering mindset and clean code standards.",
    },
  };

  const match = map[normalized];
  if (!match) return fallback;
  return { ...fallback, ...match };
}

function SocialIcon({ href, label, children }) {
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
    // Dynamically include ALL images from /assets/team.
    // Vite resolves these at build-time.
    const modules = import.meta.glob("../assets/team/*.{png,jpg,jpeg,webp,svg}", {

      eager: true,
      import: "default",
    });

    return Object.keys(modules)
      .sort((a, b) => a.localeCompare(b))
      .map((key) => {
        const filename = key.split("/assets/team/")[1] ?? key;
        const meta = getTeamMetaFromFilename(filename);
        const src = modules[key];

        return {
          name: meta.name,
          role: meta.role,
          bio: meta.bio,
          image: {
            src,
            alt: `${meta.name} profile`,
          },
          social: {
            linkedin: "https://www.linkedin.com/",
            twitter: "https://twitter.com/",
          },
        };
      });
  }, []);


  return (
    <section
      aria-labelledby="flux-team-title"
      className="relative overflow-hidden bg-[#050505]"
    >
      {/* Background decorations */}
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
            A multidisciplinary team of designers, developers, strategists, educators, and innovators building
            impactful digital experiences and empowering the next generation of tech talent.
          </p>
        </motion.div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
                className="group relative"
              >
                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(79,140,255,0.55) 0%, rgba(123,97,255,0.35) 50%, rgba(255,79,216,0.45) 100%)",
                  }}
                />

                <div className="relative h-full rounded-2xl border border-white/8 bg-white/3 p-5 backdrop-blur transition duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12051F]/40">
                    <div className="relative">
                      <img
                        src={member.image.src}
                        alt={member.image.alt}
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
                      <SocialIcon href={member.social.twitter} label={`${member.name} on X (Twitter)`}>
                        <span aria-hidden="true" className="text-white/80 group-hover:text-transparent">x</span>
                      </SocialIcon>

                    </div>
                  </div>
                </div>

                {/* Preload hint: keeps Vite happy if assets are moved */}
                <link rel="preconnect" href={IMG_BASE_PATH} />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

