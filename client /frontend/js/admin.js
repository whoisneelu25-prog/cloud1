document.addEventListener('DOMContentLoaded', () => {
    const patientTableBody = document.getElementById('patient-table-body');
    const searchInput = document.getElementById('search');
    const refreshButton = document.getElementById('refresh');
    let patients = [];

    const displayPatients = (list) => {
        patientTableBody.innerHTML = '';
        if (!list.length) {
            patientTableBody.innerHTML = '<tr><td colspan="6">No patients found.</td></tr>';
            return;
        }

        list.forEach((patient) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${patient.name || '—'}</td>
                <td>${patient.age || '—'}</td>
                <td>${patient.gender || '—'}</td>
                <td>${patient.mobile || '—'}</td>
                <td>${patient.doctor || '—'}</td>
                <td>
                    <span class="badge ${patient.status === 'completed' ? 'success' : 'warning'}">${patient.status || 'waiting'}</span>
                    <button class="btn btn-ghost" data-id="${patient.id || ''}" style="margin-left: 8px;">Delete</button>
                </td>
            `;
            patientTableBody.appendChild(row);
        });
    };

    const renderPatients = () => {
        patients = window.getPatients();
        displayPatients(patients);
    };

    patientTableBody?.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-id]');
        if (!button) return;
        const id = Number(button.getAttribute('data-id'));
        if (confirm('Delete this patient record?')) {
            window.deletePatient(id);
            renderPatients();
        }
    });

    searchInput?.addEventListener('input', () => {
        const term = searchInput.value.toLowerCase();
        const filtered = patients.filter((patient) => `${patient.name || ''} ${patient.doctor || ''} ${patient.token || ''}`.toLowerCase().includes(term));
        displayPatients(filtered);
    });

    refreshButton?.addEventListener('click', renderPatients);
    renderPatients();
    window.addEventListener('clinicStateChanged', renderPatients);
});