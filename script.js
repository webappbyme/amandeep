// BMI Calculator Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the BMI calculator page
    if (document.getElementById('bmiForm')) {
        const bmiForm = document.getElementById('bmiForm');
        const resultContainer = document.getElementById('resultContainer');
        const bmiResult = document.getElementById('bmiResult');
        const bmiCategory = document.getElementById('bmiCategory');
        const bmiInfo = document.getElementById('bmiInfo');
        
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get input values
            const heightInput = parseFloat(document.getElementById('height').value);
            const heightUnit = document.getElementById('heightUnit').value;
            const weight = parseFloat(document.getElementById('weight').value);
            
            // Validate inputs
            if (isNaN(heightInput) || heightInput <= 0) {
                alert('Please enter a valid height (positive number)');
                return;
            }
            
            if (isNaN(weight) || weight <= 0) {
                alert('Please enter a valid weight (positive number)');
                return;
            }
            
            // Convert height to meters
            let heightInMeters;
            if (heightUnit === 'cm') {
                heightInMeters = heightInput / 100;
            } else {
                heightInMeters = heightInput;
            }
            
            // Calculate BMI - ensure we don't divide by zero
            if (heightInMeters <= 0) {
                alert('Height must be greater than zero');
                return;
            }
            
            const bmi = weight / (heightInMeters * heightInMeters);
            const roundedBMI = Math.round(bmi * 10) / 10;
            
            // Determine category
            let category, info, categoryClass;
            if (bmi < 18.5) {
                category = 'Underweight';
                info = 'You may need to gain weight. Consult with our healthcare providers for personalized advice.';
                categoryClass = 'underweight';
            } else if (bmi >= 18.5 && bmi <= 24.9) {
                category = 'Normal';
                info = 'Your weight is in the healthy range. Maintain your current lifestyle with balanced diet and regular exercise.';
                categoryClass = 'normal';
            } else if (bmi >= 25 && bmi <= 29.9) {
                category = 'Overweight';
                info = 'You may need to lose weight for better health. Our providers can help create a personalized weight management plan.';
                categoryClass = 'overweight';
            } else {
                category = 'Obese';
                info = 'Your health may be at risk. We recommend consulting with our healthcare providers for comprehensive assessment and guidance.';
                categoryClass = 'obese';
            }
            
            // Display result
            bmiResult.textContent = roundedBMI;
            bmiCategory.textContent = category;
            bmiCategory.className = 'result-category ' + categoryClass;
            bmiInfo.textContent = info;
            
            // Show result container
            resultContainer.style.display = 'block';
            
            // Scroll to results
            resultContainer.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Appointment Form Validation
    if (document.getElementById('appointmentForm')) {
        const appointmentForm = document.getElementById('appointmentForm');
        const confirmationMessage = document.getElementById('confirmationMessage');
        
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset error messages
            document.getElementById('nameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('phoneError').textContent = '';
            document.getElementById('dateError').textContent = '';
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('date').value;
            
            // Validate form
            let isValid = true;
            
            if (name === '') {
                document.getElementById('nameError').textContent = 'Name is required';
                isValid = false;
            }
            
            if (email === '') {
                document.getElementById('emailError').textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email';
                isValid = false;
            }
            
            if (phone === '') {
                document.getElementById('phoneError').textContent = 'Phone number is required';
                isValid = false;
            } else if (!isValidPhone(phone)) {
                document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
                isValid = false;
            }
            
            if (date === '') {
                document.getElementById('dateError').textContent = 'Preferred date is required';
                isValid = false;
            }
            
            if (isValid) {
                // In a real application, you would send the data to a server here
                // For this demo, we'll just show the confirmation message
                appointmentForm.style.display = 'none';
                confirmationMessage.style.display = 'block';
            }
        });
    }
    
    // Contact Form Validation
    if (document.getElementById('contactForm')) {
        const contactForm = document.getElementById('contactForm');
        const contactConfirmation = document.getElementById('contactConfirmation');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset error messages
            document.getElementById('contactNameError').textContent = '';
            document.getElementById('contactEmailError').textContent = '';
            document.getElementById('contactMessageError').textContent = '';
            
            // Get form values
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            // Validate form
            let isValid = true;
            
            if (name === '') {
                document.getElementById('contactNameError').textContent = 'Name is required';
                isValid = false;
            }
            
            if (email === '') {
                document.getElementById('contactEmailError').textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(email)) {
                document.getElementById('contactEmailError').textContent = 'Please enter a valid email';
                isValid = false;
            }
            
            if (message === '') {
                document.getElementById('contactMessageError').textContent = 'Message is required';
                isValid = false;
            }
            
            if (isValid) {
                // In a real application, you would send the data to a server here
                // For this demo, we'll just show the confirmation message
                contactForm.style.display = 'none';
                contactConfirmation.style.display = 'block';
            }
        });
    }
    
    // Helper functions
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function isValidPhone(phone) {
        const re = /^[\d\s\-\(\)]{7,}$/;
        return re.test(phone);
    }
    
    // Mobile menu toggle (for smaller screens)
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<span></span><span></span><span></span>';
    menuToggle.addEventListener('click', function() {
        const nav = document.querySelector('nav ul');
        nav.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    const headerContainer = document.querySelector('header .container');
    if (headerContainer && window.innerWidth <= 768) {
        headerContainer.appendChild(menuToggle);
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.menu-toggle')) {
                headerContainer.appendChild(menuToggle);
            }
        } else {
            const nav = document.querySelector('nav ul');
            if (nav) nav.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
            if (document.querySelector('.menu-toggle')) {
                headerContainer.removeChild(menuToggle);
            }
        }
    });
});