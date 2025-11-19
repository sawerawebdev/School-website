
        document.getElementById('nav-toggle').onclick = function () {
            document.getElementById('nav-content').classList.toggle('hidden');
            document.getElementById('nav-toggle').querySelector('.hamburger-icon').classList.toggle('open');
        }

        document.addEventListener('click', function(event) {
            const navContent = document.getElementById('nav-content');
            const navToggle = document.getElementById('nav-toggle');
            
            if (!navContent.contains(event.target) && !navToggle.contains(event.target)) {
                if (!navContent.classList.contains('hidden') && window.innerWidth < 1024) {
                    navContent.classList.add('hidden');
                    navToggle.querySelector('.hamburger-icon').classList.remove('open');
                }
                document.querySelectorAll('li.relative.group > ul:not(.hidden)').forEach(dropdown => {
                    dropdown.classList.add('hidden');
                });
            }
        });

        document.querySelectorAll('li.relative.group > a, ul.lg\\:flex > li:not(.relative.group) > a').forEach(item => {
            item.addEventListener('click', function(event) {
                const href = item.getAttribute('href');
                if (item.nextElementSibling && item.nextElementSibling.tagName === 'UL') {
                    event.preventDefault();
                    const dropdown = item.nextElementSibling;
                    document.querySelectorAll('li.relative.group > ul:not(.hidden)').forEach(openDropdown => {
                        if (openDropdown !== dropdown) {
                            openDropdown.classList.add('hidden');
                        }
                    });
                    dropdown.classList.toggle('hidden');
                } else if (href && href.startsWith('#')) {
                    event.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                        if (window.innerWidth < 1024) {
                            document.getElementById('nav-content').classList.add('hidden');
                            document.getElementById('nav-toggle').querySelector('.hamburger-icon').classList.remove('open');
                        }
                    }
                }
            });
        });

        document.addEventListener('DOMContentLoaded', function() {
            let currentSlide = 0;
            const slides = document.querySelectorAll('.slider-image');
            const dots = document.querySelectorAll('.dot');
            const totalSlides = slides.length;

            if (totalSlides === 0) {
                console.warn("No slider images found.");
                return;
            }

            function showSlide(index) {
                slides.forEach((slide, i) => {
                    slide.classList.remove('active');
                    dots[i].classList.remove('active');
                });
                slides[index].classList.add('active');
                dots[index].classList.add('active');
            }

            function nextSlide() {
                currentSlide = (currentSlide + 1) % totalSlides;
                showSlide(currentSlide);
            }

            let slideInterval = setInterval(nextSlide, 5000);

            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    clearInterval(slideInterval);
                    currentSlide = parseInt(this.dataset.slide);
                    showSlide(currentSlide);
                    slideInterval = setInterval(nextSlide, 5000);
                });
            });

            showSlide(currentSlide);

            const contactForm = document.getElementById('contactForm');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const mobileInput = document.getElementById('mobile');
            const messageInput = document.getElementById('message');
            const robotCheckbox = document.getElementById('robot-check');

            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const mobileError = document.getElementById('mobile-error');
            const messageError = document.getElementById('message-error');
            const robotError = document.getElementById('robot-error');
            const recaptchaStatus = document.getElementById('recaptcha-status');
            const submitMessage = document.getElementById('submit-message');

            function showError(element, message, errorSpan) {
                errorSpan.textContent = message;
                errorSpan.classList.remove('hidden');
                element.classList.add('border-red-500');
            }

            function clearError(element, errorSpan) {
                errorSpan.textContent = '';
                errorSpan.classList.add('hidden');
                element.classList.remove('border-red-500');
            }

            contactForm.addEventListener('submit', function(event) {
                event.preventDefault();
                let isValid = true;

                submitMessage.textContent = '';
                submitMessage.classList.add('hidden');

                if (nameInput.value.trim() === '') {
                    showError(nameInput, 'This field is empty', nameError);
                    isValid = false;
                } else {
                    clearError(nameInput, nameError);
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailInput.value.trim() === '') {
                    showError(emailInput, 'This field is empty', emailError);
                    isValid = false;
                } else if (!emailRegex.test(emailInput.value.trim())) {
                    showError(emailInput, 'Please enter a valid email address (e.g., example@domain.com)', emailError);
                    isValid = false;
                } else {
                    clearError(emailInput, emailError);
                }

                const mobileRegex = /^\d{11}$/;
                if (mobileInput.value.trim() === '') {
                    showError(mobileInput, 'This field is empty', mobileError);
                    isValid = false;
                } else if (!mobileRegex.test(mobileInput.value.trim())) {
                    showError(mobileInput, 'Please enter a valid 11-digit mobile number (e.g., 03001234567)', mobileError);
                    isValid = false;
                } else {
                    clearError(mobileInput, mobileError);
                }

                if (messageInput.value.trim() === '') {
                    showError(messageInput, 'This field is empty', messageError);
                    isValid = false;
                } else {
                    clearError(messageInput, messageError);
                }

                if (!robotCheckbox.checked) {
                    showError(robotCheckbox, 'Please verify you are human', robotError);
                    recaptchaStatus.textContent = "";
                    recaptchaStatus.classList.remove('text-green-600');
                    recaptchaStatus.classList.add('text-gray-500');
                    isValid = false;
                } else {
                    clearError(robotCheckbox, robotError);
                    recaptchaStatus.textContent = "Verified!";
                    recaptchaStatus.classList.remove('text-gray-500');
                    recaptchaStatus.classList.add('text-green-600');
                }

                if (isValid) {
                    submitMessage.textContent = 'Information submitted';
                    submitMessage.classList.remove('hidden');
                    submitMessage.classList.add('text-green-600');
                    
                    contactForm.reset();
                    recaptchaStatus.textContent = "";
                    recaptchaStatus.classList.remove('text-green-600');
                    recaptchaStatus.classList.add('text-gray-500');

                    setTimeout(() => {
                        submitMessage.classList.add('hidden');
                        submitMessage.textContent = '';
                    }, 5000);
                }
            });

            nameInput.addEventListener('input', () => clearError(nameInput, nameError));
            emailInput.addEventListener('input', () => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailInput.value.trim() === '') {
                    clearError(emailInput, emailError);
                } else if (emailRegex.test(emailInput.value.trim())) {
                    clearError(emailInput, emailError);
                } else {
                    showError(emailInput, 'Please enter a valid email address (e.g., example@domain.com)', emailError);
                }
            });
            mobileInput.addEventListener('input', () => {
                const mobileRegex = /^\d{11}$/;
                if (mobileInput.value.trim() === '') {
                    clearError(mobileInput, mobileError);
                } else if (mobileRegex.test(mobileInput.value.trim())) {
                    clearError(mobileInput, mobileError);
                } else {
                    showError(mobileInput, 'Please enter a valid 11-digit mobile number (e.g., 03001234567)', mobileError);
                }
            });
            messageInput.addEventListener('input', () => {
                if (messageInput.value.trim() === '') {
                    showError(messageInput, 'This field is empty', messageError);
                } else {
                    clearError(messageInput, messageError);
                }
            });
            robotCheckbox.addEventListener('change', function() {
                if (this.checked) {
                    clearError(robotCheckbox, robotError);
                    recaptchaStatus.textContent = "Verified!";
                    recaptchaStatus.classList.remove('text-gray-500');
                    recaptchaStatus.classList.add('text-green-600');
                } else {
                    recaptchaStatus.textContent = "";
                    recaptchaStatus.classList.remove('text-green-600');
                    recaptchaStatus.classList.add('text-gray-500');
                }
            });
        });

  