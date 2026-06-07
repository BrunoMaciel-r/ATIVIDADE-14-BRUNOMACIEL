const dados = {
  series: [
    {
      id: 1,
      titulo: "Breaking Bad",
      descricao: "Um professor de química se torna um produtor de metanfetamina para garantir o futuro da sua família.",
      conteudo: "Walter White é um professor de química do ensino médio diagnosticado com câncer de pulmão inoperável. Para garantir o futuro financeiro de sua família antes de morrer, ele se junta a um ex-aluno, Jesse Pinkman, para produzir e vender metanfetamina. A série acompanha a transformação de Walter de um homem de família pacato a um implacável chefe do tráfico.",
      genero: "Drama / Crime",
      criador: "Vince Gilligan",
      ano: 2008,
      nota: 9.5,
      temporadas: "5",
      elenco: ["Bryan Cranston", "Aaron Paul", "Anna Gunn", "Dean Norris"],
      destaque: true,
      imagem_principal: "assets/img/breakingbad.png",
      galeria: [
        { imagem: "assets/img/breakingbad.png", titulo: "Poster" },
        { imagem: "assets/img/breakingbad.png", titulo: "Walter e Jesse" },
        { imagem: "assets/img/breakingbad.png", titulo: "No Laboratório" }
      ]
    },
    {
      id: 2,
      titulo: "The Office",
      descricao: "Um documentário falso sobre o dia a dia dos funcionários de uma empresa de papel.",
      conteudo: "A série acompanha o dia a dia dos funcionários da filial de Scranton da Dunder Mifflin Paper Company. Liderados pelo gerente regional incompetente, mas bem-intencionado, Michael Scott, os funcionários lidam com romances, rivalidades e o tédio do ambiente corporativo.",
      genero: "Comédia",
      criador: "Greg Daniels",
      ano: 2005,
      nota: 9.0,
      temporadas: "9",
      elenco: ["Steve Carell", "Rainn Wilson", "John Krasinski", "Jenna Fischer"],
      destaque: true,
      imagem_principal: "assets/img/theoffice.png",
      galeria: [
        { imagem: "assets/img/theoffice.png", titulo: "Poster" },
        { imagem: "assets/img/theoffice.png", titulo: "O Escritório" },
        { imagem: "assets/img/theoffice.png", titulo: "Michael Scott" }
      ]
    },
    {
      id: 3,
      titulo: "True Detective",
      descricao: "Detetives investigam crimes complexos e perturbadores em diferentes regiões.",
      conteudo: "Uma série antológica que acompanha as investigações policiais em diferentes cidades e os segredos sombrios de cada detetive. A primeira temporada foca nos detetives Rust Cohle e Martin Hart, cujas vidas se entrelaçam durante a caça a um serial killer na Louisiana por 17 anos.",
      genero: "Crime / Mistério",
      criador: "Nic Pizzolatto",
      ano: 2014,
      nota: 8.9,
      temporadas: "4",
      elenco: ["Matthew McConaughey", "Woody Harrelson", "Rachel McAdams", "Colin Farrell"],
      destaque: true,
      imagem_principal: "assets/img/truedetective.png",
      galeria: [
        { imagem: "assets/img/truedetective.png", titulo: "Poster" },
        { imagem: "assets/img/truedetective.png", titulo: "Investigação" },
        { imagem: "assets/img/truedetective.png", titulo: "Rust Cohle" }
      ]
    },
    {
      id: 4,
      titulo: "Mr. Robot",
      descricao: "Um programador antissocial trabalha como engenheiro de cibersegurança de dia e hacker à noite.",
      conteudo: "Elliot Alderson é um jovem engenheiro de cibersegurança que sofre de fobia social e depressão profunda. Ele é recrutado por um misterioso anarquista conhecido como Mr. Robot para se juntar à 'fsociety', um grupo de hackers cujo objetivo é destruir a maior corporação do mundo e cancelar todas as dívidas.",
      genero: "Drama / Thriller",
      criador: "Sam Esmail",
      ano: 2015,
      nota: 8.5,
      temporadas: "4",
      elenco: ["Rami Malek", "Christian Slater", "Carly Chaikin", "Portia Doubleday"],
      destaque: false,
      imagem_principal: "assets/img/mrrobot.png",
      galeria: [
        { imagem: "assets/img/mrrobot.png", titulo: "Poster" },
        { imagem: "assets/img/mrrobot.png", titulo: "fsociety" },
        { imagem: "assets/img/mrrobot.png", titulo: "Elliot" }
      ]
    },
    {
      id: 5,
      titulo: "The Walking Dead",
      descricao: "Um grupo de sobreviventes luta para se manter vivo em um mundo dominado por zumbis.",
      conteudo: "O vice-xerife Rick Grimes acorda de um coma e descobre que o mundo foi devastado por uma epidemia zumbi. Ele lidera um grupo de sobreviventes em busca de um lugar seguro, enfrentando não apenas os mortos-vivos, mas também a crueldade de outros sobreviventes.",
      genero: "Terror / Drama",
      criador: "Frank Darabont",
      ano: 2010,
      nota: 8.1,
      temporadas: "11",
      elenco: ["Andrew Lincoln", "Norman Reedus", "Melissa McBride", "Lauren Cohan"],
      destaque: true,
      imagem_principal: "assets/img/thewalkingdead.png",
      galeria: [
        { imagem: "assets/img/thewalkingdead.png", titulo: "Poster" },
        { imagem: "assets/img/thewalkingdead.png", titulo: "Sobreviventes" },
        { imagem: "assets/img/thewalkingdead.png", titulo: "Zumbis" }
      ]
    },
    {
      id: 6,
      titulo: "Dark",
      descricao: "O desaparecimento de duas crianças expõe os segredos de quatro famílias em uma pequena cidade alemã.",
      conteudo: "Na pacata cidade de Winden, o desaparecimento de crianças revela os segredos e as conexões ocultas entre quatro famílias. A série explora conceitos de viagem no tempo, loops temporais e os impactos das ações do passado no presente e no futuro.",
      genero: "Ficção Científica / Mistério",
      criador: "Baran bo Odar",
      ano: 2017,
      nota: 8.7,
      temporadas: "3",
      elenco: ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel", "Maja Schöne"],
      destaque: true,
      imagem_principal: "assets/img/dark.png",
      galeria: [
        { imagem: "assets/img/dark.png", titulo: "Poster" },
        { imagem: "assets/img/dark.png", titulo: "Winden" },
        { imagem: "assets/img/dark.png", titulo: "Jonas" }
      ]
    }
  ]
};

