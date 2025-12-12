import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { caseStudiesAPI } from '../utils/api';
import { Search, Tag, ArrowRight } from 'lucide-react';

const CaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const fetchCaseStudies = async () => {
    try {
      const response = await caseStudiesAPI.getCaseStudies();
      setCaseStudies(response.data);
    } catch (error) {
      console.error('Error fetching case studies:', error);
    }
  };

  const industries = ['all', ...new Set(caseStudies.map(cs => cs.industry))];

  const filteredCaseStudies = caseStudies.filter(cs => {
    const matchesSearch = cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cs.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || cs.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      <section className="pt-32 pb-16 px-4" data-testid="case-studies-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="case-studies-hero-heading">
              Success <span className="text-[#00C7C0]">Stories</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400" data-testid="case-studies-hero-description">
              Real-world results from our client partnerships.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding px-4" data-testid="case-studies-content">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="mb-8 flex flex-col md:flex-row gap-4" data-testid="case-studies-filters">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search case studies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#1A1A1D] border-[#00C7C0]/30 text-white"
                data-testid="case-studies-search-input"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2" data-testid="industry-filters">
              {industries.map((industry, index) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedIndustry === industry
                      ? 'bg-[#00C7C0] text-white'
                      : 'bg-[#1A1A1D] text-gray-400 hover:text-white border border-[#00C7C0]/20'
                  }`}
                  data-testid={`industry-filter-${index}`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>

          {/* Case Studies Grid */}
          {filteredCaseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="case-studies-grid">
              {filteredCaseStudies.map((study, index) => (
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
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-[#F47A1F]/20 text-[#F47A1F] rounded" data-testid={`case-study-industry-${index}`}>
                          {study.industry}
                        </span>
                        {study.tags && study.tags.slice(0, 2).map((tag, tIndex) => (
                          <span key={tIndex} className="text-xs px-2 py-1 bg-[#00C7C0]/20 text-[#00C7C0] rounded" data-testid={`case-study-tag-${index}-${tIndex}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`case-study-title-${index}`}>{study.title}</h3>
                      <p className="text-gray-400 text-sm mb-4" data-testid={`case-study-summary-${index}`}>{study.summary}</p>
                      <div className="flex items-center text-[#00C7C0] text-sm font-medium">
                        Read More <ArrowRight size={16} className="ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="case-studies-no-results">
              <p className="text-gray-400">No case studies found.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
