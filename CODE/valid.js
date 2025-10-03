document.addEventListener('DOMContentLoaded', () => {
    const admissionForm = document.getElementById('admissionForm');
    const errorMessage = document.getElementById('errorMessage');

    function validateForm() {
        let isValid = true;
        let message = '';

        const name = admissionForm.querySelector('input[name="name"]').value.trim();
        const parent = admissionForm.querySelector('input[name="parent"]').value.trim();
        const phone = admissionForm.querySelector('input[name="phone"]').value.trim();
        
        // Validate Student Name
        if (name.length < 6) {
            message += 'Student Name must be at least 6 characters long.\n';
            isValid = false;
        }

        // Validate Parent Name
        if (parent.length < 3) {
            message += 'Parent Name must be at least 3 characters long.\n';
            isValid = false;
        }

        // Validate Mobile Number
        if (!/^\d{10}$/.test(phone)) {
            message += 'Mobile Number must be exactly 10 digits.\n';
            isValid = false;
        }

        if (!isValid) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        } else {
            errorMessage.style.display = 'none';
        }

        return isValid;
    }

    // Attach the validation function to the form submit event
    admissionForm.addEventListener('submit', (event) => {
        if (!validateForm()) {
            event.preventDefault(); // Prevent form submission if validation fails
        }
    });
});
