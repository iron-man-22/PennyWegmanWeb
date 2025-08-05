import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Heart } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    requestYardSign: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = () => {
    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || 'Contact from Campaign Website');
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Yard Sign Request: ${formData.requestYardSign ? 'Yes' : 'No'}\n\n` +
      `Message:\n${formData.message}`
    );
    window.open(`mailto:pennywegman@gmail.com?subject=${subject}&body=${body}`);
  };

  const handleDonate = () => {
    window.open('https://secure.actblue.com/donate/friends-of-penny-wegman-1', '_blank');
  };

  const handleEmail = () => {
    window.open('mailto:pennywegman@gmail.com', '_blank');
  };

  const handlePhone = () => {
    window.open('tel:224-402-9887', '_blank');
  };

  const handleFacebook = () => {
    window.open('https://www.facebook.com/Friends-of-Penny-Wegman-546430138844391', '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Skip Link for Accessibility */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to content
      </a>

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-indigo-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Contact Penny Wegman
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300">
            Get in touch with your future Kane County Treasurer
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main id="content" className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Contact Form */}
          <div className="flex-1 lg:w-2/3">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-slate-100 mb-6">Send Us a Message</h2>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-100 placeholder-slate-400"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-100 placeholder-slate-400"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-100 placeholder-slate-400"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-100"
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Yard Sign Request">Yard Sign Request</option>
                      <option value="Volunteer Opportunity">Volunteer Opportunity</option>
                      <option value="Event Information">Event Information</option>
                      <option value="Media Inquiry">Media Inquiry</option>
                      <option value="Endorsement">Endorsement</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-100 placeholder-slate-400 resize-vertical"
                    placeholder="Please share your message, questions, or how you'd like to get involved with the campaign..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="requestYardSign"
                    name="requestYardSign"
                    checked={formData.requestYardSign}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-slate-600 rounded bg-slate-700"
                  />
                  <label htmlFor="requestYardSign" className="ml-2 block text-sm text-slate-300">
                    I would like to request a yard sign to show my support
                  </label>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/30 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="text-purple-400" size={24} />
                  <h3 className="text-lg font-bold text-slate-100">Phone</h3>
                </div>
                <button
                  onClick={handlePhone}
                  className="text-purple-300 hover:text-purple-200 font-medium text-lg hover:underline"
                >
                  224-402-9887
                </button>
                <p className="text-sm text-slate-400 mt-2">
                  Available Monday - Friday, 9 AM - 6 PM
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-600/20 to-cyan-600/20 border border-indigo-500/30 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Mail className="text-indigo-400" size={24} />
                  <h3 className="text-lg font-bold text-slate-100">Email</h3>
                </div>
                <button
                  onClick={handleEmail}
                  className="text-indigo-300 hover:text-indigo-200 font-medium hover:underline break-all"
                >
                  pennywegman@gmail.com
                </button>
                <p className="text-sm text-slate-400 mt-2">
                  We respond within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className="space-y-8">
              {/* Campaign Info */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-slate-100">Campaign Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-purple-400 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-slate-100">Serving Kane County</p>
                      <p className="text-slate-400 text-sm">Elgin, Illinois and surrounding areas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="text-purple-400 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-slate-100">Office Hours</p>
                      <p className="text-slate-400 text-sm">Monday - Friday: 9 AM - 6 PM</p>
                      <p className="text-slate-400 text-sm">Saturday: 10 AM - 2 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Donate Widget */}
              <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-xl p-6 text-center">
                <Heart className="mx-auto mb-4 text-purple-400" size={32} />
                <h4 className="font-bold text-lg mb-2 text-slate-100">Every Penny Counts!</h4>
                <p className="text-slate-400 text-sm mb-6">
                  Support Penny Wegman for Kane County Treasurer
                </p>
                <button
                  onClick={handleDonate}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  DONATE NOW
                </button>
              </div>

              {/* Candidate Photo */}
{/*               <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
                <div className="w-48 h-48 mx-auto mb-4 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border-2 border-purple-500/30">
                  <span className="text-4xl font-bold text-purple-400"><img src="../../../public/image4.jpg" alt="" /></span>
                </div>
                <p className="font-medium text-slate-100">
                  Penny Wegman<br />
                  <span className="text-purple-400">Candidate for Kane County Treasurer</span>
                </p>
              </div> */}

              {/* Social Media */}
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-slate-100 mb-4 text-center">
                  Follow Our Campaign
                </h3>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleFacebook}
                    className="bg-slate-700 hover:bg-blue-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-600 hover:border-blue-500"
                    title="Facebook"
                  >
                    <Mail size={24} className="text-slate-400 hover:text-white" />
                  </button>
                  <button
                    onClick={handlePhone}
                    className="bg-slate-700 hover:bg-green-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-600 hover:border-green-500"
                    title="Phone"
                  >
                    <Phone size={24} className="text-slate-400 hover:text-white" />
                  </button>
                  <button
                    onClick={handleEmail}
                    className="bg-slate-700 hover:bg-purple-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-600 hover:border-purple-500"
                    title="Email"
                  >
                    <Mail size={24} className="text-slate-400 hover:text-white" />
                  </button>
                </div>
              </div>

              {/* Legal Disclaimer */}
              {/* <div className="bg-slate-800/30 border border-slate-700/30 rounded-xl p-6">
                <p className="text-xs text-slate-500 leading-relaxed">
                  This site is paid for by Friends of Penny Wegman. Reports filed with the State Board of Elections 
                  available at{' '}
                  <a 
                    href="https://www.elections.il.gov/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 underline"
                  >
                    www.elections.il.gov
                  </a>
                </p>
              </div> */}
            </div>
          </aside>
        </div>
        
      </main>
      <footer className="bg-slate-800/50 border-t border-slate-700/50 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            <p className="text-slate-400">Paid for by Friends of Penny Wegman</p>
            <p className="text-xs text-slate-500">
              Reports filed with the State Board of Elections available at{' '}
              <a
                href="https://www.elections.il.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 underline"
              >
                www.elections.il.gov
              </a>
            </p>
            <p className="text-xs text-slate-500">
              © 2024 Penny Wegman for Kane County Treasurer
            </p>
          </div>
        </footer>
    </div>
  );
};

export default ContactPage;
