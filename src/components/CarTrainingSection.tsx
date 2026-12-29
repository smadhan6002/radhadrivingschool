import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  FileText,
  IndianRupee,
  Monitor,
  Phone,
  Route,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { DISPLAY_PHONE, TEL_LINK, WHATSAPP_LINK } from '../utils/businessStatus';
import { ScrollReveal } from './ScrollReveal';
import { Tilt3D } from './Tilt3D';

interface CarTrainingSectionProps {
  onEnquire: (serviceName: string) => void;
}

export const CarTrainingSection: React.FC<CarTrainingSectionProps> = ({ onEnquire }) => {
  const simulatorTopics = [
    'Steering control',
    'Clutch and brake control',
    'Gear shifting',
    'Basic traffic rules',
    'Traffic signals',
  ];

  const schedulePhases = [
    {
      phase: 'Phase 1: Simulator',
      focusArea: 'Steering, gear/clutch or automatic controls, signals',
      goal: 'Basic familiarity and removing fear',
      icon: Monitor,
    },
    {
      phase: 'Phase 2: On-Road',
      focusArea: 'Live traffic, lane discipline, parking',
      goal: 'Real-world road experience',
      icon: Car,
    },
  ];

  const carCourses = [
    {
      id: 'manual-car-driving',
      title: 'Manual Car Driving',
      badge: 'Manual Transmission',
      duration: '15 Days',
      dailyDriving: '5 KM',
      fee: '₹8,000',
      feeLabel: 'Course Fee with Licence',
      featured: false,
      enquiryLabel: 'Manual Car Driving (₹8,000 with Licence)',
      highlights: [
        'Mandatory simulator sessions prior to on-road training',
        '15 days practical manual car driving (5 KM daily)',
        'Clutch control, gear shifting & real traffic practice',
        'Complete RTO driving licence process assistance',
      ],
    },
    {
      id: 'automatic-car-driving',
      title: 'Automatic Car Driving',
      badge: 'Automatic Transmission',
      duration: '15 Days',
      dailyDriving: '5 KM',
      fee: '₹9,500',
      feeLabel: 'Course Fee with Licence',
      featured: true,
      enquiryLabel: 'Automatic Car Driving (₹9,500 with Licence)',
      highlights: [
        'Mandatory simulator sessions prior to on-road training',
        '15 days practical automatic car driving (5 KM daily)',
        'Smooth acceleration, braking, lane & parking mastery',
        'Complete RTO driving licence process assistance',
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
      id="car-training"
      aria-labelledby="car-training-heading"
      className="py-20 lg:py-28 bg-[#FAF8F5] bg-radha-pattern relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#064E3B] bg-[#F4EFE6] px-4 py-1.5 rounded-full border border-[#D97706]/40 shadow-sm inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              RADHA DRIVING SCHOOL – TRAINING UPDATE
            </span>
            <h2
              id="car-training-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight"
            >
              Car Driving Training &amp; <span className="gradient-text-gold">Course Fees</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-medium">
              Manual and automatic car driving classes in Adyar, Chennai combining structured simulator practice with real-world on-road training and licence support.
            </p>
          </div>
        </ScrollReveal>

        {/* Prominent Training Process Update Announcement */}
        <ScrollReveal delay={75}>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22] text-white border-2 border-[#D97706] p-6 sm:p-10 shadow-glow-emerald overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#D97706]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Announcement Copy */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D97706] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Important Training Process Update</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                  Simulator Training Before On-Road Practical Classes
                </h3>

                <div className="space-y-3 text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed font-medium">
                  <p className="font-bold text-[#F59E0B]">Dear Students / Members,</p>
                  <p>An important update to our training process:</p>
                  <p>
                    First, students must complete <strong className="text-white">Simulator Classes</strong> covering:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {simulatorTopics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-xl border border-white/15">
                        <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        <span className="text-sm font-semibold text-white">{topic}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-1">
                    <strong className="text-[#F59E0B]">On-Road Practical Training</strong> will begin only after successfully completing the simulator sessions. This training method helps students build confidence and ensures better safety on the road.
                  </p>
                  <p className="text-xs sm:text-sm text-[#FCD34D] font-bold">
                    Please contact the office for your slot and timing details.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquire('Manual Car Driving (₹8,000 with Licence)')}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-glow-gold btn-3d shine-effect cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={TEL_LINK}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F59E0B]" />
                    <span>Call Office: {DISPLAY_PHONE}</span>
                  </a>
                </div>
              </div>

              {/* Simulator-to-On-Road Process Visualization + Schedule Table */}
              <div className="lg:col-span-5 bg-white text-[#111827] rounded-2xl p-5 sm:p-6 border-2 border-[#D97706]/60 shadow-card space-y-5">
                <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-3">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] block">
                      2-STEP PROGRESSION
                    </span>
                    <h4 className="text-lg font-extrabold text-[#064E3B]">Training Schedule</h4>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[#064E3B]" />
                </div>

                {/* Visual Progression Flow */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 items-stretch">
                  {schedulePhases.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <React.Fragment key={item.phase}>
                        <div className="flex items-start gap-3 bg-[#FAF8F5] border border-[#E8DEC8] rounded-xl p-3.5">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#047857] text-[#F59E0B] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#064E3B] block">
                              {item.phase}
                            </span>
                            <p className="text-xs text-gray-700 font-semibold mt-0.5">{item.focusArea}</p>
                            <p className="text-[11px] text-[#B45309] font-bold mt-1">Goal: {item.goal}</p>
                          </div>
                        </div>
                        {idx === 0 && (
                          <div className="flex items-center justify-center text-[#D97706]">
                            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider bg-[#F4EFE6] px-3 py-1 rounded-full border border-[#D97706]/40">
                              Complete Simulator First <ArrowRight className="w-3.5 h-3.5 sm:rotate-0 lg:rotate-90" />
                            </span>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Structured Schedule Table */}
                <div className="overflow-x-auto rounded-xl border border-[#E8DEC8]">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-[#064E3B] text-white">
                      <tr>
                        <th scope="col" className="px-3 py-2.5 font-extrabold">Phase</th>
                        <th scope="col" className="px-3 py-2.5 font-extrabold">Focus Area</th>
                        <th scope="col" className="px-3 py-2.5 font-extrabold">Goal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8DEC8] bg-white">
                      {schedulePhases.map((row) => (
                        <tr key={row.phase}>
                          <td className="px-3 py-2.5 font-extrabold text-[#064E3B] whitespace-nowrap">{row.phase}</td>
                          <td className="px-3 py-2.5 text-gray-700 font-medium">{row.focusArea}</td>
                          <td className="px-3 py-2.5 text-gray-700 font-semibold">{row.goal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Manual & Automatic Car Driving Course Cards */}
        <div className="space-y-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                Manual &amp; Automatic <span className="gradient-text-gold">Car Driving Courses</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium mt-1">
                Choose the transmission that suits your driving goals — both include RTO driving licence assistance.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {carCourses.map((course, idx) => (
              <ScrollReveal key={course.id} delay={idx * 100} className="flex">
                <Tilt3D maxTilt={6} scale={1.02} className="w-full flex">
                  <article
                    className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full card-3d-glow ${
                      course.featured
                        ? 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22] text-white border-2 border-[#D97706] shadow-glow-emerald'
                        : 'bg-white text-[#111827] border-2 border-[#E8DEC8] hover:border-[#D97706] shadow-card'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                            course.featured
                              ? 'bg-[#D97706] text-white'
                              : 'bg-[#F4EFE6] text-[#064E3B] border border-[#D97706]/40'
                          }`}
                        >
                          {course.badge}
                        </span>
                        <Car className={`w-6 h-6 ${course.featured ? 'text-[#F59E0B]' : 'text-[#064E3B]'}`} />
                      </div>

                      <h4
                        className={`text-2xl sm:text-3xl font-extrabold mb-5 ${
                          course.featured ? 'text-white' : 'text-[#064E3B]'
                        }`}
                      >
                        {course.title}
                      </h4>

                      {/* Course Metrics Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-5">
                        <div
                          className={`p-3.5 rounded-xl border ${
                            course.featured
                              ? 'bg-white/10 border-white/20'
                              : 'bg-[#FAF8F5] border-[#E8DEC8]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold opacity-80 mb-1">
                            <Calendar className="w-4 h-4 text-[#F59E0B]" />
                            <span>Duration</span>
                          </div>
                          <span className="text-lg font-extrabold block">{course.duration}</span>
                        </div>

                        <div
                          className={`p-3.5 rounded-xl border ${
                            course.featured
                              ? 'bg-white/10 border-white/20'
                              : 'bg-[#FAF8F5] border-[#E8DEC8]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold opacity-80 mb-1">
                            <Route className="w-4 h-4 text-[#F59E0B]" />
                            <span>Daily Driving</span>
                          </div>
                          <span className="text-lg font-extrabold block">{course.dailyDriving}</span>
                        </div>
                      </div>

                      {/* Highlighted Fee Banner */}
                      <div
                        className={`p-4 rounded-xl mb-6 flex items-center justify-between border ${
                          course.featured
                            ? 'bg-black/25 border-[#D97706]/60'
                            : 'bg-[#F4EFE6] border-[#D97706]/50'
                        }`}
                      >
                        <div>
                          <span
                            className={`text-[11px] font-extrabold uppercase tracking-wider block ${
                              course.featured ? 'text-[#FCD34D]' : 'text-[#047857]'
                            }`}
                          >
                            {course.feeLabel}
                          </span>
                          <span
                            className={`text-2xl sm:text-3xl font-black flex items-center gap-1 mt-0.5 ${
                              course.featured ? 'text-[#F59E0B]' : 'text-[#064E3B]'
                            }`}
                          >
                            <IndianRupee className="w-5 h-5" />
                            <span>{course.fee.replace('₹', '')}</span>
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-md ${
                            course.featured
                              ? 'bg-white/15 text-white'
                              : 'bg-white text-[#064E3B] border border-[#E8DEC8]'
                          }`}
                        >
                          Includes Licence
                        </span>
                      </div>

                      {/* Included Features */}
                      <ul className="space-y-2.5 mb-7">
                        {course.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                course.featured ? 'text-[#F59E0B]' : 'text-[#D97706]'
                              }`}
                            />
                            <span className={course.featured ? 'text-[#FAF8F5]' : 'text-gray-700'}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onEnquire(course.enquiryLabel)}
                        className={`py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 btn-3d shine-effect cursor-pointer ${
                          course.featured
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
                          course.featured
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
        </div>

        {/* Timings, Required Documents & Lady Instructor Facility */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Training Timings */}
          <ScrollReveal delay={50} className="flex">
            <div className="bg-white border-2 border-[#E8DEC8] rounded-2xl p-6 shadow-card w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#047857] text-[#F59E0B] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#064E3B]">Available Training Timings</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between bg-[#FAF8F5] p-3 rounded-xl border border-[#E8DEC8]">
                    <span className="font-bold text-gray-700">Morning</span>
                    <span className="font-extrabold text-[#064E3B]">6:00 AM – 12:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#FAF8F5] p-3 rounded-xl border border-[#E8DEC8]">
                    <span className="font-bold text-gray-700">Evening</span>
                    <span className="font-extrabold text-[#064E3B]">3:00 PM – 6:00 PM</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-4">
                Flexible morning and evening slots available at our Adyar branch.
              </p>
            </div>
          </ScrollReveal>

          {/* Required Documents */}
          <ScrollReveal delay={100} className="flex">
            <div className="bg-white border-2 border-[#E8DEC8] rounded-2xl p-6 shadow-card w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#047857] text-[#F59E0B] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#064E3B]">Required Documents for Licence Process</h3>
                </div>
                <ul className="space-y-2.5 text-sm">
                  {requiredDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2.5 bg-[#FAF8F5] p-3 rounded-xl border border-[#E8DEC8] font-semibold text-[#111827]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-4">
                Carry original documents along with copies during admission.
              </p>
            </div>
          </ScrollReveal>

          {/* Highlighted Lady Instructor Availability */}
          <ScrollReveal delay={150} className="flex">
            <div className="bg-gradient-to-br from-[#FFFBEB] via-[#FAF8F5] to-[#F4EFE6] border-2 border-[#D97706] rounded-2xl p-6 shadow-glow-gold w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#D97706] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] block">
                        FEMALE STUDENT FACILITY
                      </span>
                      <h3 className="text-lg font-extrabold text-[#064E3B]">Lady Instructor Availability</h3>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#D97706]/50 rounded-xl p-4 text-center mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#047857] block">
                    Dedicated Car Training Timing
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-[#064E3B] block mt-1">
                    8:30 AM – 12:30 PM
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                  Dedicated female driving instructors available so women learners can train comfortably and confidently in 1-on-1 sessions.
                </p>
              </div>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#064E3B] hover:bg-[#047857] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-colors"
              >
                <span>Check Lady Instructor Slot</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
