import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Linkedin, Apple, Play } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-12 font-sans">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 px-2">
                    {/* Company Column */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 text-lg">Company</h4>
                        <ul className="space-y-4">
                            <li><Link to="#" className="text-slate-500 hover:text-black transition-colors text-[15px]">About us</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-black transition-colors text-[15px]">Terms & conditions</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-black transition-colors text-[15px]">Privacy policy</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-black transition-colors text-[15px]">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Customers Column */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 text-lg">For customers</h4>
                        <ul className="space-y-4">
                            <li><Link to="#" className="text-slate-500 hover:text-black transition-colors text-[15px]">Our Achievements</Link></li>
                            <li><Link to="/help" className="text-slate-500 hover:text-black transition-colors text-[15px]">Contact us</Link></li>
                        </ul>
                    </div>

                    {/* Professionals Column */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 text-lg">For Cooks</h4>
                        <ul className="space-y-4">
                            <li><Link to="/register-cook" className="text-slate-500 hover:text-black transition-colors text-[15px]">Register as a cook</Link></li>
                        </ul>
                    </div>

                    {/* Social & Apps Column */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6 text-lg">Social links</h4>
                        <div className="flex gap-4 mb-8">
                            <SocialIcon icon={<Twitter size={18} />} />
                            <SocialIcon icon={<Facebook size={18} />} />
                            <SocialIcon icon={<Instagram size={18} />} />
                            <SocialIcon icon={<Linkedin size={18} />} />
                        </div>

                        <div className="space-y-3">
                            <AppStoreButton
                                icon={<Apple size={24} fill="currentColor" />}
                                store="App Store"
                                sub="Download on the"
                            />
                            <AppStoreButton
                                icon={<Play size={22} fill="currentColor" className="ml-0.5" />}
                                store="Google Play"
                                sub="GET IT ON"
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm italic">
                    <p>&copy; {new Date().getFullYear()} Cookzit. Inspired by excellence.</p>
                    <div className="flex gap-6 uppercase tracking-widest text-[10px] font-bold">
                        <span>Bengaluru</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white hover:border-black transition-all duration-300">
        {icon}
    </a>
);

const AppStoreButton = ({ icon, store, sub }) => (
    <a href="#" className="flex items-center gap-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-slate-900 transition-colors w-full sm:w-48 border border-slate-800">
        <div className="shrink-0">{icon}</div>
        <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-bold uppercase tracking-tight mb-1">{sub}</span>
            <span className="text-sm font-extrabold">{store}</span>
        </div>
    </a>
);

export default Footer;
