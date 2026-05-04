/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Phone, 
  User, 
  MessageSquare, 
  CreditCard, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight,
  Info,
  Loader2
} from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    fraudsterName: '',
    fraudsterNumber: '',
    applicantNumber: '',
    complaint: '',
    transactionId: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fraudsterNumber || !formData.applicantNumber || !formData.transactionId) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({ error: 'Invalid response from server.' }));

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error('Request Error:', err);
      setError('Communication error. Please check if the server is running and try again.');
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#050505]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#4a0404_0%,transparent_60%)] opacity-50"></div>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full text-center space-y-6 payment-card p-12 glow-red relative z-10"
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
          >
            <CheckCircle2 className="w-24 h-24 text-red-600 mx-auto" />
          </motion.div>
          <div className="space-y-4">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-white">Application Complete</h2>
            <p className="text-red-200/60 font-mono text-xs uppercase tracking-widest">
              Report Encrypted & Dispatched // ID: {Math.random().toString(36).substring(7).toUpperCase()}
            </p>
            <div className="pt-6 border-t border-red-900/40">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-black/40 border border-red-900/50 rounded-full text-red-500 text-xs font-bold tracking-widest"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                AWAITING VERIFICATION...
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Header Area */}
      <header className="relative z-10 px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1 className="text-5xl font-black uppercase tracking-tighter text-red-600 mb-1 leading-none">
            FRAUD<span className="text-white">SHIELD</span>.IO
          </h1>
          <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-500">
            Fraud Reporting Protocol // v4.2.0_SECURE
          </p>
        </motion.div>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-12">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Form Details */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 glass-card p-8 lg:p-10 space-y-8"
          >
            <div className="flex items-center gap-4 border-l-4 border-red-600 pl-5">
              <h2 className="text-2xl font-black uppercase tracking-tight italic">Target Incident Report</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2 group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black group-focus-within:text-red-500 transition-colors">
                  Fraudster Mobile Number <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-700 pointer-events-none" />
                  <input
                    required
                    type="tel"
                    name="fraudsterNumber"
                    placeholder="+880 1XXX-XXXXXX"
                    value={formData.fraudsterNumber}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-zinc-800 p-4 pl-12 rounded-xl focus:border-red-600 focus:outline-none text-xl font-mono text-red-100 placeholder:text-zinc-800 transition-all focus:ring-1 focus:ring-red-600/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black">Fraudster Name (Optional)</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 pointer-events-none" />
                  <input
                    type="text"
                    name="fraudsterName"
                    placeholder="Alias / Real Name"
                    value={formData.fraudsterName}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-zinc-800 p-4 pl-10 rounded-xl focus:border-zinc-500 focus:outline-none font-mono text-zinc-200 placeholder:text-zinc-800 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black">Your Contact Number <span className="text-red-600">*</span></label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 pointer-events-none" />
                  <input
                    required
                    type="tel"
                    name="applicantNumber"
                    placeholder="Your Active Number"
                    value={formData.applicantNumber}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-zinc-800 p-4 pl-10 rounded-xl focus:border-zinc-500 focus:outline-none font-mono text-zinc-200 placeholder:text-zinc-800 text-sm"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black">Complaint Details</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-zinc-700 pointer-events-none" />
                  <textarea
                    name="complaint"
                    rows={4}
                    placeholder="Describe the fraudulent activity in detail..."
                    value={formData.complaint}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-zinc-800 p-4 pl-10 rounded-xl focus:border-zinc-500 focus:outline-none font-mono text-zinc-300 resize-none text-sm placeholder:text-zinc-800"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Payment & Submit */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="payment-card p-10 glow-red">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <ShieldAlert size={120} strokeWidth={1} />
              </div>
              
              <div className="mb-10 relative z-10">
                <span className="bg-red-600 text-[10px] font-black px-2.5 py-1.5 rounded mb-4 inline-block tracking-tighter">VALIDATION FEE</span>
                <h3 className="text-5xl font-black tracking-tighter leading-none mb-2 italic">৳ 599<span className="text-red-500">.00</span></h3>
                <p className="text-[10px] text-red-300/60 uppercase font-mono tracking-widest font-bold">Priority Verification Protocol</p>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="bg-black/50 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-2 tracking-widest">Send Money To (Agent/Personal)</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-mono text-white tracking-widest font-bold">01752756602</p>
                    <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-zinc-400 font-mono">BKASH</span>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black group-focus-within:text-red-500 transition-colors">Enter Transaction ID <span className="text-red-600">*</span></label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-700 pointer-events-none" />
                    <input
                      required
                      type="text"
                      name="transactionId"
                      placeholder="TRX7829JKX..."
                      value={formData.transactionId}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-red-600/30 p-4 pl-12 rounded-xl focus:border-red-500 focus:outline-none font-mono text-red-500 text-lg uppercase tracking-widest transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-red-600/10 border border-red-600/20 rounded-xl flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest leading-tight">{error}</p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative overflow-hidden bg-red-600 hover:bg-red-700 disabled:bg-zinc-900 disabled:text-zinc-600 text-white font-black py-6 rounded-2xl uppercase tracking-[0.4em] text-xs shadow-[0_0_40px_rgba(220,38,38,0.3)] transition-all active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        PROCESSING...
                      </>
                    ) : (
                      <>
                        Submit Protocol
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-red-900/40 opacity-60">
                <p className="text-[9px] text-zinc-400 leading-tight uppercase tracking-tight font-medium">
                  Secure end-to-end processing. All identifiers are hashed and broadcasted via encrypted SSL protocol 4.2. Incident report remains permanent upon verification.
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-zinc-800/50 rounded-2xl p-8 opacity-40 group hover:opacity-100 transition-opacity">
              <ShieldAlert className="w-8 h-8 text-zinc-700 mb-4 group-hover:text-red-950 transition-colors" />
              <p className="text-center text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em] leading-relaxed max-w-sm">
                System indexing active. Reported fraudsters are added to the global blacklist within 24 hours post-verification.
              </p>
            </div>
          </motion.div>
        </form>
      </main>

      {/* Footer Details */}
      <footer className="relative z-10 px-6 lg:px-12 py-8 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-zinc-600 font-mono font-bold uppercase tracking-widest">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          <span className="flex items-center gap-2">
            <span className="text-red-900">//</span> TERMINAL: SC-00{Math.floor(Math.random() * 99)}
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-900">//</span> REGION: ASIA/DHAKA
          </span>
          <span className="flex items-center gap-2">
            <span className="text-red-900">//</span> ENCRYPTION: AES-256_RSA
          </span>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-red-950/10 border border-red-950/20 rounded-lg">
          <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div>
          <span className="text-red-900/80">Anonymous Reporting Protocol Enabled</span>
        </div>
      </footer>
    </div>
  );
}
