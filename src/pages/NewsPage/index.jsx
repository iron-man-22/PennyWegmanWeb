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
      {/* Skip Link */}
      <a 
        href="#content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to content
      </a>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900/20 to-indigo-900/20 py-16">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-purple-500/5" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(168,85,247,0.15) 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              News
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Latest updates and endorsements from Penny Wegman's campaign
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main id="content" className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Primary Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Daily Herald Endorsement */}
            <article className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Daily Herald
                </div>
                <h2 className="text-2xl font-bold text-slate-100">Daily Herald endorses Penny Wegman</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl p-4 mb-2 border border-purple-500/30">
                    <img 
                      className="w-full h-48 object-cover rounded-lg" 
                      src="./image4.jpg" 
                      alt="Penny Wegman"
                    />
                  </div>
                  <p className="text-sm text-slate-300">Penny Wegman</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-xl p-4 mb-2 border border-red-500/30">
                    <img 
                      className="w-full h-48 object-cover rounded-lg" 
                      src="./image5.jpg" 
                      alt="Gretchen Butler"
                    />
                  </div>
                  <p className="text-sm text-slate-300">Gretchen Butler</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  In the Nov. 5 election, Republican Gretchen Butler of St. Charles is challenging
                  incumbent Democrat Penny Wegman of Elgin in the race for Candidate for Kane County Treasurer.
                </p>
                <p>
                  In seeking a second term, Wegman cites her experience as county auditor since 2020
                  and having earned a master's degree in business administration in 2016.
                </p>
                <p>
                  Butler points to her 25 years of business experience — some of that owning a
                  hardware store and running all the financials.
                </p>
                <p>
                  Both agree on the importance of the auditor remaining independent of other county
                  officials and offices in order to provide objective oversight.
                </p>
                <p>
                  If elected, Butler intends to implement strategies to streamline operations and
                  reduce expenses within the office.
                </p>
                <p className="italic border-l-4 border-slate-600 pl-4 bg-slate-800/30 py-2 rounded">
                  "My goal is to optimize resource allocation, which will ultimately result in cost
                  savings and put more money back into the pockets of the citizens of Kane County,"
                  Butler said.
                </p>
                <p>
                  During Wegman's term, her office increased access to the Online County Checkbook,
                  developed an internship program, identified and helped the county board close policy
                  gaps and created a Purchase Card Audit process that increased transparency and
                  revenue. The office also received an International Association of Governmental
                  Officials Innovator Award.
                </p>
                <p>
                  Wegman points to her accomplishments during her term, as well as prior experience on
                  the Kane County Board, and wants to increase transparency on how tax dollars are
                  spent. During her term, the office received an International Association of
                  Governmental Officials Innovator Award.
                </p>
                <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-xl p-4 mt-6">
                  <p className="font-semibold text-purple-300 text-lg">
                    Butler is qualified, but Wegman's experience and accomplishments during her term
                    give her the edge. Wegman is endorsed.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700">
                <p className="text-sm text-slate-400">
                  Source: <a href="https://archive.ph/2024.10.17-134933/https://www.dailyherald.com/20241017/endorsements/endorsement-penny-wegman-for-kane-auditor/" 
                            target="_blank" rel="noopener noreferrer" 
                            className="text-purple-400 hover:text-purple-300 underline inline-flex items-center gap-1">
                    Daily Herald <ExternalLink size={14} />
                  </a>
                </p>
              </div>
            </article>

            {/* International Award Article */}
            <article className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Heart size={16} />
                  Award
                </div>
                <h2 className="text-2xl font-bold text-slate-100">
                  Candidate for Kane County Treasurer Penny Wegman receives international award
                </h2>
              </div>
              
              <h4 className="text-lg text-purple-400 mb-6 font-medium">
                Innovator Award recognizes Wegman's changes to county credit card use, documentation
              </h4>

              <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-xl p-4 mb-6">
                <img 
                  className="w-full rounded-lg mb-4" 
                  src="./image6.png" 
                  alt="Penny Wegman receives award"
                />
                <p className="text-xs text-slate-400 italic">
                  Candidate for Kane County Treasurer Penny Wegman received a national award from the 
                  International Association of Government Officials at its annual conference in New Orleans. 
                  (Provided by Penny Wegman)
                </p>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  Candidate for Kane County Treasurer Penny Wegman recently received the <span className="text-purple-400 font-semibold">Innovator Award</span> from the
                  International Association of Government Officials at the annual conference in New Orleans.
                </p>
                <p>
                  The award recognized Wegman's work for the Kane County Procurement Card Program.
                </p>
                <p>
                  Procurement cards – known as p-cards – are credit cards issued to department heads and office holders.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700">
                <p className="text-sm text-slate-400">
                  Source: <a href="https://www.shawlocal.com/kane-county-chronicle/2024/07/30/kane-auditor-penny-wegman-receives-national-award/?utm_campaign=snd-autopilot&utm_medium=social&utm_source=facebook_KaneCountyChronicle" 
                            target="_blank" rel="noopener noreferrer" 
                            className="text-purple-400 hover:text-purple-300 underline inline-flex items-center gap-1">
                    Shaw Local <ExternalLink size={14} />
                  </a>
                </p>
              </div>
            </article>

            {/* Endorsement Images Section */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-slate-100 mb-6 text-center">Additional Endorsements</h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { id: 1, title: "Endorsement 1", src: "./image7.png" },
                  { id: 2, title: "Endorsement 2", src: "./image8.png" },
                  { id: 3, title: "Endorsement 3", src: "./image9.png" },
                  { id: 4, title: "Endorsement 4", src: "./image10.png" }
                ].map((endorsement) => (
                  <div key={endorsement.id} className="bg-gradient-to-br from-slate-700/50 to-slate-600/50 border border-slate-600/50 rounded-xl p-4">
                    <img 
                      className="w-full rounded-lg" 
                      src={endorsement.src} 
                      alt={endorsement.title}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-6">Follow the Campaign Trail!</h4>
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

            {/* Campaign Photo */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl p-4 mb-4 border-2 border-purple-500/30">
                <img 
                  className="w-full rounded-lg" 
                  src="img/copyof-4875.png" 
                  alt="Penny Wegman"
                />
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
                If you would like to host a yard sign to show your support, please feel free to contact me
              </p>
              <div className="space-y-3">
                <button
                  onClick={handleEmail}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={16} />
                  CLICK TO SEND EMAIL
                </button>
                <button
                  onClick={handlePhone}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={16} />
                  PHONE: 224-402-9887
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800/50 border-t border-slate-700/50 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-slate-400">This site is paid for by Friends of Penny Wegman</p>
          <p className="text-xs text-slate-500">
            A copy of our report filed with the State Board of Elections is (or will be) available on the Board's official website{' '}
            <a 
              href="https://www.elections.il.gov/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 underline"
            >
              www.elections.il.gov
            </a>{' '}
            or for purchase from the State Board of Elections, Springfield, Illinois
          </p>
          <p className="text-xs text-slate-500">
            © 2024 Penny Wegman for Kane County Treasurer
          </p>
        </div>
      </footer>
    </div>
  );
};

export default NewsPage;