 document.addEventListener("DOMContentLoaded", () => {
  const allItems = document.querySelectorAll(".menu-item, .submenu-item");

  allItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation(); 

      const submenu = item.querySelector(".submenu");
      if (submenu) {
        submenu.classList.toggle("show");
      }
    });
  });
});
