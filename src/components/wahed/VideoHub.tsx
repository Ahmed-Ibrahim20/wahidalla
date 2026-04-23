'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Play, Eye } from 'lucide-react';
import Image from 'next/image';

const mainVideo = {
  title: 'أسرار صناعة الفاتوران — وثائقي',
  thumbnail: '/images/heritage.png',
  duration: '١٢:٤٣',
  views: '٤٥.٣K',
};

const videoThumbnails = [
  {
    title: 'كيف تختار سبحتك المثالية؟',
    thumbnail: '/images/product-amber.png',
    duration: '٨:٢١',
    views: '٢٣.١K',
  },
  {
    title: 'أسرار خامة الكهرمان البلطقي',
    thumbnail: '/images/product-faturan.png',
    duration: '١٥:٠٧',
    views: '٦٧.٨K',
  },
  {
    title: 'العناية بالمسبحة: دليل شامل',
    thumbnail: '/images/product-yusr.png',
    duration: '٦:٥٥',
    views: '١٨.٤K',
  },
  {
    title: 'رحلة الحبة من المنجم إلى يدك',
    thumbnail: '/images/product-ebony.png',
    duration: '١٠:٣٣',
    views: '٣٢.٩K',
  },
];

export default function VideoHub() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [playing, setPlaying] = useState(false);

  return (
    <section id="videos" className="relative pt-10 sm:pt-16 pb-10 sm:pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx via-onyx-medium to-onyx" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-cairo tracking-widest mb-4 block">
            ✦ المحتوى ✦
          </span>
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gold-gradient">مكتبة</span>{' '}
            <span className="text-pearl">الفيديوهات</span>
          </h2>
          <p className="text-pearl-muted max-w-xl mx-auto font-cairo">
            محتوى تعليمي وروحاني يثري معرفتك بعالم المسبحات والحرفية العثمانية.
          </p>
        </motion.div>

        {/* Video Layout */}
        <div className="grid lg:grid-cols-5 gap-5">
          {/* Main Video */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-video bg-onyx-light border border-gold/10">
              <Image
                src={mainVideo.thumbnail}
                alt={mainVideo.title}
                fill
                className={`object-cover transition-all duration-700 ${
                  playing ? 'opacity-0' : 'group-hover:scale-105'
                }`}
                sizes="(max-width: 1024px) 100vw, 60vw"
              />

              {!playing && (
                <>
                  <div className="absolute inset-0 bg-onyx/40 group-hover:bg-onyx/30 transition-colors" />
                  {/* Play Button */}
                  <button
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label="تشغيل الفيديو"
                  >
                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gold/90 backdrop-blur-sm heartbeat">
                      <Play className="w-8 h-8 text-onyx fill-onyx mr-[-3px]" />
                      {/* Ring */}
                      <div className="absolute inset-0 rounded-full border-2 border-gold/30 animate-ping" />
                    </div>
                  </button>

                  {/* Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-onyx/90 to-transparent">
                    <h3 className="font-amiri text-lg sm:text-xl font-bold text-pearl mb-1">
                      {mainVideo.title}
                    </h3>
                    <div className="flex items-center gap-3 text-pearl-muted text-xs font-cairo">
                      <span>{mainVideo.duration}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {mainVideo.views} مشاهدة
                      </span>
                    </div>
                  </div>
                </>
              )}

              {playing && (
                <div className="absolute inset-0 flex items-center justify-center bg-onyx-light">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full border-2 border-gold/40 border-t-gold animate-spin mx-auto mb-4" />
                    <p className="text-pearl-muted font-cairo text-sm">جاري التحميل...</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Video Thumbnails Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-3"
          >
            {videoThumbnails.map((video, i) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                className="relative rounded-xl overflow-hidden group cursor-pointer aspect-video lg:aspect-[16/7] bg-onyx-light border border-gold/5 hover:border-gold/20 transition-all duration-300"
              >
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 20vw"
                />
                <div className="absolute inset-0 bg-onyx/40 group-hover:bg-onyx/30 transition-colors" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gold/80 flex items-center justify-center heartbeat">
                    <Play className="w-4 h-4 text-onyx fill-onyx mr-[-1px]" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-onyx/80 text-pearl text-[10px] font-cairo font-mono">
                  {video.duration}
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-onyx/90 to-transparent">
                  <h4 className="text-pearl text-xs font-cairo font-semibold leading-relaxed line-clamp-2">
                    {video.title}
                  </h4>
                  <p className="text-pearl-muted text-[10px] font-cairo mt-0.5 flex items-center gap-1">
                    <Eye className="w-2.5 h-2.5" />
                    {video.views}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

