import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, ArrowLeft, ArrowRight, Tag, User, Clock } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { getBlogBySlug, getRelatedBlogs } from '../data/blogs';

const BlogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = slug ? getBlogBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return <Navigate to="/blogs" replace />;
  }

  const relatedBlogs = getRelatedBlogs(blog.id, 4);

  // Set document title and meta description
  useEffect(() => {
    document.title = blog.metaTitle;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', blog.metaDescription);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = blog.metaDescription;
      document.head.appendChild(meta);
    }

    // Add canonical tag
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${window.location.origin}/blogs/${blog.slug}`);
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = `${window.location.origin}/blogs/${blog.slug}`;
      document.head.appendChild(link);
    }

    return () => {
      document.title = 'Madhwa Infotech - AI Solutions & Business Automation';
    };
  }, [blog]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Section with Full-Width Background */}
      <div className="relative bg-gradient-to-br from-purple-900/30 via-fuchsia-900/20 to-black">
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Hero Image Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${blog.image})` }}
        ></div>
        
        <div className="relative pt-32 pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <AnimatedSection className="mb-8">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-fuchsia-400 transition-colors duration-300 font-medium"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to All Blogs
              </Link>
            </AnimatedSection>

            {/* Blog Header Content */}
            <AnimatedSection className="text-center max-w-4xl mx-auto">
              {/* Category Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-fuchsia-500/20 border border-fuchsia-500/50 rounded-full mb-6">
                <span className="text-fuchsia-400 font-semibold text-sm uppercase tracking-wide">
                  {blog.category}
                </span>
              </div>

              {/* Main Headline - Large and Bold */}
              <h1 className="text-3xl md:text-8xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                {blog.title}
              </h1>

              {/* Blog Meta Information */}
              <div className="flex items-center justify-center gap-6 flex-wrap text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-fuchsia-500" />
                  <span className="text-sm">
                    {new Date(blog.publishDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-fuchsia-500" />
                  <span className="text-sm">Madhwa Infotech</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-fuchsia-500" />
                  <span className="text-sm">5 min read</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <Tag className="h-4 w-4 text-gray-400" />
                <div className="flex flex-wrap gap-2 justify-center">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs text-gray-300 bg-purple-900/30 border border-purple-700/50 px-3 py-1 rounded-full hover:border-fuchsia-500/50 transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Featured Image */}

        {/* Blog Content - Professional Typography */}
        <AnimatedSection className="mb-16">
          <article className="max-w-4xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              <div 
                className="blog-content text-gray-200 leading-relaxed text-justify space-y-6"
                style={{
                  fontSize: '1.1rem',
                  lineHeight: '1.8',
                  fontFamily: 'Georgia, serif'
                }}
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>
          </article>
        </AnimatedSection>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-fuchsia-600 mx-auto mb-16 rounded-full"></div>

        {/* Professional Navigation Section */}
        <AnimatedSection className="mb-16">
          <div className="bg-gradient-to-br from-purple-900/20 to-fuchsia-900/10 border border-purple-800/50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-3">Explore More</h3>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                Continue your journey with Madhwa Infotech's comprehensive AI solutions and business automation services.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/"
                className="group flex items-center justify-center gap-3 px-6 py-4 bg-purple-900/30 border border-purple-800/50 rounded-xl text-white hover:border-fuchsia-500/70 hover:bg-purple-800/30 transition-all duration-300"
              >
                <span className="font-medium">Homepage</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/#services"
                className="group flex items-center justify-center gap-3 px-6 py-4 bg-purple-900/30 border border-purple-800/50 rounded-xl text-white hover:border-fuchsia-500/70 hover:bg-purple-800/30 transition-all duration-300"
              >
                <span className="font-medium">Our Services</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/#contact"
                className="group flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </AnimatedSection>

        {/* Related Blogs Section */}
        {relatedBlogs.length > 0 && (
          <AnimatedSection className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Related Articles</h2>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                Discover more insights and expert perspectives on AI solutions and business automation.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <article
                  key={relatedBlog.id}
                  className="group bg-gradient-to-br from-purple-900/20 to-transparent border border-purple-800/30 rounded-2xl overflow-hidden hover:border-purple-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/20"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={relatedBlog.image}
                      alt={`${relatedBlog.title} - Madhwa Infotech AI Solutions`}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="h-4 w-4 text-fuchsia-500" />
                      <span className="text-xs text-gray-400 font-medium">
                        {new Date(relatedBlog.publishDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                      <span className="text-xs text-fuchsia-500 bg-fuchsia-500/10 px-2 py-1 rounded-full">
                        {relatedBlog.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-fuchsia-400 transition-colors duration-300 leading-tight">
                      {relatedBlog.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm mb-6 line-clamp-3 leading-relaxed text-justify">
                      {relatedBlog.description}
                    </p>
                    
                    <Link
                      to={`/blogs/${relatedBlog.slug}`}
                      className="inline-flex items-center gap-2 text-fuchsia-500 hover:text-fuchsia-400 font-semibold text-sm transition-all duration-300 group-hover:gap-3"
                    >
                      Read Full Article
                      <ArrowRight className="h-4 w-4 transition-transform duration-300" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Professional CTA Section */}
        <AnimatedSection className="text-center">
          <div className="bg-gradient-to-br from-purple-900/30 via-fuchsia-900/20 to-transparent border border-purple-800/50 rounded-2xl p-12">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Transform Your Business with AI
              </h3>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed text-justify">
                At Madhwa Infotech, we specialize in implementing cutting-edge AI solutions that drive real business results. 
                Our expert team is ready to help you harness the power of artificial intelligence to automate processes, 
                enhance decision-making, and unlock new opportunities for growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
                >
                  Start Your AI Journey
                  <ArrowRight className="h-5 w-5" />
                </Link>
                
                <Link
                  to="/#services"
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white rounded-xl transition-all duration-300 font-medium"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default BlogDetailPage;