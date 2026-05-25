/* ========================
   BLOSSOM — APP.JS
======================== */

// ─────────────────────────────
// DATA: สินค้าทั้งหมด
// ─────────────────────────────
const PRODUCTS = [
  {
    id: 1, emoji: '👗', name: 'Pastel Dream Dress',
    brand: 'SV-SHOP Studio', category: 'ชุดเดรส', price: 1290, origPrice: 1890,
    tag: 'sale', collection: 'SV-SHOP Summer  2025',
    desc: 'ชุดเดรสลินินผสมฝ้ายธรรมชาติ ทรงเอออกแบบเพื่อดีไซน์ที่สวยงามและสวมใส่สบาย เหมาะทุกโอกาส ตั้งแต่ออกงานไปจนถึงพักผ่อนสบายๆ',
    sizes: ['XS','S','M','L','XL'], sizesOut: [],
    colors: ['#fbb6cf','#f687b3','#fde2ec','#c4b5fd'],
    tags: ['ลินิน', 'ทรงเอ', 'Summer'],
    rating: 4.9, reviews: 128
  },
  {
    id: 2, emoji: '👕', name: 'Soft Cotton Tee',
    brand: 'SV-SHOP Basic', category: 'เสื้อ', price: 490, origPrice: null,
    tag: 'new', collection: null,
    desc: 'เสื้อยืดคอกลมผ้าคอตตอน 100% ทอพิเศษให้นุ่มมือ ระบายอากาศดีเยี่ยม ไม่ยืด ไม่หดหลังซัก มีให้เลือกหลายสีสัน',
    sizes: ['XS','S','M','L','XL','XXL'], sizesOut: ['XXL'],
    colors: ['#ffffff','#fbb6cf','#fed7aa','#bbf7d0'],
    tags: ['Cotton', 'Basic', 'Everyday'],
    rating: 4.7, reviews: 84
  },
  {
    id: 3, emoji: '🧥', name: 'Rose Knit Cardigan',
    brand: 'SV-SHOP Knitwear', category: 'เสื้อกันหนาว', price: 1590, origPrice: 2190,
    tag: 'sale', collection: 'Fall Collection',
    desc: 'เสื้อคาร์ดิแกนถักนิตติ้งเนื้อนุ่มพิเศษ ทรงโอเวอร์ไซส์ใส่สบาย เหมาะสำหรับอากาศเย็น สไตล์มินิมัลสุดชิค',
    sizes: ['S','M','L','XL'], sizesOut: ['S'],
    colors: ['#fbb6cf','#e9d5ff','#fde68a','#f9a8d4'],
    tags: ['Knit', 'Oversize', 'Cozy'],
    rating: 4.8, reviews: 63
  },
  {
    id: 4, emoji: '👖', name: 'Wide Leg Trousers',
    brand: 'SV-SHOP Studio', category: 'กางเกง', price: 890, origPrice: null,
    tag: 'new', collection: 'Summer Bloom 2025',
    desc: 'กางเกงขายาวทรงกว้างตัดด้วยผ้าโพลีเอสเตอร์เนื้อดี ทรงสวย ไม่ยับ น้ำหนักเบา เหมาะสำหรับการใส่ในที่ทำงานหรือออกไปข้างนอก',
    sizes: ['XS','S','M','L','XL'], sizesOut: [],
    colors: ['#e5e7eb','#fbb6cf','#000000','#dbeafe'],
    tags: ['Wide Leg', 'Office', 'Minimal'],
    rating: 4.6, reviews: 47
  },
  {
    id: 5, emoji: '👜', name: 'Petal Mini Bag',
    brand: 'SV-SHOP Accessories', category: 'กระเป๋า', price: 1190, origPrice: 1590,
    tag: 'sale', collection: null,
    desc: 'กระเป๋าถือขนาดมินิ หนัง PU คุณภาพสูง สายสะพายยาวปรับได้ มีช่องซิปภายใน 2 ช่อง จุของได้เยอะ น้ำหนักเบา',
    sizes: ['One Size'], sizesOut: [],
    colors: ['#fbb6cf','#c4b5fd','#fde68a','#ffffff'],
    tags: ['Mini Bag', 'Crossbody', 'PU Leather'],
    rating: 4.9, reviews: 95
  },
  {
    id: 6, emoji: '👟', name: 'Cloud Comfort Sneakers',
    brand: 'SV-SHOP Footwear', category: 'รองเท้า', price: 1890, origPrice: null,
    tag: null, collection: 'Summer Bloom 2025',
    desc: 'รองเท้าผ้าใบโฟมยางพิเศษพื้นรองรับแรงกระแทกได้ดี ซักน้ำได้ ใส่สบายตลอดวัน น้ำหนักเบามาก',
    sizes: ['36','37','38','39','40','41','42'], sizesOut: ['41','42'],
    colors: ['#ffffff','#fbb6cf','#e0e7ff','#d1fae5'],
    tags: ['Sneakers', 'Comfort', 'Washable'],
    rating: 4.7, reviews: 112
  },
  {
    id: 7, emoji: '🩱', name: 'Floral Wrap Top',
    brand: 'SV-SHOP Studio', category: 'เสื้อ', price: 690, origPrice: 990,
    tag: 'sale', collection: 'Summer Bloom 2025',
    desc: 'เสื้อท็อปผ้าซาตินทรงแรปพิมพ์ลายดอกไม้สีพาสเทล นุ่ม เงา ดูดีมาก เหมาะออกไปช้อปปิ้งหรือดินเนอร์',
    sizes: ['XS','S','M','L'], sizesOut: [],
    colors: ['#fbb6cf','#c4b5fd','#fed7aa'],
    tags: ['Floral', 'Satin', 'Wrap'],
    rating: 4.8, reviews: 72
  },
  {
    id: 8, emoji: '🩴', name: 'Blossom Mule Heels',
    brand: 'SV-SHOP Footwear', category: 'รองเท้า', price: 1490, origPrice: null,
    tag: 'new', collection: null,
    desc: 'รองเท้าส้นสูงรูปแบบมิวล์ ส้นบล็อคสูง 5 ซม. เดินสบาย แถมมีสายรัดข้อเท้า ดีไซน์ทันสมัยแบบมินิมัล',
    sizes: ['36','37','38','39','40'], sizesOut: ['36'],
    colors: ['#fbb6cf','#e5e7eb','#000000'],
    tags: ['Heels', 'Block Heel', 'Mule'],
    rating: 4.5, reviews: 38
  },
  {
    id: 9, emoji: '🧣', name: 'Dreamy Satin Skirt',
    brand: 'SV-SHOP Studio', category: 'กางเกง', price: 890, origPrice: 1290,
    tag: 'sale', collection: 'Summer Bloom 2025',
    desc: 'กระโปรงซาตินทรงยาวกลางขา ผ้าเงาลื่น เบาบาง เคลื่อนไหวสวยงาม ติดกระดุมด้านหน้า ซิปข้างซ่อน',
    sizes: ['XS','S','M','L','XL'], sizesOut: [],
    colors: ['#fbb6cf','#c4b5fd','#fde68a','#bfdbfe'],
    tags: ['Satin', 'Midi', 'Summer'],
    rating: 4.9, reviews: 85
  },
  {
    id: 10, emoji: '👔', name: 'Linen Button Shirt',
    brand: 'SV-SHOP Basic', category: 'เสื้อ', price: 790, origPrice: null,
    tag: null, collection: null,
    desc: 'เสื้อเชิ้ตลินินทรงหลวม ปกแหลม กระดุมคอนทราสสีขาว ระบายอากาศดี เนื้อผ้าเบาสบาย เหมาะสำหรับอากาศร้อน',
    sizes: ['XS','S','M','L','XL','XXL'], sizesOut: [],
    colors: ['#ffffff','#fbb6cf','#dbeafe','#d1fae5'],
    tags: ['Linen', 'Shirt', 'Casual'],
    rating: 4.6, reviews: 59
  },
  {
    id: 11, emoji: '🎒', name: 'Cherry Tote Bag',
    brand: 'SV-SHOP Accessories', category: 'กระเป๋า', price: 890, origPrice: null,
    tag: 'new', collection: null,
    desc: 'กระเป๋าโท้ตผ้าแคนวาสหนา ใบใหญ่จุของได้เยอะ มีกระเป๋าซิปด้านใน 2 ช่อง รับน้ำหนักได้ดีมาก',
    sizes: ['One Size'], sizesOut: [],
    colors: ['#fbb6cf','#fde68a','#f9a8d4','#ffffff'],
    tags: ['Canvas', 'Tote', 'Big Bag'],
    rating: 4.8, reviews: 91
  },
  {
    id: 12, emoji: '🧤', name: 'Bloom Denim Jacket',
    brand: 'SV-SHOP Outerwear', category: 'เสื้อกันหนาว', price: 1990, origPrice: 2490,
    tag: 'sale', collection: 'Fall Collection',
    desc: 'แจ็คเก็ตยีนส์ฟอกสีพิเศษ ทรงโอเวอร์ไซส์ มีกระเป๋าหน้า 2 ช่อง และกระเป๋าหน้าอก 1 ช่อง ซับในบุนวมเบา',
    sizes: ['S','M','L','XL'], sizesOut: [],
    colors: ['#bfdbfe','#e5e7eb','#1d4ed8'],
    tags: ['Denim', 'Jacket', 'Oversize'],
    rating: 4.7, reviews: 76
  }
];

