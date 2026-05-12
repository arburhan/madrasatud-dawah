import Image from "next/image";
import {
  Users,
  BookOpen,
  Heart,
  ShieldCheck,
  Building,
  BookHeart,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: <Users size={22} />,
    title: "দক্ষ শিক্ষিকামণ্ডলী",
    desc: "পাঠদান করেন শুধুমাত্র অভিজ্ঞ ও যোগ্য মুয়াল্লিমাগণ।",
  },
  {
    icon: <BookOpen size={22} />,
    title: "সমন্বিত শিক্ষা",
    desc: "কওমি নেসাব, স্কুল সিলেবাস এবং বেসিক কম্পিউটার প্রশিক্ষণ।",
  },
  {
    icon: <Heart size={22} />,
    title: "আদব ও আখলাক",
    desc: "পাঠ্যবইয়ের পাশাপাশি আমল ও নৈতিক চরিত্রের বিশেষ পরিচর্যা।",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "নিরাপত্তা",
    desc: "সম্পূর্ণ ক্যাম্পাস সিসিটিভি ক্যামেরার আওতাভুক্ত।",
  },
  {
    icon: <Building size={22} />,
    title: "আবাসিক সুবিধা",
    desc: "আবাসিক, অনাবাসিক এবং ফুল-টাইম কেয়ারের সুব্যবস্থা।",
  },
  {
    icon: <BookHeart size={22} />,
    title: "নও মুসলিমদের সুযোগ",
    desc: "দরিদ্র মেধাবী শিক্ষার্থী ও নও মুসলিম বোনদের জন্য বিশেষ ছাড়।",
  },
];

export default function Features() {
  return (
    <section id="about" className="py-8 md:py-12 bg-white">
      <div className="container-main">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="section-badge mx-auto">✦ কেন আমাদের বেছে নেবেন</div>
          <h2 className="section-title mt-3 mb-3">
            আমাদের বৈশিষ্ট্যসমূহ
          </h2>
          <p className="section-desc mx-auto">
            আমরা কওমি মাদরাসার নেসাবের সাথে আধুনিক স্কুল সিলেবাস ও কম্পিউটার
            শিক্ষার এক অনন্য সমন্বয় ঘটিয়েছি।
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, idx) => (
            <div key={idx} className="card flex items-start gap-4">
              <div className="icon-box">{feature.icon}</div>
              <div>
                <h3 className="text-base font-bold text-slate-800 mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Donation QR CTA */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="relative bg-linear-to-br from-emerald-50 via-white to-emerald-50/50 border border-emerald-200/60 rounded-2xl p-8 md:p-10 text-center overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-emerald-100/50 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-emerald-100/40 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
                <Heart size={13} className="fill-emerald-500 text-emerald-500" />
                সদকায়ে জারিয়াহ
              </div>

              <h3 className="text-xl md:text-2xl font-extrabold text-emerald-900 mb-2 font-bengali">
                এই দ্বীনি প্রতিষ্ঠানের পাশে দাঁড়ান
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-md mx-auto">
                আপনার ছোট অনুদানও একটি মেয়ের জীবন বদলে দিতে পারে। বিকাশ, রকেট
                বা নগদে সেন্ড মানি করুন।
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                {/* QR Code */}
                <div className="qr-wrapper bg-white shadow-sm">
                  <Image
                    src="/qr-code.png"
                    alt="Donation QR Code"
                    width={130}
                    height={130}
                    className="rounded-lg"
                  />
                </div>

                {/* Number + info */}
                <div className="text-center sm:text-left">
                  <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide font-medium">
                    বিকাশ / রকেট / নগদ
                  </p>
                  <p className="text-2xl font-black text-emerald-700 font-mono tracking-wider mb-2">
                    01517844979
                  </p>
                  <p className="text-xs text-slate-400 mb-4">
                    (পার্সোনাল - সেন্ড মানি)
                  </p>
                  <Link
                    href="https://tiny.cc/madrasah"
                    target="_blank"
                    className="btn-primary btn-sm text-sm"
                  >
                    বিস্তারিত দেখুন →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
