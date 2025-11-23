import { Calendar, ChevronLeft, X } from "lucide-react";
import { CATEGORIES } from "../constants/blog.constants";

import { motion } from "framer-motion";

// Blog Detail Component
const BlogDetail = ({ blog, onBack }) => {
    const category = CATEGORIES.find(cat => cat.value === blog.category);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-linear-to-br from-gray-50 via-indigo-50 to-purple-50"
        >
            <div className="max-w-4xl mx-auto px-4 py-8">
                <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    onClick={onBack}
                    whileHover={{ x: -5 }}
                    className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 font-semibold mb-6 transition-all bg-white px-4 py-2 rounded-lg shadow-md"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Back to Blogs
                </motion.button>

                <motion.article
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white relative rounded-2xl shadow overflow-hidden"
                >
                    <div className="relative h-96 overflow-hidden bg-gray-200">
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="absolute bottom-0 left-0 right-0 p-8 text-white"
                        >
                            <div className={`inline-block px-4 py-2 rounded-full bg-linear-to-r ${category?.color} text-white text-sm font-semibold shadow-lg mb-4`}>
                                {category?.icon} {blog.category}
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                                {blog.title}
                            </h1>
                            <div className="flex items-center gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-lg font-bold">
                                        {blog.blogger_name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{blog.blogger_name}</div>
                                        <div className="text-white/80 text-xs">Author</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                                    <Calendar className="w-4 h-4" />
                                    <span>{new Date(blog.date).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="p-8 md:p-12"
                    >
                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                                {blog.description}
                            </p>
                        </div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="mt-12 pt-8 border-t-2 border-gray-100"
                        >
                            <h3 className="text-xl font-bold text-gray-900 mb-4">About the Author</h3>
                            <div className="flex items-center gap-4 p-6 bg-linear-to-r from-indigo-50 to-purple-50 rounded-xl">
                                <div className="w-16 h-16 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                                    {blog.blogger_name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900">{blog.blogger_name}</h4>
                                    <p className="text-gray-600 text-sm">Content creator passionate about {blog.category.toLowerCase()}</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.article>
            </div>
        </motion.div>
    );
};


export default BlogDetail;