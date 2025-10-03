document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    form.addEventListener('submit', (event) => {
        const studentName = document.getElementById('student-name').value;
        const studentId = document.getElementById('student-id').value;
        const amount = document.getElementById('amount').value;

        let isValid = true;
        let errorMessage = '';

        // Validate Student Name
        if (studentName.length < 6) {
            errorMessage += 'Student Name must be at least 6 characters long.\n';
            isValid = false;
        }

        // Validate Student ID
        if (!/^\d{1,4}$/.test(studentId)) {
            errorMessage += 'Student ID must be up to 4 digits long.\n';
            isValid = false;
        }

        // Validate Amount
        if (!/^\d{1,6}$/.test(amount)) {
            errorMessage += 'Amount must be up to 6 digits long.\n';
            isValid = false;
        }

        if (!isValid) {
            alert(errorMessage);
            event.preventDefault(); // Prevent form submission if validation fails
        }
    });
});