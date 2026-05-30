// Full Informative Article Database for HungryBite
const articles = {
    // --- ORDER ISSUES ---
    'refund': {
        title: "How do I get a refund?",
        content: `
            <p>Refunds at HungryBite are processed back to the original payment method. Depending on your bank's processing time, it may take 5-7 business days.</p>
            <div class="info-highlight">
                <strong>Standard Timelines:</strong>
                <ul>
                    <li><strong>HungryBite Wallet:</strong> Instant (within 2 hours)</li>
                    <li><strong>UPI/Net Banking:</strong> 2-4 Business Days</li>
                    <li><strong>Credit/Debit Cards:</strong> 5-7 Business Days</li>
                </ul>
            </div>
            <p>If you cancelled an order, the refund is triggered automatically. For quality issues, please ensure you contact us within 15 minutes of delivery.</p>`
    },
    'delay': {
        title: "My order is delayed",
        content: `
            <p>We're sorry for the wait! Orders can be delayed due to high restaurant demand, traffic, or weather conditions.</p>
            <ul>
                <li>Track your rider's live location on the "Active Orders" page.</li>
                <li>If the rider is stationary for more than 10 minutes, use the 'Chat with Us' button to reach a support agent.</li>
                <li>If your order is delayed by more than 30 minutes past the ETA, you will receive a <strong>Late Delivery Discount</strong> on your next meal.</li>
            </ul>`
    },
    'missing': {
        title: "Items missing from my order",
        content: `
            <p>If you find items missing from your package, please check the following:</p>
            <ol>
                <li>Check the physical bill to see if the item was unavailable and not charged.</li>
                <li>If you were charged but the item is missing, click 'Contact Support'.</li>
                <li>We will offer a partial refund or a coupon for the value of the missing item.</li>
            </ol>`
    },

    // --- PAYMENTS & OFFERS ---
    'payment_failed': {
        title: "Payment failed but money deducted",
        content: `
            <p>Don't worry! This is a common banking sync issue. If the money has left your account but the order wasn't placed:</p>
            <ul>
                <li>Your bank will usually reverse the transaction automatically within 3-5 business days.</li>
                <li>You can check your bank statement for a "Reversal" or "Refund" entry.</li>
                <li>If the money is not returned after 5 days, please provide us with the Transaction ID.</li>
            </ul>`
    },
    'coupon': {
        title: "How to apply a coupon?",
        content: `
            <p>To save more on your meal, follow these steps:</p>
            <ol>
                <li>Add items to your cart.</li>
                <li>On the 'Checkout' page, click on <strong>'Apply Coupon'</strong>.</li>
                <li>Select from the list of available offers or type your code.</li>
            </ol>
            <p><em>Note:</em> Most coupons require a minimum order value or specific payment methods.</p>`
    },

    // --- ACCOUNT SETTINGS ---
    'address': {
        title: "Change my delivery address",
        content: `
            <p>You can update your address easily:</p>
            <ul>
                <li>Go to 'Account' > 'Saved Addresses'.</li>
                <li>Click 'Add New' or 'Edit' an existing one.</li>
            </ul>
            <p><strong>Note:</strong> To ensure food quality, addresses cannot be changed once the order is "Out for Delivery".</p>`
    },
    'security': {
        title: "Privacy and data security",
        content: `
            <p>Your data is safe with us. HungryBite uses end-to-end encryption for all transactions.</p>
            <ul>
                <li>We never store your CVV or Net Banking passwords.</li>
                <li>We recommend enabling Two-Factor Authentication (2FA) in your account settings.</li>
                <li>Review our full Privacy Policy for details on how we protect your personal info.</li>
            </ul>`
    }
};

// Function to display the article and hide the categories
function showArticle(key) {
    const categoriesGrid = document.querySelector('.container.my-5 .row.g-4'); // The 3-column grid
    const display = document.getElementById('articleDisplay');
    const content = document.getElementById('articleContent');
    
    if(articles[key]) {
        // 1. Hide the grid of categories
        if(categoriesGrid) categoriesGrid.classList.add('d-none');

        // 2. Insert the article content
        content.innerHTML = `
            <h2 class="fw-bold mb-4" style="color: #FF6B35;">${articles[key].title}</h2>
            <div class="article-body-text">
                ${articles[key].content}
            </div>
            <div class="mt-5 pt-4 border-top">
                <p class="text-muted mb-0">Was this article helpful?</p>
                <div class="mt-2">
                    <button class="btn btn-outline-success btn-sm me-2"><i class="fa-regular fa-thumbs-up"></i> Yes</button>
                    <button class="btn btn-outline-danger btn-sm"><i class="fa-regular fa-thumbs-down"></i> No</button>
                </div>
            </div>
        `;
        
        // 3. Show the display area
        display.classList.remove('d-none');
        
        // 4. Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Function to go back to the main help categories
function hideArticle() {
    const categoriesGrid = document.querySelector('.container.my-5 .row.g-4');
    const display = document.getElementById('articleDisplay');
    
    if(display) display.classList.add('d-none');
    if(categoriesGrid) categoriesGrid.classList.remove('d-none');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Search Filter Logic
document.getElementById('helpSearch').addEventListener('keyup', function() {
    let filter = this.value.toLowerCase();
    let cards = document.querySelectorAll('.help-card');
    
    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        // If the card matches the search, show it; otherwise, fade it out
        if (text.includes(filter)) {
            card.closest('.col-md-4').style.display = "block";
            card.style.opacity = "1";
        } else {
            card.style.opacity = "0.2";
            // Optional: card.closest('.col-md-4').style.display = "none";
        }
    });
});