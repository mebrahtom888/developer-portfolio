import { motion } from 'motion/react';

const SKILLS = {
  frontend: [
    { name: 'HTML' },
    { name: 'CSS' },
    { name: 'JavaScript' },
    { name: 'React' },
    { name: 'Tailwind CSS' }
  ],
  backend: [
    { name: 'Node.js' },
    { name: 'Express.js' },
    { name: 'MongoDB'},
    { name: 'REST API' }
  ],
  tools: [
    { name: 'Git' },
    { name: 'GitHub' },
    { name: 'VS Code' },
    { name: 'Postman' }
  ]
};

export default function Skills() {
  const SkillCategory = ({ title, skills, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="glass p-6 md:p-8 rounded-3xl"
    >
      <h3 className="text-xl font-display font-semibold mb-6 text-indigo-300">{title}</h3>
      <div className="space-y-6">
        {skills.map((skill, imgIdx) => (
          <div key={imgIdx} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-slate-200">{skill.name}</span>
              <span className="text-slate-400 font-mono">{skill.level}</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + (imgIdx * 0.1), ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Technical skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tools and technologies I use to bring ideas to life. Constantly learning and evolving my stack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <SkillCategory title="Frontend Development" skills={SKILLS.frontend} index={0} />
          <SkillCategory title="Backend Development" skills={SKILLS.backend} index={1} />
          <SkillCategory title="Tools & Ecosystem" skills={SKILLS.tools} index={2} />
        </div>
      </div>
    </section>
  );
}
