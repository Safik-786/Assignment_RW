import { TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';

const Logo = () => (
  <motion.div
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: 0.1 }}
  >
    <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
      <TrendingUp className="md:w-8 md:h-8 h-5 w-5 text-indigo-600" />
      Blog
    </h1>
    <p className="text-gray-600 hidden md:block mt-1 text-sm">Discover amazing stories from around the world</p>
  </motion.div>
);

export default Logo