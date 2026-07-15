document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       Custom Animated Toast Notification System
       ========================================================================== */
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        if (!toastContainer) return;

        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        // Select icon based on toast type
        let iconClass = 'fa-solid fa-circle-check';
        if (type === 'error') {
            iconClass = 'fa-solid fa-circle-xmark';
        } else if (type === 'info') {
            iconClass = 'fa-solid fa-circle-info';
        }

        toast.innerHTML = `
            <i class="${iconClass} toast-icon"></i>
            <span class="toast-message">${message}</span>
        `;

        // Append to container
        toastContainer.appendChild(toast);

        // Auto remove toast after 4 seconds
        setTimeout(() => {
            toast.classList.add('removing');
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 4000);
    }

    /* ==========================================================================
       Responsive Navigation Drawer & Active Highlight
       ========================================================================== */
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link-item');
    const navbar = document.querySelector('.navbar');

    // Toggle Mobile Navigation Menu Open/Close
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close Mobile Navigation Menu when link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (mobileMenu && navLinks) {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Sticky Header Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Nav link highlight on scroll position
        const scrollPosition = window.scrollY + 120; // offset navbar height
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            if (section.id) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navItems.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${section.id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    });

    /* ==========================================================================
       Dynamic Membership Pricing Plan Toggle
       ========================================================================== */
    const billingToggle = document.getElementById('billing-toggle');
    const basicPrice = document.getElementById('basic-price');
    const standardPrice = document.getElementById('standard-price');
    const premiumPrice = document.getElementById('premium-price');
    const monthlyLabel = document.getElementById('monthly-label');
    const annualLabel = document.getElementById('annual-label');

    if (billingToggle && basicPrice && standardPrice && premiumPrice) {
        billingToggle.addEventListener('change', () => {
            const isAnnual = billingToggle.checked;
            
            if (isAnnual) {
                monthlyLabel.classList.remove('active');
                annualLabel.classList.add('active');
                
                // Animate and update basic price
                animatePrice(basicPrice, basicPrice.getAttribute('data-annual'));
                animatePrice(standardPrice, standardPrice.getAttribute('data-annual'));
                animatePrice(premiumPrice, premiumPrice.getAttribute('data-annual'));
                
                showToast('Annual billing applied (20% discount applied!)', 'info');
            } else {
                annualLabel.classList.remove('active');
                monthlyLabel.classList.add('active');
                
                // Animate and update standard monthly price
                animatePrice(basicPrice, basicPrice.getAttribute('data-monthly'));
                animatePrice(standardPrice, standardPrice.getAttribute('data-monthly'));
                animatePrice(premiumPrice, premiumPrice.getAttribute('data-monthly'));
            }
        });
    }

    // Smooth price transition animation
    function animatePrice(element, targetPrice) {
        element.style.opacity = 0;
        element.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            element.textContent = targetPrice;
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }, 200);
    }

    /* ==========================================================================
       BMI Calculator Logic
       ========================================================================== */
    const bmiForm = document.getElementById('bmi-form');
    const bmiResultPanel = document.getElementById('bmi-result-panel');
    const bmiValueSpan = document.getElementById('bmi-value');
    const bmiCategorySpan = document.getElementById('bmi-category');
    const bmiAdviceParagraph = document.getElementById('bmi-advice');

    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const weightInput = document.getElementById('bmi-weight');
            const heightInput = document.getElementById('bmi-height');
            
            const weight = parseFloat(weightInput.value);
            const heightCm = parseFloat(heightInput.value);

            if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
                showToast('Please check your weight and height values', 'error');
                return;
            }

            // BMI Formula: weight (kg) / [height (m)]^2
            const heightM = heightCm / 100;
            const bmi = weight / (heightM * heightM);
            const roundedBmi = bmi.toFixed(1);

            // Display results details
            bmiValueSpan.textContent = roundedBmi;
            
            // Categorize and generate advice
            let category = '';
            let statusClass = '';
            let advice = '';

            if (bmi < 18.5) {
                category = 'Underweight';
                statusClass = 'underweight';
                advice = 'You are currently in the underweight range. We suggest exploring our Premium plan to get personal diet mapping and an elite mass-building strength program.';
            } else if (bmi >= 18.5 && bmi < 25) {
                category = 'Normal Range';
                statusClass = 'normal';
                advice = 'Excellent job! Your body index is in the healthy range. Our Standard plan is perfect to maintain muscle composition and participate in weekly group HIIT drills.';
            } else if (bmi >= 25 && bmi < 30) {
                category = 'Overweight';
                statusClass = 'overweight';
                advice = 'You are currently in the overweight range. Consider our Standard or Premium plans to leverage HIIT, zumba, and expert conditioning coaches to restore alignment.';
            } else {
                category = 'Obese Range';
                statusClass = 'obese';
                advice = 'Your weight index falls in the obese category. We strongly suggest consulting Vikram (our Nutrition & Wellness coach) for a safe, structured body transformation pathway.';
            }

            // Apply classes
            bmiCategorySpan.textContent = category;
            bmiCategorySpan.className = `status-indicator ${statusClass}`;
            bmiAdviceParagraph.textContent = advice;

            // Open panel with transition classes
            bmiResultPanel.classList.add('active');
            
            showToast('BMI Calculated successfully!', 'success');
        });
    }

    /* ==========================================================================
       Forms Submit Handlers (Replacing alerts)
       ========================================================================== */
    const passForm = document.getElementById('pass-form');
    const joinForm = document.getElementById('join-form');

    if (passForm) {
        passForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('contact-name').value;
            
            // Success response
            showToast(`Day Pass requested! Thank you ${fullName}. We will text your pass details shortly.`, 'success');
            passForm.reset();
        });
    }

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('join-name').value;
            const selectedPlan = document.getElementById('join-plan').value;
            
            // Success response
            showToast(`Enrollment successful! Thanks ${fullName}. Our onboarding desk will call you to confirm your ${selectedPlan} details.`, 'success');
            joinForm.reset();
        });
    }
});