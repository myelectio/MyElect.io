"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { ComponentProps } from "react";

export const MotionDiv = (props: ComponentProps<typeof motion.div>) => (
	<motion.div {...props} />
);

export const MotionNextLink = motion.create(Link);

export const MotionP = (props: ComponentProps<typeof motion.p>) => (
	<motion.p {...props} />
);
