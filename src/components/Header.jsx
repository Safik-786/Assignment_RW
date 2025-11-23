import { motion, AnimatePresence } from 'framer-motion';
import Logo from './ui/logo';
import CreatePostButton from './ui/CreatePostButton';
import SearchBar from './ui/SearchBar';

// Sub-components for better organization
const Header = ({ searchTerm, onSearch, onCreatePost }) => (
    <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/90 backdrop-blur-lg shadow sticky top-0 z-40 "
    >
        <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between ">
                <Logo />
                <SearchBar searchTerm={searchTerm} onSearch={onSearch} />
                <CreatePostButton onClick={onCreatePost} />
            </div>
        </div>
    </motion.header>
);


export default Header