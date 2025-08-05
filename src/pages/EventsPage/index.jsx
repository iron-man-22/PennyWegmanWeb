import React, { useState } from 'react';
import { Mail, Phone, ExternalLink, Heart, Calendar, MapPin, Clock, Users } from 'lucide-react';

const EventsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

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

  // Sample events data
  const events = [
    {
      id: 1,
      title: "Community Meet & Greet",
      date: "2024-08-15",
      time: "6:00 PM - 8:00 PM",
      location: "Elgin Community Center",
      address: "100 Symphony Way, Elgin, IL 60120",
      description: "Join Penny for an informal meet and greet. Learn about her vision for Kane County and ask questions about the treasurer position.",
      type: "Meet & Greet",
      capacity: "50 people"
    },
    {
      id: 2,
      title: "Kane County Fiscal Responsibility Forum",
      date: "2024-08-22",
      time: "7:00 PM - 9:00 PM",
      location: "Aurora Public Library",
      address: "1 East Benton St, Aurora, IL 60505",
      description: "A town hall discussion on county finances, budget transparency, and fiscal responsibility. Penny will present her plans for modernizing the treasurer's office.",
      type: "Town Hall",
      capacity: "100 people"
    },
    {
      id: 3,
      title: "Campaign Fundraising Dinner",
      date: "2024-08-30",
      time: "5:30 PM - 9:00 PM",
      location: "The Meadowbrook Golf Club",
      address: "2800 W Lake St, Addison, IL 60101",
      description: "An elegant dinner event to support Penny's campaign. Special guest speakers and networking opportunities with local leaders.",
      type: "Fundraiser",
      capacity: "150 people"
    },
    {
      id: 4,
      title: "Young Professionals Networking Event",
      date: "2024-09-05",
      time: "6:30 PM - 8:30 PM",
      location: "Geneva Brewing Company",
      address: "514 W State St, Geneva, IL 60134",
      description: "Connect with young professionals while learning about local government. Casual atmosphere with appetizers and discussion.",
      type: "Networking",
      capacity: "75 people"
    },
    {
      id: 5,
      title: "Senior Citizens Coffee Hour",
      date: "2024-09-12",
      time: "10:00 AM - 12:00 PM",
      location: "St. Charles Senior Center",
      address: "300 Dunham Rd, St. Charles, IL 60174",
      description: "Join Penny for coffee and conversation about issues important to senior citizens in Kane County.",
      type: "Coffee Hour",
      capacity: "40 people"
    },
    {
      id: 6,
      title: "Election Day Victory Party",
      date: "2024-11-05",
      time: "8:00 PM - 11:00 PM",
      location: "The Herrington Inn & Spa",
      address: "15 S River Ln, Geneva, IL 60134",
      description: "Celebrate democracy and hopefully victory! Join us for election night results and celebration.",
      type: "Celebration",
      capacity: "200 people"
    }
  ];

  const getEventTypeColor = (type) => {
    const colors = {
      "Meet & Greet": "from-green-600/20 to-emerald-600/20 border-green-500/30",
      "Town Hall": "from-blue-600/20 to-cyan-600/20 border-blue-500/30",
      "Fundraiser": "from-purple-600/20 to-indigo-600/20 border-purple-500/30",
      "Networking": "from-orange-600/20 to-yellow-600/20 border-orange-500/30",
      "Coffee Hour": "from-amber-600/20 to-orange-600/20 border-amber-500/30",
      "Celebration": "from-pink-600/20 to-purple-600/20 border-pink-500/30"
    };
    return colors[type] || "from-slate-600/20 to-gray-600/20 border-slate-500/30";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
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
              Campaign Events
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-slate-300 mb-8">
            Join Penny on the Campaign Trail
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-8">
            Connect with fellow community members, learn about Penny's vision for Kane County, 
            and be part of the movement for fiscal responsibility and transparent government.
          </p>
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
              RSVP for Events
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="content" className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Primary Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Events List */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-100 mb-8 text-center">Upcoming Events</h3>
              
              {events.map((event, index) => (
                <div 
                  key={event.id} 
                  className={`bg-gradient-to-br ${getEventTypeColor(event.type)} backdrop-blur-sm border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer`}
                  onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="bg-slate-800/70 rounded-xl p-4 text-center min-w-[100px]">
                        <Calendar className="text-purple-400 mx-auto mb-2" size={24} />
                        <div className="text-sm font-semibold">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                        <div className="text-xl font-bold">
                          {new Date(event.date).getDate()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <h4 className="text-xl font-bold text-slate-100">{event.title}</h4>
                        <span className="text-xs bg-slate-700/50 text-slate-300 px-3 py-1 rounded-full mt-2 sm:mt-0 self-start">
                          {event.type}
                        </span>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-300 mb-4">
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-purple-400" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-indigo-400" />
                          <span>Capacity: {event.capacity}</span>
                        </div>
                        <div className="flex items-start gap-2 sm:col-span-2">
                          <MapPin size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">{event.location}</div>
                            <div className="text-slate-400">{event.address}</div>
                          </div>
                        </div>
                      </div>
                      
                      {selectedEvent === event.id && (
                        <div className="mt-4 pt-4 border-t border-slate-600/50">
                          <p className="text-slate-300 leading-relaxed mb-4">{event.description}</p>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEmail();
                              }}
                              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                            >
                              <Mail size={16} />
                              RSVP via Email
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePhone();
                              }}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                            >
                              <Phone size={16} />
                              Call to RSVP
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-2xl p-8 text-center">
              <h4 className="text-2xl font-bold mb-4">Can't Attend an Event?</h4>
              <p className="text-slate-300 mb-6">
                Your support still matters! Consider making a donation to help fund our campaign and spread our message throughout Kane County.
              </p>
              <button
                onClick={handleDonate}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
              >
                <Heart size={20} />
                Make a Donation
              </button>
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
            {/* <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-48 h-48 mx-auto mb-4 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border-2 border-purple-500/30">
                <span className="text-4xl font-bold text-purple-400">PW</span>
              </div>
              <p className="font-medium">
                Penny Wegman<br />
                <span className="text-purple-400">Kane County Treasurer Candidate</span>
              </p>
            </div> */}

            {/* Quick Contact */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <h4 className="font-bold mb-4 text-center">Event RSVP</h4>
              <p className="text-slate-400 text-sm mb-4 text-center">
                Reserve your spot at upcoming events
              </p>
              <div className="space-y-3">
                <button
                  onClick={handleEmail}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={16} />
                  Email RSVP
                </button>
                <button
                  onClick={handlePhone}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={16} />
                  Call to RSVP
                </button>
              </div>
            </div>

            {/* Event Types Legend */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <h4 className="font-bold mb-4 text-center">Event Types</h4>
              <div className="space-y-2 text-sm">
                {[
                  { type: "Meet & Greet", color: "bg-green-500" },
                  { type: "Town Hall", color: "bg-blue-500" },
                  { type: "Fundraiser", color: "bg-purple-500" },
                  { type: "Networking", color: "bg-orange-500" },
                  { type: "Coffee Hour", color: "bg-amber-500" },
                  { type: "Celebration", color: "bg-pink-500" }
                ].map(item => (
                  <div key={item.type} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-slate-300">{item.type}</span>
                  </div>
                ))}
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

export default EventsPage;