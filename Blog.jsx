import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { blogsAPI } from '../utils/api';
import { Search, Calendar, User, Tag } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogsAPI.getBlogs();
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  const categories = ['all', ...new Set(blogs.map(blog => blog.category))];

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      <section className="pt-32 pb-16 px-4" data-testid="blog-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="blog-hero-heading">
              Insights & <span className="text-[#F47A1F]">Updates</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400" data-testid="blog-hero-description">
              Stay informed with the latest in cybersecurity and technology.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding px-4" data-testid="blog-content">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="mb-8 flex flex-col md:flex-row gap-4" data-testid="blog-filters">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#1A1A1D] border-[#00C7C0]/30 text-white"
                data-testid="blog-search-input"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2" data-testid="blog-category-filters">
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? 'bg-[#F47A1F] text-white'
                      : 'bg-[#1A1A1D] text-gray-400 hover:text-white border border-[#00C7C0]/20'
                  }`}
                  data-testid={`category-filter-${index}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Grid */}
          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="blog-grid">
              {filteredBlogs.map((blog, index) => (
                <Link to={`/blog/${blog.slug}`} key={blog.id} data-testid={`blog-card-${index}`}>
                  <Card className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all card-hover h-full">
                    {blog.featured_image && (
                      <img
                        src={blog.featured_image}
                        alt={blog.title}
                        className="w-full h-48 object-cover"
                        data-testid={`blog-image-${index}`}
                      />
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-[#F47A1F]/20 text-[#F47A1F] rounded" data-testid={`blog-category-${index}`}>
                          {blog.category}
                        </span>
                        {blog.tags && blog.tags.slice(0, 2).map((tag, tIndex) => (
                          <span key={tIndex} className="text-xs px-2 py-1 bg-[#00C7C0]/20 text-[#00C7C0] rounded" data-testid={`blog-tag-${index}-${tIndex}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`blog-title-${index}`}>{blog.title}</h3>
                      <p className="text-gray-400 text-sm mb-4" data-testid={`blog-excerpt-${index}`}>{blog.excerpt}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1" data-testid={`blog-author-${index}`}>
                          <User size={14} />
                          <span>{blog.author}</span>
                        </div>
                        <div className="flex items-center gap-1" data-testid={`blog-date-${index}`}>
                          <Calendar size={14} />
                          <span>{formatDate(blog.created_at)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="blog-no-results">
              <p className="text-gray-400">No articles found.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
