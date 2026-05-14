"use client";

import { motion } from "motion/react";

type IProps = {};

export default function Card(props: IProps) {
	return (
		<motion.div
			className="w-36 h-52 bg-red-100 border border-dashed border-zinc-400 rounded-md shrink-0"
			whileHover={{ y: -16, scale: 1.05 }}
			transition={{ type: "spring", stiffness: 300, damping: 20 }}
		/>
	);
}
