function initializeApp() {
  // --- MOBILE NAVIGATION TOGGLE ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- STICKY NAV ON SCROLL ---
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.style.padding = '0.5rem 0';
        header.style.backgroundColor = 'rgba(6, 7, 10, 0.9)';
      } else {
        header.style.padding = '0';
        header.style.backgroundColor = 'var(--surface-glass)';
      }
    });
  }

  // --- PORTFOLIO FILTER SYSTEM ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  if (filterButtons.length > 0 && portfolioCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
            // Trigger a minor fade-in
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.transition = 'opacity 0.4s ease';
              card.style.opacity = '1';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- WHATSAPP FORM PRE-FILL SUBMISSION ---
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect data
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const service = document.getElementById('service').value;
      const details = document.getElementById('details').value.trim();

      // Check validation (basic browser validation is already there, but just in case)
      if (!name || !phone || !service) {
        alert('Please fill out all required fields.');
        return;
      }

      // Format WhatsApp prefilled message
      const businessNumber = '919343163018'; // Shri Tech Udupi number
      const introText = `Hi Shri Tech, I'd like a quote for my project.`;
      const message = `${introText}\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Service Required:* ${service}\n*Details:* ${details || 'Not specified'}`;
      
      const encodedText = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodedText}`;

      // Open in a new tab
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- REVIEW SYSTEM ---
  const reviewsGrid = document.getElementById('reviewsGrid');
  const toggleFormBtn = document.getElementById('toggleReviewFormBtn');
  const reviewFormCard = document.getElementById('reviewFormCard');
  const addReviewForm = document.getElementById('addReviewForm');
  const cancelReviewBtn = document.getElementById('cancelReviewBtn');
  const starPicker = document.getElementById('starRatingPicker');

  // Initial Mock Reviews
  const defaultReviews = [
    {
      name: "Vijay Kamath",
      org: "Kamath Enterprises, Udupi",
      rating: 5,
      text: "Excellent service! The acrylic laser cuts were super clean and they delivered them in Udupi within 24 hours. Highly recommended."
    },
    {
      name: "Dr. Akshath",
      org: "Truecare Polyclinic",
      rating: 5,
      text: "Got a custom backlit LED signboard for my showroom near Kalsanka. The ACP base and finish are top notch. Very professional team."
    },
    {
      name: "Nithin Shetty",
      org: "Netra College Association",
      rating: 5,
      text: "Shri Tech did our flex banners and acrylic trophies for the college fest. High quality printing and quick turnaround."
    }
  ];

  if (reviewsGrid) {
    let currentRating = 5; // default rating when writing review

    // Load reviews from localStorage + defaults
    function loadReviews() {
      let savedReviews = [];
      try {
        savedReviews = JSON.parse(localStorage.getItem('shriTechReviews')) || [];
      } catch (e) {
        console.error("Error reading localStorage reviews:", e);
      }
      
      const allReviews = [...defaultReviews, ...savedReviews];
      reviewsGrid.innerHTML = ''; // clear grid
      
      allReviews.forEach(rev => {
        const card = document.createElement('div');
        card.className = 'review-card';
        
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
          starsHtml += `<span style="color: ${i <= rev.rating ? '#ffb703' : 'var(--text-dark)'}">★</span>`;
        }
        
        card.innerHTML = `
          <div class="review-stars">${starsHtml}</div>
          <p class="review-text">"${rev.text}"</p>
          <div class="review-meta">
            <span class="review-author">${rev.name}</span>
            <span class="review-org">${rev.org || 'Verified Client'}</span>
          </div>
        `;
        reviewsGrid.appendChild(card);
      });
    }

    // Toggle Review Form Visibility
    if (toggleFormBtn && reviewFormCard) {
      toggleFormBtn.addEventListener('click', () => {
        reviewFormCard.style.display = 'block';
        toggleFormBtn.style.display = 'none';
        reviewFormCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (cancelReviewBtn && toggleFormBtn && reviewFormCard) {
      cancelReviewBtn.addEventListener('click', () => {
        reviewFormCard.style.display = 'none';
        toggleFormBtn.style.display = 'inline-block';
        addReviewForm.reset();
        resetStarPicker();
      });
    }

    // Interactive Star Picker (Writing Review)
    if (starPicker) {
      const stars = starPicker.querySelectorAll('.interactive-star');
      
      // Initialize with 5 stars active
      resetStarPicker();

      stars.forEach((star, index) => {
        star.addEventListener('click', () => {
          currentRating = index + 1;
          updateStarPicker(currentRating);
        });
      });

      function updateStarPicker(rating) {
        stars.forEach((s, idx) => {
          if (idx < rating) {
            s.classList.add('active');
          } else {
            s.classList.remove('active');
          }
        });
      }

      function resetStarPicker() {
        currentRating = 5;
        updateStarPicker(5);
      }
    }

    // Form Submission
    if (addReviewForm) {
      addReviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reviewName').value.trim();
        const org = document.getElementById('reviewOrg').value.trim();
        const text = document.getElementById('reviewText').value.trim();
        
        if (!name || !text) {
          alert('Please fill out Name and Review text.');
          return;
        }

        const newReview = {
          name: name,
          org: org || 'Verified Client',
          rating: currentRating,
          text: text
        };

        // Save to localStorage
        let savedReviews = [];
        try {
          savedReviews = JSON.parse(localStorage.getItem('shriTechReviews')) || [];
        } catch (err) {}
        savedReviews.push(newReview);
        localStorage.setItem('shriTechReviews', JSON.stringify(savedReviews));

        // Reload Grid
        loadReviews();

        // Hide Form
        reviewFormCard.style.display = 'none';
        toggleFormBtn.style.display = 'inline-block';
        addReviewForm.reset();
        resetStarPicker();

        // Scroll back to grid
        reviewsGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        alert('Thank you! Your review has been added successfully.');
      });
    }

    // Initial Load
    loadReviews();
  }

  // --- PORTFOLIO IMAGE LOAD SYSTEM ---
  const portfolioImages = document.querySelectorAll('.portfolio-img-wrapper img');
  portfolioImages.forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      handleImageLoad(img);
    } else {
      img.addEventListener('load', () => handleImageLoad(img));
      img.addEventListener('error', () => {
        console.warn('Portfolio image failed to load:', img.src);
      });
    }
  });

  function handleImageLoad(img) {
    const wrapper = img.closest('.portfolio-img-wrapper');
    if (wrapper) {
      const fallback = wrapper.querySelector('.portfolio-fallback-svg');
      if (fallback) {
        fallback.style.display = 'none';
      }
      img.style.display = 'block';
    }
  }

  // --- HERO SLIDESHOW CAROUSEL ---
  const slides = document.querySelectorAll('.hero-slideshow img');
  if (slides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 4500);
  }
}

// --- PRELOADER DISMISSAL & INIT EXECUTION ---
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.remove();
      }, 600);
    }, 800); // 800ms minimum display for premium aesthetic
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

if (document.readyState === 'complete') {
  hidePreloader();
} else {
  window.addEventListener('load', hidePreloader);
}
