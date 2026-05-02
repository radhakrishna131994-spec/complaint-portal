// Mock Data Generator
const mockComplaints = [
    { id: 'CMP-2026-001', date: '2026-04-28', subject: 'Cyber Fraud Reporting', applicant: 'Rajesh Kumar', status: 'resolved' },
    { id: 'CMP-2026-002', date: '2026-04-30', subject: 'Public Nuisance in Sector 4', applicant: 'Anita Singh', status: 'in-progress' },
    { id: 'CMP-2026-003', date: '2026-05-01', subject: 'Theft Investigation', applicant: 'Manoj Verma', status: 'pending' },
    { id: 'CMP-2026-004', date: '2026-05-02', subject: 'Missing Person Report', applicant: 'Suman Devi', status: 'pending' },
    { id: 'CMP-2026-005', date: '2026-05-02', subject: 'Noise Complaint - Wedding', applicant: 'Vikram Seth', status: 'resolved' },
    { id: 'CMP-2026-006', date: '2026-05-02', subject: 'Vandalism at Metro Station', applicant: 'Amit Shah', status: 'in-progress' },
];

// DOM Elements
const complaintsBody = document.getElementById('complaints-body');
const searchInput = document.getElementById('complaint-search');
const totalCountEl = document.getElementById('total-count');
const pendingCountEl = document.getElementById('pending-count');
const progressCountEl = document.getElementById('progress-count');
const resolvedCountEl = document.getElementById('resolved-count');
const contentSection = document.querySelector('.content-section');
const tableContainer = document.querySelector('.table-container');
const sectionHeader = document.querySelector('.section-header');
const jurisdictionSection = document.getElementById('jurisdiction-section');
const statsGrid = document.getElementById('stats-container');

// Modal Elements
const guideModal = document.getElementById('guide-modal');
const guideBtn = document.getElementById('haryana-guide-btn');
const closeBtn = document.getElementById('close-modal');

// Initialize Dashboard
function init() {
    renderStats();
    renderTable(mockComplaints);
}

// Render Statistics
function renderStats() {
    const stats = mockComplaints.reduce((acc, curr) => {
        acc.total++;
        acc[curr.status]++;
        return acc;
    }, { total: 0, pending: 0, 'in-progress': 0, resolved: 0 });

    totalCountEl.textContent = stats.total;
    pendingCountEl.textContent = stats.pending;
    progressCountEl.textContent = stats['in-progress'];
    resolvedCountEl.textContent = stats.resolved;
}

