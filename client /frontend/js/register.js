document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registration-form');
    const tokenDisplay = document.getElementById('token-display');
    const submitButton = registrationForm?.querySelector('button[type="submit"]');

    registrationForm?.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(registrationForm);
        const patientData = {
            name: formData.get('name')?.toString().trim(),
            age: formData.get('age')?.toString().trim(),
            gender: formData.get('gender')?.toString().trim(),
            mobile: formData.get('mobile')?.toString().trim(),
            doctor: formData.get('doctor')?.toString().trim(),
            symptoms: formData.get('symptoms')?.toString().trim()
        };

        if (!patientData.name || !patientData.age || !patientData.gender || !patientData.mobile || !patientData.doctor || !patientData.symptoms) {
            if (tokenDisplay) {
                tokenDisplay.style.display = 'block';
                tokenDisplay.innerHTML = '<strong>Please complete every field.</strong>';
            }
            return;
        }

        const patient = window.registerPatient(patientData);

        if (tokenDisplay) {
            tokenDisplay.style.display = 'block';
            tokenDisplay.innerHTML = `
                <strong>Patient registered successfully.</strong><br>
                ${patient.name} is now visible in the dashboard, queue board, doctor view, and admin panel.<br>
                <span class="badge success">Token ${patient.token}</span>
            `;
        }

        registrationForm.reset();
        if (submitButton) {
            submitButton.textContent = 'Registered';
            setTimeout(() => {
                submitButton.textContent = 'Register patient';
            }, 1400);
        }
    });
});