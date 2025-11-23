import { useEffect, useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, X, TrendingUp, Loader2 } from 'lucide-react';

// Components
// import BlogCard from './components/BlogCard';
// import BlogDetail from './components/BlogDetail';
// import BlogForm from './components/BlogForm';

// Constants and Services
import { CATEGORIES, END_POINT, mockBlogs } from './constants/blog.constants';
import axiosInstance from './services/api';
import BlogCard from "./components/BlogCard";
import BlogDetail from "./components/Blogdetails";
import BlogForm from "./components/BlogForm";
import Header from "./components/Header";

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch blogs on component mount
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(END_POINT);
      setBlogs(response.data);
      setFilteredBlogs(response.data);
    } catch (error) {
      console.error('Failed to fetch blogs, using mock data:', error);
      setBlogs(mockBlogs);
      setFilteredBlogs(mockBlogs);
    }
    setLoading(false);
  };

  const handleAddBlog = async (newBlog) => {
    try {
      const response = await axiosInstance.post(END_POINT, { 
        ...newBlog, 
        id: Date.now() 
      });
      const updatedBlogs = [response.data, ...blogs];
      setBlogs(updatedBlogs);
      filterBlogs(selectedCategory, searchTerm, updatedBlogs);
      setShowForm(false);
    } catch (error) {
      console.error('Failed to add blog, using local state:', error);
      const blogWithId = { ...newBlog, id: Date.now() };
      const updatedBlogs = [blogWithId, ...blogs];
      setBlogs(updatedBlogs);
      filterBlogs(selectedCategory, searchTerm, updatedBlogs);
      setShowForm(false);
    }
  };

  const filterBlogs = (category, search, blogList = blogs) => {
    let filtered = blogList;
    
    if (category !== 'All') {
      filtered = filtered.filter(blog => blog.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchLower) ||
        blog.description.toLowerCase().includes(searchLower) ||
        blog.blogger_name.toLowerCase().includes(searchLower)
      );
    }
    
    setFilteredBlogs(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    filterBlogs(category, searchTerm);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterBlogs(selectedCategory, term);
  };

  // Show blog detail if a blog is selected
  if (selectedBlog) {
    return <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlog(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50">
      {/* Header Section */}
      <Header 
        searchTerm={searchTerm}
        onSearch={handleSearch}
        onCreatePost={() => setShowForm(true)}
      />

      {/* Category Filter Section */}
      <CategoryFilter 
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        filteredBlogsCount={filteredBlogs.length}
      />

      {/* Blog Grid Section */}
      <BlogGrid 
        loading={loading}
        filteredBlogs={filteredBlogs}
        searchTerm={searchTerm}
        onClearSearch={() => handleSearch('')}
        onBlogSelect={setSelectedBlog}
      />

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <BlogForm
            onSubmit={handleAddBlog}
            onClose={() => setShowForm(false)}
          />
        )}
      </AnimatePresence>

      {/* Floating Action Button for Mobile */}
      <MobileFAB onCreatePost={() => setShowForm(true)} />
    </div>
  );
}

const CategoryFilter = ({ selectedCategory, onCategoryChange, filteredBlogsCount }) => (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold text-gray-700">Filter by Category</h2>
        {selectedCategory !== 'All' && (
          <span className="text-sm text-gray-500">
            ({filteredBlogsCount} {filteredBlogsCount === 1 ? 'post' : 'posts'})
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-7 gap-3">
        <CategoryButton
          category="All"
          isSelected={selectedCategory === 'All'}
          onClick={() => onCategoryChange('All')}
        />
        {CATEGORIES.map((cat) => (
          <CategoryButton
            key={cat.value}
            category={cat}
            isSelected={selectedCategory === cat.value}
            onClick={() => onCategoryChange(cat.value)}
          />
        ))}
      </div>
    </motion.div>
  </div>
);

const CategoryButton = ({ category, isSelected, onClick }) => {
  const isAll = category === 'All';
  const buttonClass = isSelected
    ? isAll
      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow'
      : `bg-gradient-to-r ${category.color} text-white shadow`
    : 'bg-white text-gray-700 hover:bg-gray-100 shadow';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`md:px-6 px-2 grid text-[12px] md:text-sm cursor-pointer py-1 md:py-2 rounded-lg font-semibold transition-all ${buttonClass}`}
    >
      {!isAll && category.icon} {isAll ? 'All Posts' : category.value}
    </motion.button>
  );
};

const BlogGrid = ({ loading, filteredBlogs, searchTerm, onClearSearch, onBlogSelect }) => {
  if (loading) {
    return <LoadingState />;
  }

  if (filteredBlogs.length === 0) {
    return <EmptyState searchTerm={searchTerm} onClearSearch={onClearSearch} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <ResultsCount count={filteredBlogs.length} />
      <BlogList blogs={filteredBlogs} onBlogSelect={onBlogSelect} />
    </div>
  );
};

const LoadingState = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full mb-4"
    />
    <p className="text-gray-600 font-medium">Loading amazing content...</p>
  </div>
);

const EmptyState = ({ searchTerm, onClearSearch }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center py-20 bg-white rounded-2xl shadow-lg"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="text-6xl mb-4"
    >
      {searchTerm ? '🔍' : '📝'}
    </motion.div>
    <h3 className="text-2xl font-bold text-gray-700 mb-2">
      {searchTerm ? 'No results found' : 'No blogs in this category yet'}
    </h3>
    <p className="text-gray-500 mb-6">
      {searchTerm 
        ? 'Try searching for something else or clear your search'
        : 'Be the first to create a post in this category!'}
    </p>
    {searchTerm && (
      <button
        onClick={onClearSearch}
        className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors"
      >
        Clear Search
      </button>
    )}
  </motion.div>
);

const ResultsCount = ({ count }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="mb-6 flex items-center justify-between"
  >
    <p className="text-gray-600">
      Showing <span className="font-semibold text-indigo-600">{count}</span> {count === 1 ? 'post' : 'posts'}
    </p>
  </motion.div>
);

const BlogList = ({ blogs, onBlogSelect }) => (
  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <AnimatePresence mode="popLayout">
      {blogs.map((blog, index) => (
        <motion.div
          key={blog.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ delay: index * 0.1 }}
        >
          <BlogCard blog={blog} onClick={() => onBlogSelect(blog)} />
        </motion.div>
      ))}
    </AnimatePresence>
  </motion.div>
);

const MobileFAB = ({ onCreatePost }) => (
  <motion.button
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={onCreatePost}
    className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center lg:hidden z-30"
  >
    <Plus className="w-6 h-6" />
  </motion.button>
);