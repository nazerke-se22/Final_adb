async function loadProducts(){
  const res = await fetch('/products');
  const products = await res.json();

  const container = document.getElementById('products');
  container.innerHTML = '';

  products.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" />
        <h3>${p.name}</h3>
        <p>${p.category}</p>
        <p class="price">$${p.price}</p>
        <button onclick="addToCart('${p._id}')">Add to cart</button>
      </div>
    `;
  });
}

function addToCart(id){
  alert("Added to cart: " + id);
}
