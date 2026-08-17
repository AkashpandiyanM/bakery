import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import hero1 from '../assets/hero-1.mp4';
import hero2 from '../assets/hero-2.mp4';
import hero3 from '../assets/hero-3.mp4';

const heroSlides = [
  {
    id: 1,
    video: hero1,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1920&q=85',
    title: 'Freshly Baked Every Day',
    subtitle: 'Handcrafted artisan cakes & pastries made with love and fresh ingredients',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'Explore Menu', link: '/categories' },
  },
  {
    id: 2,
    video: hero2,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1920&q=85',
    title: 'Exquisite Designer Cakes',
    subtitle: 'Custom tailored cakes for your most unforgettable moments and grand celebrations',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'Explore Menu', link: '/categories' },
  },
  {
    id: 3,
    video: hero3,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1920&q=85',
    title: 'Gourmet Pizzas & Bakes',
    subtitle: 'Crispy oven-baked pizzas, savoury treats, and signature pastries',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'Explore Menu', link: '/categories' },
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1920&q=85',
    title: 'Sweet Moments & Celebrations',
    subtitle: 'Order online for quick same-day delivery right to your doorstep',
    primaryBtn: { text: 'Order Now', link: '/products' },
    secondaryBtn: { text: 'View Offers', link: '/offers' },
  },
];

const HeroVideoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRefs = useRef([]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    videoRefs.current.forEach((videoEl, index) => {
      if (videoEl) {
        if (index === currentSlide) {
          videoEl.currentTime = 0;
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      }
    });
  }, [currentSlide]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative overflow-hidden bg-black min-h-[85vh] lg:min-h-screen w-auto -mt-8 -mx-4 md:-mx-10 lg:-mx-20 flex items-center justify-center">
      {/* Background Videos / Images Full Section Stack */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {slide.video ? (
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              autoPlay
              muted
              loop
              playsInline
              poster={slide.image}
              className="h-full w-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear"
            >
              <source src={slide.video} type="video/mp4" />
            </video>
          ) : (
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear"
            />
          )}

          {/* Vignette & Gradient Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/75" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 mx-auto flex min-h-[85vh] lg:min-h-screen max-w-7xl flex-col justify-center items-center px-6 py-20 text-center text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl space-y-6 animate-fade-in flex flex-col items-center justify-center">
          <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-amber-300 backdrop-blur-md">
            Welcome to Sweet Oven Bakery
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-2xl font-serif">
            {heroSlides[currentSlide].title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg md:text-xl font-medium text-cream/90 drop-shadow-md">
            {heroSlides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-6">
            <Link
              to={heroSlides[currentSlide].primaryBtn.link}
              className="inline-flex items-center justify-center rounded-full bg-cream px-9 py-4 text-base font-bold text-bakery shadow-2xl transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95"
            >
              {heroSlides[currentSlide].primaryBtn.text}
            </Link>
            <Link
              to={heroSlides[currentSlide].secondaryBtn.link}
              className="inline-flex items-center justify-center rounded-full border-2 border-white/40 bg-white/10 px-9 py-4 text-base font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105 active:scale-95"
            >
              {heroSlides[currentSlide].secondaryBtn.text}
            </Link>
          </div>
        </div>

        {/* Scroll Down Animation */}
        <a
          href="#featured-products"
          className="absolute bottom-8 inline-flex flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-cream/90 transition hover:text-white"
        >
          <span>Scroll Down</span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white animate-bounce backdrop-blur-sm shadow-lg">
            <FaChevronRight className="rotate-90 text-sm" />
          </span>
        </a>
      </div>

      {/* Prev / Next Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-3.5 text-white backdrop-blur-md transition hover:bg-white hover:text-black sm:left-8 shadow-xl"
        aria-label="Previous Slide"
      >
        <FaChevronLeft className="text-base sm:text-xl" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-3.5 text-white backdrop-blur-md transition hover:bg-white hover:text-black sm:right-8 shadow-xl"
        aria-label="Next Slide"
      >
        <FaChevronRight className="text-base sm:text-xl" />
      </button>
    </section>
  );
};

export default HeroVideoSlider;

