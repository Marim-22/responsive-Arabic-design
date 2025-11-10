const buttons = document.querySelectorAll('.btn-add');
const cartCount = document.getElementById('cart-count');
const cartIcon = document.querySelector('.cart-icon');
const sideCart = document.getElementById('side-cart');
const cartItems = document.getElementById('cart-items');
const calcBtn = document.getElementById('calcTotal');
const total = document.getElementById('total');
 const closeCartBtn = document.getElementById('close-cart');

let products = [];

// عند الضغط على "أضف إلى السلة"
buttons.forEach(button => {
  button.addEventListener('click', function () {
    const card = this.closest('.shop-card');
    const name = card.querySelector('.title').textContent;
    const priceText = card.querySelector('.price').textContent;
    const price = Number(priceText.replace(/[^\d]/g, "")); // استخراج الرقم فقط

    products.push({ name, price });
    cartCount.textContent = products.length; // تحديث العدد

    // عرض المنتج داخل السلة الجانبية
    const item = document.createElement('div');
    item.classList.add('border-bottom', 'py-2');
    item.innerHTML = `<strong>${name}</strong> - ${price} جنيه`;
    cartItems.appendChild(item);
  });
});

// فتح السلة عند الضغط على الأيقونة
cartIcon.addEventListener('click', () => {
  sideCart.style.display = sideCart.style.display === 'none' ? 'block' : 'none';

  
});
  closeCartBtn.addEventListener('click', () => {
    sideCart.style.display = 'none';
  });

// حساب الإجمالي
calcBtn.addEventListener('click', () => {
  const sum = products.reduce((acc, p) => acc + p.price, 0);
  total.textContent = `الإجمالي: ${sum} جنيه`;
});


/* --- */

const sendBtn = document.querySelector("#contactModal .btn-success");
  
  sendBtn.addEventListener("click", function() {
    const modal = bootstrap.Modal.getInstance(contactModal); // نجيب instance المودال
    modal.hide();
    
  });


  /* الوضع الليلي  */
