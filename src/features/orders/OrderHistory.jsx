import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, Calendar, Clock, ChevronLeft, CheckCircle2, AlertCircle, IndianRupee, HelpCircle, History } from 'lucide-react';
import Button from '../../components/ui/Button';

const MOCK_ORDERS = [
    {
        id: 'ORD-7721',
        cookName: 'Anita Sharma',
        specialties: ['North Indian', 'Punjabi'],
        date: 'Oct 12, 2025',
        type: 'Monthly Subscription',
        status: 'Active',
        amount: '₹4,199',
        icon: <ChefHat size={20} />
    },
    {
        id: 'ORD-6540',
        cookName: 'Rajesh Kumar',
        specialties: ['South Indian', 'Healthy'],
        date: 'Sep 28, 2025',
        type: 'One-time Visit',
        status: 'Completed',
        amount: '₹3,699',
        icon: <ChefHat size={20} />
    },
    {
        id: 'ORD-1209',
        cookName: 'Sunita Verma',
        specialties: ['Maharashtrian', 'Gujarati'],
        date: 'Aug 15, 2025',
        type: 'One-time Visit',
        status: 'Cancelled',
        amount: '₹5,199',
        icon: <ChefHat size={20} />
    }
];

const OrderHistory = () => {
    const navigate = useNavigate();

    const handleRebook = (order) => {
        const reconstructedCook = {
            name: order.cookName,
            specialties: order.specialties,
            price: order.amount + (order.type === 'Monthly Subscription' ? '/mo' : '/visit')
        };

        // Navigate directly to booking summary with reconstructed cook data
        navigate('/booking-summary', {
            state: {
                cook: reconstructedCook,
                selectedTime: 'Available Now (Immediate)'
            }
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="container mx-auto px-4 max-w-5xl">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-medium font-sans"
                >
                    <ChevronLeft size={20} />
                    Back to Home
                </button>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 px-2">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-sans mb-1">Order History</h1>
                        <p className="text-slate-500 font-sans">Manage and track your past cooking services</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            onClick={() => navigate('/help')}
                            variant="ghost"
                            className="bg-white border-slate-200 shadow-sm flex items-center gap-2 text-slate-600 font-semibold py-2 px-4 rounded-xl hover:bg-slate-50"
                        >
                            <HelpCircle size={18} className="text-primary" />
                            Need Help
                        </Button>
                    </div>
                </div>

                <div className="space-y-4">
                    {MOCK_ORDERS.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 font-sans"
                        >
                            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                {/* Cook Image Placeholder/Icon */}
                                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0">
                                    {order.icon}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-3 mb-1">
                                        <h3 className="font-bold text-lg text-slate-900 truncate">{order.cookName}</h3>
                                        <StatusBadge status={order.status} />
                                    </div>
                                    <p className="text-slate-500 text-sm mb-3">{order.specialties.join(', ')}</p>

                                    <div className="flex flex-wrap gap-4 text-xs font-medium">
                                        <div className="flex items-center gap-1.5 text-slate-400">
                                            <Calendar size={14} />
                                            <span>{order.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-400">
                                            <Clock size={14} />
                                            <span>{order.type}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-400">
                                            <AlertCircle size={14} />
                                            <span>ID: {order.id}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col md:items-end gap-2 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-50">
                                    <div className="flex items-center gap-1 text-xl font-extrabold text-slate-900">
                                        <IndianRupee size={20} className="text-slate-400" />
                                        {order.amount.replace('₹', '')}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="ghost"
                                            className="text-xs py-1.5 px-3"
                                            onClick={() => alert('Receipt will be available soon.')}
                                        >
                                            View Receipt
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="text-xs py-1.5 px-3"
                                            onClick={() => handleRebook(order)}
                                        >
                                            Rebook
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {MOCK_ORDERS.length === 0 && (
                    <div className="bg-white rounded-2xl p-20 text-center border-2 border-dashed border-slate-200">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-6">
                            <History size={40} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2 font-sans">No orders yet</h2>
                        <p className="text-slate-500 mb-8 max-w-xs mx-auto font-sans">You haven't booked any cooking services yet. Find your perfect cook today!</p>
                        <Button onClick={() => navigate('/cooks')}>Explore Cooks</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const styles = {
        Active: 'bg-green-50 text-green-700 border-green-100',
        Completed: 'bg-blue-50 text-blue-700 border-blue-100',
        Cancelled: 'bg-red-50 text-red-700 border-red-100'
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
            {status}
        </span>
    );
};

export default OrderHistory;
