/**
 * Mohamed Elsayed - Portfolio
 * GSAP + Locomotive Scroll + Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // ============================================
  // Preloader
  // ============================================
  const preloader = document.querySelector('.preloader');
  const progressBar = document.querySelector('.progress-bar');
  const progressText = document.querySelector('.progress-text');
  const mainContent = document.querySelector('.main-content');

  // Progress bar animation with counter, then preloader exit
  gsap.to(progressBar, {
    width: '100%',
    duration: 2,
    ease: 'power2.out',
    onUpdate: function () {
      const progress = Math.round(this.progress() * 100);
      if (progressText) progressText.textContent = `${progress}%`;
    },
    onComplete: () => {
      if (progressText) progressText.textContent = '100%';
      gsap.to(preloader, {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          preloader.style.pointerEvents = 'none';
        },
      });
      gsap.to(mainContent, {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
      });
    },
  });

  // ============================================
  // Locomotive Scroll (init after preloader)
  // ============================================
  let locoScroll;
  const initLoco = () => {
    locoScroll = new LocomotiveScroll({
      el: document.querySelector('[data-scroll-container]'),
      smooth: true,
      smartphone: { smooth: true },
      tablet: { smooth: true },
    });

    locoScroll.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy('[data-scroll-container]', {
      scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
  };

  // Delay init until preloader is done
  setTimeout(initLoco, 2800);

  // ============================================
  // Floating Glow Orbs
  // ============================================
  gsap.to('.glow-orb-1', {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });
  gsap.to('.glow-orb-2', {
    y: 15,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });
  gsap.to('.glow-orb-3', {
    y: -25,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  // ============================================
  // Hero Animations
  // ============================================
  const heroHeadline = document.querySelector('.hero-headline');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroBtn = document.querySelector('.btn-hire');
  const splineContainer = document.querySelector('.spline-container');

  gsap.fromTo(
    heroHeadline,
    { opacity: 0, y: 50, filter: 'blur(10px)' },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      delay: 2.8,
      ease: 'power3.out',
    }
  );

  gsap.fromTo(
    heroSubtitle,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 3.2,
      ease: 'power2.out',
    }
  );

  gsap.fromTo(
    heroBtn,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 3.5,
      ease: 'power2.out',
    }
  );

  gsap.fromTo(
    splineContainer,
    { opacity: 0, x: 60 },
    {
      opacity: 0.85,
      x: 0,
      duration: 1.5,
      delay: 2.5,
      ease: 'power2.out',
    }
  );

  // CTA pulse on hover
  heroBtn?.addEventListener('mouseenter', () => {
    gsap.to(heroBtn, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
  });
  heroBtn?.addEventListener('mouseleave', () => {
    gsap.to(heroBtn, { scale: 1, duration: 0.3, ease: 'power2.out' });
  });

  // ============================================
  // About Section - ScrollTrigger
  // ============================================
  gsap.from('.about', {
    scrollTrigger: {
      trigger: '.about',
      scroller: '[data-scroll-container]',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    filter: 'blur(8px)',
    duration: 1,
    ease: 'power2.out',
  });

  gsap.from('.profile-frame', {
    scrollTrigger: {
      trigger: '.about',
      scroller: '[data-scroll-container]',
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    x: -80,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out',
  });

  gsap.from('.about-text .section-title', {
    scrollTrigger: {
      trigger: '.about-text',
      scroller: '[data-scroll-container]',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power2.out',
  });

  gsap.from('.about-bio', {
    scrollTrigger: {
      trigger: '.about-bio',
      scroller: '[data-scroll-container]',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 0.4,
    ease: 'power2.out',
  });

  gsap.from('.skill-item', {
    scrollTrigger: {
      trigger: '.skills-grid',
      scroller: '[data-scroll-container]',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    delay: 0.5,
    ease: 'power2.out',
  });

  // ============================================
  // Projects Section - ScrollTrigger
  // ============================================
  gsap.from('.projects-title', {
    scrollTrigger: {
      trigger: '.projects',
      scroller: '[data-scroll-container]',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    filter: 'blur(5px)',
    duration: 1,
    ease: 'power2.out',
  });

  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.projects-track',
      scroller: '[data-scroll-container]',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    y: 80,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power2.out',
  });

  // ============================================
  // Contact Section - ScrollTrigger
  // ============================================
  gsap.from('.contact .section-title', {
    scrollTrigger: {
      trigger: '.contact',
      scroller: '[data-scroll-container]',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
  });

  gsap.from('.form-group', {
    scrollTrigger: {
      trigger: '.contact-form',
      scroller: '[data-scroll-container]',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    x: -40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    delay: 0.2,
    ease: 'power2.out',
  });

  gsap.from('.btn-submit', {
    scrollTrigger: {
      trigger: '.contact-form',
      scroller: '[data-scroll-container]',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 20,
    duration: 0.6,
    delay: 0.6,
    ease: 'power2.out',
  });

  gsap.from('.social-link', {
    scrollTrigger: {
      trigger: '.social-links',
      scroller: '[data-scroll-container]',
      start: 'top 90%',
      toggleActions: 'play none none reverse',
    },
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    delay: 0.3,
    ease: 'power2.out',
  });

  // Submit button glow on hover
  const submitBtn = document.querySelector('.btn-submit');
  submitBtn?.addEventListener('mouseenter', () => {
    gsap.to(submitBtn, { scale: 1.02, duration: 0.3 });
  });
  submitBtn?.addEventListener('mouseleave', () => {
    gsap.to(submitBtn, { scale: 1, duration: 0.3 });
  });

  // Form submit - scale bounce
  document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    gsap.to(submitBtn, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
    });
  });

  // ============================================
  // Footer - ScrollTrigger
  // ============================================
  gsap.from('.footer .container', {
    scrollTrigger: {
      trigger: '.footer',
      scroller: '[data-scroll-container]',
      start: 'top 90%',
      toggleActions: 'play none none reverse',
    },
    y: 60,
    opacity: 0,
    filter: 'blur(5px)',
    duration: 1,
    ease: 'power2.out',
  });

  // ============================================
  // Mobile Menu
  // ============================================
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu?.classList.toggle('active');
    document.body.style.overflow = mobileMenu?.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      mobileMenu?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ============================================
  // Nav smooth scroll (works with Locomotive)
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target && locoScroll) {
        locoScroll.scrollTo(target, { duration: 1000, easing: [0.25, 0, 0.35, 1] });
      }
    });
  });

  // ============================================
  // Projects swipe on mobile
  // ============================================
  const projectsScroll = document.querySelector('.projects-scroll');
  if (projectsScroll && 'ontouchstart' in window) {
    let touchStartX = 0;
    let touchEndX = 0;

    projectsScroll.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    projectsScroll.addEventListener(
      'touchend',
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
  }

  // Refresh ScrollTrigger on resize
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  });
});
