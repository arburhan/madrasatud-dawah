import { GraduationCap, CheckCircle2, BookOpen } from "lucide-react";

const departments = [
  { title: "নুরানী", desc: "প্লে থেকে ৩য় বর্ষ পর্যন্ত।" },
  { title: "নাযেরা ও হিফজ", desc: "বিশুদ্ধ তিলাওয়াত ও মুখস্থকরণ।" },
  { title: "দীনিয়াত ও কারিগরি", desc: "বিশেষ করে নওমুসলিমদের জন্য।" },
  { title: "সাপ্তাহিক তালীম", desc: "সাধারণ মা-বোনদের দ্বীন শিক্ষার বিশেষ আসর।" },
];

export default function Departments() {
  return (
    <section id="admission" className="py-8 md:py-12 bg-slate-50/70">
      <div className="container-main grid lg:grid-cols-2 lg:items-center gap-12 lg:gap-16 items-start">
        {/* Left — Departments */}
        <div>
          <div className="section-badge">✦ আমাদের বিভাগসমূহ</div>
          <h2 className="section-title mt-3 mb-2">
            শিক্ষা বিভাগসমূহ
          </h2>
          <p className="section-desc mb-8">
            প্রতিটি বিভাগে রয়েছে অভিজ্ঞ শিক্ষিকা ও সুনির্দিষ্ট পাঠ্যক্রম।
          </p>

          <div className="space-y-3">
            {departments.map((dept, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-emerald-300 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-sm text-white shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-[0.9375rem] font-bold text-slate-800">
                    {dept.title}
                  </h4>
                  <p className="text-sm text-slate-500">{dept.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Admission Card */}
        <div className="bg-emerald-700 text-white rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-[0.06] p-6">
            <GraduationCap size={160} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1 font-bengali">
              ভর্তি সংক্রান্ত তথ্য
            </h3>
            <p className="text-emerald-200 mb-8 text-sm">
              শিক্ষাবর্ষ: ২০২৬
            </p>

            <div className="space-y-5 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <p className="text-emerald-200 text-xs">ভর্তি শুরু</p>
                  <p className="font-bold">৬ এপ্রিল, ২০২৬</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <BookOpen size={18} />
                </div>
                <div>
                  <p className="text-emerald-200 text-xs">ক্লাস শুরু</p>
                  <p className="font-bold">২ মে, ২০২৬</p>
                </div>
              </div>
            </div>

            <a
              href="http://tiny.cc/mdfvorti"
              target="_blank"
              rel="noreferrer"
              className="block text-center w-full bg-white text-emerald-800 font-bold py-3 rounded-xl hover:bg-emerald-50 transition-colors text-[0.9375rem]"
            >
              অনলাইন ভর্তি ফরম পূরণ করুন
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
