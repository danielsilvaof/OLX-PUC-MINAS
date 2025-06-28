document.addEventListener("DOMContentLoaded", async function () {
  const urlParams = new URLSearchParams(window.location.search);
  const produtoId = parseInt(urlParams.get("id"), 10);

  const res = await fetch("/src/db/anuncios.json");
  const todosProdutos = await res.json();
  const produto = todosProdutos.find(p => p.id == produtoId);

  if (!produto) {
    alert("Produto não encontrado!");
    return;
  }


  const mainImage = document.getElementById("mainImage");
  const thumbnailsContainer = document.getElementById("miniaturas");

  const tituloProduto = document.getElementById("titulo");
  const descricaoProduto = document.getElementById("descricao");
  const precoProduto = document.getElementById("preco");

  const categoria = document.getElementById("categoria");
  const condicao = document.getElementById("condicao");
  const localizacao = document.getElementById("localizacao");

  const nomeVendedor = document.getElementById("nomeVendedor");
  const fotoVendedor = document.getElementById("fotoVendedor");
  const telefone = document.getElementById("telefone");
  const curso = document.getElementById("curso");
  const avaliacaoContainer = document.getElementById("avaliacao");
  const membroDesde = document.getElementById("membroDesde");

  tituloProduto.textContent = produto.titulo;
  descricaoProduto.textContent = produto.descricao;
  precoProduto.textContent = typeof produto.preco === "number" ? `R$ ${produto.preco.toFixed(2)}` : produto.preco;
  categoria.textContent = produto.categoria || "-";
  condicao.textContent = produto.condicao || "-";
  localizacao.textContent = produto.localizacao || "-";

  
  thumbnailsContainer.innerHTML = "";

const imagensProduto = produto.imagens || produto.imagem || [];

if (imagensProduto.length > 0) {
  mainImage.src = imagensProduto[0];

  imagensProduto.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Miniatura ${index + 1}`;
    img.className = "img-thumbnail thumb-img";
    if (index === 0) img.classList.add("active-thumb");

    img.addEventListener("click", () => {
      mainImage.src = src;
      document.querySelectorAll(".thumb-img").forEach(i => i.classList.remove("active-thumb"));
      img.classList.add("active-thumb");
    });

    thumbnailsContainer.appendChild(img);
  });
} else {
  mainImage.src = "public/assets/img/logo.jpg";
}


 
  if (produto.vendedor) {
    nomeVendedor.textContent = produto.vendedor.nome;
    fotoVendedor.src = produto.vendedor.foto;
    fotoVendedor.alt = `Foto do vendedor ${produto.vendedor.nome}`;
    curso.textContent = produto.vendedor.curso;
    telefone.textContent = produto.vendedor.contato?.telefone || "-";
    membroDesde.textContent = produto.vendedor.membroDesde || "-";

    const estrelasCheias = Math.floor(produto.vendedor.avaliacao);
    const estrelaMeia = produto.vendedor.avaliacao % 1 >= 0.5;
    avaliacaoContainer.innerHTML = "";

    for (let i = 0; i < estrelasCheias; i++) {
      avaliacaoContainer.innerHTML += `<i class="bi bi-star-fill text-warning"></i>`;
    }
    if (estrelaMeia) {
      avaliacaoContainer.innerHTML += `<i class="bi bi-star-half text-warning"></i>`;
    }
    for (let i = estrelasCheias + (estrelaMeia ? 1 : 0); i < 5; i++) {
      avaliacaoContainer.innerHTML += `<i class="bi bi-star text-warning"></i>`;
    }
  } else {
    document.querySelector(".vendedor-card").style.display = "none";
  }

  function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  document.getElementById("btnComprar").addEventListener("click", (e) => {
    e.preventDefault();
    setTimeout(() => {
      window.location.href = "carrinho.html";
    }, );
  });

document.getElementById("btnCarrinho").addEventListener("click", (e) => {
    e.preventDefault();
    mostrarToast("Produto adicionado ao carrinho");
  });
  
  document.getElementById("btnChat").addEventListener("click", (e) => {
    e.preventDefault();
    mostrarToast("Chat indisponível no momento");
  });
  document.getElementById("btnAvaliar").addEventListener("click", (e) => {
    e.preventDefault();
    setTimeout(() => {
      window.location.href = "avaliacao.html";
    }, );
  });
});
