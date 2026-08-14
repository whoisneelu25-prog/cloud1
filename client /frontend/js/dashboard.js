document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
        });
    }

    setupQuickActions();
    renderDashboard();
    window.addEventListener('clinicStateChanged', renderDashboard);
});

function renderDashboard() {
    const summary = window.getQueueSummary();
    document.getElementById('totalPatients').textContent = summary.total;
    document.getElementById('waitingPatients').textContent = summary.waitingCount;
    document.getElementById('completedPatients').textContent = summary.completedCount;
    document.getElementById('currentToken').textContent = summary.currentToken;
    document.getElementById('nextToken').textContent = summary.nextToken;
    updateRecentActivity(summary.state.activities);
}

function updateRecentActivity(activities) {
    const activityList = document.getElementById('recentActivity');
    if (!activityList) return;
    activityList.innerHTML = '';

    if (!activities.length) {
        activityList.innerHTML = '<li class="empty-state">No activity yet. Register a patient to start the queue.</li>';
        return;
    }

    activities.forEach((activity) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `<div><strong>${activity.time}</strong></div><div>${activity.text}</div>`;
        activityList.appendChild(listItem);
    });
}

function setupQuickActions() {
    document.getElementById('registerPatientBtn')?.addEventListener('click', () => {
        window.location.href = 'register.html';
    });
    document.getElementById('manageQueueBtn')?.addEventListener('click', () => {
        window.location.href = 'queue.html';
    });
    document.getElementById('doctorPanelBtn')?.addEventListener('click', () => {
        window.location.href = 'doctor.html';
    });
}