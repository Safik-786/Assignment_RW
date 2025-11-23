import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';


const SearchBar = ({ searchTerm, onSearch }) => (
  <motion.div 
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.2 }}
    className="relative"
  >
    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
    <input
      type="text"
      placeholder="Search blogs by title, description, or author..."
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
      className="w-full pl-12 pr-4 py-2 rounded-full  border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all bg-white shadow"
    />
    {searchTerm && (
      <button
        onClick={() => onSearch('')}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
      >
        <X className="w-5 h-5" />
      </button>
    )}
  </motion.div>
);


export default SearchBar;