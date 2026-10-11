import { motion } from 'framer-motion';

export default function Magnetic({ as = 'a', children, className = '', style = {}, ...props }) {
  const Component = motion[as] ?? motion.a;

  return (
    <Component
      whileTap={{ scale: 0.96 }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}
