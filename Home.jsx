import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, TrendingUp, HeadphonesIcon, Lock, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Stats from '../components/Stats';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { caseStudiesAPI, blogsAPI, testimonialsAPI, pagesAPI } from '../utils/api';

const Home = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [casesRes, blogsRes, testimonialsRes, pageRes] = await Promise.all([
        caseStudiesAPI.getCaseStudies(),
        blogsAPI.getBlogs(),
        testimonialsAPI.getTestimonials(),
        pagesAPI.getPage('home'),
      ]);
      setCaseStudies(casesRes.data.slice(0, 3));
      setBlogs(blogsRes.data.slice(0, 3));
      setTestimonials(testimonialsRes.data);
      setPageContent(pageRes.data.content);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const services = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Managed Service Provider',
      description: 'Comprehensive IT infrastructure management and support.',
      link: '/services/msp',
      color: '#00C7C0',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies that deliver results.',
      link: '/services/digital-marketing',
      color: '#F47A1F',
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: 'IT Consulting',
      description: 'Expert guidance for your technology transformation.',
      link: '/services/it-consulting',
      color: '#FFC856',
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Cybersecurity',
      description: 'Advanced threat protection and security solutions.',
      link: '/services/cybersecurity',
      color: '#00A4FF',
    },
  ];

  const whyChooseUs = [
    { title: 'Expert Team', description: 'Certified professionals with years of experience' },
    { title: '24/7 Support', description: 'Round-the-clock assistance when you need it' },
    { title: 'Proven Results', description: 'Track record of successful implementations' },
    { title: 'Custom Solutions', description: 'Tailored approaches for your unique needs' },
  ];

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4" data-testid="hero-section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="hero-heading">
              {pageContent?.hero_heading || 'Secure Your Digital Future with Advanced Protection'}
            </h1>
            <p className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl mx-auto" data-testid="hero-subheading">
              {pageContent?.hero_subheading || 'Enterprise-grade security solutions powered by cutting-edge technology and expert guidance.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#F47A1F] to-[#D44F1A] hover:from-[#F4A623] hover:to-[#F47A1F] text-white font-medium px-8 py-6 rounded-full text-lg btn-cyber"
                data-testid="hero-primary-cta"
              >
                <Link to="/contact">{pageContent?.primary_cta || 'Get Started'} <ArrowRight className="ml-2" size={20} /></Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-[#00C7C0] text-[#00C7C0] hover:bg-[#00C7C0] hover:text-[#0C0C0E] font-medium px-8 py-6 rounded-full text-lg"
                data-testid="hero-secondary-cta"
              >
                <Link to="/services">{pageContent?.secondary_cta || 'Explore Services'}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding px-4" data-testid="services-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="services-heading">
              {pageContent?.services_heading || 'Our Core Services'}
            </h2>
            <p className="text-gray-400" data-testid="services-description">
              {pageContent?.services_description || 'Comprehensive solutions for modern businesses'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link to={service.link} key={index} data-testid={`service-card-${index}`}>
                <Card className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all duration-300 card-hover h-full">
                  <CardContent className="p-6">
                    <div
                      className="w-16 h-16 rounded-lg mb-4 flex items-center justify-center"
                      style={{ backgroundColor: `${service.color}20`, color: service.color }}
                      data-testid={`service-icon-${index}`}
                    >
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`service-title-${index}`}>{service.title}</h3>
                    <p className="text-gray-400 text-sm" data-testid={`service-description-${index}`}>{service.description}</p>
                    <div className="mt-4 flex items-center text-[#00C7C0] text-sm font-medium">
                      Learn More <ArrowRight size={16} className="ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Why Choose Us */}
      <section className="section-padding px-4 bg-[#0C0C0E]" data-testid="why-choose-us-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="why-choose-us-heading">
              {pageContent?.why_choose_heading || 'Why Choose Pinaka Security'}
            </h2>
            <p className="text-gray-400" data-testid="why-choose-us-description">
              {pageContent?.why_choose_description || 'Excellence in every aspect of service delivery'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center" data-testid={`why-choose-item-${index}`}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00C7C0] to-[#00A4FF] flex items-center justify-center pulse-glow">
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`why-choose-title-${index}`}>{item.title}</h3>
                <p className="text-gray-400 text-sm" data-testid={`why-choose-description-${index}`}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      {caseStudies.length > 0 && (
        <section className="section-padding px-4" data-testid="case-studies-section">
          <div className="container-custom">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="case-studies-heading">
                  {pageContent?.case_studies_heading || 'Success Stories'}
                </h2>
                <p className="text-gray-400" data-testid="case-studies-description">
                  {pageContent?.case_studies_description || 'Real results from real clients'}
                </p>
              </div>
              <Button asChild variant="outline" className="border-[#00C7C0] text-[#00C7C0]" data-testid="view-all-case-studies-btn">
                <Link to="/case-studies">View All</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {caseStudies.map((study, index) => (
                <Link to={`/case-studies/${study.slug}`} key={study.id} data-testid={`case-study-card-${index}`}>
                  <Card className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all card-hover h-full">
                    {study.featured_image && (
                      <img
                        src={study.featured_image}
                        alt={study.title}
                        className="w-full h-48 object-cover"
                        data-testid={`case-study-image-${index}`}
                      />
                    )}
                    <CardContent className="p-6">
                      <div className="text-xs text-[#F47A1F] mb-2" data-testid={`case-study-industry-${index}`}>{study.industry}</div>
                      <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`case-study-title-${index}`}>{study.title}</h3>
                      <p className="text-gray-400 text-sm" data-testid={`case-study-summary-${index}`}>{study.summary}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Preview */}
      {blogs.length > 0 && (
        <section className="section-padding px-4 bg-[#0F0F12]" data-testid="blog-section">
          <div className="container-custom">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="blog-heading">
                  {pageContent?.blog_heading || 'Latest Insights'}
                </h2>
                <p className="text-gray-400" data-testid="blog-description">
                  {pageContent?.blog_description || 'Stay updated with industry trends'}
                </p>
              </div>
              <Button asChild variant="outline" className="border-[#F47A1F] text-[#F47A1F]" data-testid="view-all-blogs-btn">
                <Link to="/blog">View All</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((blog, index) => (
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
                      <div className="text-xs text-[#00C7C0] mb-2" data-testid={`blog-category-${index}`}>{blog.category}</div>
                      <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`blog-title-${index}`}>{blog.title}</h3>
                      <p className="text-gray-400 text-sm" data-testid={`blog-excerpt-${index}`}>{blog.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-padding px-4" data-testid="testimonials-section">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="testimonials-heading">
                Client <span className="text-[#00C7C0]">Testimonials</span>
              </h2>
              <p className="text-gray-400" data-testid="testimonials-description">What our clients say about us</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <Card key={testimonial.id} className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid={`testimonial-card-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-[#FFC856] fill-[#FFC856]" />
                      ))}
                    </div>
                    <p className="text-gray-300 mb-4 text-sm italic" data-testid={`testimonial-content-${index}`}>"{testimonial.content}"</p>
                    <div className="flex items-center">
                      {testimonial.avatar && (
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full mr-3"
                        />
                      )}
                      <div>
                        <div className="font-semibold text-white" data-testid={`testimonial-name-${index}`}>{testimonial.name}</div>
                        <div className="text-xs text-gray-400" data-testid={`testimonial-position-${index}`}>{testimonial.position}, {testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding px-4 bg-gradient-to-r from-[#0C0C0E] via-[#1A1A1D] to-[#0C0C0E]" data-testid="cta-section">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="cta-heading">
              {pageContent?.cta_heading || 'Ready to Transform Your Security?'}
            </h2>
            <p className="text-gray-400 mb-8" data-testid="cta-description">
              {pageContent?.cta_description || 'Get started with a free consultation and discover how we can protect your digital assets.'}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#00C7C0] to-[#00A4FF] hover:from-[#00A4FF] hover:to-[#0FF2E1] text-white font-medium px-8 py-6 rounded-full text-lg btn-cyber"
              data-testid="cta-button"
            >
              <Link to="/contact">Schedule Consultation <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
