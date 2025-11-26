// Character counter functionality
document.querySelectorAll('textarea[maxlength]').forEach(textarea => {
    const counter = document.createElement('span');
    counter.className = 'textarea-counter';
    textarea.parentNode.appendChild(counter);
    
    const updateCounter = () => {
        const length = textarea.value.length;
        const maxLength = textarea.getAttribute('maxlength');
        counter.textContent = `${length}/${maxLength} characters`;
        
        // Update counter color based on usage
        counter.classList.remove('textarea-counter--warning', 'textarea-counter--error');
        if (length > maxLength * 0.9) {
            counter.classList.add('textarea-counter--error');
        } else if (length > maxLength * 0.75) {
            counter.classList.add('textarea-counter--warning');
        }
    };
    
    textarea.addEventListener('input', updateCounter);
    updateCounter();
});
