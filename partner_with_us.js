let currentPartnerStep = 1;

const btnNext = document.getElementById('btnNext');
const btnBack = document.getElementById('btnBack');
const pBar = document.getElementById('pBar');

// Logic to move forward
btnNext.addEventListener('click', () => {
    if (currentPartnerStep < 3) {
        document.getElementById(`pStep${currentPartnerStep}`).classList.add('d-none');
        currentPartnerStep++;
        document.getElementById(`pStep${currentPartnerStep}`).classList.remove('d-none');
        updatePartnerUI();
    } else {
        // Final Submit
        alert("Success! Your restaurant application has been submitted to HungryBite.");
        location.reload();
    }
});

// Logic to move backward
btnBack.addEventListener('click', () => {
    if (currentPartnerStep > 1) {
        document.getElementById(`pStep${currentPartnerStep}`).classList.add('d-none');
        currentPartnerStep--;
        document.getElementById(`pStep${currentPartnerStep}`).classList.remove('d-none');
        updatePartnerUI();
    }
});

function updatePartnerUI() {
    // Update progress bar percentage
    pBar.style.width = (currentPartnerStep / 3) * 100 + "%";
    
    // Toggle Back button visibility
    if (currentPartnerStep > 1) {
        btnBack.classList.remove('d-none');
    } else {
        btnBack.classList.add('d-none');
    }

    // Change button text on last step
    if (currentPartnerStep === 3) {
        btnNext.innerText = "Submit Application";
    } else {
        btnNext.innerText = "Continue";
    }
}