function montarCarousel() {
  var destaques = dados.series.filter(function(f) { return f.destaque == true; });
  var indicadores = "";
  var slides = "";

  destaques.forEach(function(serie, index) {
    var ativo = index === 0 ? "active" : "";

    indicadores += '<button type="button" data-bs-target="#carouselSeries" data-bs-slide-to="' + index + '" class="' + ativo + '"></button>';

    slides += '<div class="carousel-item ' + ativo + '">';
    slides += '<img src="' + serie.imagem_principal + '" class="d-block w-100 img-carousel" alt="' + serie.titulo + '">';
    slides += '<div class="carousel-caption d-none d-md-block">';
    slides += '<h5>' + serie.titulo + '</h5>';
    slides += '<p>' + serie.descricao + '</p>';
    slides += '<a href="detalhes.html?id=' + serie.id + '" class="btn btn-danger">Ver Detalhes</a>';
    slides += '</div></div>';
  });

  if(document.getElementById("indicadores")) {
    document.getElementById("indicadores").innerHTML = indicadores;
  }
  if(document.getElementById("slides")) {
    document.getElementById("slides").innerHTML = slides;
  }
}

function montarCards() {
  var html = "";

  dados.series.forEach(function(serie) {
    html += '<div class="col-md-4 mb-4">';
    html += '<div class="card h-100">';
    html += '<img src="' + serie.imagem_principal + '" class="card-img-top img-card" alt="' + serie.titulo + '">';
    html += '<div class="card-body">';
    html += '<h5 class="card-title">' + serie.titulo + '</h5>';
    html += '<p class="text-muted">' + serie.genero + ' | ⭐ ' + serie.nota + '</p>';
    html += '<p class="card-text">' + serie.descricao + '</p>';
    html += '<a href="detalhes.html?id=' + serie.id + '" class="btn btn-danger">Ver detalhes</a>';
    html += '</div></div></div>';
  });

  if(document.getElementById("lista-series")) {
    document.getElementById("lista-series").innerHTML = html;
  }
}

