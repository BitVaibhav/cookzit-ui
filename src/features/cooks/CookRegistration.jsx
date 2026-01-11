import React, { useState } from 'react';
import { ChefHat, CheckCircle, ArrowRight, User, Hash, Users, Utensils, Award, ChevronDown, ChevronUp, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import logo from '../../assets/logo.png';

const CookRegistration = () => {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isGenderOpen, setIsGenderOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        age: '',
        gender: '',
        cuisines: [],
        dietary: 'Both' // 'Veg', 'NonVeg', 'Both'
    });

    React.useEffect(() => {
        const handleClickOutside = (event) => {
            const dropdown = document.getElementById('gender-dropdown');
            if (dropdown && !dropdown.contains(event.target)) {
                setIsGenderOpen(false);
            }
        };

        if (isGenderOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isGenderOpen]);

    const cuisinesList = [
        "North Indian", "South Indian", "Chinese", "Continental",
        "Italian", "Mexican", "Bengali", "Punjabi",
        "Gujarati", "Maharashtrian", "Thai", "Healthy"
    ].sort();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleCuisine = (cuisine) => {
        setFormData(prev => {
            const isSelected = prev.cuisines.includes(cuisine);
            if (isSelected) {
                return { ...prev, cuisines: prev.cuisines.filter(c => c !== cuisine) };
            } else {
                return { ...prev, cuisines: [...prev.cuisines, cuisine] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.cuisines.length === 0) {
            alert("Please select at least one cuisine specialty.");
            return;
        }
        if (!formData.gender) {
            alert("Please select your gender.");
            return;
        }
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 font-sans bg-slate-50">
                <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-slate-100 text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 mb-4">Application Received!</h2>
                    <p className="text-slate-500 leading-relaxed mb-8">
                        Thank you for your interest in joining **Cookzit**. Our team will review your application and contact you within 24-48 hours.
                    </p>
                    <Button onClick={() => navigate('/')} className="w-full py-4 text-lg">
                        Back to Home
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-140px)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-6">
                        <img src={logo} alt="Cookzit" className="h-10 w-auto" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Join our community</h1>
                    <p className="text-slate-500 text-lg">Help families enjoy home-cooked meals every day.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="h-2 bg-black w-full" />

                    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Name */}
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <User size={14} /> Full Name
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all font-medium placeholder:text-slate-300"
                                    placeholder="Enter your name"
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Phone size={14} /> Phone Number
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">+91</span>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        pattern="[0-9]{10}"
                                        maxLength="10"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all font-medium placeholder:text-slate-300"
                                        placeholder="9876543210"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Age */}
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Hash size={14} /> Age
                                </label>
                                <input
                                    required
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all font-medium placeholder:text-slate-300"
                                    placeholder="Your age"
                                />
                            </div>

                            {/* Gender Custom Dropdown */}
                            <div className="space-y-2 relative" id="gender-dropdown">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Users size={14} /> Gender
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setIsGenderOpen(!isGenderOpen)}
                                    className={`w-full flex justify-between items-center px-4 py-3 rounded-xl border transition-all font-medium ${isGenderOpen ? 'border-black ring-2 ring-black bg-white shadow-lg shadow-black/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                                >
                                    <span className={formData.gender ? 'text-slate-900' : 'text-slate-400'}>
                                        {formData.gender || 'Select Gender'}
                                    </span>
                                    {isGenderOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                                </button>

                                {isGenderOpen && (
                                    <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-[50] animate-in slide-in-from-top-2 duration-200">
                                        <div className="p-2 space-y-1">
                                            {['Male', 'Female', 'Other'].map(option => (
                                                <button
                                                    key={option}
                                                    type="button"
                                                    onClick={() => {
                                                        setFormData(prev => ({ ...prev, gender: option }));
                                                        setIsGenderOpen(false);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 text-slate-600 hover:bg-slate-50 group/item text-left"
                                                >
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${formData.gender === option ? 'border-black bg-black' : 'border-slate-200 group-hover/item:border-slate-400'}`}>
                                                        {formData.gender === option && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                    </div>
                                                    <span className={formData.gender === option ? 'text-black' : ''}>{option}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Dietary Specialty */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <Award size={14} /> Dietary Specialty
                            </label>
                            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200 max-w-sm">
                                {['Veg', 'NonVeg', 'Both'].map(option => (
                                    <button
                                        key={option}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, dietary: option }))}
                                        className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${formData.dietary === option ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        {option === 'NonVeg' ? 'Non-Veg' : option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Cuisine Multi-select */}
                        <div className="space-y-4">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <Utensils size={14} /> Cuisine Specialties
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {cuisinesList.map(cuisine => (
                                    <button
                                        key={cuisine}
                                        type="button"
                                        onClick={() => toggleCuisine(cuisine)}
                                        className={`px-4 py-3 rounded-xl text-xs font-bold transition-all border ${formData.cuisines.includes(cuisine)
                                            ? 'bg-black border-black text-white shadow-lg shadow-black/10'
                                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                                            }`}
                                    >
                                        {cuisine}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button type="submit" className="w-full py-4 text-xl font-black shadow-xl shadow-black/5 flex items-center justify-center gap-2">
                            Submit Application <ArrowRight size={20} />
                        </Button>

                        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                            By submitting, you agree to Cookzit's standards of hygiene & safety.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CookRegistration;
