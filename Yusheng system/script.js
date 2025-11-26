// script.js
document.addEventListener("DOMContentLoaded", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // 更新購物車數量
  const updateCartCount = () => {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("#cart-count").forEach(el => el.textContent = count);
  };

  updateCartCount();

  // 加入購物車按鈕
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = parseInt(btn.dataset.price);
      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({name, price, qty:1});
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert(`${name} 已加入購物車`);
    });
  });

  // 購物車頁渲染
  const cartTable = document.getElementById("cart-table");
  if (cartTable) {
    const renderCart = () => {
      cartTable.innerHTML = "";
      let total = 0;
      cart.forEach((item, idx) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${item.name}</td>
          <td>$${item.price}</td>
          <td>${item.qty}</td>
          <td>$${subtotal}</td>
          <td><button class="btn btn-danger btn-sm remove-item" data-index="${idx}">刪除</button></td>
        `;
        cartTable.appendChild(tr);
      });
      document.getElementById("total").textContent = `總金額：$${total}`;
      document.querySelectorAll(".remove-item").forEach(btn => {
        btn.addEventListener("click", () => {
          cart.splice(btn.dataset.index,1);
          localStorage.setItem("cart", JSON.stringify(cart));
          renderCart();
          updateCartCount();
        });
      });
    };
    renderCart();

    // 送出訂單
    document.getElementById("order-form").addEventListener("submit", e => {
      e.preventDefault();
      alert("訂單已送出，感謝購買！");
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
      e.target.reset();
    });
  }
});