function montarSobre() {
  var html = "";
  html += '<p><strong>Nome:</strong> Bruno Maciel Lima Silva</p>';
  html += '<p><strong>Curso:</strong> Sistemas de Informação</p>';
  html += '<p><strong>RA:</strong> 1484218</p>';
  html += '<p>Trabalho desenvolvido para a disciplina de Desenvolvimento Front End. O site mostra um catálogo de séries usando HTML, CSS, Bootstrap e JavaScript.</p>';

  if(document.getElementById("secao-sobre")) {
    document.getElementById("secao-sobre").innerHTML = html;
  }
}

function renderizarDetalhes() {
  var params = new URLSearchParams(window.location.search);
  var id = parseInt(params.get("id"));

  var serie = dados.series.find(function(f) { return f.id === id; });

  if (!serie) {
    if(document.getElementById("detalhes-serie")) {
      document.getElementById("detalhes-serie").innerHTML = "<p>Série não encontrada.</p>";
    }
    return;
  }

  document.title = serie.titulo + " - TheSeries";

  var elenco = "";
  serie.elenco.forEach(function(ator) {
    elenco += '<span class="badge bg-secondary me-1">' + ator + '</span>';
  });

  var html = "";
  html += '<div class="row">';
  html += '<div class="col-md-4">';
  html += '<img src="' + serie.imagem_principal + '" class="img-fluid rounded mb-3" alt="' + serie.titulo + '">';
  html += '</div>';
  html += '<div class="col-md-8">';
  html += '<h1>' + serie.titulo + '</h1>';
  html += '<p class="text-muted">' + serie.genero + '</p>';
  html += '<p>' + serie.descricao + '</p>';
  html += '<hr>';
  html += '<p><strong>Criador:</strong> ' + serie.criador + '</p>';
  html += '<p><strong>Ano:</strong> ' + serie.ano + '</p>';
  html += '<p><strong>Temporadas:</strong> ' + serie.temporadas + '</p>';
  html += '<p><strong>Nota:</strong> ⭐ ' + serie.nota + '/10</p>';
  html += '<p><strong>Sinopse:</strong> ' + serie.conteudo + '</p>';
  html += '<p><strong>Elenco:</strong> ' + elenco + '</p>';
  html += '</div></div>';

  if(document.getElementById("detalhes-serie")) {
    document.getElementById("detalhes-serie").innerHTML = html;
  }
}

function renderizarGaleria() {
  var params = new URLSearchParams(window.location.search);
  var id = parseInt(params.get("id"));
  var serie = dados.series.find(function(f) { return f.id === id; });

  if (!serie) return;

  var html = "";

  serie.galeria.forEach(function(item) {
    html += '<div class="col-md-4 mb-3">';
    html += '<div class="card">';
    html += '<img src="' + item.imagem + '" class="card-img-top img-galeria" alt="' + item.titulo + '" onclick="abrirImagem(\'' + item.imagem + '\', \'' + item.titulo + '\')" style="cursor:pointer">';
    html += '<div class="card-footer text-center">' + item.titulo + '</div>';
    html += '</div></div>';
  });

  if(document.getElementById("galeria-serie")) {
    document.getElementById("galeria-serie").innerHTML = html;
  }
}

function abrirImagem(src, titulo) {
  document.getElementById("modal-img").src = src;
  document.getElementById("modal-titulo").textContent = titulo;
  var modal = new bootstrap.Modal(document.getElementById("modal-imagem"));
  modal.show();
}

document.addEventListener("DOMContentLoaded", function() {
  var pagina = window.location.pathname;

  if (pagina.includes("index") || pagina === "/" || pagina.endsWith("/")) {
    montarCarousel();
    montarCards();
    montarSobre();
  }

  if (pagina.includes("detalhes")) {
    renderizarDetalhes();
    renderizarGaleria();
  }
});
