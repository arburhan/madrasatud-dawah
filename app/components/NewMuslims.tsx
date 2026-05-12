import { ShieldCheck, Laptop, BookHeart, CheckCircle2 } from "lucide-react";

const curriculum = [
  "দৈনন্দিন জীবনের জরুরি মাসআলা",
  "সহিহ কুরআন তিলাওয়াত ও তাজবীদ শিক্ষা",
  "নামাজ, আকীদা ও ইসলামী জীবনব্যবস্থার মৌলিক শিক্ষা",
  "মমতাময়ী শিক্ষিকাদের দ্বারা পরিচালিত",
];

export default function NewMuslims() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container-main max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge mx-auto">✦ বিশেষ উদ্যোগ</div>
          <h2 className="section-title mt-3 mb-3">
            নওমুসলিমা বোনদের জন্য দ্বীনি দুর্গ
          </h2>
          <p className="section-desc mx-auto">
            ইসলাম গ্রহণের পর একজন বোনের জন্য দ্বীন শিক্ষা কেবল একটি ইবাদত নয়,
            বরং এটি তার নতুন জীবনযাত্রায় টিকে থাকার প্রধান হাতিয়ার।
          </p>
        </div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Left */}
          <div className="bg-slate-50 p-6 md:p-7 rounded-xl border border-slate-200">
            <div className="mb-6">
              <h3 className="text-[0.9375rem] font-bold text-emerald-700 mb-2 flex items-center gap-2">
                <ShieldCheck size={18} /> নিরাপদ ও মনোরম পরিবেশ
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                নিরাপদ আবাসন, উন্নত খাবার এবং মানসিক ট্রমা কাটিয়ে ওঠার জন্য
                আন্তরিক কাউন্সেলিং ব্যবস্থা।
              </p>
            </div>
            <div>
              <h3 className="text-[0.9375rem] font-bold text-emerald-700 mb-2 flex items-center gap-2">
                <Laptop size={18} /> স্বাবলম্বী করার উদ্যোগ
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                দ্বীন শিক্ষার পাশাপাশি সেলাই প্রশিক্ষণ, হস্তশিল্প ও কম্পিউটার
                বেসিকের মতো কর্মমুখী শিক্ষা।
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="bg-emerald-50 p-6 md:p-7 rounded-xl border border-emerald-200">
            <h3 className="text-[0.9375rem] font-bold text-emerald-700 mb-4 flex items-center gap-2">
              <BookHeart size={18} /> সহজ ও বিশেষ পাঠ্যক্রম
            </h3>
            <ul className="space-y-3">
              {curriculum.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="text-emerald-500 shrink-0 mt-0.5"
                    size={16}
                  />
                  <span className="text-sm text-slate-700 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
