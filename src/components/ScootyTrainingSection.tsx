import React from 'react';
import {
  ArrowRight,
  Bike,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  IndianRupee,
  MessageSquare,
  Phone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { DISPLAY_PHONE, TEL_LINK, WHATSAPP_LINK } from '../utils/businessStatus';
import { ScrollReveal } from './ScrollReveal';
import { Tilt3D } from './Tilt3D';

interface ScootyTrainingSectionProps {
  onEnquire: (serviceName: string) => void;
}

export const ScootyTrainingSection: React.FC<ScootyTrainingSectionProps> = ({ onEnquire }) => {
  const pricingPlans = [
    {
      id: 'scooty-only-training',
      title: 'Only Training',
      fee: '₹4,000',
      badge: 'Training Only',
      featured: false,
      enquiryLabel: 'Scooty Training – Only Training (₹4,000)',
      description: 'Ideal for learners who want hands-on two-wheeler balance, braking, and road confidence.',
      features: [
        '10 Days structured scooty training',
        '30 Minutes daily practical session',
        'Balance, throttle & brake control',
        'Traffic awareness & turning practice',
      ],
    },
    {
      id: 'scooty-with-licence',
      title: 'Training with Licence',
      fee: '₹7,000',
      badge: 'Complete Package',
      featured: true,
      enquiryLabel: 'Scooty Training – Training with Licence (₹7,000)',
      description: 'Complete scooty driving classes combined with full RTO two-wheeler licence process support.',
      features: [
        '10 Days structured scooty training',
        '30 Minutes daily practical session',
        'RTO licence application & documentation guidance',
        'Road test readiness & safety confidence',
      ],
    },
  ];

  const requiredDocuments = [
    'Tamil Nadu Aadhaar Card Copy',
    'Birth Certificate',
    '2 Passport Size Photographs',
  ];

  return (
    <section
      id="scooty-training"
      aria-labelledby="scooty-training-heading"
      className="py-20 lg:py-28 bg-[#F4EFE6] border-y border-[#E8DEC8] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#064E3B] bg-white px-4 py-1.5 rounded-full border border-[#D97706]/40 shadow-sm inline-flex items-center gap-1.5">
              <Bike className="w-3.5 h-3.5 text-[#D97706]" />
              TWO-WHEELER &amp; SCOOTY DRIVING CLASSES
            </span>
            <h2
              id="scooty-training-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight"
            >
              Scooty <span className="gradient-text-gold">Training</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-medium">
              Safe, supportive two-wheeler scooty training in Adyar, Chennai with morning and evening timings, dedicated lady instructor hours, and optional licence assistance.
            </p>
          </div>
        </ScrollReveal>

        {/* Key Overview Strip: Duration, Daily Training, Timings, Lady Instructor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ScrollReveal delay={50}>
            <div className="bg-white border-2 border-[#E8DEC8] rounded-2xl p-5 shadow-card h-full flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#064E3B] border border-[#D97706]/40 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-[#D97706]" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                  Training Duration
                </span>
              </div>
              <p className="text-2xl font-black text-[#064E3B]">10 Days</p>
              <p className="text-xs text-gray-500 font-medium mt-1">Structured daily sessions</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="bg-white border-2 border-[#E8DEC8] rounded-2xl p-5 shadow-card h-full flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#064E3B] border border-[#D97706]/40 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#D97706]" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                  Daily Training
                </span>
              </div>
              <p className="text-2xl font-black text-[#064E3B]">30 Minutes</p>
              <p className="text-xs text-gray-500 font-medium mt-1">Focused 1-on-1 balance &amp; road riding</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="bg-white border-2 border-[#E8DEC8] rounded-2xl p-5 shadow-card h-full flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#064E3B] border border-[#D97706]/40 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#D97706]" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                  Available Timings
                </span>
              </div>
              <div className="space-y-1 text-sm font-extrabold text-[#064E3B]">
                <p>Morning: 6:00 AM – 9:00 AM</p>
                <p>Evening: 3:00 PM – 6:00 PM</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-gradient-to-br from-[#FFFBEB] to-white border-2 border-[#D97706] rounded-2xl p-5 shadow-glow-gold h-full flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#D97706] text-white flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                  Lady Instructor
                </span>
              </div>
              <p className="text-xl font-black text-[#064E3B]">6:00 AM – 9:00 AM</p>
              <p className="text-xs text-gray-700 font-semibold mt-1">
                Dedicated female instructor available in morning sessions
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Separate Scooty Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, idx) => (
            <ScrollReveal key={plan.id} delay={idx * 100} className="flex">
              <Tilt3D maxTilt={6} scale={1.02} className="w-full flex">
                <article
                  className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full card-3d-glow ${
                    plan.featured
                      ? 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22] text-white border-2 border-[#D97706] shadow-glow-emerald'
                      : 'bg-white text-[#111827] border-2 border-[#E8DEC8] hover:border-[#D97706] shadow-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                          plan.featured
                            ? 'bg-[#D97706] text-white'
                            : 'bg-[#F4EFE6] text-[#064E3B] border border-[#D97706]/40'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <Bike className={`w-6 h-6 ${plan.featured ? 'text-[#F59E0B]' : 'text-[#064E3B]'}`} />
                    </div>

                    <h3
                      className={`text-2xl sm:text-3xl font-extrabold mb-2 ${
                        plan.featured ? 'text-white' : 'text-[#064E3B]'
                      }`}
                    >
                      {plan.title}
                    </h3>
                    <p className={`text-xs sm:text-sm mb-5 ${plan.featured ? 'text-gray-200' : 'text-gray-600'}`}>
                      {plan.description}
                    </p>

                    {/* Highlighted Fee Box */}
                    <div
                      className={`p-4 rounded-xl mb-6 flex items-center justify-between border ${
                        plan.featured
                          ? 'bg-black/25 border-[#D97706]/60'
                          : 'bg-[#F4EFE6] border-[#D97706]/50'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[11px] font-extrabold uppercase tracking-wider block ${
                            plan.featured ? 'text-[#FCD34D]' : 'text-[#047857]'
                          }`}
                        >
                          Training Fee
                        </span>
                        <span
                          className={`text-3xl font-black flex items-center gap-1 mt-0.5 ${
                            plan.featured ? 'text-[#F59E0B]' : 'text-[#064E3B]'
                          }`}
                        >
                          <IndianRupee className="w-6 h-6" />
                          <span>{plan.fee.replace('₹', '')}</span>
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-1 rounded-md ${
                          plan.featured
                            ? 'bg-white/15 text-white'
                            : 'bg-white text-[#064E3B] border border-[#E8DEC8]'
                        }`}
                      >
                        10 Days • 30 Min/Day
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-7">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.featured ? 'text-[#F59E0B]' : 'text-[#D97706]'
                            }`}
                          />
                          <span className={plan.featured ? 'text-[#FAF8F5]' : 'text-gray-700'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTAs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onEnquire(plan.enquiryLabel)}
                      className={`py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 btn-3d shine-effect cursor-pointer ${
                        plan.featured
                          ? 'bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#B45309] text-white shadow-glow-gold'
                          : 'bg-[#064E3B] hover:bg-[#047857] text-white shadow-sm'
                      }`}
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href="#contact"
                      className={`py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 border transition-colors ${
                        plan.featured
                          ? 'bg-white/10 hover:bg-white/20 text-white border-white/25'
                          : 'bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#064E3B] border-[#E8DEC8]'
                      }`}
                    >
                      <Phone className="w-4 h-4 text-[#D97706]" />
                      <span>Contact Us</span>
                    </a>
                  </div>
                </article>
              </Tilt3D>
            </ScrollReveal>
          ))}
        </div>

        {/* Required Documents & Contact Strip for Scooty Licence */}
        <ScrollReveal delay={150}>
          <div className="max-w-5xl mx-auto bg-white border-2 border-[#E8DEC8] rounded-2xl p-6 sm:p-8 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#047857] text-[#F59E0B] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#064E3B]">
                    Required Documents for Licence Process
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {requiredDocuments.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-2 bg-[#FAF8F5] p-3 rounded-xl border border-[#E8DEC8] text-xs sm:text-sm font-semibold text-[#111827]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
                <a
                  href={TEL_LINK}
                  className="inline-flex items-center justify-center gap-2 bg-[#064E3B] hover:bg-[#047857] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" />
                  <span>Call {DISPLAY_PHONE}</span>
                </a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd59] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
