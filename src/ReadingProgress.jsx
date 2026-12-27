import { motion, useScroll } from "framer-motion";

// 2px bar at the top of a case study, driven by page scroll.
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />;
}
