import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';

const experiences = [
  {
    id: 1,
    role: "Software Quality Assurance Intern",
    company: "Arcforth",
    website: "https://thearcforth.com/",
    duration: "Jul 2026 - Present",
    current: true,
    description: "Ensuring the quality of client products built for international markets, including SaaS platforms, online marketplaces and point-of-sale applications.",
    duties: [
      "Perform manual, functional, regression and exploratory testing on web and mobile applications.",
      "Prepare test plans, test scenarios and test cases from business requirements and user stories.",
      "Identify, document and track defects using Trello.",
      "Perform API testing using Postman.",
      "Conduct cross-browser, mobile and performance testing.",
      "Work with developers and business analysts to verify fixes."
    ]
  },
  {
    id: 2,
    role: "Software Developer & SQA Intern",
    company: "Sri Lanka Ports Authority (SLPA)",
    website: "https://www.slpa.lk",
    duration: "Jan 2026 - Jul 2026",
    current: false,
    description: "Contributed to the development and testing of the Electronic Document Digitization System (EDDS), an enterprise application for document management and port operations.",
    duties: [
      "Developed responsive Angular components from Figma designs.",
      "Implemented backend features using Spring Boot with MVC architecture.",
      "Performed manual functional testing and helped resolve the issues found.",
      "Worked with MySQL databases, including SQL queries and data management."
    ]
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 15 }
  }
};

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 bg-slate-50 dark:bg-navy-900/50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-mono"
          >
            My Career Path
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2"
          >
            Work Experience
          </motion.h2>
          <div className="w-12 h-1 bg-indigo-600 dark:bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Experience Cards */}
        <div className="w-full space-y-8">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group text-left"
            >
              {/* Left-edge accent */}
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-indigo-600 to-cyan-500 dark:from-cyan-400 dark:to-emerald-400" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pl-4">

                {/* Left Column */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400 bg-indigo-600/5 dark:bg-cyan-400/5 px-3 py-1.5 rounded-lg border border-indigo-600/10 dark:border-cyan-400/10">
                      <FaCalendarAlt className="w-3 h-3" />
                      {exp.duration}
                    </span>
                    {exp.current && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md animate-pulse">
                        Current
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                      {exp.website ? (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 underline underline-offset-4 decoration-indigo-600/40 dark:decoration-cyan-400/40 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                        >
                          {exp.company}
                          <FaExternalLinkAlt className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h4>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {exp.description}
                  </p>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-8">
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center gap-2.5">
                    <FaBriefcase className="w-5 h-5 text-indigo-600 dark:text-cyan-400 shrink-0" />
                    {exp.role}
                  </h3>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 font-mono">
                    Key Responsibilities & Achievements:
                  </h4>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exp.duties.map((duty) => (
                      <li
                        key={duty}
                        className="glass-panel p-4 rounded-xl border border-slate-100 dark:bg-navy-950/40 dark:border-white/5 hover:border-indigo-600/20 dark:hover:border-cyan-400/20 transition-all flex items-start text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 dark:from-cyan-400 dark:to-emerald-400 shrink-0 mt-1.5 mr-2.5" />
                        <span>{duty}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
