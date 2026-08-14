document.addEventListener('DOMContentLoaded', () => {
    const waitingQueueContainer = document.getElementById('waiting-queue-list');
    const currentTokenElement = document.getElementById('current-token');
    const nextTokenElement = document.getElementById('next-token');
    const completedQueueContainer = document.getElementById('completed-queue-list');
    const searchInput = document.getElementById('search-token');
    const filterSelect = document.getElementById('filter-doctor');

    function updateQueueUI() {
        const summary = window.getQueueSummary();
        currentTokenElement.textContent = summary.currentToken;
        nextTokenElement.textContent = summary.nextToken;
        renderQueueList(summary.waiting, waitingQueueContainer, 'waiting');
        renderQueueList(summary.completed, completedQueueContainer, 'completed');
    }

    function renderQueueList(queue, container, type) {
        container.innerHTML = '';
        if (!queue.length) {
            container.innerHTML = `<div class="empty-state">No ${type === 'waiting' ? 'waiting' : 'completed'} patients found.</div>`;
            return;
        }

        queue.forEach((item) => {
            const queueItem = document.createElement('div');
            queueItem.className = 'queue-item';
            queueItem.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <div class="small-muted">Token ${item.token} • ${item.doctor}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <span class="badge ${type === 'waiting' ? 'warning' : 'success'}">${type === 'waiting' ? 'Waiting' : 'Completed'}</span>
                    <span class="chip">${item.age} yrs</span>
                </div>
            `;
            container.appendChild(queueItem);
        });
    }

    searchInput?.addEventListener('input', () => {
        const term = searchInput.value.trim().toLowerCase();
        const summary = window.getQueueSummary();
        const filtered = summary.waiting.filter((item) => item.token.toLowerCase().includes(term));
        renderQueueList(filtered, waitingQueueContainer, 'waiting');
    });

    filterSelect?.addEventListener('change', () => {
        const selectedDoctor = filterSelect.value;
        const summary = window.getQueueSummary();
        const filtered = summary.waiting.filter((item) => !selectedDoctor || item.doctor === selectedDoctor);
        renderQueueList(filtered, waitingQueueContainer, 'waiting');
    });

    updateQueueUI();
    window.addEventListener('clinicStateChanged', updateQueueUI);
});