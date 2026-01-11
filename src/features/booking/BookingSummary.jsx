import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChefHat, Calendar, Clock, ChevronLeft, ShieldCheck, CreditCard } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';

const BookingSummary = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { cook, selectedTime } = location.state || {};

    if (!cook) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold mb-4 font-sans">No booking details found</h2>
                <Button onClick={() => navigate('/cooks')}>Back to Cooks</Button>
            </div>
        );
    }

    // Price parsing logic (e.g., "₹4000/mo" -> 4000)
    const basePrice = parseInt(cook.price.replace(/[^\d]/g, '')) || 0;
    const platformFee = 199;
    const total = basePrice + platformFee;

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-medium font-sans"
                >
                    <ChevronLeft size={20} />
                    Back to Selection
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Booking Details */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                            <h1 className="text-2xl font-bold text-slate-900 mb-6 font-sans">Booking Summary</h1>

                            <div className="flex gap-6 p-4 bg-slate-50 rounded-xl border border-slate-100 mb-6">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                                    <ChefHat size={32} />
                                </div>
                                <div className="font-sans">
                                    <h3 className="font-bold text-lg text-slate-900">{cook.name}</h3>
                                    <p className="text-slate-500 text-sm mb-1">{cook.specialties.join(", ")}</p>
                                    <div className="flex items-center gap-1 text-xs text-slate-400">
                                        <ShieldCheck size={14} className="text-green-500" />
                                        Verified Professional
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 font-sans">
                                <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-white">
                                    <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Plan Type</p>
                                        <p className="font-bold text-slate-900">{cook.price.includes('/mo') ? 'Monthly Subscription' : 'One-time Visit'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-white">
                                    <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Scheduled Time</p>
                                        <p className="font-bold text-slate-900">{selectedTime || 'Available Now (Immediate)'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 font-sans">
                            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <ShieldCheck size={20} className="text-primary" />
                                Cookzit Protection
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-sm text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                    <span>Background-checked and verified cooks for your safety.</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                    <span>Hassle-free replacement if the cook is unavailable.</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                    <span>Secure payment through our platform.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Price Breakdown */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 sticky top-24 font-sans">
                            <h3 className="font-bold text-slate-900 mb-6 text-lg">Price Details</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-slate-600">
                                    <span>Base Price ({cook.price.includes('/mo') ? 'Monthly' : 'Visit'})</span>
                                    <span className="font-medium text-slate-900">₹{basePrice}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Platform Fee</span>
                                    <span className="font-medium text-slate-900">₹{platformFee}</span>
                                </div>
                                <div className="h-px bg-slate-100" />
                                <div className="flex justify-between text-lg font-bold text-slate-900">
                                    <span>Total Amount</span>
                                    <span className="text-primary">₹{total}</span>
                                </div>
                            </div>

                            {user ? (
                                <Button className="w-full py-4 text-lg font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 font-sans">
                                    <CreditCard size={20} />
                                    Proceed to Pay
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => navigate('/login')}
                                    className="w-full py-4 text-lg font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 font-sans bg-slate-900 hover:bg-slate-800"
                                >
                                    Login to proceed
                                </Button>
                            )}

                            <p className="text-[10px] text-slate-400 text-center mt-4 leading-tight font-sans">
                                By clicking proceed, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSummary;
