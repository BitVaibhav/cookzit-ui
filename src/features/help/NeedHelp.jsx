import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Mail, ChevronLeft, MessageCircle, Clock, Shield } from 'lucide-react';
import Button from '../../components/ui/Button';

const NeedHelp = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 py-12 md:py-20 font-sans">
            <div className="container mx-auto px-4 max-w-2xl text-center">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-12 font-medium mx-auto md:mx-0"
                >
                    <ChevronLeft size={20} />
                    Go Back
                </button>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                    <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8">
                        <MessageCircle size={40} strokeWidth={1.5} />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900 mb-4">How can we help?</h1>
                    <p className="text-slate-500 mb-12 max-w-md mx-auto">
                        Our support team is here for you. Whether it's a booking question or a special request, feel free to reach out.
                    </p>

                    <div className="grid grid-cols-1 gap-4 text-left max-w-md mx-auto mb-12">
                        <div className="flex items-center gap-5 p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
                                <a href="tel:123456789" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">123456789</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-5 p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
                                <a href="mailto:xyz@gmail.com" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">xyz@gmail.com</a>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6 py-8 border-t border-slate-50 text-slate-400">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Clock size={16} />
                            Available 24/7
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Shield size={16} />
                            Secure Support
                        </div>
                    </div>

                    <Button onClick={() => navigate('/')} className="w-full py-4 text-lg font-bold">
                        Back to Home
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NeedHelp;
