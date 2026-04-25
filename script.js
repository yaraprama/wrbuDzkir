const menuData = [
  {
    name: "Ayam Spesial",
    price: 25000,
    category: "makanan",
    img: "img/ayamspesial.jpg"
  },
  {
    name: "Ikan Spesial",
    price: 35000,
    category: "makanan",
    img: "img/ikanspesial.jpg"
  },
  {
    name: "Nasi Kuning Wow",
    price: 20000,
    category: "makanan",
    img: "img/nasikuning.jpg"
  },
  {
    name: "Es Teh Manis",
    price: 5000,
    category: "minuman",
    img: "img/esteh.jpg"
  }
];

let currentFilter = 'all';

// Fungsi format Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function renderMenu() {
  const list = document.getElementById('menuList');
  const search = document.getElementById('search').value.toLowerCase();

  list.innerHTML = '';

  const filteredData = menuData.filter(item => {
    const matchFilter = currentFilter === 'all' || item.category === currentFilter;
    const matchSearch = item.name.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  filteredData.forEach(item => {
    list.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm" onclick="openModal('${item.name}', ${item.price}, '${item.img}')">
          <img src="${item.img}" class="card-img-top" alt="${item.name}">
          <div class="card-body text-center">
            <h5 class="card-title fw-bold">${item.name}</h5>
            <p class="card-text text-danger fw-bold">${formatRupiah(item.price)}</p>
          </div>
        </div>
      </div>
    `;
  });
}

function filterMenu(cat) {
  currentFilter = cat;
  renderMenu();
}

// Event listener untuk search
document.getElementById('search').addEventListener('input', renderMenu);

/* MODAL LOGIC */
const modal = document.getElementById('modal');

function openModal(name, price, img) {
  document.getElementById('modalImg').src = img;
  document.getElementById('modalTitle').innerText = name;
  document.getElementById('modalPrice').innerText = formatRupiah(price);

  const phone = "628123456789"; // Ganti dengan nomor WhatsApp pemilik
  const text = encodeURIComponent(`Halo Bu Dzakir, saya mau pesan ${name} seharga ${formatRupiah(price)}`);
  document.getElementById('orderBtn').href = `https://wa.me/${phone}?text=${text}`;

  modal.style.display = 'flex';
}

document.getElementById('close').onclick = () => {
  modal.style.display = 'none';
};

// Tutup modal jika klik di luar box
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = 'none';
};

// Jalankan saat pertama kali dibuka
renderMenu();