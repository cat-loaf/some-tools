import { motion } from "framer-motion";

const PageMotion = ({ children, afterComplete, className = "" }: { children: React.ReactNode; afterComplete?: () => void; className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 1, y: 20, x: 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: -20, x: 0 }}
      className={className}
      onAnimationComplete={afterComplete}
    >
      {children}
    </motion.div>
  );
}

export default PageMotion 