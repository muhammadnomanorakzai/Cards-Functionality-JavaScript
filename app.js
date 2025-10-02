document.addEventListener("DOMContentLoaded", function () {
  // Add to cart functionality
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  const countValues = document.querySelectorAll(".count-value");
  const minusButtons = document.querySelectorAll(".count-btn:nth-child(1)");
  const plusButtons = document.querySelectorAll(".count-btn:nth-child(3)");

  addToCartButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      const count = parseInt(countValues[index].textContent);
      const product = this.closest(".product-card");
      const title = product.querySelector(".product-title").textContent;

      // Animation effect
      button.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
      button.style.background = "#4ade80";

      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
        button.style.background = "#4a6cf7";
      }, 2000);

      alert(`Added ${count} ${title} to your cart!`);
    });
  });

  // Quantity controls
  minusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      let count = parseInt(countValues[index].textContent);
      if (count > 1) {
        count--;
        countValues[index].textContent = count;
      }
    });
  });

  plusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      let count = parseInt(countValues[index].textContent);
      count++;
      countValues[index].textContent = count;
    });
  });

  // Favorite icon toggle
  const heartIcons = document.querySelectorAll(".fa-heart");
  heartIcons.forEach((icon) => {
    icon.addEventListener("click", function () {
      this.classList.toggle("fas");
      this.classList.toggle("far");
      this.style.color = this.classList.contains("fas") ? "#ff4757" : "";
    });
  });
});
