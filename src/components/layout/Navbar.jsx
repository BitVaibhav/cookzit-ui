import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChefHat, Search, MapPin, X, Crosshair, User, LogOut, History, ChevronDown, HelpCircle } from 'lucide-react';
import Button from '../ui/Button';
import { createPortal } from 'react-dom';
import logo from '../../assets/logo.png';

import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isLocationOpen, setIsLocationOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);

    // Close profile menu on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };

        if (isProfileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isProfileOpen]);

    const handleLogout = () => {
        logout();
        setIsProfileOpen(false);
        navigate('/');
    };

    return (
        <>
            <nav className="border-b border-slate-200 bg-white/40 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between">
                    <Link to="/" className="flex items-center">
                        <img src={logo} alt="Cookzit" className="h-8 md:h-10 w-auto object-contain" />
                    </Link>

                    <div className="hidden md:flex gap-6 items-center">
                        <Link to="#" className="text-slate-500 hover:text-primary font-medium transition-colors">How it Works</Link>

                        {/* Location Trigger */}
                        <div
                            className="relative cursor-pointer group"
                            onClick={() => setIsLocationOpen(true)}
                        >
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={16} />
                            <div className="pl-9 pr-4 py-1.5 text-sm bg-slate-100 border border-transparent group-hover:border-primary/20 rounded-full w-48 text-slate-500 select-none transition-all">
                                Search location...
                            </div>
                        </div>

                        <div className="w-px h-5 bg-slate-200 mx-2"></div>

                        {user ? (
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-100 rounded-full transition-colors group"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                        <User size={18} />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700">{user.name || 'Account'}</span>
                                    <ChevronDown size={14} className={`text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <div className="px-4 py-2 border-b border-slate-50 mb-1">
                                            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Account</div>
                                            <div className="text-sm font-bold text-slate-900 truncate">{user.phoneNumber}</div>
                                        </div>

                                        <Link
                                            to="/help"
                                            className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            <HelpCircle size={18} />
                                            <span className="text-sm font-medium">Need Help</span>
                                        </Link>

                                        <Link
                                            to="/orders"
                                            className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            <History size={18} />
                                            <span className="text-sm font-medium">Order History</span>
                                        </Link>

                                        <div className="h-px bg-slate-100 my-1 mx-2"></div>

                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors"
                                        >
                                            <LogOut size={18} />
                                            <span className="text-sm font-medium">Log Out</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button>Log In</Button>
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Location Modal Overlay - Portaled */}
            {isLocationOpen && createPortal(
                <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
                        onClick={() => setIsLocationOpen(false)}
                    ></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                            <Search className="text-primary" size={20} />
                            <input
                                type="text"
                                autoFocus
                                placeholder="Search for your area..."
                                className="flex-1 text-lg outline-none text-slate-900 placeholder-slate-400"
                            />
                            <button
                                onClick={() => setIsLocationOpen(false)}
                                className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-2">
                            <button className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg text-left group transition-colors">
                                <div className="p-2 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Crosshair size={20} />
                                </div>
                                <div>
                                    <div className="font-semibold text-primary">Use Current Location</div>
                                    <div className="text-xs text-slate-400">Using GPS</div>
                                </div>
                            </button>

                            <div className="mt-2 px-3 pb-2">
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Recent Locations</div>
                                <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer text-slate-600">
                                    <MapPin size={16} className="text-slate-400" />
                                    <span>Sector 45, Gurgaon</span>
                                </div>
                                <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer text-slate-600">
                                    <MapPin size={16} className="text-slate-400" />
                                    <span>Indiranagar, Bangalore</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default Navbar;
