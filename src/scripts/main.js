// This script loads the navbar into the #navbar div on every page.
document.addEventListener("DOMContentLoaded", function() {
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        });

    // Optionally, you can add dynamic content to the main page here
    // For example, display a welcome message or announcements
    const main = document.querySelector('main');
    if (main) {
        // This will only add content if main is empty
        if (main.innerHTML.trim() === "") {
            main.innerHTML = `
                <h1>Welcome to Pondicherry Cricket Association (PCA)</h1>
                <p>Your pub for cricket tournaments, teams, news, and more!</p>
                <div style="width:100%;height:250px;background:#e0e0e0;display:flex;align-items:center;justify-content:center;">
                    <span>Dummy Banner Image</span>
                </div>
            `;
        }
    }
});