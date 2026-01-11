import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, Clock, Heart, Calendar, UtensilsCrossed } from 'lucide-react';
import Button from '../../components/ui/Button';

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="py-20 md:py-32 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight max-w-4xl mx-auto leading-[1.2] md:leading-[1.1]">
                        Find the perfect cook for your <br />
                        <span className="text-primary block mt-4 md:mt-6">home.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
                        Connect with verified experienced cooks in your neighborhood for daily meals or special occasions.
                    </p>

                    <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link to="/cooks" className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl border-2 border-slate-100 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-left">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Calendar size={24} className="text-primary group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-1">Monthly Subscription</h3>
                            <p className="text-sm text-slate-500 text-center">Hire a regular cook for your daily meals</p>
                        </Link>

                        <Link to="/cooks" className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl border-2 border-slate-100 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-left">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <UtensilsCrossed size={24} className="text-primary group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-1">Cook for Today</h3>
                            <p className="text-sm text-slate-500 text-center">Book a professional for a special meal</p>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-background-subtle">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <FeatureCard
                            icon={<ShieldCheck size={32} className="text-primary" />}
                            title="Verified Cooks"
                            description="Every cook is background checked and verified for hygiene and skills."
                        />
                        <FeatureCard
                            icon={<Clock size={32} className="text-primary" />}
                            title="Flexible Plans"
                            description="Book for a single meal, a day, or subscribe for monthly recurring plans."
                        />
                        <FeatureCard
                            icon={<Heart size={32} className="text-primary" />}
                            title="Home Style Food"
                            description="Enjoy authentic home-cooked meals prepared right in your kitchen."
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className="p-8 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300">
            <div className="mb-4 bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
            <p className="text-slate-500 leading-relaxed">{description}</p>
        </div>
    );
};

export default Home;
