import React from 'react';
import { Mail, Phone, ExternalLink, Heart } from 'lucide-react';

const HomePage = () => {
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
      {/* Skip Link */}
      <a 
        href="#content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to content
      </a>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900/20 to-indigo-900/20 py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-purple-500/5" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(168,85,247,0.15) 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Penny Wegman
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-slate-300 mb-8">
            Candidate for Kane County Treasurer
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleDonate}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              <Heart size={20} />
              Support Campaign
            </button>
            <button
              onClick={handleEmail}
              className="border border-purple-500/50 hover:bg-purple-600/20 text-purple-300 hover:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="content" className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Primary Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-slate-100 mb-6">About Penny</h3>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p className="text-lg font-medium text-purple-300">
                  Providing necessary services expeditiously and economically while ensuring equal access for all people.
                </p>
                <p>
                  My experience includes serving on the Kane County Board, as Treasurer of the Kane County Forest Preserve, 
                  and Vice Co-Chair of the Kane County Democratic Women organization. I've also served as a Gail Borden 
                  Public Library Trustee and President of the Kane County Regional School Board.
                </p>
                <p>
                  A lifelong Elgin resident since 1980, I'm an Elgin High School graduate with a Bachelor's in Political 
                  Science from Southwest Missouri University and an MBA from Keller Graduate School (2017, with honors). 
                  I'm also a Certified Illinois Assessment Officer.
                </p>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/30 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="text-purple-400" size={24} />
                  <h4 className="text-lg font-semibold">Call Direct</h4>
                </div>
                <button
                  onClick={handlePhone}
                  className="text-purple-300 hover:text-purple-200 font-medium text-lg transition-colors"
                >
                  224-402-9887
                </button>
              </div>

              <div className="bg-gradient-to-br from-indigo-600/20 to-cyan-600/20 border border-indigo-500/30 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Mail className="text-indigo-400" size={24} />
                  <h4 className="text-lg font-semibold">Email</h4>
                </div>
                <button
                  onClick={handleEmail}
                  className="text-indigo-300 hover:text-indigo-200 font-medium text-sm transition-colors break-all"
                >
                  pennywegman@gmail.com
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-6">Follow the Campaign</h4>
              <div className="flex justify-center gap-4">
                <button
                  onClick={handleFacebook}
                  className="bg-slate-800 hover:bg-blue-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-blue-500"
                  title="Facebook"
                >
                  <ExternalLink size={24} className="text-slate-400 hover:text-white" />
                </button>
                <button
                  onClick={handlePhone}
                  className="bg-slate-800 hover:bg-green-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-green-500"
                  title="Phone"
                >
                  <Phone size={24} className="text-slate-400 hover:text-white" />
                </button>
                <button
                  onClick={handleEmail}
                  className="bg-slate-800 hover:bg-purple-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-purple-500"
                  title="Email"
                >
                  <Mail size={24} className="text-slate-400 hover:text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Donate Widget */}
            <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-xl p-6 text-center">
              <h4 className="font-bold text-lg mb-4">Every Penny Counts!</h4>
              <p className="text-slate-400 text-sm mb-6">Support Penny Wegman for Kane County Treasurer</p>
              <button
                onClick={handleDonate}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                DONATE NOW
              </button>
            </div>

            {/* Candidate Photo */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-48 h-48 mx-auto mb-4 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border-2 border-purple-500/30">
                <span className="text-4xl font-bold text-purple-400"><img src="../../../public/image4.jpg" alt="PW" /></span>
              </div>
              <p className="font-medium">
                Penny Wegman<br />
                <span className="text-purple-400">Kane County Treasurer Candidate</span>
              </p>
            </div>

            {/* Quick Contact */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <h4 className="font-bold mb-4 text-center">Request Yard Sign</h4>
              <p className="text-slate-400 text-sm mb-4 text-center">
                Show your support with a yard sign
              </p>
              <div className="space-y-3">
                <button
                  onClick={handleEmail}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={16} />
                  Email Request
                </button>
                <button
                  onClick={handlePhone}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={16} />
                  Call Now
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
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

export default HomePage;
