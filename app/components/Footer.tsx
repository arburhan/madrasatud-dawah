import { MapPin, Phone, Mail, Heart, ExternalLink } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { href: "#about", label: "আমাদের সম্পর্কে" },
  { href: "#admission", label: "ভর্তি তথ্য" },
  { href: "#donation", label: "অনুদান দিন" },
  { href: "#contact", label: "যোগাযোগ" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-slate-900 text-slate-300 overflow-hidden">
      {/* Subtle arabesque pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]" />

      {/* Top emerald accent line */}
      <div className="h-1 bg-gradien  t-to-r from-emerald-600 via-emerald-400 to-emerald-600" />

      {/* Main Footer Content */}
      <div className="container-main relative z-10 pt-14 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 — About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={50}
                  height={50}
                  className="opacity-80"
                />
              </div>
              <span className="text-lg font-bold font-bengali text-white">
                মাদরাসাতুদ দাওয়াহ
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              দ্বীনি ও জাগতিক শিক্ষার একটি নির্ভরযোগ্য সমন্বিত মডেল। সম্পূর্ণ
              অলাভজনক ও দ্বীনি খেদমতের নিয়তে আমাদের এই পথচলা।
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com/61574237918995"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="mailto:madrasatuddawah.dib@gmail.com"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white mb-5 uppercase tracking-widest">
              দ্রুত লিংক
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500/40 rounded-full group-hover:bg-emerald-400 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h4 className="text-xs font-bold text-white mb-5 uppercase tracking-widest">
              যোগাযোগ
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="text-emerald-400" size={14} />
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  প্লট: ৬, রোড: ১৩, রূপালী সৈকত আবাসিক এলাকা,
                  আমিনবাজার, ঢাকা।
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="text-emerald-400" size={14} />
                </div>
                <div>
                  <p className="text-sm text-slate-300 font-medium">
                    01877-920099
                    <span className="text-xs text-slate-500 ml-1">(পুরুষ)</span>
                  </p>
                  <p className="text-sm text-slate-300 font-medium mt-1">
                    01347-455000
                    <span className="text-xs text-slate-500 ml-1">(মহিলা)</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/10 flex items-center justify-center shrink-0">
                  <Mail className="text-emerald-400" size={14} />
                </div>
                <p className="text-sm text-slate-400 break-all">
                  madrasatuddawah.dib@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Column 4 — Management */}
          <div>
            <h4 className="text-xs font-bold text-white mb-5 uppercase tracking-widest">
              পরিচালনায়
            </h4>
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <h5 className="font-bold text-emerald-400 text-sm mb-1.5">
                মুহতামিম: মাওলানা মুহাম্মদ নাজমুদ্দীন
              </h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                (প্রাক্তন ভাইস প্রিন্সিপাল, জামিয়া ইসলামিয়া দারুল উলুম ঢাকা,
                মসজিদুল আকবর কমপ্লেক্স)
              </p>
            </div>

            {/* Donate CTA */}
            <a
              href="#donation"
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all duration-300 group"
            >
              <Heart size={15} className="group-hover:scale-110 transition-transform" />
              দান করুন
              <ExternalLink size={13} className="opacity-50" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} মাদরাসাতুদ দাওয়াহ। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>ভালোবাসায় তৈরি ❤️</p>
        </div>
      </div>
    </footer>
  );
}
