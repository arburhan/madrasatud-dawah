"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { X, ZoomIn, Images } from "lucide-react";

const galleryImages = [
  {
    src: "/images/buildings2.png",
    alt: "মাদরাসাতুদ দাওয়াহ ভবন — পূর্ণাঙ্গ দৃশ্য",
    caption: "মাদরাসাতুদ দাওয়াহ — ৭ তলা আবাসিক ভবন",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/buildings.jpg",
    alt: "মাদরাসাতুদ দাওয়াহ ভবনের বাইরের দৃশ্য",
    caption: "মাদরাসা ভবনের বহিরাঙ্গন",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/inside1.jpeg",
    alt: "ক্লাসরুমের অভ্যন্তরীণ দৃশ্য",
    caption: "আলোকিত ক্লাসরুম — শিক্ষার পরিবেশ",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/admission1.jpg",
    alt: "ভর্তি বিজ্ঞপ্তি — মাদরাসাতুদ দাওয়াহ",
    caption: "ভর্তি বিজ্ঞপ্তি ২০২৬ — বিস্তারিত তথ্য",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/admission2.jpg",
    alt: "ভর্তি বিজ্ঞপ্তি — বৈশিষ্ট্যসমূহ",
    caption: "আমাদের বৈশিষ্ট্য ও বিভাগসমূহ",
    span: "col-span-1 row-span-2",
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        closeLightbox();
      }
    },
    [closeLightbox]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    },
    [closeLightbox]
  );

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-50">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-badge mx-auto">
            <Images size={16} /> গ্যালারি
          </div>
          <h2 className="section-title mt-3 mb-3">
            আমাদের মাদরাসার চিত্রসমূহ
          </h2>
          <p className="section-desc mx-auto">
            মাদরাসাতুদ দাওয়াহ-এর ভবন, ক্লাসরুম ও কার্যক্রমের কিছু মুহূর্ত
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              className={`gallery-item ${image.span}`}
              onClick={() => setSelectedImage(index)}
              aria-label={`${image.caption} — বড় করে দেখুন`}
            >
              <div className="gallery-image-wrapper">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="gallery-img"
                />
                {/* Hover overlay */}
                <div className="gallery-overlay">
                  <ZoomIn size={28} className="text-white" />
                </div>
              </div>
              {/* Caption */}
              <div className="gallery-caption">
                <p>{image.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="lightbox-overlay"
          onClick={handleOverlayClick}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label={galleryImages[selectedImage].caption}
          tabIndex={0}
          ref={(el) => el?.focus()}
        >
          {/* Close button */}
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="বন্ধ করুন"
          >
            <X size={24} />
          </button>

          {/* Content wrapper — click here does NOT close */}
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            {/* Full image */}
            <div className="lightbox-image-container">
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                fill
                sizes="95vw"
                className="lightbox-img"
                priority
              />
            </div>

            {/* Caption below image */}
            <div className="lightbox-caption">
              <p>{galleryImages[selectedImage].caption}</p>
              <span className="lightbox-hint">
                বাইরে ক্লিক করুন বা ESC চাপুন বন্ধ করতে
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
