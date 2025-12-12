import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Image, Edit, Settings, BookOpen, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const AdminGuide = () => {
  const sections = [
    {
      icon: <Edit />,
      title: 'Updating Text Content',
      description: 'Log into the admin panel and navigate to the Pages section. Select the page you want to edit and update the content fields.',
      steps: ['Login to admin panel at /admin/login', 'Go to Pages section', 'Select page to edit (Home, About, Services, Contact)', 'Toggle between Simple Edit and Advanced (JSON) modes', 'Update content fields', 'Save changes'],
    },
    {
      icon: <Settings />,
      title: 'Editing Service Pages',
      description: 'Service sub-pages (MSP, Digital Marketing, IT Consulting, Cybersecurity) use the same content system as main pages.',
      steps: ['Service content is stored in Pages section', 'Currently displayed from hardcoded data', 'To customize: Edit page components in /app/frontend/src/pages/services/', 'Or add service-specific page entries in admin'],
    },
    {
      icon: <Image />,
      title: 'Replacing Images',
      description: 'Use the image upload feature in the admin panel to add new images. Delete old images and upload new ones.',
      steps: ['Go to admin panel', 'Navigate to content section', 'Click upload image', 'Select new image', 'Save'],
    },
    {
      icon: <FileText />,
      title: 'Managing Blogs',
      description: 'Create, edit, or delete blog posts from the Blogs section. Add featured images, categories, and tags.',
      steps: ['Go to Blogs section', 'Click Create New', 'Fill in details', 'Add featured image', 'Publish'],
    },
    {
      icon: <BookOpen />,
      title: 'Managing Case Studies',
      description: 'Add or edit case studies with problem, solution, and outcome details. Upload gallery images.',
      steps: ['Go to Case Studies', 'Create or edit entry', 'Fill all sections', 'Add images', 'Publish'],
    },
    {
      icon: <Settings />,
      title: 'Updating Site Settings',
      description: 'Change contact information, social links, and analytics IDs from the Settings page.',
      steps: ['Navigate to Settings', 'Update contact info', 'Add analytics IDs', 'Save changes'],
    },
    {
      icon: <Lock />,
      title: 'Managing SEO',
      description: 'Each page, blog, and case study has SEO fields. Update meta titles and descriptions for better search visibility.',
      steps: ['Edit any content', 'Scroll to SEO section', 'Add meta title', 'Add meta description', 'Save'],
    },
  ];

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      <section className="pt-32 pb-16 px-4" data-testid="admin-guide-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="admin-guide-heading">
              Admin <span className="text-[#FFC856]">Guide</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 mb-8" data-testid="admin-guide-description">
              Everything you need to know about managing your website content.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#00C7C0] to-[#00A4FF] hover:from-[#00A4FF] hover:to-[#0FF2E1] text-white px-8 py-6 rounded-full"
              data-testid="admin-login-btn"
            >
              <Link to="/admin/login">Go to Admin Panel</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding px-4" data-testid="admin-guide-sections">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections.map((section, index) => (
              <Card key={index} className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid={`guide-section-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 mb-4 rounded-full bg-[#00C7C0]/20 flex items-center justify-center text-[#00C7C0]">
                    {section.icon}
                  </div>
                  <h2 className="text-xl font-bold mb-3 text-white" data-testid={`guide-title-${index}`}>{section.title}</h2>
                  <p className="text-gray-400 text-sm mb-4" data-testid={`guide-description-${index}`}>{section.description}</p>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[#F47A1F]" data-testid={`guide-steps-title-${index}`}>Steps:</h3>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-400">
                      {section.steps.map((step, sIndex) => (
                        <li key={sIndex} data-testid={`guide-step-${index}-${sIndex}`}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding px-4 bg-[#0F0F12]" data-testid="admin-tips">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center" data-testid="admin-tips-heading">Important Tips</h2>
          <Card className="bg-[#1A1A1D] border-[#F47A1F]/20">
            <CardContent className="p-8">
              <ul className="space-y-3 text-gray-300">
                <li data-testid="tip-0">• <strong className="text-white">Always save your changes</strong> before navigating away</li>
                <li data-testid="tip-1">• <strong className="text-white">Use descriptive SEO titles</strong> (50-60 characters ideal)</li>
                <li data-testid="tip-2">• <strong className="text-white">Optimize images</strong> before uploading (recommended max 2MB)</li>
                <li data-testid="tip-3">• <strong className="text-white">Preview content</strong> before publishing</li>
                <li data-testid="tip-4">• <strong className="text-white">Keep backup copies</strong> of important content</li>
                <li data-testid="tip-5">• <strong className="text-white">Test links</strong> after making changes</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdminGuide;
