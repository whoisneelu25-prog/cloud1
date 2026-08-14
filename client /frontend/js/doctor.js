document.addEventListener('DOMContentLoaded', () => {
    const patientNameElement = document.getElementById('patient-name');
    const patientAgeElement = document.getElementById('patient-age');
    const patientSymptomsElement = document.getElementById('patient-symptoms');
    const patientInfoElement = document.getElementById('patient-info');
    const queueTableBody = document.getElementById('queue-table-body');
    const nextButton = document.getElementById('call-next-btn');
    const skipButton = document.getElementById('skip-btn');
    const completeButton = document.getElementById('mark-completed-btn');

    function renderDoctorPanel() {
        const summary = window.getQueueSummary();
        const patient = summary.current;

        if (patient) {
            patientNameElement.textContent = patient.name;
            patientAgeElement.textContent = `Age: ${patient.age}`;
            patientSymptomsElement.textContent = `Symptoms: ${patient.symptoms}`;
            patientInfoElement.innerHTML = `Consultation ready for <strong>${patient.name}</strong> with token <strong>${patient.token}</strong>.`;
        } else {
            patientNameElement.textContent = 'No active patient';
            patientAgeElement.textContent = 'Age: —';
            patientSymptomsElement.textContent = 'Symptoms: —';
            patientInfoElement.innerHTML = 'The queue is clear. Register a new patient to continue.';
        }

        queueTableBody.innerHTML = '';
        const waiting = summary.waiting;
        if (!waiting.length) {
            queueTableBody.innerHTML = '<tr><td colspan="3">No patients waiting.</td></tr>';
            return;
        }

        waiting.forEach((item) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.token}</td>
                <td>${item.name}</td>
                <td>${item.status === 'in-progress' ? 'In progress' : 'Waiting'}</td>
            `;
            queueTableBody.appendChild(row);
        });
    }

    nextButton?.addEventListener('click', () => {
        const summary = window.getQueueSummary();
        if (summary.waiting.length) {
            window.updatePatientStatus(summary.waiting[0].id, 'in-progress');
        }
        renderDoctorPanel();
    });

    skipButton?.addEventListener('click', () => {
        const summary = window.getQueueSummary();
        if (summary.waiting.length) {
            window.updatePatientStatus(summary.waiting[0].id, 'skipped');
        }
        renderDoctorPanel();
    });

    completeButton?.addEventListener('click', () => {
        const summary = window.getQueueSummary();
        if (summary.waiting.length) {
            window.updatePatientStatus(summary.waiting[0].id, 'completed');
        }
        renderDoctorPanel();
    });

    renderDoctorPanel();
    window.addEventListener('clinicStateChanged', renderDoctorPanel);
});