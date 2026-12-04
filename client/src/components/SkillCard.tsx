import { motion } from "framer-motion";

export interface SkillData {
  name: string;
  percentage?: number;
}

export interface SkillCardProps {
  title: string;
  icon: React.ReactNode;
  skills: SkillData[];
}

export default function SkillCard({ title, icon, skills }: SkillCardProps) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 hover:shadow-lg transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-6 mx-auto">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-4 text-center">{title}</h3>

      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between mb-1">
              <span>{skill.name}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
