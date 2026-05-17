import React from "react";

export const TechnologiesSection = () => {
  const categories = [
    {
      name: "Languages",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript"],
    },
    {
      name: "Technologies/Frameworks",
      skills: [
        "React.js",
        "Next.js",
        "React Native",
        "Node.js",
        "Express.js",
        "Tailwind CSS",
      ],
    },
    {
      name: "Database",
      skills: ["MongoDB"],
    },
    {
      name: "Developer Tools",
      skills: ["VS Code", "GitHub", "Postman"],
    },
  ];

  return (
    <div
      id="technologies"
      className="py-24 bg-[#0A0C10] border-t border-white/5 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-3">
            Our Tech Stack
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Technologies We Use
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-6 text-lg">
            We build with the best modern technologies to ensure scalable,
            secure, and fast applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-[#111] border border-white/5 p-6 rounded-2xl hover:border-indigo-500/30 transition-colors"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                {category.name}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