// ─────────────────────────────
// DATA: ข่าวสาร
// ─────────────────────────────
const NEWS = [
  {
    id: 1, icon: '🌸', type: 'new', typeLabel: 'คอลเลคชั่นใหม่',
    title: 'Summer Bloom 2025 มาแล้ว! ต้อนรับหน้าร้อนด้วยสีสันสดใส',
    preview: 'คอลเลคชั่นใหม่ล่าสุดจาก SV-SHOP Studio พร้อมชุดเดรส เสื้อ กระโปรง ในโทนสีพาสเทล...',
    date: '25 พฤษภาคม 2568',
    body: `<p>เราตื่นเต้นมากที่จะแนะนำ <strong>Summer Bloom 2025</strong> คอลเลคชั่นใหม่ล่าสุดของ BLOSSOM ที่ออกแบบมาเพื่อคุณในหน้าร้อนนี้โดยเฉพาะ</p>
<p>ไฮไลต์ของคอลเลคชั่นนี้ได้แก่:</p>
<div class="news-modal-highlight">🌸 Pastel Dream Dress — ชุดเดรสลินินทรงเอ สีพาสเทล ราคาพิเศษ 1,290 บาท</div>
<p>นอกจากนี้ยังมี Wide Leg Trousers, Floral Wrap Top และอีกมากมาย ทั้งหมดออกแบบภายใต้แนวคิด "ใส่สบาย ดูดี ทุกวัน"</p>
<p>สินค้าทุกชิ้นในคอลเลคชั่นนี้มีให้เลือกหลายสีสัน และผ่านการทดสอบคุณภาพมาตรฐานของเราอย่างเข้มงวด</p>`,
  },
  {
    id: 2, icon: '🔥', type: 'sale', typeLabel: 'โปรโมชั่น',
    title: 'Flash Sale สุดปัง! ลดสูงสุด 50% เฉพาะสุดสัปดาห์นี้',
    preview: 'รีบจัดเลย! สินค้าคัดสรรกว่า 50 รายการ ลดราคาสูงสุด 50% วันศุกร์-อาทิตย์นี้เท่านั้น...',
    date: '24 พฤษภาคม 2568',
    body: `<p>🚨 <strong>FLASH SALE</strong> มาแล้ว! ช่วงเวลาแห่งการรอคอยได้มาถึงแล้ว</p>
<div class="news-modal-highlight">💸 ลดสูงสุด 50% เฉพาะวันศุกร์ – อาทิตย์ นี้เท่านั้น!</div>
<p>สินค้าที่ร่วมรายการได้แก่ เสื้อผ้า กระเป๋า รองเท้า และเสื้อกันหนาวที่คัดสรรมาโดยเฉพาะ รวมกว่า 50 รายการ</p>
<p>เงื่อนไข: ซื้อครบ 1,500 บาท รับโค้ดส่วนลดเพิ่มอีก 100 บาท สำหรับการซื้อครั้งถัดไป ไม่มีขั้นต่ำ</p>
<p>⏰ อย่าพลาด! สต็อกมีจำนวนจำกัด</p>`,
  },
  {
    id: 3, icon: '🎁', type: 'event', typeLabel: 'กิจกรรม',
    title: 'Birthday Month Special — สมาชิกเกิดเดือนพฤษภาคมรับสิทธิพิเศษ',
    preview: 'สมาชิก SV-SHOP ที่เกิดเดือนพฤษภาคม รับส่วนลดพิเศษ 15% และของขวัญสุดน่ารัก...',
    date: '20 พฤษภาคม 2568',
    body: `<p>🎂 เนื่องในโอกาสครบรอบเดือนเกิดของสมาชิกทุกท่านในเดือนพฤษภาคมนี้ SV-SHOP ขอมอบสิทธิพิเศษให้คุณ!</p>
<div class="news-modal-highlight">🎁 สมาชิกที่เกิดเดือนพฤษภาคม รับส่วนลด 15% + ของขวัญพิเศษ</div>
<p>วิธีรับสิทธิ์: แสดงบัตรประชาชนหรือพาสปอร์ตที่มีวันเกิดในเดือนพฤษภาคม พร้อมบัตรสมาชิก SV-SHOP ที่หน้าร้านหรือระบุในแอปเมื่อสั่งซื้อออนไลน์</p>
<p>สิทธิ์ใช้ได้ถึงวันที่ 31 พฤษภาคม 2568 เท่านั้น ไม่สามารถใช้ร่วมกับโปรโมชั่นอื่นได้</p>`,
  },
  {
    id: 4, icon: '🚚', type: 'info', typeLabel: 'แจ้งเตือน',
    title: 'อัปเดตระบบขนส่ง — ขยายเวลาจัดส่งในบางพื้นที่',
    preview: 'เนื่องจากปริมาณพัสดุสูงในช่วงโปรโมชั่น ขอแจ้งการปรับเวลาจัดส่งในบางจังหวัด...',
    date: '18 พฤษภาคม 2568',
    body: `<p>เรียน ลูกค้า SV-SHOP ที่รักทุกท่าน</p>
<p>เนื่องจากปริมาณออเดอร์ที่เพิ่มสูงขึ้นในช่วงโปรโมชั่น ทำให้ระบบขนส่งบางพื้นที่อาจมีความล่าช้า</p>
<div class="news-modal-highlight">📦 กรุงเทพฯ และปริมณฑล: 1-2 วันทำการ | ต่างจังหวัด: 3-5 วันทำการ</div>
<p>ทีมงานกำลังเร่งดำเนินการเพื่อให้สินค้าถึงมือคุณโดยเร็วที่สุด หากมีคำถามสอบถามได้ที่ LINE: Golf24k ตลอด 24 ชั่วโมง</p>
<p>ขออภัยในความไม่สะดวกค่ะ 🙏</p>`,
  },
  {
    id: 5, icon: '👑', type: 'new', typeLabel: 'สมาชิก VIP',
    title: 'เปิดตัวโปรแกรม SV-SHOP VIP — รับสิทธิประโยชน์สุดพิเศษ',
    preview: 'สมัครสมาชิก VIP ฟรี รับ Point 2 เท่า ส่วนลดพิเศษ และสิทธิ์เข้าถึง New Arrivals ก่อนใคร...',
    date: '15 พฤษภาคม 2568',
    body: `<p>เราภูมิใจเปิดตัว <strong>SV-SHOP VIP Program</strong> โปรแกรมสมาชิกพิเศษสำหรับลูกค้าที่รัก!</p>
<div class="news-modal-highlight">⭐ สมาชิก VIP รับสิทธิ์ 5 อย่าง: Point 2x · ส่วนลด 10% ทุกออเดอร์ · Early Access · ของขวัญวันเกิด · บริการ Priority Shipping</div>
<p>วิธีสมัคร: เพียงแจ้งเจ้าหน้าที่ที่หน้าร้าน หรือคลิก "สมัครสมาชิก" ในแอป SV-SHOP ได้เลยทันที ฟรี! ไม่มีค่าใช้จ่าย</p>
<p>เริ่มรับสิทธิ์ได้ทันทีหลังจากทำการซื้อแรก ยิ่งซื้อ ยิ่งได้ Point มากขึ้น</p>`,
  },
];

