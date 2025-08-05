import React, { useState } from 'react';
import { Heart, CreditCard, DollarSign, Users, Star, Mail, Phone, ExternalLink, Calendar } from 'lucide-react';

const DonatePage = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');

    const donationAmounts = [25, 50, 100, 250, 500, 1000];

    const handleDonate = (amount) => {
        const donationAmount = amount || customAmount;
        if (donationAmount) {
            window.open(`https://secure.actblue.com/donate/friends-of-penny-wegman-1?amount=${donationAmount}`, '_blank');
        } else {
            window.open('https://secure.actblue.com/donate/friends-of-penny-wegman-1', '_blank');
        }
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

    const impactItems = [
        {
            icon: <Users className="text-purple-400" size={24} />,
            title: "Community Outreach",
            description: "Connect with voters across Kane County through town halls and community events",
            amount: "$25"
        },
        {
            icon: <Star className="text-indigo-400" size={24} />,
            title: "Campaign Materials",
            description: "Print yard signs, flyers, and promotional materials to spread our message",
            amount: "$50"
        },
        {
            icon: <Calendar className="text-cyan-400" size={24} />,
            title: "Event Hosting",
            description: "Organize fundraising events and community gatherings",
            amount: "$100"
        },
        {
            icon: <Heart className="text-pink-400" size={24} />,
            title: "Full Campaign Support",
            description: "Comprehensive support for all campaign activities and operations",
            amount: "$250+"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100">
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
                            Every Penny Counts!
                        </span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-light text-slate-300 mb-8">
                        Support Penny Wegman for Kane County Treasurer
                    </h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto">
                        Your contribution helps us build a stronger, more fiscally responsible Kane County.
                        Together, we can make every penny count for our community's future.
                    </p>
                </div>
            </section>

            {/* Fundraiser Image Section */}
            <section className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 text-center">
                    <div className="w-full max-w-2xl mx-auto mb-6">
                        <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl p-8 border-2 border-purple-500/30">
                            <Calendar className="mx-auto mb-4 text-purple-400" size={48} />
                            <h3 className="text-2xl font-bold mb-4">Join Our Fundraising Events</h3>
                            <p className="text-slate-300 mb-6">
                                Can't attend an event? Show your support with a donation and help us reach our goals!
                            </p>
                            <button
                                onClick={() => handleDonate()}
                                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 mx-auto"
                            >
                                <Heart size={24} />
                                DONATE NOW
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Donation Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
                            <div className="flex items-center gap-3 mb-8">
                                <DollarSign className="text-purple-400" size={32} />
                                <h2 className="text-3xl font-bold">Make a Contribution</h2>
                            </div>

                            {/* Donation Amounts */}
                            <div className="mb-8">
                                <h3 className="text-xl font-semibold mb-4">Choose Your Amount</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                                    {donationAmounts.map((amount) => (
                                        <button
                                            key={amount}
                                            onClick={() => {
                                                setSelectedAmount(amount);
                                                setCustomAmount('');
                                            }}
                                            className={`p-4 rounded-xl border-2 transition-all duration-300 font-semibold ${selectedAmount === amount
                                                    ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                                                    : 'border-slate-600 hover:border-purple-500/50 hover:bg-purple-600/10'
                                                }`}
                                        >
                                            ${amount}
                                        </button>
                                    ))}
                                </div>

                                {/* Custom Amount */}
                                <div className="mb-6">
                                    <label htmlFor="custom-amount" className="block text-sm font-medium text-slate-300 mb-2">
                                        Custom Amount
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                                        <input
                                            type="number"
                                            id="custom-amount"
                                            value={customAmount}
                                            onChange={(e) => {
                                                setCustomAmount(e.target.value);
                                                setSelectedAmount(null);
                                            }}
                                            className="w-full pl-8 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-slate-100 placeholder-slate-400"
                                            placeholder="Enter custom amount"
                                            min="1"
                                        />
                                    </div>
                                </div>

                                {/* Donate Button */}
                                <button
                                    onClick={() => handleDonate(selectedAmount)}
                                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                                >
                                    <CreditCard size={24} />
                                    Contribute ${selectedAmount || customAmount || '...'}
                                </button>
                            </div>

                            {/* Impact Section */}
                            <div className="border-t border-slate-700 pt-8">
                                <h3 className="text-2xl font-bold mb-6">Your Impact</h3>
                                <div className="grid gap-6">
                                    {impactItems.map((item, index) => (
                                        <div key={index} className="bg-gradient-to-r from-slate-700/30 to-slate-600/30 border border-slate-600/50 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 bg-slate-700/50 rounded-lg">
                                                    {item.icon}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h4 className="font-bold text-lg">{item.title}</h4>
                                                        <span className="text-purple-400 font-semibold">{item.amount}</span>
                                                    </div>
                                                    <p className="text-slate-300">{item.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="text-center mt-8">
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
                        {/* Quick Donate */}
                        <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-xl p-6 text-center">
                            <Heart className="mx-auto mb-4 text-purple-400" size={32} />
                            <h4 className="font-bold text-lg mb-2">Quick Donation</h4>
                            <p className="text-slate-400 text-sm mb-6">
                                Fast and secure donation processing
                            </p>
                            <div className="space-y-3">
                                {[25, 50, 100].map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => handleDonate(amount)}
                                        className="w-full bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 hover:border-purple-500/60 text-purple-300 font-medium py-3 px-4 rounded-lg transition-all duration-300"
                                    >
                                        Donate ${amount}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Candidate Photo
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-center">
              <div className="w-48 h-48 mx-auto mb-4 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border-2 border-purple-500/30">
                <span className="text-4xl font-bold text-purple-400">PW</span>
              </div>
              <p className="font-medium">
                Penny Wegman<br />
                <span className="text-purple-400">Candidate for Kane County Treasurer</span>
              </p>
            </div> */}

                        {/* Contact for Yard Sign */}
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

                        {/* Campaign Stats */}
                        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                            <h4 className="font-bold mb-4">Campaign Goals</h4>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-slate-400">Fundraising Goal</span>
                                        <span className="text-sm text-purple-400">75%</span>
                                    </div>
                                    <div className="w-full bg-slate-700 rounded-full h-2">
                                        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                                    </div>
                                </div>
                                <div className="text-center pt-4 border-t border-slate-700">
                                    <p className="text-slate-400 text-sm">Every contribution helps us reach our goals!</p>
                                </div>
                            </div>
                        </div>

                        {/* Legal Disclaimer */}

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

export default DonatePage;