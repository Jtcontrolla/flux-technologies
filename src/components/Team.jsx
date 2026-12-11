import React, { useMemo, useRef } from "react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Team1 from "../assets/optimized/team/David1.webp";
import Team2 from "../assets/optimized/team/Daisy1.webp";
import Team3 from "../assets/optimized/team/Ella1.webp";
import Team4 from "../assets/optimized/team/John1.webp";
import Team5 from "../assets/optimized/team/Melody1.webp";
import Team6 from "../assets/optimized/team/Amarachi1.webp";
import Team7 from "../assets/optimized/team/Aminat1.webp";
import Team8 from "../assets/optimized/team/CEO.webp";
import Team9 from "../assets/optimized/team/DavidClev.webp";
import Team10 from "../assets/optimized/team/Dominic1.webp";
import Team11 from "../assets/optimized/team/Ifeanyi.webp";
import { useScrollReveals } from "../lib/gsap";

// A profile link must point at a profile. The data currently holds bare
// homepages ("https://www.linkedin.com/") as placeholders; those are not
// rendered, so no card claims to link to a person's profile when it doesn't.
// Replace them with real profile URLs and the icons appear automatically.
function isProfileUrl(href) {
  try {
    return new URL(href).pathname.replace(/\/+$/, '') !== '';
  } catch {
    return false;
  }
}

function SocialIcon({ href, label, children }) {
  if (!href || !isProfileUrl(href)) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid place-items-center w-9 h-9 border border-[var(--line-2)] text-[var(--fg-2)] hover:bg-[var(--brand)] hover:border-[var(--brand)] hover:text-white transition-colors duration-300"
    >
      {children}
    </a>
  );
}

export default function Team() {
  const ref = useRef(null);
  useScrollReveals(ref);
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
    <section id="team" ref={ref} aria-labelledby="flux-team-title" className="section bg-[var(--bg-2)] border-y border-[var(--line)] scroll-mt-[var(--nav-h)]">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-7">
            <p className="t-meta">OUR TEAM</p>
            <h2 id="flux-team-title" data-split className="t-h2 mt-5">Meet the Team Behind Flux</h2>
          </div>
          <p data-reveal className="lg:col-span-5 t-body">
            A multidisciplinary team of designers, developers, strategists, educators, and innovators building impactful digital experiences and empowering the next generation of tech talent.
          </p>
        </div>

        <ul data-reveal-group className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-14 list-none m-0 p-0">
          {team.map((member, index) => (
            <li key={member.id} className={`group ${index % 4 === 1 ? 'xl:translate-y-12' : ''} ${index % 4 === 3 ? 'xl:translate-y-12' : ''}`}>
              <article>
                <div className="media-frame aspect-[4/5] slant-img">
                  <img
                    src={member.image}
                    alt={`${member.name} profile`}
                    loading="lazy"
                    decoding="async"
                    width="760"
                    height="950"
                    className="grayscale-[35%] transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:grayscale-0 group-hover:scale-[1.06]"
                  />
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-0 h-1.5 bg-[var(--brand)] origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" />
                </div>
                <div className="mt-5">
                  <h3 className="text-[1.15rem] font-[700] text-[var(--fg)] m-0" style={{ fontVariationSettings: "'wdth' 108" }}>{member.name}</h3>
                  <p className="t-sm t-brand font-[600] mt-1">{member.role}</p>
                  <p className="t-sm mt-3">{member.bio}</p>
                  <div className="mt-5 flex items-center gap-2">
                    <SocialIcon href={member.social.linkedin} label={`${member.name} on LinkedIn`}>
                      <FaLinkedinIn className="w-3.5 h-3.5" />
                    </SocialIcon>
                    <SocialIcon href={member.social.x} label={`${member.name} on X (Twitter)`}>
                      <FaXTwitter className="w-3.5 h-3.5" />
                    </SocialIcon>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
