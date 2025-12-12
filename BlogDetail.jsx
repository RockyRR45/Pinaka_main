import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { blogsAPI } from '../utils/api';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [slug]);

  const fetchBlog = async () => {
    try {
      const response = await blogsAPI.getBlog(slug);
      setBlog(response.data);

      // Fetch related blogs
      const allBlogs = await blogsAPI.getBlogs();
      const related = allBlogs.data
        .filter(b => b.slug !== slug && b.category === response.data.category)
        .slice(0, 3);
      setRelatedBlogs(related);
    } catch (error) {
      console.error('Error fetching blog:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen cyber-grid flex items-center justify-center">
        <Navbar />
        <div className="text-[#00C7C0]" data-testid="blog-loading">Loading...</div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen cyber-grid">
        <Navbar />
        <div className="container-custom pt-32 text-center" data-testid="blog-not-found">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Button asChild><Link to="/blog">Back to Blog</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      <section className="pt-32 pb-16 px-4" data-testid="blog-detail-hero">
        <div className="container-custom max-w-4xl">
          <Button asChild variant="ghost" className="mb-6 text-[#00C7C0]" data-testid="back-to-blog-btn">
            <Link to="/blog"><ArrowLeft size={16} className="mr-2" /> Back to Blog</Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-[#F47A1F]/20 text-[#F47A1F] rounded text-sm" data-testid="blog-detail-category">
              {blog.category}
            </span>
            {blog.tags && blog.tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-[#00C7C0]/20 text-[#00C7C0] rounded text-sm" data-testid={`blog-detail-tag-${index}`}>
                <Tag size={12} className="inline mr-1" />{tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white" data-testid="blog-detail-title">
            {blog.title}
          </h1>

          <div className="flex items-center gap-6 text-gray-400 mb-8">
            <div className="flex items-center gap-2" data-testid="blog-detail-author">
              <User size={16} />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2" data-testid="blog-detail-date">
              <Calendar size={16} />
              <span>{formatDate(blog.created_at)}</span>
            </div>
          </div>

          {blog.featured_image && (
            <img
              src={blog.featured_image}
              alt={blog.title}
              className="w-full h-96 object-cover rounded-lg mb-8 border border-[#00C7C0]/20"
              data-testid="blog-detail-image"
            />
          )}

          <div className="prose prose-invert max-w-none" data-testid="blog-detail-content">
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">{blog.content}</div>
          </div>
        </div>
      </section>

      {relatedBlogs.length > 0 && (
        <section className="section-padding px-4 bg-[#0F0F12]" data-testid="related-blogs">
          <div className="container-custom">
            <h2 className="text-3xl font-bold mb-8" data-testid="related-blogs-heading">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((relatedBlog, index) => (
                <Link to={`/blog/${relatedBlog.slug}`} key={relatedBlog.id} data-testid={`related-blog-${index}`}>
                  <Card className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all card-hover h-full">
                    {relatedBlog.featured_image && (
                      <img
                        src={relatedBlog.featured_image}
                        alt={relatedBlog.title}
                        className="w-full h-48 object-cover"
                        data-testid={`related-blog-image-${index}`}
                      />
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-2 text-white" data-testid={`related-blog-title-${index}`}>{relatedBlog.title}</h3>
                      <p className="text-gray-400 text-sm" data-testid={`related-blog-excerpt-${index}`}>{relatedBlog.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogDetail;
