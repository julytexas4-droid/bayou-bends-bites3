// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hotspot map buttons
document.querySelectorAll('.hotspot').forEach(button => {
    button.addEventListener('click', () => {
        alert(`You selected: ${button.dataset.spot}`);
    });
});

// Catch report form validation
document.getElementById('catch-form').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thank you for submitting your catch report!');
    this.reset();
});
function showSpot(spot) {
    const box = document.getElementById("spot-info");

    if (spot === "sabine") {
        box.innerHTML = `
            <h3>Sabine Lake</h3>
            <p><strong>Best Species:</strong> Trout, Redfish, Flounder</p>
            <p><strong>Best Seasons:</strong> Fall peak for redfish & flounder</p>
            <p><strong>Access:</strong> Blue Buck Point, Sabine Pass Ramp, Causeway Shoreline</p>
        `;
    }

    if (spot === "neches") {
        box.innerHTML = `
            <h3>Neches River</h3>
            <p><strong>Best Species:</strong> Catfish, Bass, Drum, Seasonal Redfish</p>
            <p><strong>Best Seasons:</strong> Spring catfish & bass</p>
            <p><strong>Access:</strong> Collier’s Ferry Park, Port of Beaumont public areas</p>
        `;
    }

    if (spot === "village") {
        box.innerHTML = `
            <h3>Village Creek</h3>
            <p><strong>Best Species:</strong> Spotted Bass, Perch, Sunfish</p>
            <p><strong>Best Seasons:</strong> Spring–Summer</p>
            <p><strong>Access:</strong> Village Creek State Park, Baby Galvez Bridge</p>
        `;
    }
}
