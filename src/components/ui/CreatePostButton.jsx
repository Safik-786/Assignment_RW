import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';


const CreatePostButton = ({ onClick }) => (
  <motion.button
    initial={{ x: 20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: 0.1 }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="hidden lg:flex items-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600  text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
  >
    <Plus className="w-5 h-5" />
    <span>Create Post</span>
  </motion.button>
);






export default CreatePostButton