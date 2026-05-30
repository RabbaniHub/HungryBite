// Handle Search Submission
document.getElementById('navSearchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    handleSearch();
});

function handleSearch() {
    const query = document.getElementById('navSearchInput').value;
    if (query.trim() !== "") {
        console.log("Searching for:", query);
        // You can redirect here: window.location.href = 'search.html?q=' + query;
    }
}

// Optional: Change navbar shadow on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow');
    } else {
        nav.classList.remove('shadow');
    }
});