// File Upload Handlers for Patient Management System

class FileUploadHandler {
    constructor() {
        this.initializeFileInputs();
        this.initializeDropzones();
    }

    // Initialize all file input components
    initializeFileInputs() {
        document.querySelectorAll('.file-input-wrapper').forEach(wrapper => {
            const nativeInput = wrapper.querySelector('.file-input-native');
            const trigger = wrapper.querySelector('.file-input-trigger');
            const display = wrapper.querySelector('.file-input-display');
            
            if (trigger && nativeInput) {
                trigger.addEventListener('click', () => {
                    if (!trigger.classList.contains('file-input-trigger--disabled')) {
                        nativeInput.click();
                    }
                });
            }

            if (nativeInput && display) {
                nativeInput.addEventListener('change', (e) => {
                    this.handleFileSelection(e.target.files, display, wrapper);
                });
            }
        });
    }

    // Initialize all dropzone components
    initializeDropzones() {
        document.querySelectorAll('.dropzone').forEach(dropzone => {
            const fileInput = dropzone.querySelector('input[type="file"]');
            
            // Drag and drop events
            dropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropzone.classList.add('dropzone--drag-over');
            });

            dropzone.addEventListener('dragleave', (e) => {
                e.preventDefault();
                // Only remove class if not dragging over child elements
                if (!dropzone.contains(e.relatedTarget)) {
                    dropzone.classList.remove('dropzone--drag-over');
                }
            });

            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dropzone--drag-over');
                
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    this.handleFileSelection(files, dropzone, dropzone);
                    
                    // Update file input if exists
                    if (fileInput) {
                        const dataTransfer = new DataTransfer();
                        for (let file of files) {
                            dataTransfer.items.add(file);
                        }
                        fileInput.files = dataTransfer.files;
                    }
                }
            });

            // Click to open file dialog
            dropzone.addEventListener('click', () => {
                if (fileInput && !dropzone.classList.contains('dropzone--disabled')) {
                    fileInput.click();
                }
            });

            // Handle file input change
            if (fileInput) {
                fileInput.addEventListener('change', (e) => {
                    this.handleFileSelection(e.target.files, dropzone, dropzone);
                });
            }
        });
    }

    // Handle file selection for both input and dropzone
    handleFileSelection(files, displayElement, container) {
        if (!files || files.length === 0) return;

        // Clear previous files
        this.clearFileDisplay(displayElement);

        // Handle multiple files
        Array.from(files).forEach((file, index) => {
            this.addFileToDisplay(file, displayElement, container);
        });

        // Update display state
        if (files.length > 0) {
            displayElement.classList.add('file-input-display--has-files');
            
            // Show preview if it's a dropzone with preview capability
            if (container.classList.contains('dropzone') && container.dataset.preview === 'true') {
                this.showFilePreviews(files, container);
            }
        }
    }

    // Add file to display area
    addFileToDisplay(file, displayElement, container) {
        const fileInfo = document.createElement('div');
        fileInfo.className = 'file-info';
        
        const fileSize = this.formatFileSize(file.size);
        const fileType = this.getFileTypeIcon(file.type);
        
        fileInfo.innerHTML = `
            <div class="file-icon">${fileType.icon}</div>
            <div class="file-details">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${fileSize}</div>
            </div>
            <button type="button" class="file-remove" data-filename="${file.name}">×</button>
        `;

        displayElement.appendChild(fileInfo);

        // Add remove event listener
        const removeBtn = fileInfo.querySelector('.file-remove');
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.removeFile(file.name, displayElement, container);
        });
    }

    // Show file previews
    showFilePreviews(files, container) {
        let previewContainer = container.querySelector('.file-preview');
        if (!previewContainer) {
            previewContainer = document.createElement('div');
            previewContainer.className = 'file-preview';
            container.appendChild(previewContainer);
        }

        previewContainer.innerHTML = '';

        Array.from(files).forEach(file => {
            const previewItem = document.createElement('div');
            previewItem.className = 'file-preview-item';
            
            if (file.type.startsWith('image/')) {
                // Image preview
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewItem.innerHTML = `
                        <img src="${e.target.result}" alt="${file.name}" class="file-preview-image">
                        <div class="file-preview-name">${file.name}</div>
                        <button type="button" class="file-preview-remove" data-filename="${file.name}">×</button>
                    `;
                };
                reader.readAsDataURL(file);
            } else {
                // Icon preview
                const fileType = this.getFileTypeIcon(file.type);
                previewItem.innerHTML = `
                    <div class="file-preview-icon">${fileType.icon}</div>
                    <div class="file-preview-name">${file.name}</div>
                    <button type="button" class="file-preview-remove" data-filename="${file.name}">×</button>
                `;
            }

            previewContainer.appendChild(previewItem);

            // Add remove event listener
            const removeBtn = previewItem.querySelector('.file-preview-remove');
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFile(file.name, container.querySelector('.file-input-display'), container);
                previewItem.remove();
            });
        });
    }

    // Remove file from display
    removeFile(filename, displayElement, container) {
        // Remove from file info display
        const fileElements = displayElement.querySelectorAll('.file-info');
        fileElements.forEach(element => {
            if (element.querySelector('.file-name').textContent === filename) {
                element.remove();
            }
        });

        // Remove from preview
        const previewItems = container.querySelectorAll('.file-preview-item');
        previewItems.forEach(item => {
            if (item.querySelector('.file-preview-name').textContent === filename) {
                item.remove();
            }
        });

        // Clear file input
        const fileInput = container.querySelector('input[type="file"]');
        if (fileInput) {
            fileInput.value = '';
        }

        // Update display state
        const remainingFiles = displayElement.querySelectorAll('.file-info').length;
        if (remainingFiles === 0) {
            displayElement.classList.remove('file-input-display--has-files');
            
            const previewContainer = container.querySelector('.file-preview');
            if (previewContainer) {
                previewContainer.remove();
            }
        }
    }

    // Clear file display
    clearFileDisplay(displayElement) {
        const fileInfos = displayElement.querySelectorAll('.file-info');
        fileInfos.forEach(info => info.remove());
        displayElement.classList.remove('file-input-display--has-files');
    }

    // Format file size
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Get file type icon
    getFileTypeIcon(fileType) {
        const icons = {
            'image': { icon: '🖼️', label: 'Image' },
            'pdf': { icon: '📄', label: 'PDF' },
            'word': { icon: '📝', label: 'Document' },
            'excel': { icon: '📊', label: 'Spreadsheet' },
            'video': { icon: '🎬', label: 'Video' },
            'audio': { icon: '🎵', label: 'Audio' },
            'archive': { icon: '📦', label: 'Archive' },
            'text': { icon: '📃', label: 'Text' },
            'default': { icon: '📎', label: 'File' }
        };

        if (fileType.startsWith('image/')) return icons.image;
        if (fileType === 'application/pdf') return icons.pdf;
        if (fileType.includes('word') || fileType.includes('document')) return icons.word;
        if (fileType.includes('excel') || fileType.includes('spreadsheet')) return icons.excel;
        if (fileType.startsWith('video/')) return icons.video;
        if (fileType.startsWith('audio/')) return icons.audio;
        if (fileType.includes('zip') || fileType.includes('archive')) return icons.archive;
        if (fileType.startsWith('text/')) return icons.text;
        
        return icons.default;
    }

    // Simulate file upload with progress
    simulateUpload(files, progressBar, progressText) {
        return new Promise((resolve) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 10;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    if (progressBar) {
                        progressBar.querySelector('.progress-bar__fill').classList.add('progress-bar__fill--success');
                    }
                    if (progressText) {
                        progressText.textContent = 'Upload complete!';
                    }
                    
                    setTimeout(resolve, 500);
                } else {
                    if (progressBar) {
                        progressBar.querySelector('.progress-bar__fill').style.width = progress + '%';
                    }
                    if (progressText) {
                        progressText.textContent = `Uploading... ${Math.round(progress)}%`;
                    }
                }
            }, 200);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const fileUploadHandler = new FileUploadHandler();
    
    // Make handler available globally for demo purposes
    window.fileUploadHandler = fileUploadHandler;
    
    // Demo upload button handler
    const demoUploadBtn = document.getElementById('demo-upload-btn');
    if (demoUploadBtn) {
        demoUploadBtn.addEventListener('click', async () => {
            const dropzone = document.querySelector('.dropzone--medical-records');
            const files = dropzone.querySelector('input[type="file"]').files;
            
            if (files.length === 0) {
                alert('Please select files to upload');
                return;
            }
            
            const progressBar = document.querySelector('.upload-progress .progress-bar');
            const progressText = document.querySelector('.upload-progress .progress-text');
            
            if (progressBar && progressText) {
                progressBar.querySelector('.progress-bar__fill').style.width = '0%';
                progressBar.querySelector('.progress-bar__fill').classList.remove('progress-bar__fill--success', 'progress-bar__fill--error');
                progressText.textContent = 'Starting upload...';
                
                demoUploadBtn.disabled = true;
                demoUploadBtn.textContent = 'Uploading...';
                
                try {
                    await fileUploadHandler.simulateUpload(files, progressBar, progressText);
                    dropzone.classList.add('dropzone--success');
                    progressText.textContent = `Successfully uploaded ${files.length} file(s)`;
                } catch (error) {
                    progressBar.querySelector('.progress-bar__fill').classList.add('progress-bar__fill--error');
                    progressText.textContent = 'Upload failed!';
                } finally {
                    demoUploadBtn.disabled = false;
                    demoUploadBtn.textContent = 'Upload Complete';
                    
                    // Reset after 3 seconds
                    setTimeout(() => {
                        demoUploadBtn.textContent = 'Upload Medical Records';
                        dropzone.classList.remove('dropzone--success');
                    }, 3000);
                }
            }
        });
    }
});