// ─────────────────────────────
// STATE
// ─────────────────────────────
let currentPage     = 'home';
let slideIndex      = 0;
let slideTimer      = null;
let cart            = [];
let selectedSize    = null;
let selectedColor   = null;
let qty             = 1;
let currentProduct  = null;
let currentFilter   = 'ທັງໝົດ';
let currentSort     = 'default';
let wishlist        = new Set();

// ─────────────────────────────
// PAGE NAVIGATION
// ─────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${name}`).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById(`nav-${name}`);
  if (nb) nb.classList.add('active');

  currentPage = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (name === 'shop')  initShopPage();
  if (name === 'news')  renderNews();
  if (name === 'home')  renderHomeFeatured();
}

// ─────────────────────────────
// RENDER HOME FEATURED
// ─────────────────────────────
function renderHomeFeatured() {
  const container = document.getElementById('homeFeatured');
  const featured  = PRODUCTS.filter(p => p.tag === 'new' || p.tag === 'sale').slice(0, 4);
  container.innerHTML = featured.map(p => productCardHTML(p)).join('');
}

// ─────────────────────────────
// PRODUCT CARD HTML
// ─────────────────────────────
function productCardHTML(p) {
  const discount = p.origPrice
    ? Math.round((1 - p.price / p.origPrice) * 100)
    : null;
  const tagHTML = p.tag === 'sale' ? `<div class="product-tag tag-sale">SALE −${discount}%</div>`
    : p.tag === 'new' ? `<div class="product-tag tag-new">NEW</div>` : '';
  const heartFill = wishlist.has(p.id) ? '❤️' : '🤍';

  return `
  <div class="product-card" onclick="openProductModal(${p.id})" id="pcard-${p.id}">
    <div class="product-img">
      <div class="product-img-emoji">${p.emoji}</div>
      ${tagHTML}
      <button class="product-wishlist" onclick="toggleWishlist(event,${p.id})" id="wish-${p.id}">${heartFill}</button>
    </div>
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price-row">
        <span class="product-price">฿${p.price.toLocaleString()}</span>
        ${p.origPrice ? `<span class="product-price-orig">฿${p.origPrice.toLocaleString()}</span>` : ''}
      </div>
      <button class="product-add-btn" onclick="quickAddToCart(event,${p.id})">+ ຈັດໃສ່ກະຕ່່າເເລ້ວ</button>
    </div>
  </div>`;
}

