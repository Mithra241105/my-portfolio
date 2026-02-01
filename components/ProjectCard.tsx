"use client";

import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

export default function ProjectCard({ title, desc }: any) {
  return (
    <Tilt tiltMaxAngleX={12} tiltMaxAngleY={12} glareEnable glareMaxOpacity={0.3}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="rounded-xl bg-zinc-900 p-6 border border-white/10
        shadow-[0_0_40px_rgba(168,85,247,0.25)]"
      >
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="text-zinc-400 mt-2">{desc}</p>
      </motion.div>
      <ProjectCard
  title="SkillMorph"
  desc="AI-powered skill tracking platform"
/>

    </Tilt>
  );
}
