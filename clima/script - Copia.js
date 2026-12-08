document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("climaContainer") || document.getElementById("container");
  const campoBusca = document.getElementById("climaBusca") || document.getElementById("campoBusca");
  const botaoBusca = document.getElementById("climaBotaoBusca") || document.getElementById("botaoBusca");
  const datalist = document.getElementById("climaSugestoes") || document.getElementById("sugestoes");

  // Preencher datalist com todos os municípios + UF
  for (const uf in municipios) {
    municipios[uf].forEach((cidade) => {
      const option = document.createElement("option");
      option.value = `${cidade.nome} ${uf}`;
      datalist.appendChild(option);
    });
  }

  // Criar acordeões por estado e município
  for (const uf in municipios) {
    const estadoDiv = document.createElement("div");
    estadoDiv.className = "estado";

    const estadoHeader = document.createElement("div");
    estadoHeader.className = "estado-header";
    estadoHeader.textContent = uf;

    const estadoContent = document.createElement("div");
    estadoContent.className = "estado-content";

    municipios[uf].forEach((cidade) => {
      const municipioDiv = document.createElement("div");
      municipioDiv.className = "municipio";

      const municipioHeader = document.createElement("div");
      municipioHeader.className = "municipio-header";
      municipioHeader.textContent = cidade.nome;

      const municipioContent = document.createElement("div");
      municipioContent.className = "municipio-content";

      municipioHeader.addEventListener("click", () => {
        // Fecha outros municípios do mesmo estado
        const todosMunicipios = estadoContent.querySelectorAll(".municipio");
        todosMunicipios.forEach(m => {
          if (m !== municipioDiv) {
            m.classList.remove("active");
            m.querySelector(".municipio-content").innerHTML = "";
          }
        });

        municipioDiv.classList.toggle("active");

        if (!municipioContent.querySelector("iframe")) {
          const lat = cidade.lat.toFixed(5);
          const lon = cidade.lon.toFixed(5);

          const iframe = document.createElement("iframe");
          iframe.src = `https://embed.windy.com/embed2.html?lat=${lat}&lon=${lon}&detailLat=${lat}&detailLon=${lon}&width=100%25&height=450&zoom=10&level=surface&overlay=wind&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1`;
          iframe.width = "100%";
          iframe.height = "450";
          iframe.frameBorder = "0";
          iframe.loading = "lazy";

          const credit = document.createElement("div");
          credit.className = "credit";
          credit.innerHTML = `<a href="https://www.windy.com/${lat}/${lon}" target="_blank">Ver no Windy.com</a>`;

          municipioContent.appendChild(iframe);
          municipioContent.appendChild(credit);
		  
		  // ✅ Aviso personalizado
          const aviso = document.createElement("div");
          aviso.className = "aviso-clima";
          aviso.textContent = "📌 Clique no nome da Cidade para informações do dia.";
          municipioContent.appendChild(aviso);

          // Botão "Voltar à pesquisa"
          const voltarDiv = document.createElement("div");
          voltarDiv.className = "voltar-pesquisa";
          voltarDiv.innerHTML = `<button class="btn-voltar" title="Voltar à pesquisa">🔍 Voltar à pesquisa</button>`;
          municipioContent.appendChild(voltarDiv);

          voltarDiv.querySelector(".btn-voltar").addEventListener("click", () => {
            campoBusca.focus();
            campoBusca.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        }

        municipioDiv.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      municipioDiv.appendChild(municipioHeader);
      municipioDiv.appendChild(municipioContent);
      estadoContent.appendChild(municipioDiv);
    });

    estadoDiv.appendChild(estadoHeader);
    estadoDiv.appendChild(estadoContent);
    container.appendChild(estadoDiv);

    estadoHeader.addEventListener("click", () => {
      // Fecha outros estados
      const todosEstados = container.querySelectorAll(".estado");
      todosEstados.forEach(e => {
        if (e !== estadoDiv) {
          e.classList.remove("active");
          e.querySelector(".estado-content").style.display = "none";
        }
      });

      estadoDiv.classList.toggle("active");
      estadoContent.style.display = estadoDiv.classList.contains("active") ? "block" : "none";
      estadoDiv.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // Função de busca
  function buscarMunicipio() {
    const termo = campoBusca.value.trim().toLowerCase();
    if (!termo) return;

    const partes = termo.split(" ");
    const uf = partes.pop().toUpperCase();
    const nomeBusca = partes.join(" ").toLowerCase();

    let encontrado = false;

    if (municipios[uf]) {
      municipios[uf].forEach((cidade) => {
        if (cidade.nome.toLowerCase() === nomeBusca) {
          encontrado = true;

          const estadoDivs = container.querySelectorAll(".estado");
          estadoDivs.forEach(div => {
            const estadoHeader = div.querySelector(".estado-header");
            const estadoContent = div.querySelector(".estado-content");

            if (estadoHeader.textContent === uf) {
              div.classList.add("active");
              estadoContent.style.display = "block";

              const municipioDivs = estadoContent.querySelectorAll(".municipio");
              municipioDivs.forEach(mDiv => {
                const municipioHeader = mDiv.querySelector(".municipio-header");
                if (municipioHeader.textContent.toLowerCase() === nomeBusca) {
                  municipioHeader.click();
                  mDiv.scrollIntoView({ behavior: "smooth", block: "center" });
                } else {
                  mDiv.classList.remove("active");
                  mDiv.querySelector(".municipio-content").innerHTML = "";
                }
              });
            } else {
              div.classList.remove("active");
              div.querySelector(".estado-content").style.display = "none";
            }
          });
        }
      });
    }

    if (!encontrado) {
      alert("Município não encontrado. Use o formato: Nome UF (ex: São José SC)");
    }
  }

  campoBusca.addEventListener("keypress", function (e) {
    if (e.key === "Enter") buscarMunicipio();
  });

  if (botaoBusca) {
    botaoBusca.addEventListener("click", buscarMunicipio);
  }
});
