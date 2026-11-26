import React, { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const presets = {
  up: { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -28 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0 } },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 18 },
    show: { opacity: 1, scale: 1, y: 0 },
  },
  blur: {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
};

const Reveal = forwardRef(function Reveal(
  {
    children,
    delay = 0,
    y = 36,
    as = "div",
    variant = "up",
    duration = 0.8,
    amount = 0.22,
    once = true,
    ...rest
  },
  ref
) {
  const reduce = useReducedMotion();
  const Component = motion[as] || motion.div;
  const preset = presets[variant] || {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0 },
  };

  if (reduce) {
    return (
      <Component ref={ref} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: preset.hidden,
        show: {
          ...preset.show,
          transition: {
            duration,
            ease: [0.22, 1, 0.36, 1],
            delay,
          },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
});

export const Stagger = forwardRef(function Stagger(
  {
    children,
    as = "div",
    delay = 0,
    stagger = 0.08,
    amount = 0.15,
    once = true,
    ...rest
  },
  ref
) {
  const reduce = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (reduce) {
    return (
      <Component ref={ref} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "0px 0px -6% 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
});

export const StaggerItem = forwardRef(function StaggerItem(
  { children, as = "div", variant = "up", ...rest },
  ref
) {
  const reduce = useReducedMotion();
  const Component = motion[as] || motion.div;
  const preset = presets[variant] || presets.up;

  if (reduce) {
    return (
      <Component ref={ref} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      variants={{
        hidden: preset.hidden,
        show: {
          ...preset.show,
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
});

export default Reveal;
