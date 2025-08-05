import React from 'react';
import { Mail, Phone, ExternalLink, Award, GraduationCap, Heart } from 'lucide-react';

const AboutPage = () => {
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

  const experienceItems = [
    {
      title: "Kane County Board",
      description: "Commissioner (Jobs, Agriculture; Former Finance, Executive and Chair of Energy and Environment Committees)",
      icon: "🏛️"
    },
    {
      title: "Kane County Forest Preserve",
      description: "Treasurer & Commissioner (Finance and Executive Committees)",
      icon: "🌲"
    },
    {
      title: "Kane County Democratic Women",
      description: "Vice-Chair",
      icon: "👥"
    },
    {
      title: "Gail Borden Library Board",
      description: "Former Trustee",
      icon: "📚"
    },
    {
      title: "Kane County Regional School Board",
      description: "Former President of Trustees",
      icon: "🎓"
    },
    {
      title: "Habitat for Humanity Restore",
      description: "Volunteer",
      icon: "🏠"
    }
  ];

  const educationItems = [
    "Elgin High School Class of 1995",
    "Southwest Missouri University – Bachelors in Political Science",
    "Keller Graduate School – Masters in Business Administration",
    "Certified Illinois Assessing Officer",
    "Licensed Real Estate Broker"
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-indigo-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              About Penny Wegman
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Experienced leader dedicated to serving Kane County with integrity and fiscal responsibility
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Primary Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Bio Section with Photo */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <div className="w-full h-80 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border-2 border-purple-500/30">
                    <span className="text-6xl font-bold text-purple-400"><img src="../../../public/image4.jpg" alt="PW" /></span>
                  </div>
                </div>

                <div className="md:w-2/3 space-y-4 text-slate-300 leading-relaxed">
                  <p className="text-lg font-medium text-purple-300">
                    I provide the necessary services as expeditiously and economically as can be done
                    while providing the same services on an equal basis to all people.
                  </p>

                  <p>
                    My experience includes serving on the Kane County Board, serving as the Treasurer
                    of the Kane County Forest Preserve, and Vice-Chair of the Kane County Democratic
                    Women organization. I formerly served as a Gail Borden Public Library Trustee and
                    President of the Kane County Regional School Board.
                  </p>

                  <p>
                    I have lived in Elgin since 1980. I graduated from Elgin High School, attended Elgin
                    Community College, received a Bachelor of Science Degree in Political Science from
                    Southwest Missouri in Springfield, Missouri, and received my MBA from Keller Graduate
                    School in 2017, with honors. I am also a Certified Illinois Assessment Officer through
                    the Illinois Department of Revenue.
                  </p>

                  <p className="font-semibold text-purple-300">
                    Penny Wegman is your Candidate for Kane County Treasurer and appreciates your support!
                  </p>

                  <p>
                    I have chosen to stay in Kane County because it is a great place for my family to live
                    and I want to give back to my community.
                  </p>
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <Award className="text-purple-400" size={32} />
                <h2 className="text-3xl font-bold">Experience</h2>
              </div>

              <div className="grid gap-4">
                {experienceItems.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-600/10 to-indigo-600/10 border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl" role="img" aria-hidden="true">{item.icon}</span>
                      <div>
                        <h3 className="font-bold text-slate-100 text-lg mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="text-indigo-400" size={32} />
                <h2 className="text-3xl font-bold">Education & Qualifications</h2>
              </div>

              <div className="space-y-4">
                {educationItems.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-indigo-600/10 to-purple-600/10 border border-indigo-500/20 rounded-lg p-4 hover:border-indigo-500/40 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                      <p className="text-slate-300 font-medium">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-6">Follow Our Campaign Journey</h3>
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
              <Heart className="mx-auto mb-4 text-purple-400" size={32} />
              <h4 className="font-bold text-lg mb-2">Every Penny Counts!</h4>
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

            {/* Contact Card */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <h4 className="font-bold mb-4 text-center">Request Yard Sign</h4>
              <p className="text-slate-400 text-sm mb-6 text-center">
                Show your support with a yard sign. Contact us today!
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleEmail}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={18} />
                  Send Email
                </button>

                <button
                  onClick={handlePhone}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={18} />
                  Call: 224-402-9887
                </button>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <h4 className="font-bold mb-4">Quick Facts</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Elgin Resident Since:</span>
                  <span className="text-purple-300">1980</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Education:</span>
                  <span className="text-purple-300">MBA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Certifications:</span>
                  <span className="text-purple-300">IAO, Broker</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Role:</span>
                  <span className="text-purple-300">County Board</span>
                </div>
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

export default AboutPage;