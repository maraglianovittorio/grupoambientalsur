import { motion } from 'framer-motion';

interface MotionFadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

const MotionFadeIn: React.FC<MotionFadeInProps> = ({
  children,
  delay = 0,
  y = 24,
  className,
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
};

export default MotionFadeIn;
