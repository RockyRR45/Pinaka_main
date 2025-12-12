import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { settingsAPI, pagesAPI } from '../utils/api';

const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [pageContent, setPageContent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [settingsRes, pageRes] = await Promise.all([
        settingsAPI.getSettings(),
        pagesAPI.getPage('contact'),
      ]);
      setSettings(settingsRes.data);
      setPageContent(pageRes.data.content);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen cyber-grid">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4" data-testid="contact-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-glow-cyan" data-testid="contact-hero-heading">
              {pageContent?.hero_heading || 'Get in Touch'}
            </h1>
            <p className="text-base sm:text-lg text-gray-400" data-testid="contact-hero-description">
              {pageContent?.hero_description || "Ready to secure your digital future? Let's start the conversation."}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding px-4" data-testid="contact-content">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid="contact-form-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-white" data-testid="contact-form-heading">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300" data-testid="name-label">Name</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-[#0C0C0E] border-[#00C7C0]/30 text-white"
                      placeholder="Your name"
                      data-testid="name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300" data-testid="email-label">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-[#0C0C0E] border-[#00C7C0]/30 text-white"
                      placeholder="your@email.com"
                      data-testid="email-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300" data-testid="phone-label">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-[#0C0C0E] border-[#00C7C0]/30 text-white"
                      placeholder="+1 234 567 8900"
                      data-testid="phone-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300" data-testid="message-label">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-[#0C0C0E] border-[#00C7C0]/30 text-white"
                      placeholder="Tell us about your needs..."
                      data-testid="message-input"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#F47A1F] to-[#D44F1A] hover:from-[#F4A623] hover:to-[#F47A1F] text-white font-medium py-6 rounded-full"
                    data-testid="submit-button"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8" data-testid="contact-info">
              <Card className="bg-[#1A1A1D] border-[#00C7C0]/20" data-testid="contact-details-card">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6 text-white" data-testid="contact-details-heading">Contact Information</h2>
                  <div className="space-y-6">
                    {settings?.contact_email && (
                      <div className="flex items-start space-x-4" data-testid="contact-email-info">
                        <div className="w-12 h-12 rounded-lg bg-[#00C7C0]/20 flex items-center justify-center flex-shrink-0">
                          <Mail className="text-[#00C7C0]" size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1 text-white">Email</h3>
                          <p className="text-gray-400 text-sm">{settings.contact_email}</p>
                        </div>
                      </div>
                    )}
                    
                    {settings?.contact_phone && (
                      <div className="flex items-start space-x-4" data-testid="contact-phone-info">
                        <div className="w-12 h-12 rounded-lg bg-[#F47A1F]/20 flex items-center justify-center flex-shrink-0">
                          <Phone className="text-[#F47A1F]" size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1 text-white">Phone</h3>
                          <p className="text-gray-400 text-sm">{settings.contact_phone}</p>
                        </div>
                      </div>
                    )}
                    
                    {settings?.location && (
                      <div className="flex items-start space-x-4" data-testid="contact-location-info">
                        <div className="w-12 h-12 rounded-lg bg-[#FFC856]/20 flex items-center justify-center flex-shrink-0">
                          <MapPin className="text-[#FFC856]" size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1 text-white">Location</h3>
                          <p className="text-gray-400 text-sm">{settings.location}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {settings?.whatsapp_number && (
                <Card className="bg-gradient-to-r from-[#00C7C0] to-[#00A4FF] border-0" data-testid="whatsapp-card">
                  <CardContent className="p-8 text-center">
                    <MessageCircle size={48} className="mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2" data-testid="whatsapp-heading">Quick WhatsApp Contact</h3>
                    <p className="mb-4 text-sm" data-testid="whatsapp-description">Get instant support via WhatsApp</p>
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-white text-[#00C7C0] hover:bg-gray-100 font-medium px-8 py-6 rounded-full"
                      data-testid="whatsapp-button"
                    >
                      <a
                        href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Chat on WhatsApp
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
