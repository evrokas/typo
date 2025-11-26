// Medical Reports Viewer Handler
class MedicalReportsViewer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.reports = [];
        this.currentReportIndex = -1;
        
        this.initializeViewer();
        this.loadSampleData();
    }

    initializeViewer() {
        // Add event listeners for search
        const searchInput = this.container.querySelector('.reports-list__search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterReports(e.target.value);
            });
        }

        // Add event listener for adding new reports
        const addButton = this.container.querySelector('.btn-add-report');
        if (addButton) {
            addButton.addEventListener('click', () => {
                this.showAddReportModal();
            });
        }
    }

    loadSampleData() {
        // Sample medical reports data
        this.reports = [
            {
                id: 1,
                type: 'xray',
                title: 'Chest X-Ray - Anterior View',
                description: 'Routine chest examination, no acute cardiopulmonary process',
                date: '2024-02-15',
                status: 'reviewed',
                fileUrl: 'https://example.com/xray1.jpg',
                thumbnailUrl: 'https://example.com/xray1-thumb.jpg',
                note: 'No evidence of pneumonia or pleural effusion. Heart size normal.',
                author: 'Dr. Smith',
                lastModified: '2024-02-15 14:30'
            },
            {
                id: 2,
                type: 'mri',
                title: 'Brain MRI - Contrast Enhanced',
                description: 'MRI brain with and without contrast, complete study',
                date: '2024-02-10',
                status: 'pending',
                fileUrl: 'https://example.com/mri1.dcm',
                thumbnailUrl: 'https://example.com/mri1-thumb.jpg',
                note: 'Pending radiologist review. Preliminary findings unremarkable.',
                author: 'Dr. Johnson',
                lastModified: '2024-02-10 09:15'
            },
            {
                id: 3,
                type: 'pdf',
                title: 'Blood Test Results - Comprehensive',
                description: 'Complete blood count and metabolic panel',
                date: '2024-02-08',
                status: 'critical',
                fileUrl: 'https://example.com/lab-results.pdf',
                thumbnailUrl: null,
                note: 'Elevated potassium levels (5.8 mmol/L). Requires immediate attention.',
                author: 'Dr. Wilson',
                lastModified: '2024-02-08 16:45'
            },
            {
                id: 4,
                type: 'ct',
                title: 'Abdominal CT Scan',
                description: 'CT abdomen with oral and IV contrast',
                date: '2024-02-05',
                status: 'reviewed',
                fileUrl: 'https://example.com/ct1.dcm',
                thumbnailUrl: 'https://example.com/ct1-thumb.jpg',
                note: 'No evidence of appendicitis or diverticulitis. Normal study.',
                author: 'Dr. Brown',
                lastModified: '2024-02-05 11:20'
            },
            {
                id: 5,
                type: 'ultrasound',
                title: 'Pelvic Ultrasound',
                description: 'Transabdominal and endovaginal ultrasound',
                date: '2024-02-01',
                status: 'reviewed',
                fileUrl: 'https://example.com/ultrasound1.jpg',
                thumbnailUrl: 'https://example.com/ultrasound1-thumb.jpg',
                note: 'Normal uterine anatomy. No ovarian abnormalities detected.',
                author: 'Dr. Davis',
                lastModified: '2024-02-01 13:10'
            }
        ];

        this.renderReportsList();
        if (this.reports.length > 0) {
            this.selectReport(0);
        }
    }

    renderReportsList() {
        const listContainer = this.container.querySelector('.reports-list__items');
        if (!listContainer) return;

        listContainer.innerHTML = this.reports.map((report, index) => `
            <div class="report-list-item ${index === this.currentReportIndex ? 'report-list-item--active' : ''}" 
                 data-report-id="${report.id}">
                <div class="report-list-item__header">
                    <span class="report-list-item__type">${this.getReportTypeLabel(report.type)}</span>
                    <span class="report-list-item__date">${this.formatDate(report.date)}</span>
                </div>
                <h4 class="report-list-item__title">${report.title}</h4>
                <p class="report-list-item__description">${report.description}</p>
                <div class="flex justify-between items-center mt-2">
                    <span class="report-status report-status--${report.status}">
                        ${this.getStatusLabel(report.status)}
                    </span>
                    <button class="file-remove" onclick="medicalReportsViewer.removeReport(${report.id})">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');

        // Add click event listeners
        listContainer.querySelectorAll('.report-list-item').forEach((item, index) => {
            item.addEventListener('click', () => {
                this.selectReport(index);
            });
        });
    }

    selectReport(index) {
        this.currentReportIndex = index;
        const report = this.reports[index];
        
        this.renderReportsList();
        this.renderReportPreview(report);
        this.renderThumbnails();
    }

    renderReportPreview(report) {
        const previewTitle = this.container.querySelector('.report-preview__title');
        const previewContent = this.container.querySelector('.document-preview__body');
        const notesTextarea = this.container.querySelector('.report-notes__textarea');
        const notesAuthor = this.container.querySelector('.report-notes__author');
        const notesDate = this.container.querySelector('.report-notes__date');

        if (previewTitle) {
            previewTitle.textContent = report.title;
        }

        if (previewContent) {
            if (report.type === 'pdf') {
                previewContent.innerHTML = `
                    <div class="pdf-placeholder">
                        <div class="pdf-placeholder__icon">📄</div>
                        <h3 class="pdf-placeholder__text">${report.title}</h3>
                        <p class="caption">PDF Document - ${this.formatFileSize(2500000)}</p>
                        <button class="btn btn-primary mt-3">Download PDF</button>
                    </div>
                `;
            } else {
                // For images, show a placeholder with medical-themed background
                previewContent.innerHTML = `
                    <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: linear-gradient(45deg, #f8fafc, #e2e8f0);">
                        <div style="text-align: center; padding: var(--space-6);">
                            <div style="font-size: 4rem; margin-bottom: var(--space-4);">🩺</div>
                            <h3 style="color: var(--color-gray-700); margin-bottom: var(--space-2);">${report.title}</h3>
                            <p style="color: var(--color-gray-500); margin-bottom: var(--space-4);">Medical ${this.getReportTypeLabel(report.type)} Image</p>
                            <div class="flex gap-3 justify-center">
                                <button class="btn btn-primary">Zoom In</button>
                                <button class="btn btn-secondary">Adjust Contrast</button>
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        if (notesTextarea) {
            notesTextarea.value = report.note || '';
            notesTextarea.addEventListener('input', (e) => {
                this.updateReportNote(report.id, e.target.value);
            });
        }

        if (notesAuthor) {
            notesAuthor.textContent = `By ${report.author}`;
        }

        if (notesDate) {
            notesDate.textContent = `Last modified: ${this.formatDateTime(report.lastModified)}`;
        }
    }

    renderThumbnails() {
        const thumbnailsContainer = this.container.querySelector('.thumbnails-grid');
        if (!thumbnailsContainer) return;

        thumbnailsContainer.innerHTML = this.reports.map((report, index) => `
            <div class="thumbnail-item ${index === this.currentReportIndex ? 'thumbnail-item--active' : ''}" 
                 onclick="medicalReportsViewer.selectReport(${index})">
                ${report.thumbnailUrl ? `
                    <img src="${report.thumbnailUrl}" alt="${report.title}" class="thumbnail-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="thumbnail-pdf" style="display: none;">
                        ${this.getFileTypeIcon(report.type)}
                    </div>
                ` : `
                    <div class="thumbnail-pdf">
                        ${this.getFileTypeIcon(report.type)}
                    </div>
                `}
                <button class="thumbnail-remove" onclick="event.stopPropagation(); medicalReportsViewer.removeReport(${report.id})">
                    ×
                </button>
            </div>
        `).join('');
    }

    removeReport(reportId) {
        if (!confirm('Are you sure you want to remove this report? This action cannot be undone.')) {
            return;
        }

        const reportIndex = this.reports.findIndex(report => report.id === reportId);
        if (reportIndex === -1) return;

        this.reports.splice(reportIndex, 1);

        // Adjust current index if needed
        if (this.currentReportIndex >= reportIndex) {
            this.currentReportIndex = Math.max(0, this.currentReportIndex - 1);
        }

        if (this.reports.length === 0) {
            this.currentReportIndex = -1;
            this.renderEmptyState();
        } else {
            this.renderReportsList();
            this.selectReport(this.currentReportIndex);
        }
    }

    updateReportNote(reportId, note) {
        const report = this.reports.find(r => r.id === reportId);
        if (report) {
            report.note = note;
            report.lastModified = new Date().toISOString();
            
            // Update the last modified display
            const notesDate = this.container.querySelector('.report-notes__date');
            if (notesDate) {
                notesDate.textContent = `Last modified: ${this.formatDateTime(report.lastModified)}`;
            }
        }
    }

    filterReports(query) {
        const listItems = this.container.querySelectorAll('.report-list-item');
        const searchTerm = query.toLowerCase();

        listItems.forEach(item => {
            const title = item.querySelector('.report-list-item__title').textContent.toLowerCase();
            const description = item.querySelector('.report-list-item__description').textContent.toLowerCase();
            const isVisible = title.includes(searchTerm) || description.includes(searchTerm);
            item.style.display = isVisible ? 'flex' : 'none';
        });
    }

    renderEmptyState() {
        const previewContent = this.container.querySelector('.document-preview__body');
        const notesTextarea = this.container.querySelector('.report-notes__textarea');
        const thumbnailsContainer = this.container.querySelector('.thumbnails-grid');

        if (previewContent) {
            previewContent.innerHTML = `
                <div class="reports-empty">
                    <div class="reports-empty__icon">📁</div>
                    <h3 class="reports-empty__text">No Medical Reports</h3>
                    <p class="caption">Upload medical images or PDF reports to get started</p>
                    <button class="btn btn-primary mt-4">Upload First Report</button>
                </div>
            `;
        }

        if (notesTextarea) {
            notesTextarea.value = '';
            notesTextarea.disabled = true;
        }

        if (thumbnailsContainer) {
            thumbnailsContainer.innerHTML = '';
        }
    }

    // Utility methods
    getReportTypeLabel(type) {
        const types = {
            'xray': 'X-Ray',
            'mri': 'MRI',
            'ct': 'CT Scan',
            'ultrasound': 'Ultrasound',
            'pdf': 'Lab Report'
        };
        return types[type] || type;
    }

    getStatusLabel(status) {
        const statuses = {
            'reviewed': 'Reviewed',
            'pending': 'Pending Review',
            'critical': 'Critical Finding'
        };
        return statuses[status] || status;
    }

    getFileTypeIcon(type) {
        const icons = {
            'xray': '🩻',
            'mri': '🧠',
            'ct': '📊',
            'ultrasound': '📡',
            'pdf': '📄'
        };
        return icons[type] || '📎';
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    formatDateTime(dateTimeString) {
        return new Date(dateTimeString).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Method to add new report (for demo purposes)
    addReport(reportData) {
        const newReport = {
            id: Date.now(),
            ...reportData,
            lastModified: new Date().toISOString()
        };
        
        this.reports.unshift(newReport);
        this.renderReportsList();
        this.selectReport(0);
        this.renderThumbnails();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.medicalReportsViewer = new MedicalReportsViewer('medical-reports-viewer');
});