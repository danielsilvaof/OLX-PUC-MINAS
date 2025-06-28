document.addEventListener("DOMContentLoaded", () => {
  const carouselContainer = document.querySelector(".carousel-container");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const adsGrid = document.querySelector(".ads-grid");
  const pagination = document.querySelector(".pagination");
  const filterButtons = document.querySelectorAll(".filters button");

  let currentIndex = 0;
  let intervalId = null;
  const slideInterval = 5000;
  let anuncios = [];
  let currentPage = 1;
  const itemsPerPage = 9;
  let currentCategoria = "Todos";

  fetch("/src/db/anuncios.json")
    .then(res => res.json())
    .then(data => {
      anuncios = data;
      montarCarousel(anuncios);
      showSlide(0);
      startCarousel();
      renderPage(currentPage);
    })
    .catch(err => console.error("Erro ao carregar dados:", err));

  function montarCarousel(anuncios) {
    carouselContainer.innerHTML = "";

    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add("carousel-images");

    const indicatorsContainer = document.createElement("div");
    indicatorsContainer.classList.add("carousel-indicators");

    anuncios.forEach((anuncio, index) => {
      const img = document.createElement("img");
      img.src = anuncio.imagem?.[0] || "";
      img.alt = anuncio.titulo || "";
      img.classList.add("carousel-image");
  img.setAttribute("data-id", anuncio.id);
      img.dataset.index = index;
      img.style.opacity = 0;




      imageWrapper.appendChild(img);

      const dot = document.createElement("span");
      dot.classList.add("dot");
      dot.dataset.index = index;
      indicatorsContainer.appendChild(dot);
    });

    carouselContainer.appendChild(imageWrapper);
    carouselContainer.appendChild(indicatorsContainer);

    document.querySelectorAll(".dot").forEach(dot => {
      dot.addEventListener("click", () => {
        stopCarousel();
        showSlide(parseInt(dot.dataset.index));
        startCarousel();
      });
    });
  }

  function showSlide(index) {
    const images = document.querySelectorAll(".carousel-image");
    const dots = document.querySelectorAll(".dot");

    images.forEach((img, i) => {
      img.style.opacity = i === index ? 1 : 0;
      img.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    currentIndex = index;
  }

  function nextSlide() {
    const newIndex = (currentIndex + 1) % anuncios.length;
    showSlide(newIndex);
  }

  function prevSlide() {
    const newIndex = (currentIndex - 1 + anuncios.length) % anuncios.length;
    showSlide(newIndex);
  }

  function startCarousel() {
    stopCarousel();
    intervalId = setInterval(nextSlide, slideInterval);
  }

  function stopCarousel() {
    clearInterval(intervalId);
  }

  prevBtn?.addEventListener("click", () => {
    stopCarousel();
    prevSlide();
    startCarousel();
  });

  nextBtn?.addEventListener("click", () => {
    stopCarousel();
    nextSlide();
    startCarousel();
  });

  carouselContainer.addEventListener("mouseenter", stopCarousel);
  carouselContainer.addEventListener("mouseleave", startCarousel);

  function getAnunciosFiltrados() {
    if (currentCategoria === "Todos") return anuncios;
    return anuncios.filter(anuncio => anuncio.categoria === currentCategoria);
  }

  function renderPage(page) {
    adsGrid.innerHTML = "";
    const filtrados = getAnunciosFiltrados();
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const items = filtrados.slice(start, end);

    items.forEach(anuncio => {
      const card = document.createElement("div");
      card.classList.add("ad-card");

      card.innerHTML = `
        <img src="${anuncio.imagem?.[0] || 'img/placeholder.jpg'}" alt="${anuncio.titulo}" class="image-placeholder" data-id="${anuncio.id}">
        <div class="ad-info">
          <h3><i class="fas fa-tag"></i> ${anuncio.titulo}</h3>
          <p>${anuncio.descricao}</p>
          <span class="price">${anuncio.preco}</span>
          <button class="btn-card" data-id="${anuncio.id}">Ver mais</button>
        </div>
      `;
      adsGrid.appendChild(card);
    });
    document.querySelectorAll(".btn-card, .image-placeholder").forEach(el => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-id");
        window.location.href = `detalhes.html?id=${id}`;
      });
    });

    const totalPages = Math.ceil(filtrados.length / itemsPerPage);
    pagination.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.setAttribute("data-page", i);
      if (i === page) btn.classList.add("active");
      pagination.appendChild(btn);
    }
  }

  pagination?.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-page]");
    if (button) {
      currentPage = parseInt(button.getAttribute("data-page"));
      renderPage(currentPage);
    }
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      currentCategoria = button.textContent;
      currentPage = 1;
      renderPage(currentPage);

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });
});

// Busca simples - versão garantida
const campoBusca = document.getElementById('campoBusca');

campoBusca.addEventListener('keyup', function() {
    const termo = this.value.toLowerCase();
    const cards = document.querySelectorAll('.ad-card');
    
    cards.forEach(card => {
        const titulo = card.querySelector('h3').textContent.toLowerCase();
        const descricao = card.querySelector('p').textContent.toLowerCase();
        
        if (titulo.includes(termo) || descricao.includes(termo)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});