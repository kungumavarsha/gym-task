import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'facilities', 'about', 'services', 'trainers', 'blog'];

/**
 * Tracks scroll position, active navigation section, and intersection reveal animations.
 */
export function useScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const scrollOffset = y + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    const revealVisible = () => {
      const viewportBottom = window.scrollY + window.innerHeight + 120;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        if (absTop <= viewportBottom) {
          el.classList.add('is-visible');
        }
      });
    };

    revealVisible();

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    window.addEventListener('scroll', revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const navOffset = 76;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return { scrolled, activeSection, scrollToSection };
}
