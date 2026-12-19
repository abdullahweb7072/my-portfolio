"use client";

export default function CV() {
  const skillsCategories = [
    {
      label: "Frontend",
      skills: "React, Next.js, Tailwind CSS, Framer Motion, HTML5, CSS3",
    },
    {
      label: "Backend & Databases",
      skills: "Node.js, Express.js, PostgreSQL, Prisma ORM, REST APIs, Socket.IO",
    },
    {
      label: "Core & Tooling",
      skills: "JavaScript (ES6+), TypeScript, Git, GitHub, WebSockets, Playwright",
    },
  ];

  return (
    <div id="cv-content" className="bg-slate-100 py-8 font-sans text-gray-800">
      {/* ============================================================
          A4 PAGE CONTAINER
      ============================================================ */}
      <div
        className="
          mx-auto
          h-[1122px]
          w-[794px]
          overflow-hidden
          bg-white
          px-10
          py-8
          shadow-lg
          text-[11.5px]
          leading-[1.35]
        "
      >
        {/* ============================================================
            HEADER
        ============================================================ */}
        <header className="mb-4 border-b border-gray-300 pb-3">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                Abdullah Babar
              </h1>
              <p className="mt-0.5 text-sm font-bold text-blue-600">
                Full-Stack Developer | PERN Stack & Next.js Specialist
              </p>
            </div>

            <div className="text-right text-[11px] text-gray-600 space-y-0.5">
              <p>abdullah.web7072@gmail.com</p>
              <p>+92 309 7072082</p>
              <p>Multan, Pakistan</p>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] font-medium text-gray-600 border-t border-gray-100 pt-2">
            <span>
              <strong className="text-gray-800">GitHub:</strong> github.com/abdullahweb7072
            </span>
            <span>•</span>
            <span>
              <strong className="text-gray-800">Portfolio:</strong> abdullah-babar.vercel.app
            </span>
          </div>
        </header>

        {/* ============================================================
            PROFESSIONAL SUMMARY
        ============================================================ */}
        <section className="mb-4">
          <h2 className="mb-1.5 border-l-4 border-blue-600 pl-2 text-xs uppercase tracking-wider font-bold text-gray-900">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Performance-driven Full-Stack Developer specializing in high-throughput web applications using the PERN stack (PostgreSQL, Express.js, React, Node.js) and Next.js. Demonstrated experience in building real-time messaging systems, automated data extraction pipelines, and highly responsive user interfaces. Focused on scalable backend architecture, optimized database queries, and modern UI/UX design patterns.
          </p>
        </section>

        {/* ============================================================
            TECHNICAL SKILLS
        ============================================================ */}
        <section className="mb-4">
          <h2 className="mb-2 border-l-4 border-blue-600 pl-2 text-xs uppercase tracking-wider font-bold text-gray-900">
            Technical Skills
          </h2>

          <div className="space-y-1.5 bg-slate-50 p-2.5 rounded border border-slate-200/60">
            {skillsCategories.map((cat) => (
              <div key={cat.label} className="grid grid-cols-[130px_1fr] items-center text-[11px]">
                <span className="font-semibold text-gray-900">{cat.label}:</span>
                <span className="text-gray-700">{cat.skills}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            PROJECT PORTFOLIO
        ============================================================ */}
        <section className="mb-4">
          <h2 className="mb-2.5 border-l-4 border-blue-600 pl-2 text-xs uppercase tracking-wider font-bold text-gray-900">
            Featured Projects
          </h2>

          <div className="space-y-3">
            {/* ChatHub */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h3 className="text-[12.5px] font-bold text-gray-900">
                  ChatHub — Real-Time Communication Platform
                </h3>
                <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  Next.js, Node.js, PostgreSQL, Prisma, Socket.IO
                </span>
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-gray-700">
                <li>
                  Engineered a full-stack, real-time chat application featuring direct messaging, typing indicators, read receipts, and live online presence.
                </li>
                <li>
                  Integrated Socket.IO for low-latency bidirectional event handling and Prisma ORM for relational data modeling in PostgreSQL.
                </li>
                <li>
                  Implemented robust JWT authentication, media/file attachment storage, and reaction systems.
                </li>
              </ul>
            </div>

            {/* Lead Finder */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h3 className="text-[12.5px] font-bold text-gray-900">
                  Business Lead Finder — Automated Lead Scraping & Management System
                </h3>
                <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  Next.js, Playwright, PostgreSQL, Prisma, Tailwind
                </span>
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-gray-700">
                <li>
                  Architected an automated web scraping and lead generation platform utilizing Playwright headless browser automation.
                </li>
                <li>
                  Structured a normalized PostgreSQL database schema to store target business profiles, contact data, and query search history.
                </li>
                <li>
                  Built an interactive dashboard allowing users to filter, organize, and export captured lead metrics effortlessly.
                </li>
              </ul>
            </div>

            {/* Portfolio */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h3 className="text-[12.5px] font-bold text-gray-900">
                  Interactive Developer Portfolio
                </h3>
                <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  Next.js, React, Tailwind CSS, Framer Motion, GSAP
                </span>
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-gray-700">
                <li>
                  Designed and deployed a responsive portfolio showcasing engineering projects with complex scroll-driven animations and custom orbital skill visualizations.
                </li>
                <li>
                  Optimized Web Vitals and render performance using Next.js App Router code-splitting and Framer Motion hardware acceleration.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================
            WORK EXPERIENCE
        ============================================================ */}
        <section className="mb-4">
          <h2 className="mb-2 border-l-4 border-blue-600 pl-2 text-xs uppercase tracking-wider font-bold text-gray-900">
            Work Experience
          </h2>

          <div>
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-gray-900 text-[12px]">
                Web Developer — Kamals Solutions
              </h3>
              <span className="text-gray-500 font-medium text-[10.5px]">Multan, Pakistan</span>
            </div>
            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-gray-700">
              <li>
                Developed responsive frontend components and integrated client-side interfaces with backend REST APIs.
              </li>
              <li>
                Collaborated on maintaining database consistency and optimizing page performance for commercial clients.
              </li>
            </ul>
          </div>
        </section>

        {/* ============================================================
            EDUCATION
        ============================================================ */}
        <section className="mb-3">
          <h2 className="mb-2 border-l-4 border-blue-600 pl-2 text-xs uppercase tracking-wider font-bold text-gray-900">
            Education
          </h2>

          <div className="space-y-1.5">
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="font-bold text-gray-900 text-[12px]">
                  BS Computer Science
                </h3>
                <p className="text-gray-600">MNS University of Agriculture, Multan</p>
              </div>
              <span className="text-gray-500 font-medium text-[10.5px]">2023 — 2027 (Expected)</span>
            </div>

            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="font-bold text-gray-900 text-[12px]">
                  Intermediate in Computer Science (ICS)
                </h3>
                <p className="text-gray-600">Garrison College, Multan</p>
              </div>
              <span className="text-gray-500 font-medium text-[10.5px]">2021 — 2023</span>
            </div>
          </div>
        </section>

        {/* ============================================================
            FOOTER
        ============================================================ */}
        <footer className="mt-auto border-t border-gray-200 pt-2 text-center">
          <p className="text-[9.5px] uppercase tracking-[0.2em] font-semibold text-gray-400">
            Abdullah Babar • Full-Stack Developer • PERN Stack + Next.js
          </p>
        </footer>
      </div>
    </div>
  );
}