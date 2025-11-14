import React, { useState, useMemo } from 'react';
import { Search, Filter, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import { blogs, searchBlogs, getBlogsByCategory, getCategories } from '../data/blogs';

const BlogsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  const categories = ['All', ...getCategories()];

  const filteredBlogs = useMemo(() => {
    let result = blogs;
    
    if (searchQuery) {
      result = searchBlogs(searchQuery);
    }
    
    if (selectedCategory !== 'All') {
      result = result.filter(blog => blog.category === selectedCategory);
    }
    
    return result;
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex, startIndex + blogsPerPage);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Blogs</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the latest insights, trends, and innovations in AI technology from Madhwa Infotech
          </p>
        </AnimatedSection>

        {/* Search and Filter */}
        <AnimatedSection className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-3 bg-purple-900/20 border border-purple-900 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-fuchsia-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="bg-purple-900/20 border border-purple-900 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-fuchsia-500 transition-colors"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AnimatedSection>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentBlogs.map((blog, index) => (
            <AnimatedSection
              key={blog.id}
              delay={index * 0.1}
              className="group"
            >
              <div className="bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 rounded-xl overflow-hidden hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 h-full flex flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={`${blog.title} - Madhwa Infotech AI Solutions`}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="h-4 w-4 text-fuchsia-500" />
                    <span className="text-sm text-gray-400">
                      {new Date(blog.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                    <span className="text-sm text-fuchsia-500 bg-fuchsia-500/10 px-2 py-1 rounded-full">
                      {blog.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-fuchsia-500 transition-colors duration-300">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-4 line-clamp-3 flex-1">
                    {blog.description}
                  </p>
                  
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-fuchsia-500 hover:text-fuchsia-400 font-medium transition-colors duration-300 mt-auto"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* No Results */}
        {filteredBlogs.length === 0 && (
          <AnimatedSection className="text-center py-12">
            <p className="text-gray-400 text-lg">No blogs found matching your criteria.</p>
          </AnimatedSection>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <AnimatedSection className="flex justify-center items-center gap-2 mb-12">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-purple-900/20 border border-purple-900 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-fuchsia-500 transition-colors"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === page
                    ? 'bg-fuchsia-500 text-white'
                    : 'bg-purple-900/20 border border-purple-900 text-white hover:border-fuchsia-500'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-purple-900/20 border border-purple-900 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-fuchsia-500 transition-colors"
            >
              Next
            </button>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
};

export default BlogsPage;