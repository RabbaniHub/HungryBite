function filterDeals(category, element) {
    // 1. Update pill buttons
    const buttons = document.querySelectorAll('.pill-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    // 2. Filter items
    const items = document.querySelectorAll('.deal-item');
    
    items.forEach(item => {
        const type = item.getAttribute('data-type');
        
        if (category === 'all' || type === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 400);
        }
    });
}

function copyCode(code, element) {
    navigator.clipboard.writeText(code).then(() => {
        const originalText = element.querySelector('.copy-text').innerText;
        element.querySelector('.copy-text').innerText = "COPIED!";
        element.style.borderColor = "#27ae60";
        
        setTimeout(() => {
            element.querySelector('.copy-text').innerText = originalText;
            element.style.borderColor = "";
        }, 2000);
    });
}