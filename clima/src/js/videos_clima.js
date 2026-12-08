// Lista de canais com seus elementos associados
var channels = [
  {
    id: 'UCGXu6BQZDlJhj99-wFroUEA', // Canal @climaterratempo
    container: '#videoContainer001',
    title: '#channelTitle001',
    date: '#videoDateTitle001'
  }
];

// Mapeia os canais por número
var channelMap = {};
channels.forEach(function(channel) {
  var num = channel.container.match(/\d+/)[0]; // extrai número do container
  channelMap[num] = channel;
});

// Função para carregar vídeos de um grupo
function carregarGrupoVideos(inicio, fim) {
  for (let i = parseInt(inicio); i <= parseInt(fim); i++) {
    let num = i.toString().padStart(3, '0');
    let canal = channelMap[num];
    if (!canal || $(canal.container).data('loaded')) continue;

    var apiUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' +
      encodeURIComponent('https://www.youtube.com/feeds/videos.xml?channel_id=' + canal.id);

    $(canal.container).html('<div class="spinner"></div><p>Carregando vídeo...</p>');

    $.get(apiUrl, function(data) {
      if (data.items && data.items.length > 0) {
        var firstItem = data.items[0];
        var videoIdMatch = firstItem.link.match(/v=([^&]+)/);
        var videoId = videoIdMatch ? videoIdMatch[1] : firstItem.link.split('/').pop();
        var videoUrl = 'https://www.youtube.com/embed/' + videoId;
        var thumbnailUrl = firstItem.thumbnail;
        var videoTitle = firstItem.title;
        var publishDate = new Date(firstItem.pubDate);
        var formattedDate = publishDate.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
        var formattedTime = publishDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        var channelTitle = data.feed.title;

        $(canal.title).text(channelTitle);
        $(canal.date).text('Data e Horário de Postagem: ' + formattedDate + ' às ' + formattedTime);
        $(canal.container).html(
          '<h3>' + videoTitle + '</h3>' +
          '<iframe src="' + videoUrl + '" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>'
        );

        // Ajusta altura do acordeão se estiver dentro de um
        setTimeout(function() {
          const conteudo = $(canal.container).closest('.conteudo')[0];
          if (conteudo) {
            conteudo.style.height = conteudo.scrollHeight + 'px';
          }
        }, 600);

        // Fallback se iframe falhar
        $('iframe').on('error', function() {
          $(canal.container).html(
            '<h3>' + videoTitle + '</h3>' +
            '<a href="' + firstItem.link + '" target="_blank">' +
            '<img src="' + thumbnailUrl + '" alt="Miniatura do Vídeo">' +
            '</a>' +
            '<p>' + videoTitle + '</p>'
          );
        });
      } else {
        $(canal.container).html('Nenhum vídeo encontrado.');
      }
    }).fail(function(jqxhr, textStatus, error) {
      var err = textStatus + ", " + error;
      console.log("Request Failed: " + err);
      $(canal.container).html('Erro ao obter os dados do vídeo.');
    });

    $(canal.container).data('loaded', true); // marca como carregado
  }
}

// Escuta clique nos acordeões (se houver)
$(document).ready(function() {
  $('h2.h2[data-load-group]').on('click', function() {
    var grupo = $(this).data('load-group'); // ex: "001-006"
    var partes = grupo.split('-');
    carregarGrupoVideos(partes[0], partes[1]);
  });

  // Carrega automaticamente o grupo 001-006 ao iniciar a página
  carregarGrupoVideos(1, 6);
});
