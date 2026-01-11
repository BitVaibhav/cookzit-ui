import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, X, Award, Clock, ChefHat, CheckCircle, ChevronDown, ChevronUp, Filter, ArrowUpDown } from 'lucide-react';
import Button from '../../components/ui/Button';

const Cooks = () => {
    const navigate = useNavigate();
    const [cooks, setCooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCook, setSelectedCook] = useState(null);
    const [availabilityFilter, setAvailabilityFilter] = useState('now');
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedCuisines, setSelectedCuisines] = useState([]);
    const [sortBy, setSortBy] = useState(null);

    React.useEffect(() => {
        const fetchCooks = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:8080/api/cooks');
                if (!response.ok) throw new Error('Failed to fetch cooks');
                const data = await response.json();
                setCooks(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCooks();
    }, []);

    // Extract unique cuisines from specialties
    const cuisines = [...new Set(cooks.flatMap(cook => cook.specialties))].sort();

    // Filter and Sort logic
    const filteredCooks = cooks
        .filter(cook => {
            const matchesCuisine = selectedCuisines.length === 0 ||
                cook.specialties.some(s => selectedCuisines.includes(s));
            return matchesCuisine;
        })
        .sort((a, b) => {
            if (!sortBy) return 0;

            if (sortBy === 'rating') {
                return b.rating - a.rating;
            }

            const getPrice = (p) => {
                if (typeof p === 'number') return p;
                return parseInt(p.replace(/[^0-9]/g, '')) || 0;
            };

            const priceA = getPrice(a.price);
            const priceB = getPrice(b.price);

            if (sortBy === 'price-asc') return priceA - priceB;
            if (sortBy === 'price-desc') return priceB - priceA;

            return 0;
        });

    const toggleCuisine = (cuisine) => {
        setSelectedCuisines(prev =>
            prev.includes(cuisine)
                ? prev.filter(c => c !== cuisine)
                : [...prev, cuisine]
        );
    };

    // Generate 30-min interval slots from 6:00 AM to 11:30 PM
    const generateTimeSlots = () => {
        const slots = [];
        for (let h = 6; h <= 23; h++) {
            for (let m = 0; m < 60; m += 30) {
                const displayHour = h === 12 ? 12 : h % 12;
                const period = h < 12 ? 'AM' : 'PM';
                const formattedMinute = m === 0 ? '00' : '30';
                slots.push(`${displayHour}:${formattedMinute} ${period}`);

                if (h === 23 && m === 30) break;
            }
        }
        return slots;
    };

    const timeSlots = generateTimeSlots();

    const handleScheduleClick = () => {
        setAvailabilityFilter('schedule');
        setIsScheduleModalOpen(true);
    };

    const handleSearchCooks = () => {
        setIsScheduleModalOpen(false);
    };

    const handleBookNow = () => {
        navigate('/booking-summary', {
            state: {
                cook: selectedCook,
                selectedTime: selectedTime
            }
        });
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-slate-500 font-sans">Finding best cooks for you...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 max-w-md mx-auto font-sans">
                    <p className="font-bold mb-1">Oops! Something went wrong</p>
                    <p className="text-sm">{error}. Please ensure the backend is running.</p>
                    <Button variant="ghost" className="mt-4" onClick={() => window.location.reload()}>Try Again</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col gap-8 mb-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-20">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 font-sans">
                        <h1 className="text-3xl font-bold text-slate-900">Available Cooks</h1>

                        <div className="flex items-center bg-slate-100 p-1.5 rounded-xl border border-slate-200 shadow-sm">
                            <button
                                onClick={() => setAvailabilityFilter('now')}
                                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${availabilityFilter === 'now' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Available Now
                            </button>
                            <button
                                onClick={handleScheduleClick}
                                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${availabilityFilter === 'schedule' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                {selectedTime ? `Scheduled: ${selectedTime}` : 'Schedule for Later'}
                            </button>

                            {/* Separator */}
                            <div className="w-px h-6 bg-slate-200 mx-2" />

                            {/* Filters Button with Hover Popover */}
                            <div className="relative group">
                                <button
                                    className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${selectedCuisines.length > 0 ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <Filter size={16} />
                                    <span>
                                        Filters {selectedCuisines.length > 0 && `• ${selectedCuisines.length}`}
                                    </span>
                                </button>

                                {/* Hover Popover */}
                                <div className="absolute left-0 mt-2 w-[320px] md:w-[480px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
                                    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden ring-1 ring-black/5">
                                        <div className="p-5 md:p-6 pb-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                            <div>
                                                <h3 className="text-sm font-bold text-slate-900">Select Cuisines</h3>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Professional Specialties</p>
                                            </div>
                                            {selectedCuisines.length > 0 && (
                                                <button
                                                    onClick={() => setSelectedCuisines([])}
                                                    className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider transition-colors"
                                                >
                                                    Clear All
                                                </button>
                                            )}
                                        </div>
                                        <div className="p-5 md:p-6 max-h-[360px] overflow-y-auto custom-scrollbar">
                                            <div className="grid grid-cols-2 gap-2">
                                                {cuisines.map(cuisine => {
                                                    const isSelected = selectedCuisines.includes(cuisine);
                                                    return (
                                                        <button
                                                            key={cuisine}
                                                            onClick={() => toggleCuisine(cuisine)}
                                                            className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${isSelected
                                                                ? 'bg-black text-white border-black shadow-sm'
                                                                : 'bg-white text-slate-600 border-slate-100 hover:border-slate-300'
                                                                }`}
                                                        >
                                                            <span className="truncate pr-2">{cuisine}</span>
                                                            {isSelected && <CheckCircle size={14} className="text-white shrink-0" />}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            {cuisines.length === 0 && (
                                                <div className="py-8 text-center text-slate-400 text-sm italic">
                                                    Loading available cuisines...
                                                </div>
                                            )}
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* Separator */}
                            <div className="w-px h-6 bg-slate-200 mx-2" />

                            {/* Sort Button with Hover Popover */}
                            <div className="relative group">
                                <button
                                    className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${sortBy ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <ArrowUpDown size={16} />
                                    <span>
                                        Sort
                                    </span>
                                </button>

                                {/* Sort Hover Popover */}
                                <div className="absolute right-0 md:left-0 mt-2 w-[240px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
                                    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden ring-1 ring-black/5">
                                        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sort By</h3>
                                        </div>
                                        <div className="p-3 space-y-1">
                                            {[
                                                { id: 'price-asc', label: 'Price: Low to High' },
                                                { id: 'price-desc', label: 'Price: High to Low' },
                                                { id: 'rating', label: 'Highest Rating' }
                                            ].map(option => (
                                                <button
                                                    key={option.id}
                                                    onClick={() => setSortBy(sortBy === option.id ? null : option.id)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 text-slate-600 hover:bg-slate-50 group/item"
                                                >
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${sortBy === option.id ? 'border-black bg-black' : 'border-slate-200 group-hover/item:border-slate-300'}`}>
                                                        {sortBy === option.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                    </div>
                                                    <span className={`${sortBy === option.id ? 'text-black' : ''}`}>{option.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                        {sortBy && (
                                            <div className="p-2 pt-0">
                                                <button
                                                    onClick={() => setSortBy(null)}
                                                    className="w-full py-2 text-[10px] font-bold text-slate-400 hover:text-primary uppercase tracking-widest transition-colors"
                                                >
                                                    Reset
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sub-header Context */}
                <div className="flex justify-between items-center px-2">
                    <div className="flex items-center gap-4">
                        <p className="text-sm font-medium text-slate-500 font-sans">
                            Showing <span className="text-slate-900 font-bold">{filteredCooks.length}</span> verified professionals
                        </p>

                    </div>

                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredCooks.map(cook => (
                    <CookCard key={cook.id} cook={cook} onClick={() => setSelectedCook(cook)} />
                ))}
            </div>

            {filteredCooks.length === 0 && (
                <div className="py-20 text-center font-sans">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-4">
                        <ChefHat size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">No cooks found</h3>
                    <p className="text-slate-500">Try adjusting your filters to find more results.</p>
                </div>
            )}

            {/* Cook Profile Modal */}
            {selectedCook && createPortal(
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                        onClick={() => setSelectedCook(null)}
                    ></div>

                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-white rounded-t-2xl shrink-0 z-10 font-sans">
                            <h2 className="text-lg font-bold text-slate-900">Cook Profile</h2>
                            <button
                                onClick={() => setSelectedCook(null)}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-700 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="p-6 overflow-y-auto scrollbar-hide font-sans">
                            <div className="flex gap-6 mb-8">
                                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 shrink-0">
                                    <ChefHat size={40} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-2xl font-bold text-slate-900">{selectedCook.name}</h3>
                                        {selectedCook.verified && (
                                            <Award className="text-primary fill-primary/10" size={20} />
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                                        <div className="flex items-center gap-1">
                                            <Star size={16} className="text-yellow-400 fill-current" />
                                            <span className="font-semibold text-slate-900">{selectedCook.rating}</span>
                                            <span>({selectedCook.reviews} reviews)</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin size={16} />
                                            {selectedCook.location}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        {selectedCook.specialties.map(spec => (
                                            <span key={spec} className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600">
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Experience</div>
                                    <div className="font-bold text-slate-900 flex items-center gap-2">
                                        <Clock size={16} className="text-primary" />
                                        {selectedCook.experience}
                                    </div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Verification</div>
                                    <div className="font-bold text-slate-900 flex items-center gap-2">
                                        <CheckCircle size={16} className="text-green-600" />
                                        Background Checked
                                    </div>
                                </div>
                            </div>

                            <div className="mb-2">
                                <h4 className="font-bold text-lg text-slate-900 mb-2">About {selectedCook.name}</h4>
                                <p className="text-slate-600 leading-relaxed text-sm">
                                    {selectedCook.bio}
                                </p>
                            </div>
                        </div>

                        {/* Fixed Footer */}
                        <div className="p-4 border-t border-slate-100 bg-white rounded-b-2xl flex items-center justify-between shrink-0 z-10 font-sans">
                            <div>
                                <span className="text-sm text-slate-500 block">Starting from</span>
                                <span className="text-2xl font-bold text-slate-900">{selectedCook.price}</span>
                            </div>
                            <Button onClick={handleBookNow} className="px-8 py-3 text-lg">Book Now</Button>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {/* Schedule Modal */}
            {isScheduleModalOpen && createPortal(
                <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center font-sans">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                        onClick={() => setIsScheduleModalOpen(false)}
                    ></div>

                    <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-4 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">Select Time Slot</h2>
                            <button
                                onClick={() => setIsScheduleModalOpen(false)}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-700 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {timeSlots.map((time) => {
                                    return (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`relative py-4 px-2 rounded-xl text-sm font-semibold border transition-all duration-200 flex flex-col items-center justify-center gap-1 ${selectedTime === time
                                                ? 'bg-primary/5 border-primary text-primary ring-1 ring-primary'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-primary/50 hover:shadow-md'
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="p-4 border-t border-slate-100 bg-white rounded-b-2xl">
                            <Button
                                onClick={handleSearchCooks}
                                className="w-full py-4 text-lg font-bold shadow-lg shadow-primary/20"
                                disabled={!selectedTime}
                            >
                                Search Cooks
                            </Button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

const CookCard = ({ cook, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer hover:border-primary/30 font-sans"
        >
            <div className="h-48 bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-slate-50 transition-colors relative overflow-hidden">
                <ChefHat size={48} className="text-slate-200 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{cook.name}</h3>
                    <div className="flex items-center gap-1 text-sm font-semibold bg-green-50 text-green-700 px-2 py-0.5 rounded">
                        <Star size={12} className="fill-current" />
                        {cook.rating}
                    </div>
                </div>

                <div className="flex items-center justify-between text-slate-500 text-sm mb-4">
                    <div className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {cook.location}
                    </div>
                    {cook.isVegOnly && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100 uppercase tracking-wider">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            Veg Only
                        </div>
                    )}
                </div>

                <div className="flex gap-2 flex-wrap mb-6">
                    {cook.specialties.slice(0, 3).map(spec => (
                        <span key={spec} className="bg-slate-50 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 border border-slate-100">
                            {spec}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-lg">{cook.price}</span>
                    <span className="text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">View Details →</span>
                </div>
            </div>
        </div>
    );
};

export default Cooks;
