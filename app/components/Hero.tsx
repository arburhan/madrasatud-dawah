import Image from "next/image";
import { ArrowRight } from "lucide-react";
import buildingImg from "@/public/images/buildings2.png";

export default function Hero() {
  return (
    <section className="py-8 md:py-12 bg-linear-to-b from-emerald-50/60 via-white to-white relative overflow-hidden">
      {/* Subtle decorative circles */}
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="container-main relative z-10 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div className="animate-fade-up">
          <div className="section-badge mb-5">
            ✦ বালিকা ও মহিলা শাখা
          </div>

          <h1 className="text-[clamp(1.625rem,4.5vw,2.75rem)] font-extrabold text-emerald-900 leading-[1.2] mb-5 font-bengali">
            দ্বীনি ও জাগতিক শিক্ষার একটি নির্ভরযোগ্য{" "}
            <span className="text-emerald-600">সমন্বিত মডেল</span>
          </h1>

          <blockquote className="text-[0.9375rem] text-slate-500 italic border-l-[3px] border-emerald-300 pl-4 mb-5 leading-relaxed">
            &ldquo;আমাকে একটি শিক্ষিত মা দাও, আমি তোমাদের একটি শিক্ষিত জাতি
            উপহার দেব।&rdquo;
            <span className="text-xs text-slate-400 not-italic mt-1 block">
              — নেপোলিয়ন বোনাপার্ট
            </span>
          </blockquote>

          <p className=" text-[0.9375rem] text-slate-500 mb-8 leading-relaxed max-w-lg">
            একজন দ্বীনদার মা একটি পরিবারকে জান্নাতি বাগানে পরিণত করতে পারেন।
            আপনার সন্তানকে দ্বীনদার হিসেবে গড়ে তোলা মানে পরকালীন জীবনের জন্য
            শ্রেষ্ঠ বিনিয়োগ।
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#admission" className="btn-primary">
              ভর্তি তথ্য <ArrowRight size={16} />
            </a>
            <a href="#about" className="btn-outline">
              আরও জানুন
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative animate-fade-right ">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white p-1.5">
            <div className="relative rounded-xl overflow-hidden aspect-4/3">
              <div className="absolute inset-0 bg-slate-100 animate-pulse" />
              <Image
                src={buildingImg}
                alt="Madrasa Students"
                fill
                sizes="(max-width: 768px) 50vw, 50vw"
                className="object-cover z-10"
                priority
              />
            </div>
          </div>

          {/* Floating Badges */}
          <div className="absolute -bottom-4 -left-3 md:-left-5 float-badge animate-float z-20">
            <span className="text-xl font-bold text-emerald-600">১০০%</span>
            <span className="text-[11px] text-slate-500 mt-0.5">নিরাপদ পরিবেশ</span>
          </div>
          <div
            className="absolute -top-4 -right-3 md:-right-5 float-badge animate-float z-20"
            style={{ animationDelay: "1.5s" }}
          >
            <span className="text-xl font-bold text-emerald-600">২০২৬</span>
            <span className="text-[11px] text-slate-500 mt-0.5">ভর্তি চলছে</span>
          </div>
        </div>
      </div>
    </section>
  );
}
