import React from 'react';
import { Mail, Phone, ExternalLink, Heart } from 'lucide-react';

const NewsPage = () => {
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
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to content
      </a>

      <section className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-indigo-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              News
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Latest updates and endorsements from Penny Wegman's campaign
          </p>
        </div>
      </section>

      <main id="content" className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Additional articles and endorsements go here */}


            {/* Example Placeholder */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-slate-100 mb-4">More Endorsements Coming Soon...</h2>
              <p className="text-slate-400">Stay tuned for the latest updates from the campaign trail.</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Every Penny Counts</h3>
              <p className="text-sm text-slate-300 mb-4">
                Click below to support Penny Wegman - Candidate for Kane County Treasurer
              </p>
              <button onClick={handleDonate} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg">
                DONATE
              </button>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Want a Yard Sign?</h3>
              <p className="text-sm text-slate-300 mb-4">
                Contact Penny Wegman by email or phone below.
              </p>
              <div className="flex justify-center gap-4">
                <button onClick={handleEmail} className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-white flex items-center gap-2">
                  <Mail size={18} /> Email
                </button>
                <button onClick={handlePhone} className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg text-white flex items-center gap-2">
                  <Phone size={18} /> Call
                </button>
              </div>
            </div>



            <div className="flex justify-center gap-6 mt-4">
              <button onClick={handleFacebook} className="text-blue-500 hover:text-blue-400">
                <ExternalLink size={24} />
              </button>
            </div>
          </div>
        </div>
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
      </main>
    </div>
  );
};

export default NewsPage;