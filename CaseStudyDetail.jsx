import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { caseStudiesAPI } from '../utils/api';
import { ArrowLeft, Target, Lightbulb, TrendingUp, Tag } from 'lucide-react';

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const [study, setStudy] = useState(null);
  const [relatedStudies, setRelatedStudies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudy();
  }, [slug]);

  const fetchStudy = async () => {
    try {
      const response = await caseStudiesAPI.getCaseStudy(slug);
      setStudy(response.data);

      // Fetch related studies
      const allStudies = await caseStudiesAPI.getCaseStudies();
      const related = allStudies.data
        .filter(s => s.slug !== slug && s.industry === response.data.industry)
        .slice(0, 3);
      setRelatedStudies(related);
    } catch (error) {
      console.error('Error fetching case study:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen cyber-grid flex items-center justify-center">
        <Navbar />
        <div className="text-[#00C7C0]" data-testid="case-study-loading">Loading...</div>
      </div>
    );
  }

  if (!study) {
    return (
      <div className="min-h-screen cyber-grid">
        <Navbar />
        <div className="container-custom pt-32 text-center" data-testid="case-study-not-found">
          <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
          <Button asChild><Link to="/case-studies">Back to Case Studies</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      <section className="pt-32 pb-16 px-4" data-testid="case-study-detail-hero">
        <div className="container-custom max-w-4xl">
          <Button asChild variant="ghost" className="mb-6 text-[#00C7C0]" data-testid="back-to-case-studies-btn">
            <Link to="/case-studies"><ArrowLeft size={16} className="mr-2" /> Back to Case Studies</Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-[#F47A1F]/20 text-[#F47A1F] rounded text-sm" data-testid="case-study-detail-industry">
              {study.industry}
            </span>
            {study.tags && study.tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-[#00C7C0]/20 text-[#00C7C0] rounded text-sm" data-testid={`case-study-detail-tag-${index}`}>
                <Tag size={12} className="inline mr-1" />{tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white" data-testid="case-study-detail-title">
            {study.title}
          </h1>

          <p className="text-lg text-gray-300 mb-8" data-testid="case-study-detail-summary">{study.summary}</p>

          {study.featured_image && (
            <img
              src={study.featured_image}
              alt={study.title}
              className="w-full h-96 object-cover rounded-lg mb-8 border border-[#00C7C0]/20"
              data-testid="case-study-detail-image"
            />
          )}

          {/* Problem, Solution, Outcome */}
          <div className="space-y-8">
            <Card className="bg-[#1A1A1D] border-[#F47A1F]/20" data-testid="problem-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#F47A1F]/20 flex items-center justify-center">
                    <Target className="text-[#F47A1F]" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-white">The Problem</h2>
                </div>
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap" data-testid="problem-content">{study.problem}</div>
              </CardContent>
            </Card>

            <Card className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid="solution-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#00C7C0]/20 flex items-center justify-center">
                    <Lightbulb className="text-[#00C7C0]" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-white">The Solution</h2>
                </div>
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap" data-testid="solution-content">{study.solution}</div>
              </CardContent>
            </Card>

            <Card className="bg-[#1A1A1D] border-[#FFC856]/20" data-testid="outcome-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#FFC856]/20 flex items-center justify-center">
                    <TrendingUp className="text-[#FFC856]" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-white">The Outcome</h2>
                </div>
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap" data-testid="outcome-content">{study.outcome}</div>
              </CardContent>
            </Card>
          </div>

          {/* Gallery */}
          {study.gallery_images && study.gallery_images.length > 0 && (
            <div className="mt-12" data-testid="gallery">
              <h2 className="text-2xl font-bold mb-6 text-white">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {study.gallery_images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg border border-[#00C7C0]/20"
                    data-testid={`gallery-image-${index}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {relatedStudies.length > 0 && (
        <section className="section-padding px-4 bg-[#0F0F12]" data-testid="related-case-studies">
          <div className="container-custom">
            <h2 className="text-3xl font-bold mb-8" data-testid="related-studies-heading">Related Case Studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedStudies.map((relatedStudy, index) => (
                <Link to={`/case-studies/${relatedStudy.slug}`} key={relatedStudy.id} data-testid={`related-study-${index}`}>
                  <Card className="bg-[#1A1A1D] border-[#00C7C0]/20 hover:border-[#00C7C0] transition-all card-hover h-full">
                    {relatedStudy.featured_image && (
                      <img
                        src={relatedStudy.featured_image}
                        alt={relatedStudy.title}
                        className="w-full h-48 object-cover"
                        data-testid={`related-study-image-${index}`}
                      />
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-2 text-white" data-testid={`related-study-title-${index}`}>{relatedStudy.title}</h3>
                      <p className="text-gray-400 text-sm" data-testid={`related-study-summary-${index}`}>{relatedStudy.summary}</p>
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

export default CaseStudyDetail;