// ─────────────────────────────
// WISHLIST TOGGLE
// ─────────────────────────────
function toggleWishlist(e, id) {
  e.stopPropagation();
  if (wishlist.has(id)) {
    wishlist.delete(id);
    document.getElementById(`wish-${id}`).textContent = '🤍';
    showToast('ລົບອອກຈາກ Wishlist ເເລ້ວ');
  } else {
    wishlist.add(id);
    document.getElementById(`wish-${id}`).textContent = '❤️';
    showToast('💖 ເພີ່ມໃນ Wishlist ເເລ້ວ');
  }
}

// ─────────────────────────────
// RENDER SHOP GRID
// ─────────────────────────────
function renderShopGrid() {
  let list = [...PRODUCTS];

  // Filter
  if (currentFilter === 'ลดราคา') {
    list = list.filter(p => p.tag === 'sale');
  } else if (currentFilter !== 'ทั้งหมด') {
    list = list.filter(p => p.category === currentFilter);
  }

  // Sort
  if (currentSort === 'price-asc')  list.sort((a,b) => a.price - b.price);
  if (currentSort === 'price-desc') list.sort((a,b) => b.price - a.price);
  if (currentSort === 'name')       list.sort((a,b) => a.name.localeCompare(b.name));

  const grid = document.getElementById('shopGrid');
  const noResult = document.getElementById('noResult');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResult.style.display = 'block';
  } else {
    noResult.style.display = 'none';
    grid.innerHTML = list.map(p => productCardHTML(p)).join('');
    // Stagger animation
    grid.querySelectorAll('.product-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = `opacity 0.35s ease ${i * 0.06}s, transform 0.35s ease ${i * 0.06}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }));
    });
  }
}

