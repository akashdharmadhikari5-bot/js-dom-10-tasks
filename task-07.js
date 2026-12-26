const container = document.getElementById("productContainer");
const products = [
  { name: "Keyboard", price: "₹799" },
  { name: "Mouse", price: "₹399" },
  { name: "Monitor", price: "₹8,999" }
];

container.innerHTML = products
  .map(
    (p) => `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text fw-bold">${p.price}</p>
          <button type="button" class="btn btn-dark btn-sm">Buy Now</button>
        </div>
      </div>
    </div>
  `
  )
  .join("");