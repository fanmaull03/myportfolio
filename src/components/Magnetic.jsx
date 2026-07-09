import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

export default function Magnetic({ as = 'a', children, className = '', style = {}, ...props }) {
  const { ref, style: magStyle, onMouseMove, onMouseLeave } = useMagnetic();
  const Component = motion[as] ?? motion.a;

  return (
    <Component
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={className}
      style={{ ...style, ...magStyle }}
      {...props}
    >
      {children}
    </Component>
  );
}