function filterCategory(cat, btn) {
  currentFilter = cat;
  if (btn) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
  }
  if (currentPage !== 'shop') showPage('shop');
  else renderShopGrid();
}

function filterSale() {
  currentFilter = 'ลดราคา';
  if (currentPage !== 'shop') {
    showPage('shop');
  } else {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    const saleChip = document.querySelector('.chip-sale');
    if (saleChip) saleChip.classList.add('active');
    renderShopGrid();
  }
}

function sortProducts(val) {
  currentSort = val;
  renderShopGrid();
}

function initShopPage() {
  initSlider();
  renderShopGrid();
}

// ─────────────────────────────
// PROMO SLIDER
// ─────────────────────────────
function initSlider() {
  const dots = document.getElementById('slideDots');
  if (!dots || dots.children.length > 0) return;
  [0,1,2].forEach(i => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goSlide(i);
    dots.appendChild(d);
  });
  startSlideAuto();
}

function goSlide(i) {
  slideIndex = i;
  document.getElementById('promoSlides').style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.dot').forEach((d,j) => d.classList.toggle('active', j === i));
}

function slideMove(dir) {
  const total = 3;
  goSlide((slideIndex + dir + total) % total);
}

function startSlideAuto() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => slideMove(1), 4000);
}

// ─────────────────────────────
// SEARCH
// ─────────────────────────────
function handleSearch(val) {
  const clear   = document.getElementById('searchClear');
  const dropdown = document.getElementById('searchDropdown');
  clear.classList.toggle('show', val.length > 0);

  if (val.trim().length === 0) {
    dropdown.classList.remove('open');
    return;
  }
  const q     = val.toLowerCase();
  const found = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
  if (found.length === 0) {
    dropdown.innerHTML = `<div style="padding:20px;text-align:center;color:#9e9e9e;font-size:0.88rem">ไม่พบสินค้า "${val}"</div>`;
  } else {
    dropdown.innerHTML = found.slice(0, 6).map(p => `
      <div class="search-item" onclick="openProductFromSearch(${p.id})">
        <div class="search-item-icon">${p.emoji}</div>
        <div>
          <div class="search-item-name">${p.name}</div>
          <div class="search-item-price">฿${p.price.toLocaleString()} · ${p.category}</div>
        </div>
      </div>`).join('');
  }
  dropdown.classList.add('open');
}

