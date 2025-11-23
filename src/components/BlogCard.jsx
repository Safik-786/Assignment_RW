import { ArrowRight, Clock } from "lucide-react";
import { CATEGORIES } from "../constants/blog.constants";
import { motion } from 'framer-motion'

// Blog Card Component
const BlogCard = ({ blog, onClick }) => {
    const category = CATEGORIES.find(cat => cat.value === blog.category);

    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
                duration: 0.4,
                ease: "linear"
            }}
            whileHover={{
                y: -6,
                scale: 1.02,
                transition: { type: "spring", stiffness: 250, damping: 15 }
            }}
            className="bg-white h-110 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={onClick}
        >
            <div className="relative h-48 overflow-hidden bg-gray-200">
                <motion.img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    loading="lazy"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r ${category?.color} text-white text-sm font-semibold shadow-lg backdrop-blur-sm`}>
                    {category?.icon} {blog.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {blog.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-xs">
                            {blog.blogger_name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium">{blog.blogger_name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(blog.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                        })}</span>
                    </div>
                </div>

                <motion.div
                    className="flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all"
                >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                </motion.div>
            </div>
        </motion.div>
    );
};


export default BlogCard