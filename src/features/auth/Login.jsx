import React, { useState, useRef } from 'react';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import logo from '../../assets/logo.png';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [step, setStep] = useState('phone'); // 'phone' or 'otp'
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const otpRefs = useRef([]);

    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (phone.length < 10) return;

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await fetch('http://localhost:8080/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phoneNumber: phone }),
            });

            if (response.ok) {
                setStep('otp');
                setMessage({ type: 'success', text: 'OTP sent to your mobile. Please check console!' });
            } else {
                setMessage({ type: 'error', text: 'Failed to send OTP. Please try again.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Server connection failed. Is the backend running?' });
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (index, value) => {
        if (value.length > 1) value = value.slice(-1);
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next field if value is entered
        if (value && index < 5) {
            otpRefs.current[index + 1].focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const fullOtp = otp.join('');
        if (fullOtp.length < 6) return;

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await fetch('http://localhost:8080/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phoneNumber: phone, otp: fullOtp }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Login Success:", data);
                login(data); // Using the AuthContext login
                setMessage({ type: 'success', text: 'Login successful! Redirecting...' });
                setTimeout(() => navigate('/cooks'), 1500); // Redirect to Cooks
            } else {
                const errorText = await response.text();
                setMessage({ type: 'error', text: errorText || 'Invalid OTP. Please try again.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-subtle font-sans">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 transition-all duration-300">
                <div className="text-center">
                    <div className="flex justify-center mb-6">
                        <img src={logo} alt="Cookzit" className="h-10 w-auto" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900">
                        {step === 'phone' ? 'Welcome Back' : 'Verify OTP'}
                    </h2>
                    <p className="mt-2 text-slate-500">
                        {step === 'phone'
                            ? 'Sign in to your Cookzit account'
                            : `Enter the 6-digit code sent to +91 ${phone}`}
                    </p>
                </div>

                {message.text && (
                    <div className={`p-3 rounded-lg text-sm text-center ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                        }`}>
                        {message.text}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={step === 'phone' ? handleSendOTP : handleLogin}>
                    <div className="space-y-4">
                        {step === 'phone' ? (
                            <div>
                                <label htmlFor="phone" className="sr-only">Phone Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-20">
                                        <Phone className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <div className="absolute inset-y-0 left-10 flex items-center text-slate-500 font-medium z-20">
                                        +91
                                    </div>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        disabled={loading}
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                        className="appearance-none relative block w-full px-3 py-3 pl-20 border border-slate-300 placeholder-slate-500 text-slate-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 sm:text-sm disabled:bg-slate-50"
                                        placeholder="Mobile number"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex justify-between gap-2">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={(el) => (otpRefs.current[index] = el)}
                                            type="text"
                                            maxLength={1}
                                            disabled={loading}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                            className="w-12 h-14 text-center text-2xl font-bold border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 disabled:bg-slate-50"
                                            autoFocus={index === 0}
                                        />
                                    ))}
                                </div>
                                <div className="flex justify-center">
                                    <button
                                        type="button"
                                        disabled={loading}
                                        onClick={() => {
                                            setStep('phone');
                                            setOtp(['', '', '', '', '', '']); // Clear OTP
                                            setMessage({ type: '', text: '' }); // Clear message
                                        }}
                                        className="text-xs text-primary font-semibold hover:underline disabled:opacity-50"
                                    >
                                        Change phone number?
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <Button
                            type="submit"
                            disabled={loading || (step === 'phone' ? phone.length < 10 : otp.join('').length < 6)}
                            className="w-full flex justify-center py-3 text-base shadow-lg shadow-primary/20 disabled:opacity-70"
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Processing...
                                </div>
                            ) : (
                                <div className="flex items-center">
                                    {step === 'phone' ? 'Send OTP' : 'Login'} <ArrowRight size={18} className="ml-2" />
                                </div>
                            )}
                        </Button>
                    </div>
                </form>

                <p className="text-center text-[10px] text-slate-400">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
    );
};

export default Login;
