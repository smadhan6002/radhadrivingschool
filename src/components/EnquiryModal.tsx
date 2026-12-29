import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Send, Phone, MessageSquare } from 'lucide-react';
import type { EnquiryFormData } from '../types';
import { DISPLAY_PHONE, TEL_LINK, WHATSAPP_NUMBER } from '../utils/businessStatus';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose, initialService }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    phone: '',
    preferredTraining: initialService || 'Manual Car Driving (₹8,000 with Licence)',
    experienceLevel: 'Beginner',
    preferredTime: 'Morning (6:00 AM - 12:00 PM)',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hello Radha Driving School, I would like to enquire about:\n` +
    `Name: ${formData.fullName}\n` +
    `Phone: ${formData.phone}\n` +
    `Course: ${formData.preferredTraining}\n` +
    `Experience: ${formData.experienceLevel}\n` +
    `Preferred Time: ${formData.preferredTime}` +
    (formData.message ? `\nNote: ${formData.message}` : '')
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Course and Admission Enquiry"
    >
      <div
        className="relative w-full max-w-xl bg-white border-2 border-[#D97706] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#F4EFE6] hover:bg-[#E8DEC8] text-[#064E3B] border border-[#E8DEC8] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 space-y-4 animate-scaleUp">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-[#064E3B] border-2 border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-[#047857]" />
            </div>

            <h3 className="text-2xl font-extrabold text-[#064E3B]">Enquiry Ready!</h3>

            <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#064E3B]">{formData.fullName}</strong>. Your enquiry for{' '}
              <strong className="text-[#B45309]">{formData.preferredTraining}</strong> is ready to send to our Adyar office.
            </p>

            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E8DEC8] text-left space-y-2 text-xs text-gray-700">
              <div className="flex items-center justify-between gap-2">
                <span>Selected Training:</span>
                <span className="font-bold text-[#064E3B] text-right">{formData.preferredTraining}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Experience Level:</span>
                <span className="font-bold text-[#111827]">{formData.experienceLevel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Preferred Timing:</span>
                <span className="font-bold text-[#111827]">{formData.preferredTime}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`https://wa.me/91${WHATSAPP_NUMBER}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd59] text-white font-extrabold text-sm px-5 py-3 rounded-xl shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={TEL_LINK}
                className="inline-flex items-center justify-center gap-2 bg-[#064E3B] hover:bg-[#047857] text-white font-extrabold text-sm px-5 py-3 rounded-xl shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#F59E0B]" />
                <span>Call {DISPLAY_PHONE}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 text-xs font-bold text-gray-500 hover:text-[#064E3B] underline cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div className="mb-6 pr-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D97706] block mb-1">
                RADHA DRIVING SCHOOL
              </span>
              <h3 className="text-2xl font-extrabold text-[#064E3B]">
                Course &amp; Admission Enquiry
              </h3>
              <p className="text-xs text-gray-600 font-medium mt-1">
                Near Adyar Signal, L B Road, Chennai • Simulator &amp; On-Road Training
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-full-name" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="enquiry-full-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Preferred Training Dropdown */}
              <div>
                <label htmlFor="enquiry-training" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                  Preferred Training *
                </label>
                <select
                  id="enquiry-training"
                  value={formData.preferredTraining}
                  onChange={(e) => setFormData({ ...formData, preferredTraining: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors"
                >
                  <option value="Manual Car Driving (₹8,000 with Licence)">Manual Car Driving (₹8,000 with Licence)</option>
                  <option value="Automatic Car Driving (₹9,500 with Licence)">Automatic Car Driving (₹9,500 with Licence)</option>
                  <option value="Scooty Training – Only Training (₹4,000)">Scooty Training – Only Training (₹4,000)</option>
                  <option value="Scooty Training – Training with Licence (₹7,000)">Scooty Training – Training with Licence (₹7,000)</option>
                  <option value="Motor Training">Motor Training (Four Wheeler)</option>
                  <option value="Motor Training for Two Wheelers">Motor Training for Two Wheelers</option>
                  <option value="Driving License Consultation">Driving License Consultation</option>
                  <option value="Women Driver Training">Women Driver Training (Lady Instructor)</option>
                  <option value="Other">Other Custom Enquiry</option>
                </select>
              </div>

              {/* Experience Level & Contact Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-experience" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                    Experience Level
                  </label>
                  <select
                    id="enquiry-experience"
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors"
                  >
                    <option value="Beginner">Beginner (Never Driven)</option>
                    <option value="Some Experience">Some Basic Experience</option>
                    <option value="Experienced / Refresher">Experienced / Refresher</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-time" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                    Preferred Slot Timing
                  </label>
                  <select
                    id="enquiry-time"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors"
                  >
                    <option value="Morning (6:00 AM - 12:00 PM)">Car Morning (6:00 AM – 12:00 PM)</option>
                    <option value="Lady Instructor Car Slot (8:30 AM - 12:30 PM)">Lady Instructor Car (8:30 AM – 12:30 PM)</option>
                    <option value="Scooty Morning / Lady Instructor (6:00 AM - 9:00 AM)">Scooty Morning / Lady Instructor (6:00 AM – 9:00 AM)</option>
                    <option value="Evening (3:00 PM - 6:00 PM)">Evening (3:00 PM – 6:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-bold text-[#064E3B] uppercase tracking-wider mb-1.5">
                  Message / Special Request (Optional)
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  placeholder="Mention any specific requirements or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8DEC8] focus:border-[#D97706] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-glow-gold transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Continue to Send Enquiry</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