// Render Table
function renderTable(data) {
    const tbody = document.getElementById('complaints-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    data.forEach(complaint => {
        const tr = document.createElement('tr');
        tr.className = 'fade-in';
        
        tr.innerHTML = `
            <td style="font-weight: 600; color: var(--accent-blue);">${complaint.id}</td>
            <td>${complaint.date}</td>
            <td>${complaint.subject}</td>
            <td>${complaint.applicant}</td>
            <td>
                <span class="status-badge ${complaint.status}">
                    ${complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                </span>
            </td>
            <td>
                <button class="action-btn" title="View Details">
                    <i data-lucide="eye" size="18"></i>
                </button>
                <button class="action-btn" title="Edit">
                    <i data-lucide="edit-3" size="18"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Re-initialize Lucide icons for new rows
    if (window.lucide) {
        lucide.createIcons();
    }

    // Action Button Click Handling
    const actionBtns = tbody.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.open('about:blank', '_blank');
        });
    });
}

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = mockComplaints.filter(c => 
        c.id.toLowerCase().includes(query) || 
        c.subject.toLowerCase().includes(query) ||
        c.applicant.toLowerCase().includes(query)
    );
    renderTable(filtered);
});

// View Switching Logic (Mock)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Update UI
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const view = link.getAttribute('data-view');
        const viewTitle = document.getElementById('view-title');
        viewTitle.textContent = view.charAt(0).toUpperCase() + view.slice(1) + ' Overview';
        
        // Handle visibility of global sections
        if (view === 'overview') {
            jurisdictionSection.style.display = 'block';
            statsGrid.style.display = 'grid';
        } else {
            jurisdictionSection.style.display = 'none';
            if (view !== 'overview') statsGrid.style.display = 'none';
        }

        if (view === 'officers') {
            sectionHeader.innerHTML = '<h3>Senior Command</h3>';
            tableContainer.innerHTML = `
                <div class="officer-card fade-in" style="background: var(--bg-main); padding: 2rem; border-radius: 12px; text-align: center; border: 1px dashed var(--accent-blue);">
                    <div class="avatar" style="width: 80px; height: 80px; margin: 0 auto 1rem; font-size: 2rem;">SH</div>
                    <h2 style="color: var(--primary-dark);">DGP Haryana</h2>
                    <p style="color: var(--text-secondary); margin-top: 0.5rem;">Director General of Police</p>
                    <div style="margin-top: 1.5rem; display: flex; justify-content: center; gap: 10px;">
                        <span class="status-badge resolved">Active Duty</span>
                    </div>
                </div>
            `;
        } else if (view === 'overview' || view === 'complaints') {
            // Restore Table View
            sectionHeader.innerHTML = `
                <h3>Recent Complaints</h3>
                <div class="search-box">
                    <i data-lucide="search" class="search-icon" size="18"></i>
                    <input type="text" id="complaint-search" placeholder="Search by ID or Subject...">
                </div>
            `;
            tableContainer.innerHTML = `
                <table id="complaints-table">
                    <thead>
                        <tr>
                            <th>Complaint ID</th>
                            <th>Date Filed</th>
                            <th>Subject</th>
                            <th>Applicant</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody id="complaints-body"></tbody>
                </table>
            `;
            // Re-bind search and render table
            const newSearchInput = document.getElementById('complaint-search');
            newSearchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                const filtered = mockComplaints.filter(c => 
                    c.id.toLowerCase().includes(query) || 
                    c.subject.toLowerCase().includes(query) ||
                    c.applicant.toLowerCase().includes(query)
                );
                renderTable(filtered);
            });
            renderTable(mockComplaints);
            renderTable(mockComplaints);
        } else if (view === 'reports') {
            const stats = mockComplaints.reduce((acc, curr) => {
                acc.total++;
                acc[curr.status]++;
                return acc;
            }, { total: 0, pending: 0, 'in-progress': 0, resolved: 0 });

            sectionHeader.innerHTML = '<h3>Complaint Analytics</h3>';
            tableContainer.innerHTML = `
                <div class="report-container fade-in" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
                    <div class="report-card" style="background: var(--bg-main); padding: 2rem; border-radius: 12px; text-align: center; border-top: 4px solid var(--accent-blue); display: flex; flex-direction: column; justify-content: center;">
                        <h1 style="font-size: 4rem; color: var(--primary-dark); line-height: 1;">${stats.total}</h1>
                        <p style="color: var(--text-secondary); font-weight: 600; margin-top: 10px;">Total Complaints Filed</p>
                        <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 5px;">Aggregate data for current year</p>
                    </div>
                    <div class="report-card" style="background: var(--bg-main); padding: 1.5rem; border-radius: 12px; border-top: 4px solid var(--status-info);">
                        <h4 style="margin-bottom: 1.5rem; color: var(--primary-dark);">Status Distribution</h4>
                        <div class="chart-item" style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 8px;">
                                <span>Resolved</span><span style="font-weight: 600;">${stats.resolved}</span>
                            </div>
                            <div style="height: 10px; background: #e2e8f0; border-radius: 5px; overflow: hidden;">
                                <div style="height: 100%; background: var(--status-resolved); width: ${(stats.resolved/stats.total)*100}%"></div>
                            </div>
                        </div>
                        <div class="chart-item" style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 8px;">
                                <span>In Progress</span><span style="font-weight: 600;">${stats['in-progress']}</span>
                            </div>
                            <div style="height: 10px; background: #e2e8f0; border-radius: 5px; overflow: hidden;">
                                <div style="height: 100%; background: var(--status-progress); width: ${(stats['in-progress']/stats.total)*100}%"></div>
                            </div>
                        </div>
                        <div class="chart-item">
                            <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 8px;">
                                <span>Pending Approval</span><span style="font-weight: 600;">${stats.pending}</span>
                            </div>
                            <div style="height: 10px; background: #e2e8f0; border-radius: 5px; overflow: hidden;">
                                <div style="height: 100%; background: var(--status-pending); width: ${(stats.pending/stats.total)*100}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        if (window.lucide) lucide.createIcons();
    });
});

// Modal Logic
if (guideBtn) {
    guideBtn.addEventListener('click', () => {
        guideModal.style.display = 'flex';
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        guideModal.style.display = 'none';
    });
}

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === guideModal) {
        guideModal.style.display = 'none';
    }
});

// Start the app
init();
