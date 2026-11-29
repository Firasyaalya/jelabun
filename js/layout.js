document.addEventListener("DOMContentLoaded", function () {
    const sidebarContainer = document.getElementById("sidebar-container");
    if (sidebarContainer) {
        fetch("components/menu.html")
            .then(response => response.text())
            .then(data => {
                sidebarContainer.innerHTML = data;
            })
            .catch(err => console.error("Error:", err));
    }
});