function openProductFromSearch(id) {
  clearSearch();
  showPage('shop');
  setTimeout(() => openProductModal(id), 200);
}

function clearSearch() {
  document.getElementById('searchInput').value  = '';
  document.getElementById('searchClear').classList.remove('show');
  document.getElementById('searchDropdown').classList.remove('open');
}

// Close search on outside click
document.addEventListener('click', e => {
  const sb = document.querySelector('.header-search');
  if (!sb.contains(e.target)) {
    document.getElementById('searchDropdown').classList.remove('open');
  }
});

// ─────────────────────────────
// PRODUCT MODAL
// ─────────────────────────────
function openProductModal(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  if (!currentProduct) return;
  selectedSize  = null;
  selectedColor = null;
  qty = 1;

  const p = currentProduct;
  const discount = p.origPrice ? Math.round((1 - p.price / p.origPrice) * 100) : null;

  // Main image
  document.getElementById('modalImgMain').innerHTML = `<span style="font-size:7rem;transition:all 0.3s">${p.emoji}</span>`;

  // Thumbs (mock variants)
  const thumbEmojis = [p.emoji, '🏷️', '✨', '📦'];
  document.getElementById('modalThumbs').innerHTML = thumbEmojis.map((em, i) =>
    `<div class="thumb ${i===0?'active':''}" onclick="changeThumb(this,'${em}')">${em}</div>`
  ).join('');

  // Info
  document.getElementById('modalInfo').innerHTML = `
    <div class="modal-brand">${p.brand}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-price-row">
      <span class="modal-price">฿${p.price.toLocaleString()}</span>
      ${p.origPrice ? `<span class="modal-price-orig">฿${p.origPrice.toLocaleString()}</span>` : ''}
      ${discount ? `<span class="modal-discount">−${discount}%</span>` : ''}
    </div>

    <div class="modal-section-label">รายละเอียดสินค้า</div>
    <div class="modal-desc">${p.desc}</div>
    <hr class="modal-divider"/>

    <div class="modal-section-label">สี</div>
    <div class="color-swatches" id="colorSwatches">
      ${p.colors.map((c,i) => `
        <div class="swatch ${i===0?'selected':''}"
             style="background:${c};box-shadow:0 2px 6px rgba(0,0,0,0.15)"
             onclick="selectColor(this,'${c}')"
             title="${c}"></div>`).join('')}
    </div>

    <div class="modal-section-label">ไซส์</div>
    <div class="size-grid" id="sizeGrid">
      ${p.sizes.map(s => {
        const out = p.sizesOut.includes(s);
        return `<button class="size-btn ${out?'unavailable':''}" 
                  onclick="${out ? '' : `selectSize(this,'${s}')`}"
                  ${out ? 'disabled' : ''}>${s}${out ? '<br><small>ໝົດ</small>' : ''}</button>`;
      }).join('')}
    </div>

    <hr class="modal-divider"/>
    <div class="modal-section-label">จำนวน</div>
    <div class="qty-row">
      <button class="qty-btn" onclick="changeQty(-1)">−</button>
      <span class="qty-display" id="qtyDisplay">1</span>
      <button class="qty-btn" onclick="changeQty(1)">+</button>
    </div>

    <button class="modal-add-btn" onclick="addToCartFromModal()">
      ຈັດໃສ່ກະຕ່າ 🛒
    </button>

    <div class="modal-tags">
      ${p.tags.map(t => `<span class="tag-pill"># ${t}</span>`).join('')}
      <span class="tag-pill">⭐ ${p.rating} (${p.reviews} ລີວີວ)</span>
    </div>
  `;

  // Select first color by default
  selectedColor = p.colors[0];

  // Open modal
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function changeThumb(el, emoji) {
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const main = document.getElementById('modalImgMain');
  main.style.opacity = '0';
  main.style.transform = 'scale(0.92)';
  setTimeout(() => {
    main.innerHTML = `<span style="font-size:7rem">${emoji}</span>`;
    main.style.opacity = '1';
    main.style.transform = 'scale(1)';
  }, 180);
  main.style.transition = 'all 0.2s ease';
}

function selectSize(el, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  selectedSize = size;
}

function selectColor(el, color) {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  selectedColor = color;
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(10, qty + delta));
  document.getElementById('qtyDisplay').textContent = qty;
}

function closeProductModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeProductModal();
}

// ─────────────────────────────
// CART
// ─────────────────────────────
function addToCartFromModal() {
  if (!currentProduct) return;
  const p = currentProduct;
  if (p.sizes.length > 1 && !selectedSize) {
    showToast('⚠️ ກະລຸນາເລືອກຂະຫນາດກອ່ນ');
    document.getElementById('sizeGrid').style.outline = '2px solid #f687b3';
    document.getElementById('sizeGrid').style.borderRadius = '12px';
    setTimeout(() => { document.getElementById('sizeGrid').style.outline = ''; }, 1500);
    return;
  }
  addToCart(p.id, selectedSize || p.sizes[0], qty);
  closeProductModal();
  showToast(`✅ ເພີ່ມ "${p.name}" ໃນກະຕ່າເເລ້ວ`);
  setTimeout(() => toggleCart(), 400);
}

function quickAddToCart(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find(x => x.id === id);
  const size = p.sizes.find(s => !p.sizesOut.includes(s)) || p.sizes[0];
  addToCart(id, size, 1);
  showToast(`✅ ເພີ່ມ "${p.name}" ເເລ້ວ`);
  // Bounce animation on cart
  const cartBtn = document.querySelector('.nav-cart');
  cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => { cartBtn.style.transform = ''; }, 200);
}

function addToCart(id, size, amount) {
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(c => c.id === id && c.size === size);
  if (existing) {
    existing.qty += amount;
  } else {
    cart.push({ ...p, size, qty: amount });
  }
  updateCartBadge();
  renderCartItems();
}

function removeFromCart(id, size) {
  cart = cart.filter(c => !(c.id === id && c.size === size));
  updateCartBadge();
  renderCartItems();
  showToast('ลบสินค้าออกจากตะกร้าแล้ว');
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div style="font-size:3rem">🛍️</div>
        <p>ยังไม่มีสินค้าในตะกร้า</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }
  container.innerHTML = cart.map(c => `
    <div class="cart-row">
      <div class="cart-row-img">${c.emoji}</div>
      <div class="cart-row-info">
        <div class="cart-row-name">${c.name}</div>
        <div class="cart-row-size">ไซส์: ${c.size} · จำนวน: ${c.qty}</div>
        <div class="cart-row-price">฿${(c.price * c.qty).toLocaleString()}</div>
      </div>
      <button class="cart-row-remove" onclick="removeFromCart(${c.id},'${c.size}')">🗑️</button>
    </div>`).join('');
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartTotal').textContent = `฿${total.toLocaleString()}`;
  footer.style.display = 'flex';
}

function toggleCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const isOpen  = drawer.classList.contains('open');
  drawer.classList.toggle('open', !isOpen);
  overlay.classList.toggle('open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

// ─────────────────────────────
// NEWS
// ─────────────────────────────
function renderNews() {
  const list = document.getElementById('newsList');
  list.innerHTML = NEWS.map(n => `
    <div class="news-card" onclick="openNewsModal(${n.id})">
      <div class="news-icon">${n.icon}</div>
      <div style="flex:1">
        <span class="news-type type-${n.type}">${n.typeLabel}</span>
        <div class="news-title">${n.title}</div>
        <div class="news-preview">${n.preview}</div>
        <div class="news-date">📅 ${n.date}</div>
      </div>
      <div class="news-arrow">›</div>
    </div>`).join('');
}

function openNewsModal(id) {
  const n = NEWS.find(x => x.id === id);
  if (!n) return;
  document.getElementById('newsModalContent').innerHTML = `
    <div class="news-modal-icon">${n.icon}</div>
    <span class="news-type type-${n.type}" style="margin-bottom:12px;display:inline-block">${n.typeLabel}</span>
    <h2>${n.title}</h2>
    <div class="news-modal-date">📅 ${n.date}</div>
    <div class="news-modal-body">${n.body}</div>`;
  document.getElementById('newsModalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeNewsModal(e) {
  if (!e || e.target === document.getElementById('newsModalOverlay') || !e.target) {
    document.getElementById('newsModalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ─────────────────────────────
// TOAST
// ─────────────────────────────
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ─────────────────────────────
// HEADER SCROLL EFFECT
// ─────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
});

// ─────────────────────────────
// KEYBOARD SHORTCUTS
// ─────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeProductModal();
    closeNewsModal();
    if (document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
  }
});

// ─────────────────────────────
// INIT
// ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderHomeFeatured();
});
