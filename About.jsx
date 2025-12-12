import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Users, TrendingUp } from 'lucide-react';
import { teamAPI, pagesAPI } from '../utils/api';

const About = () => {
  const [team, setTeam] = useState([]);
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [teamRes, pageRes] = await Promise.all([
        teamAPI.getTeam(),
        pagesAPI.getPage('about'),
      ]);
      setTeam(teamRes.data);
      setPageContent(pageRes.data.content);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const approach = [
    { step: 1, title: 'Problem', description: 'Identify and analyze security challenges', icon: <Target /> },
    { step: 2, title: 'Plan', description: 'Develop customized security strategy', icon: <Eye /> },
    { step: 3, title: 'Execute', description: 'Implement solutions with precision', icon: <TrendingUp /> },
    { step: 4, title: 'Support', description: 'Ongoing monitoring and optimization', icon: <Users /> },
  ];

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4" data-testid="about-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="about-hero-heading">
              {pageContent?.hero_heading || 'About Pinaka Security'}
            </h1>
            <p className="text-base sm:text-lg text-gray-400" data-testid="about-hero-description">
              {pageContent?.hero_description || 'Leading the digital defense revolution with innovative security solutions.'}
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding px-4 bg-[#0F0F12]" data-testid="company-story">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" data-testid="story-heading">
              {pageContent?.story_heading || 'Our Story'}
            </h2>
            <div className="space-y-4 text-gray-400" data-testid="story-content">
              <p>{pageContent?.story_content || 'Founded with a mission to democratize enterprise-grade security for businesses of all sizes. We combine cutting-edge technology with human expertise to deliver comprehensive protection.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding px-4" data-testid="mission-vision">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid="mission-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-[#00C7C0]" data-testid="mission-heading">
                  {pageContent?.mission_heading || 'Our Mission'}
                </h2>
                <ul className="space-y-2 text-gray-400" data-testid="mission-list">
                  {pageContent?.mission_points ? pageContent.mission_points.map((point, i) => (
                    <li key={i}>• {point}</li>
                  )) : (
                    <>
                      <li>• Protect businesses from evolving cyber threats</li>
                      <li>• Deliver accessible, enterprise-grade security</li>
                      <li>• Empower organizations with knowledge and tools</li>
                      <li>• Build long-term partnerships based on trust</li>
                    </>
                  )}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-[#1A1A1D] border-[#F47A1F]/20" data-testid="vision-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-[#F47A1F]" data-testid="vision-heading">
                  {pageContent?.vision_heading || 'Our Vision'}
                </h2>
                <ul className="space-y-2 text-gray-400" data-testid="vision-list">
                  {pageContent?.vision_points ? pageContent.vision_points.map((point, i) => (
                    <li key={i}>• {point}</li>
                  )) : (
                    <>
                      <li>• Become the trusted security partner globally</li>
                      <li>• Lead innovation in cybersecurity solutions</li>
                      <li>• Create a safer digital ecosystem for all</li>
                      <li>• Set new standards for service excellence</li>
                    </>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-padding px-4 bg-[#0F0F12]" data-testid="approach-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" data-testid="approach-heading">Our Approach</h2>
            <p className="text-gray-400" data-testid="approach-description">A proven 4-step methodology for success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {approach.map((item, index) => (
              <Card key={index} className="bg-[#1A1A1D] border-[#00C7C0]/20 text-center" data-testid={`approach-step-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00C7C0] to-[#00A4FF] flex items-center justify-center pulse-glow">
                    {item.icon}
                  </div>
                  <div className="text-[#F47A1F] font-bold mb-2" data-testid={`approach-step-number-${index}`}>Step {item.step}</div>
                  <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`approach-step-title-${index}`}>{item.title}</h3>
                  <p className="text-gray-400 text-sm" data-testid={`approach-step-description-${index}`}>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {team.length > 0 && (
        <section className="section-padding px-4" data-testid="team-section">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4" data-testid="team-heading">Meet Our Team</h2>
              <p className="text-gray-400" data-testid="team-description">Experts dedicated to your security</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={member.id} className="bg-[#1A1A1D] border-[#00C7C0]/20 text-center" data-testid={`team-member-${index}`}>
                  <CardContent className="p-6">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-2 border-[#00C7C0]"
                        data-testid={`team-member-image-${index}`}
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-gradient-to-br from-[#00C7C0] to-[#00A4FF] flex items-center justify-center">
                        <Users size={48} className="text-white" />
                      </div>
                    )}
                    <h3 className="text-xl font-semibold mb-1 text-white" data-testid={`team-member-name-${index}`}>{member.name}</h3>
                    <p className="text-[#F47A1F] text-sm mb-3" data-testid={`team-member-title-${index}`}>{member.title}</p>
                    <p className="text-gray-400 text-sm" data-testid={`team-member-bio-${index}`}>{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default About;
