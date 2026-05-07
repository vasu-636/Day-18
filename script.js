document.addEventListener("DOMContentLoaded", function() {
    var wrapper = document.getElementById("wrapper");
    var toggleButton = document.getElementById("menu-toggle");

    toggleButton.addEventListener("click", function(e) {
        e.preventDefault();
        wrapper.classList.toggle("toggled");
    });

    var sidebarLinks = document.querySelectorAll("#sidebar-wrapper .list-group-item");
    sidebarLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            if (window.innerWidth < 768) {
                wrapper.classList.remove("toggled");
            }
        });
    });

    window.addEventListener("resize", function() {
        if (window.innerWidth >= 768) {
            wrapper.classList.remove("toggled");
        }
    });
});
