document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation (Burger Menu) ---
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');

    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            // Toggle the 'nav-active' class on the nav-links list
            navLinks.classList.toggle('nav-active');
            
            // Toggle the 'toggle' class on the burger icon for animation
            burger.classList.toggle('toggle');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('nav-active')) {
                    navLinks.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                }
            });
        });
    }

    // --- Hero Section Animated Services ---
    const serviceText = document.getElementById('service-text');
    const serviceIcon = document.getElementById('service-icon');

    if (serviceText && serviceIcon) {
        const services = [
            { text: "Playful Doggy Daycare", icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 10 3-3 3 3"/><path d="M19 7V4a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/><path d="m8 14 3 3 3-3"/><path d="M11 17V4"/></svg>' },
            { text: "Cozy Overnight Boarding", icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>' },
            { text: "Expert Spa & Grooming", icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2 2 2 0 0 0-2 2v3a2 2 0 0 0 2 2Z"/><path d="m12 15-3.5 3.5a2 2 0 0 0 0 3h7a2 2 0 0 0 0-3L12 15Z"/><path d="M22 6c-1.5 1.5-3 1.5-4.5 0S14.5 4.5 13 6V4.5L10.5 2 8 4.5V6c-1.5-1.5-3-1.5-4.5 0S2 7.5 3.5 9s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0Z"/></svg>' },
            { text: "On-Call Vet Services", icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l.7 4.7 4.1 1.4-3.2 3.2 1.4 4.1-4.7.7-.7 4.7-.7-4.7-4.1-1.4 3.2-3.2-1.4-4.1 4.7-.7.7-4.7z"></path><path d="M12 12v-1.5"></path><path d="M12 12h-1.5"></path><path d="M12 12v1.5"></path><path d="M12 12h1.5"></path></svg>' }
        ];
        
        let currentIndex = 0;

        function changeService() {
            // Add exit animation class
            serviceText.classList.add('service-exit');
            serviceIcon.classList.add('service-exit');
            
            setTimeout(() => {
                // Update content
                currentIndex = (currentIndex + 1) % services.length;
                serviceText.textContent = services[currentIndex].text;
                serviceIcon.innerHTML = services[currentIndex].icon;

                // Remove exit class and add enter animation class
                serviceText.classList.remove('service-exit');
                serviceIcon.classList.remove('service-exit');
                serviceText.classList.add('service-enter');
                serviceIcon.classList.add('service-enter');

                // Clean up animation classes
                setTimeout(() => {
                    serviceText.classList.remove('service-enter');
                    serviceIcon.classList.remove('service-enter');
                }, 500);

            }, 500); // Wait for the exit animation to finish
        }
        
        // Initial icon load
        if (services.length > 0) {
            serviceIcon.innerHTML = services[currentIndex].icon;
        }
        
        // Change service every 3 seconds
        setInterval(changeService, 3000);
    }


    // --- Booking Form Slider ---
    const daysSlider = document.getElementById('num-days');
    const daysOutput = document.getElementById('days-output');

    if (daysSlider && daysOutput) {
        // Update the output value when the slider is moved
        daysSlider.addEventListener('input', () => {
            daysOutput.textContent = daysSlider.value;
        });
    }


    // --- FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const button = item.querySelector('.faq-question');
            
            button.addEventListener('click', () => {
                // Check if the clicked item is already active
                const wasActive = item.classList.contains('active');

                // First, remove 'active' class from all items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                });

                // If the clicked item was NOT active, add the active class to open it
                if (!wasActive) {
                    item.classList.add('active');
                    button.setAttribute('aria-expanded', 'true');
                }
                // If it WAS active, the code above already closed it, so it functions as a toggle.
            });
        });
    }
    
    // --- Newsletter Form Logic ---
    const newsletterForm = document.getElementById('newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            console.log('Newsletter Signup:', emailInput.value);
            
            // You could add a success message here
            // Using a simple alert for now, as requested.
            // A custom modal would be a better UI choice.
            alert('Thank you for subscribing!'); 
            emailInput.value = ''; // Clear the input
        });
    }

    // --- Quote Form Logic ---
    const quoteForm = document.getElementById('quote-form');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const petType = document.getElementById('pet-type').value;
            const serviceType = document.getElementById('service-type').value;
            const numDays = document.getElementById('num-days').value;
            
            // Simple quote logic (you can make this more complex)
            let baseRate = 50;
            if (serviceType.includes('private')) baseRate += 20;
            if (serviceType.includes('boarding')) baseRate += 10;
            if (serviceType.includes('grooming')) baseRate = 75;
            if (serviceType.includes('vet')) baseRate = 60;
            
            let total = baseRate * numDays;
            
            // A custom modal would be better than an alert.
            if (serviceType.includes('grooming') || serviceType.includes('vet')) {
                total = baseRate; // These are not per-day
                alert(`Your quote for ${serviceType} is $${total}.`);
            } else {
                alert(`Your quote for ${serviceType} (${petType}) for ${numDays} day(s) is $${total}.`);
            }
            
            console.log('Quote Details:', { petType, serviceType, numDays, total });
        });
    }

});
