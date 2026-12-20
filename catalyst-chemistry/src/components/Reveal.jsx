
import { motion } from "framer-motion";

function Reveal({ children, delay = 0, direction = "up", className = "" }) {
    const directions = {
        up: { y: 35, x: 0 },
        down: { y: -35, x: 0 },
        left: { x: 35, y: 0 },
        right: { x: -35, y: 0 },
    };

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...directions[direction] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.8,
                delay,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}

export default Reveal;
