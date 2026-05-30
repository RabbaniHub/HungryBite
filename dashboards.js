// Simulate User Session (Admin, Restaurant, or Delivery)
const userSession = {
    role: 'Admin', // Change to 'Restaurant' or 'Delivery' to test
    name: 'Syed'
};

document.addEventListener('DOMContentLoaded', () => {
    setupDashboard();
});

function setupDashboard() {
    const welcome = document.getElementById('welcome-text');
    const roleLabel = document.getElementById('user-role-label');
    
    welcome.innerText = `Welcome, ${userSession.name}`;
    roleLabel.innerText = userSession.role;

    // Hide elements based on Role
    if (userSession.role === 'Admin') {
        document.getElementById('rest-only').style.display = 'none';
        document.getElementById('del-only').style.display = 'none';
        setStats("Total Platform Rev", "₹4.5L", "Total Restros", "142");
    } 
    else if (userSession.role === 'Restaurant') {
        document.getElementById('admin-only').style.display = 'none';
        document.getElementById('del-only').style.display = 'none';
        setStats("Today's Sales", "₹12,400", "Pending Orders", "8");
    }
    else if (userSession.role === 'Delivery') {
        document.getElementById('admin-only').style.display = 'none';
        document.getElementById('rest-only').style.display = 'none';
        setStats("Total Earnings", "₹850", "Trips Completed", "12");
    }
}

function setStats(l1, v1, l2, v2) {
    document.getElementById('stat-1-label').innerText = l1;
    document.getElementById('stat-1-val').innerText = v1;
    document.getElementById('stat-2-label').innerText = l2;
    document.getElementById('stat-2-val').innerText = v2;
}

function logout() {
    alert("Signing out of HungryBite...");
    window.location.href = "login.html";
}