document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple UI Feedback
    const submitBtn = e.target.querySelector('button');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    // Simulate API Call
    setTimeout(() => {
        alert("Thank you! Your message has been sent. Our team will get back to you within 24 hours.");
        e.target.reset();
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }, 1500);
});