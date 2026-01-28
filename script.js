 

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // HERO SLIDER
  // ============================================
  const heroSlider = {
    slides: document.querySelectorAll('.slide'),
    dots: document.querySelectorAll('.hero__dot'),
    currentSlide: 0,
    autoPlayInterval: null,
    autoPlayDelay: 5000, // Change slide every 5 seconds

    init() {
      if (this.slides.length === 0) return;
      
      // Add click events to dots
      this.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => this.goToSlide(index));
      });

      // Start auto-play
      this.startAutoPlay();

      // Pause on hover
      const heroSection = document.querySelector('.hero');
      heroSection.addEventListener('mouseenter', () => this.stopAutoPlay());
      heroSection.addEventListener('mouseleave', () => this.startAutoPlay());
    },

    goToSlide(index) {
      // Remove active class from current slide and dot
      this.slides[this.currentSlide].classList.remove('active');
      this.dots[this.currentSlide].classList.remove('active');

      // Update current slide
      this.currentSlide = index;

      // Add active class to new slide and dot
      this.slides[this.currentSlide].classList.add('active');
      this.dots[this.currentSlide].classList.add('active');
    },

    nextSlide() {
      const nextIndex = (this.currentSlide + 1) % this.slides.length;
      this.goToSlide(nextIndex);
    },

    startAutoPlay() {
      this.autoPlayInterval = setInterval(() => this.nextSlide(), this.autoPlayDelay);
    },

    stopAutoPlay() {
      clearInterval(this.autoPlayInterval);
    }
  };

  heroSlider.init();


  // ============================================
  // REVIEWS CAROUSEL
  // ============================================
  const reviewsCarousel = {
    reviews: document.querySelectorAll('.review-card'),
    prevBtn: document.querySelector('.reviews__arrow--prev'),
    nextBtn: document.querySelector('.reviews__arrow--next'),
    currentPage: 0,
    reviewsPerPage: 3,
    totalPages: 0,

    init() {
      if (this.reviews.length === 0) return;

      this.totalPages = Math.ceil(this.reviews.length / this.reviewsPerPage);

      // Add click events to arrows
      this.prevBtn.addEventListener('click', () => this.prevPage());
      this.nextBtn.addEventListener('click', () => this.nextPage());

      // Show initial page
      this.showPage(0);
    },

    showPage(pageIndex) {
      // Hide all reviews
      this.reviews.forEach(review => {
        review.classList.add('hidden');
      });

      // Calculate start and end indices
      const startIndex = pageIndex * this.reviewsPerPage;
      const endIndex = Math.min(startIndex + this.reviewsPerPage, this.reviews.length);

      // Show reviews for current page
      for (let i = startIndex; i < endIndex; i++) {
        this.reviews[i].classList.remove('hidden');
      }

      this.currentPage = pageIndex;
    },

    nextPage() {
      const nextPage = (this.currentPage + 1) % this.totalPages;
      this.showPage(nextPage);
    },

    prevPage() {
      const prevPage = (this.currentPage - 1 + this.totalPages) % this.totalPages;
      this.showPage(prevPage);
    }
  };

  reviewsCarousel.init();


  // ============================================
  // FAQ ACCORDION
  // ============================================
  const faqAccordion = {
    items: document.querySelectorAll('.faq-item'),

    init() {
      if (this.items.length === 0) return;

      this.items.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        
        question.addEventListener('click', () => {
          this.toggleItem(item);
        });
      });
    },

    toggleItem(clickedItem) {
      const isActive = clickedItem.classList.contains('active');

      // Close all items
      this.items.forEach(item => {
        item.classList.remove('active');
        const icon = item.querySelector('.faq-item__icon');
        icon.textContent = '+';
      });

      // If the clicked item wasn't active, open it
      if (!isActive) {
        clickedItem.classList.add('active');
        const icon = clickedItem.querySelector('.faq-item__icon');
        icon.textContent = '−';
      }
    }
  };

  faqAccordion.init();


  // ============================================
  // CONTACT FORM (Placeholder)
  // ============================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        comment: formData.get('comment')
      };

      // Log data (replace with actual form submission)
      console.log('Form submitted:', data);

      // Show success message (placeholder)
      alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');

      // Reset form
      contactForm.reset();
    });
  }


  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ============================================
  // HEADER SCROLL EFFECT (Optional)
  // ============================================
  let lastScroll = 0;
  const header = document.querySelector('.header');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
      header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
    }
    
    lastScroll = currentScroll;
  });

});