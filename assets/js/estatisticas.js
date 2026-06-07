document.addEventListener("DOMContentLoaded", function() {
  renderizarGraficos();
});

function renderizarGraficos() {
  if (typeof dados === 'undefined' || !dados.series) {
    console.error("Dados não encontrados");
    return;
  }

  const series = dados.series;

  // Processar dados para o Gráfico de Pizza (Gêneros)
  // Como os gêneros podem ser compostos (ex: "Drama / Crime"), vamos separar ou contar exatamente as categorias fornecidas.
  // Neste caso, vamos usar as categorias exatas como strings para simplificar a visualização, ou dividir por " / ".
  // Vamos dividir por " / " para ter os gêneros isolados.
  const contagemGeneros = {};
  series.forEach(serie => {
    const generos = serie.genero.split(" / ");
    generos.forEach(g => {
      const generoTrim = g.trim();
      contagemGeneros[generoTrim] = (contagemGeneros[generoTrim] || 0) + 1;
    });
  });

  const labelsGeneros = Object.keys(contagemGeneros);
  const dataGeneros = Object.values(contagemGeneros);

  // Paleta de cores para o gráfico de pizza
  const coresPizza = [
    'rgba(255, 99, 132, 0.7)',
    'rgba(54, 162, 235, 0.7)',
    'rgba(255, 206, 86, 0.7)',
    'rgba(75, 192, 192, 0.7)',
    'rgba(153, 102, 255, 0.7)',
    'rgba(255, 159, 64, 0.7)',
    'rgba(199, 199, 199, 0.7)',
    'rgba(83, 102, 255, 0.7)'
  ];

  const ctxGeneros = document.getElementById('graficoGeneros').getContext('2d');
  new Chart(ctxGeneros, {
    type: 'pie',
    data: {
      labels: labelsGeneros,
      datasets: [{
        label: 'Quantidade de Séries',
        data: dataGeneros,
        backgroundColor: coresPizza.slice(0, labelsGeneros.length),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
        }
      }
    }
  });

  // Processar dados para o Gráfico de Barras (Notas)
  const labelsNomes = series.map(serie => serie.titulo);
  const dataNotas = series.map(serie => serie.nota);

  const ctxNotas = document.getElementById('graficoNotas').getContext('2d');
  new Chart(ctxNotas, {
    type: 'bar',
    data: {
      labels: labelsNomes,
      datasets: [{
        label: 'Avaliação Média',
        data: dataNotas,
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 10
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}
