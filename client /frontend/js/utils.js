(function () {
    const STORAGE_KEY = 'clinicQueueState';
    const defaultState = {
        patients: [],
        activities: [],
        currentPatientId: null
    };

    function cloneState(state) {
        return JSON.parse(JSON.stringify(state));
    }

    function getClinicState() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (!stored) {
                return cloneState(defaultState);
            }
            const parsed = JSON.parse(stored);
            return {
                ...cloneState(defaultState),
                ...parsed,
                patients: Array.isArray(parsed.patients) ? parsed.patients : [],
                activities: Array.isArray(parsed.activities) ? parsed.activities : []
            };
        } catch (error) {
            console.warn('Unable to read local queue state:', error);
            return cloneState(defaultState);
        }
    }

    function saveClinicState(state) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        window.dispatchEvent(new Event('clinicStateChanged'));
    }

    function addActivity(state, text) {
        const entry = {
            id: Date.now(),
            text,
            time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        };
        state.activities.unshift(entry);
        state.activities = state.activities.slice(0, 8);
    }

    function registerPatient(patientInput) {
        const state = getClinicState();
        const nextNo = state.patients.length + 1;
        const patient = {
            id: Date.now(),
            token: `CQ-${String(nextNo).padStart(3, '0')}`,
            name: patientInput.name || 'Unnamed patient',
            age: patientInput.age || '—',
            gender: patientInput.gender || '—',
            mobile: patientInput.mobile || '—',
            doctor: patientInput.doctor || 'General',
            symptoms: patientInput.symptoms || '—',
            status: 'waiting',
            createdAt: new Date().toISOString()
        };

        state.patients.unshift(patient);
        if (!state.currentPatientId) {
            state.currentPatientId = patient.id;
        }
        addActivity(state, `${patient.name} joined the queue with token ${patient.token}`);
        saveClinicState(state);
        return patient;
    }

    function getPatients() {
        return getClinicState().patients;
    }

    function getQueueSummary() {
        const state = getClinicState();
        const waiting = state.patients.filter((patient) => patient.status === 'waiting' || patient.status === 'in-progress');
        const completed = state.patients.filter((patient) => patient.status === 'completed' || patient.status === 'skipped');
        const current = waiting[0] || null;

        return {
            state,
            patients: state.patients,
            waiting,
            completed,
            current,
            total: state.patients.length,
            waitingCount: waiting.length,
            completedCount: completed.length,
            currentToken: current ? current.token : '—',
            nextToken: waiting[1] ? waiting[1].token : current ? current.token : '—'
        };
    }

    function updatePatientStatus(id, status) {
        const state = getClinicState();
        const patient = state.patients.find((item) => item.id === id);
        if (!patient) {
            return null;
        }

        patient.status = status;
        patient.updatedAt = new Date().toISOString();
        addActivity(state, `${patient.name} marked as ${status}`);
        saveClinicState(state);
        return patient;
    }

    function deletePatient(id) {
        const state = getClinicState();
        const patient = state.patients.find((item) => item.id === id);
        state.patients = state.patients.filter((item) => item.id !== id);
        if (patient) {
            addActivity(state, `${patient.name} removed from patient records`);
        }
        saveClinicState(state);
        return true;
    }

    function resetClinicState() {
        saveClinicState(cloneState(defaultState));
    }

    window.getClinicState = getClinicState;
    window.saveClinicState = saveClinicState;
    window.registerPatient = registerPatient;
    window.getPatients = getPatients;
    window.getQueueSummary = getQueueSummary;
    window.updatePatientStatus = updatePatientStatus;
    window.deletePatient = deletePatient;
    window.resetClinicState = resetClinicState;
})();