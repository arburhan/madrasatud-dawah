import Image from "next/image";
import { Building } from "lucide-react";

const donorTiers = [
  { tier: "ডায়মন্ড", color: "text-sky-400", oneTime: "১০,০০,০০০+ ৳", monthly: "১০,০০০+ ৳" },
  { tier: "প্লাটিনাম", color: "text-slate-300", oneTime: "৫,০০,০০০+ ৳", monthly: "৫,০০০+ ৳" },
  { tier: "গোল্ড", color: "text-amber-300", oneTime: "৩,০০,০০০+ ৳", monthly: "৩,০০০+ ৳" },
  { tier: "সিলভার", color: "text-slate-400", oneTime: "২,০০,০০০+ ৳", monthly: "২,০০০+ ৳" },
  { tier: "ব্রোঞ্জ", color: "text-orange-400", oneTime: "১,০০,০০০+ ৳", monthly: "১,০০০+ ৳" },
  { tier: "সাধারণ", color: "text-emerald-400", oneTime: "-", monthly: "৫০০+ ৳" },
];

const needs = [
  { label: "বিল্ডিং ভাড়া ও অ্যাডভান্স", amount: "১.৭০ লক্ষ ৳" },
  { label: "আসবাবপত্র ও কম্পিউটার", amount: "২ লক্ষ ৳" },
  { label: "প্রচারণা ও বিবিধ খরচ", amount: "১.৩০ লক্ষ ৳" },
];

export default function Donation() {
  return (
    <section id="donation" className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle bg pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]" />

      <div className="container-main relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold text-white mb-3">
            এই নেক কাজের{" "}
            <span className="text-emerald-400">অংশীদার হোন</span>
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed mb-3">
            রাসুলুল্লাহ ﷺ বলেছেন: &ldquo;মানুষ মারা গেলে তার আমল বন্ধ হয়ে
            যায়, তবে তিনটি ছাড়া— সদকায়ে জারিয়াহ, উপকারী জ্ঞান, এবং নেক
            সন্তান যে তার জন্য দোয়া করে।&rdquo; (সহিহ মুসলিম)
          </p>
          <p className="text-xs text-slate-500">
            মাদরাসাতুদ দাওয়াহ-র পথচলায় আপনার আর্থিক সহায়তা একান্ত কাম্য।
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left — Needs + bKash */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-card">
              <h3 className="text-lg font-bold mb-4 text-emerald-400 border-b border-white/10 pb-3">
                জরুরি প্রয়োজনসমূহ
              </h3>
              <ul className="space-y-2.5">
                {needs.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-slate-300">{item.label}</span>
                    <span className="font-semibold text-emerald-400">{item.amount}</span>
                  </li>
                ))}
                <li className="pt-3 mt-2 border-t border-white/10 flex justify-between items-center text-base font-bold">
                  <span>মোট লক্ষ্যমাত্রা</span>
                  <span className="text-emerald-400">৫ লক্ষ ৳</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 text-center text-slate-800">
              <h3 className="text-base font-bold mb-0.5 text-emerald-800">
                বিকাশ / রকেট / নগদ
              </h3>
              <p className="text-xs text-slate-500 mb-3">
                (পার্সোনাল - সেন্ড মানি)
              </p>
              <div className="text-xl font-extrabold tracking-widest text-emerald-700 mb-4 font-mono">
                01517844979
              </div>
              <div className="flex justify-center">
                <div className="qr-wrapper max-w-[160px]">
                  <Image
                    src="/qr-code.png"
                    alt="Donation QR Code"
                    width={160}
                    height={160}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right — Bank + Tiers */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-xl p-6 text-slate-800 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0">
                <Building size={24} />
              </div>
              <div>
                <h3 className="text-base font-bold text-emerald-800 mb-0.5">
                  ব্যাংক অ্যাকাউন্ট
                </h3>
                <p className="text-sm font-semibold">
                  A/C Name: Madrasatud Dawah
                </p>
                <p className="text-lg font-black text-emerald-700 my-0.5 font-mono tracking-wider">
                  164 1100 616826
                </p>
                <p className="text-xs text-slate-500">
                  Dutch Bangla Bank PLC • Branch: Mirpur-10, Dhaka
                </p>
              </div>
            </div>

            <div className="glass-card">
              <h3 className="text-lg font-bold mb-1.5 text-white">
                দাতা সদস্য হওয়ার সুযোগ
              </h3>
              <p className="text-slate-400 mb-4 text-xs">
                আপনি এককালীন বা মাসিক অনুদানের মাধ্যমে &apos;সদকায়ে
                জারিয়াহ&apos; প্রকল্পের অংশ হতে পারেন:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-white/8 text-slate-300 text-xs">
                      <th className="px-3 py-2.5 rounded-tl-lg font-semibold">সদস্য পদ</th>
                      <th className="px-3 py-2.5 font-semibold">এককালীন</th>
                      <th className="px-3 py-2.5 rounded-tr-lg font-semibold">মাসিক</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {donorTiers.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/3 transition-colors">
                        <td className={`px-3 py-2.5 font-bold text-sm ${item.color}`}>{item.tier}</td>
                        <td className="px-3 py-2.5 text-slate-300 text-sm">{item.oneTime}</td>
                        <td className="px-3 py-2.5 text-slate-300 text-sm">{item.monthly}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
