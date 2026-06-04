import { motion } from "framer-motion";

const PageMotion = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 1, y: 20, x: 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: -20, x: 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default PageMotion 