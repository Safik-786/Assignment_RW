import { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, Sparkles, X } from "lucide-react";
import { CATEGORIES } from "../constants/blog.constants";

// Form Component with Validation
const BlogForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    blogger_name: '',
    image: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'category':
        return value ? '' : 'Please select a category';
      case 'title':
        return value.length >= 3 ? '' : 'Title must be at least 3 characters';
      case 'blogger_name':
        return value.length >= 3 ? '' : 'Blogger name must be at least 3 characters';
      case 'image':
        return value ? '' : 'Please provide an image URL';
      case 'description':
        return value.length >= 3 ? '' : 'Description must be at least 3 characters';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      category: true,
      title: true,
      blogger_name: true,
      image: true,
      description: true
    });

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      await onSubmit({ ...formData, date: new Date().toISOString() });
      setFormData({
        category: '',
        title: '',
        blogger_name: '',
        image: '',
        description: ''
      });
      setTouched({});
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0  bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl thin-scrollbar shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl flex justify-between items-center z-10">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              Create New Blog Post
            </h2>
            <p className="text-indigo-100 text-sm mt-1">Share your story with the world</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Category Select */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                errors.category && touched.category
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-200 focus:border-indigo-500'
              } focus:outline-none focus:ring-4 focus:ring-indigo-100`}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.icon} {cat.value}
                </option>
              ))}
            </select>
            {errors.category && touched.category && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.category}
              </motion.p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter an engaging title..."
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                errors.title && touched.title
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-200 focus:border-indigo-500'
              } focus:outline-none focus:ring-4 focus:ring-indigo-100`}
            />
            {errors.title && touched.title && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.title}
              </motion.p>
            )}
          </div>

          {/* Blogger Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blogger Name *
            </label>
            <input
              type="text"
              name="blogger_name"
              value={formData.blogger_name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Your name..."
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                errors.blogger_name && touched.blogger_name
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-200 focus:border-indigo-500'
              } focus:outline-none focus:ring-4 focus:ring-indigo-100`}
            />
            {errors.blogger_name && touched.blogger_name && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.blogger_name}
              </motion.p>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Image URL *
            </label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://example.com/image.jpg"
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                errors.image && touched.image
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-200 focus:border-indigo-500'
              } focus:outline-none focus:ring-4 focus:ring-indigo-100`}
            />
            {errors.image && touched.image && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.image}
              </motion.p>
            )}
            {formData.image && !errors.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 rounded-lg overflow-hidden"
              >
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  className="w-full h-32 object-cover"
                  onError={(e) => e.target.style.display = 'none'}
                />
              </motion.div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="5"
              placeholder="Tell us your story..."
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all resize-none ${
                errors.description && touched.description
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-200 focus:border-indigo-500'
              } focus:outline-none focus:ring-4 focus:ring-indigo-100`}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.description && touched.description ? (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm"
                >
                  {errors.description}
                </motion.p>
              ) : (
                <span className="text-gray-400 text-sm">
                  {formData.description.length} characters
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Publishing...
                </>
              ) : (
                'Publish Post'
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};



export default BlogForm;