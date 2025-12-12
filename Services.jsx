import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, TrendingUp, HeadphonesIcon, Lock, ArrowRight } from 'lucide-react';
import { pagesAPI } from '../utils/api';

const Services = () => {
  const [pageContent, setPageContent] = React.useState(null);

  React.useEffect(() => {
    fetchPage();
  }, []);

  const fetchPage = async () => {
    try {
      const response = await pagesAPI.getPage('services');
      setPageContent(response.data.content);
    } catch (error) {
      console.error('Error fetching page:', error);
    }
  };

  // Default services if not in database
  const defaultServices = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Managed Service Provider (MSP)',
      description: 'Complete IT infrastructure management with 24/7 monitoring, maintenance, and support.',
      features: ['Endpoint Management', 'System Updates', 'Backup Solutions', 'Remote Support'],
      link: '/services/msp',
      color: '#00C7C0',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to grow your online presence and generate quality leads.',
      features: ['Paid Advertising', 'SEO Optimization', 'Website Development', 'Analytics'],
      link: '/services/digital-marketing',
      color: '#F47A1F',
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12" />,
      title: 'IT Consulting',
      description: 'Expert technology guidance to optimize your infrastructure and digital transformation.',
      features: ['Cloud Migration', 'Email Setup', 'Analytics Integration', 'Technical Strategy'],
      link: '/services/it-consulting',
      color: '#FFC856',
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: 'Cybersecurity',
      description: 'Advanced threat protection and comprehensive security solutions for your business.',
      features: ['Vulnerability Assessment', 'Security Audits', 'Incident Response', 'Training'],
      link: '/services/cybersecurity',
      color: '#00A4FF',
    },
  ];

  // Icon mapping for database services
  const iconMap = {
    'Shield': <Shield className="w-12 h-12" />,
    'TrendingUp': <TrendingUp className="w-12 h-12" />,
    'HeadphonesIcon': <HeadphonesIcon className="w-12 h-12" />,
    'Lock': <Lock className="w-12 h-12" />,
  };

  // Use services from database if available, otherwise use defaults
  const services = pageContent?.services?.map(service => ({
    ...service,
    icon: iconMap[service.icon] || <Shield className="w-12 h-12" />
  })) || defaultServices;

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4" data-testid="services-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="services-hero-heading">
              {pageContent?.hero_heading || 'Our Services'}
            </h1>
            <p className="text-base sm:text-lg text-gray-400" data-testid="services-hero-description">
              {pageContent?.hero_description || 'Comprehensive technology and security solutions tailored to your business needs.'}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding px-4" data-testid="services-grid">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all card-hover"
                data-testid={`service-card-${index}`}
              >
                <CardContent className="p-8">
                  <div
                    className="w-20 h-20 rounded-lg mb-6 flex items-center justify-center"
                    style={{ backgroundColor: `${service.color}20`, color: service.color }}
                    data-testid={`service-icon-${index}`}
                  >
                    {service.icon}
                  </div>
                  <h2 className="text-2xl font-bold mb-4 text-white" data-testid={`service-title-${index}`}>{service.title}</h2>
                  <p className="text-gray-400 mb-6" data-testid={`service-description-${index}`}>{service.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-[#00C7C0] mb-3" data-testid={`service-features-title-${index}`}>Key Features:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="text-sm text-gray-400" data-testid={`service-feature-${index}-${fIndex}`}>
                          • {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-[#F47A1F] to-[#D44F1A] hover:from-[#F4A623] hover:to-[#F47A1F] text-white rounded-full"
                    data-testid={`service-learn-more-${index}`}
                  >
                    <Link to={service.link}>
                      Learn More <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
