var _0x1dda79 = _0x4c2d;
(function (_0x525463, _0x25bd23) {
    var _0x4b5c97 = _0x4c2d,
        _0x29168b = _0x525463();
    while (!![]) {
        try {
            var _0x3a3530 =
                -parseInt(_0x4b5c97(0x208)) / 0x1 +
                (-parseInt(_0x4b5c97(0x143)) / 0x2) * (parseInt(_0x4b5c97(0x17c)) / 0x3) +
                (parseInt(_0x4b5c97(0x1bc)) / 0x4) * (-parseInt(_0x4b5c97(0x1c4)) / 0x5) +
                (-parseInt(_0x4b5c97(0x1b6)) / 0x6) * (parseInt(_0x4b5c97(0x1e1)) / 0x7) +
                parseInt(_0x4b5c97(0x147)) / 0x8 +
                (-parseInt(_0x4b5c97(0x10c)) / 0x9) * (parseInt(_0x4b5c97(0x1c0)) / 0xa) +
                parseInt(_0x4b5c97(0x159)) / 0xb;
            if (_0x3a3530 === _0x25bd23) break;
            else _0x29168b["push"](_0x29168b["shift"]());
        } catch (_0x42dda5) {
            _0x29168b["push"](_0x29168b["shift"]());
        }
    }
})(_0x2ef3, 0x6fb16);
var chartTeste = null,
    inicio_periodo = moment()[_0x1dda79(0xe3)](0x1, _0x1dda79(0x100))[_0x1dda79(0xe1)](0x1, _0x1dda79(0x1d9)),
    fim_periodo = moment(),
    init_grafico = ![],
    labelDoenca = ["Sem\x20Dados", "Sem\x20Risco", _0x1dda79(0x1da), "Risco\x20Moderado", _0x1dda79(0x10a)],
    corVerde = _0x1dda79(0x1f2),
    corVerdeEscuro = _0x1dda79(0x23f),
    corAzul = "#0000FF",
    corLaranja = _0x1dda79(0x1e4),
    corRosa = _0x1dda79(0x173),
    corVermelho = "#ff0000",
    corAmarelo = "#ffff00",
    corPreto = _0x1dda79(0x1c7),
    corBranco = "#ffffff",
    text1 = null,
    color1 = null,
    text2 = null,
    color2 = null,
    text3 = null,
    color3 = null,
    text4 = null,
    color4 = null,
    text5 = null,
    color5 = null,
    text6 = null,
    color6 = null,
    ano_inicio = null,
    mes_inicio = null,
    ano_ini = null,
    ano_fim = null,
    periodo = null;
function changeGraficoEstacao(_0x30aa75, _0x195051) {
    var _0xeea0d3 = _0x1dda79;
    $(_0xeea0d3(0x230))[_0xeea0d3(0xf4)](),
        $("#grafico-estacao-periodo\x20span")[_0xeea0d3(0x12d)](
            _0x30aa75["format"](_0xeea0d3(0x254)) + "\x20-\x20" + _0x195051[_0xeea0d3(0x108)](_0xeea0d3(0x254))
        ),
        (inicio_periodo = _0x30aa75[_0xeea0d3(0x108)]("DD-MM-YYYY")),
        (fim_periodo = _0x195051[_0xeea0d3(0x108)](_0xeea0d3(0x1f5))),
        (ano_inicio = parseInt(_0x30aa75["format"](_0xeea0d3(0x1b7)))),
        (mes_inicio = _0x195051[_0xeea0d3(0x108)]("MM"));
    if (init_grafico) {
        var _0x17d456 = validDate(inicio_periodo, "-", 0x5c);
        _0x17d456 == 0x0 &&
            menu_selecionado == _0xeea0d3(0x228) &&
            (alert(
                "ObservaÃ§Ã£o:\x20O\x20perÃ­odo\x20mÃ¡ximo\x20para\x20o\x20acesso\x20a\x20este\x20produto\x20Ã©\x20dos\x20Ãºltimos\x203\x20meses"
            ),
            (inicio_periodo = moment()[_0xeea0d3(0xe3)](0x1, _0xeea0d3(0x100))[_0xeea0d3(0xe1)](0x1, "day")),
            (fim_periodo = moment()),
            changeGraficoEstacao(inicio_periodo, fim_periodo)),
            updateChart();
    }
    init_grafico = !![];
}
function _0x4c2d(_0x9fd6dc, _0x203f47) {
    var _0x2ef334 = _0x2ef3();
    return (
        (_0x4c2d = function (_0x4c2d42, _0x2e204b) {
            _0x4c2d42 = _0x4c2d42 - 0xdf;
            var _0x543e9c = _0x2ef334[_0x4c2d42];
            return _0x543e9c;
        }),
        _0x4c2d(_0x9fd6dc, _0x203f47)
    );
}
$(_0x1dda79(0x230))[_0x1dda79(0xe0)](
    {
        locale: {
            format: "DD/MM/YYYY",
            applyLabel: _0x1dda79(0x127),
            cancelLabel: _0x1dda79(0x252),
            fromLabel: "De",
            toLabel: _0x1dda79(0x1f8),
            weekLabel: "W",
            customRangeLabel: _0x1dda79(0x1f9),
            daysOfWeek: moment[_0x1dda79(0xec)](),
            monthNames: moment["monthsShort"](),
        },
        showDropdowns: !![],
        autoApply: !![],
        ranges: {
            Hoje: [moment(), moment()],
            Ontem: [moment()["subtract"](0x1, _0x1dda79(0x191)), moment()[_0x1dda79(0xe3)](0x1, _0x1dda79(0x191))],
            "\x20Ãšltimos\x207\x20Dias": [moment()[_0x1dda79(0xe3)](0x6, _0x1dda79(0x191)), moment()],
            "Ãšltimos\x2015\x20Dias": [moment()[_0x1dda79(0xe3)](0xe, "days"), moment()],
            "Ãšltimos\x2030\x20Dias": [moment()[_0x1dda79(0xe3)](0x1d, _0x1dda79(0x191)), moment()],
            "MÃªs\x20Atual": [moment()[_0x1dda79(0x1e2)]("month"), moment()["endOf"](_0x1dda79(0x100))],
            "MÃªs\x20Passado": [
                moment()[_0x1dda79(0xe3)](0x1, _0x1dda79(0x100))[_0x1dda79(0x1e2)]("month"),
                moment()["subtract"](0x1, _0x1dda79(0x100))[_0x1dda79(0x19b)]("month"),
            ],
        },
        alwaysShowCalendars: !![],
        startDate: moment()[_0x1dda79(0xe3)](0x1, _0x1dda79(0x100))[_0x1dda79(0xe1)](0x1, _0x1dda79(0x1d9)),
        endDate: moment(),
        maxDate: moment(),
        opens: _0x1dda79(0x255),
        drops: _0x1dda79(0x1cf),
    },
    changeGraficoEstacao
),
    changeGraficoEstacao(inicio_periodo, fim_periodo);
var highchartsOptions = Highcharts[_0x1dda79(0x130)]({
    lang: {
        loading: "Aguarde...",
        months: [
            _0x1dda79(0x1d0),
            _0x1dda79(0x186),
            _0x1dda79(0x13e),
            _0x1dda79(0x19c),
            _0x1dda79(0x24b),
            _0x1dda79(0x11e),
            _0x1dda79(0x176),
            _0x1dda79(0x21e),
            _0x1dda79(0x171),
            _0x1dda79(0x11c),
            _0x1dda79(0x1ae),
            "Dezembro",
        ],
        weekdays: [_0x1dda79(0x15b), "Segunda", _0x1dda79(0x181), "Quarta", "Quinta", "Sexta", _0x1dda79(0x20e)],
        shortMonths: [
            _0x1dda79(0x1be),
            _0x1dda79(0x113),
            "Mar",
            "Abr",
            _0x1dda79(0x101),
            _0x1dda79(0x229),
            _0x1dda79(0x1b9),
            _0x1dda79(0x118),
            _0x1dda79(0x182),
            _0x1dda79(0xf6),
            _0x1dda79(0x1e7),
            "Dez",
        ],
        exportButtonTitle: _0x1dda79(0x209),
        printButtonTitle: "Imprimir",
        rangeSelectorFrom: "De",
        rangeSelectorTo: _0x1dda79(0x239),
        rangeSelectorZoom: "Periodo",
        printChart: _0x1dda79(0x237),
        downloadPNG: _0x1dda79(0x220),
        downloadJPEG: _0x1dda79(0x1dc),
        downloadPDF: _0x1dda79(0x11b),
        downloadSVG: _0x1dda79(0x258),
        resetZoom: _0x1dda79(0x25f),
        resetZoomTitle: "-zoom",
        thousandsSep: ".",
        decimalPoint: ",",
    },
});
function hideGrafico() {
    var _0x16c146 = _0x1dda79;
    $(_0x16c146(0x1fc))["is"](_0x16c146(0x13c)) && $("#grafico")[_0x16c146(0x192)]();
}
function hideButtonGrafico() {
    var _0x2f8c5e = _0x1dda79;
    $(_0x2f8c5e(0x1ec))["is"](_0x2f8c5e(0x13c)) && $(_0x2f8c5e(0x1ec))["slideUp"]();
}
function showButtonGrafico(_0x3c7756) {
    var _0x3ac131 = _0x1dda79;
    !$("#btn-grafico")["is"](_0x3ac131(0x13c)) && $(_0x3ac131(0x1ec))[_0x3ac131(0x224)]();
}
function getDataSeriesDoenca() {
    var _0x5f4787 = _0x1dda79,
        _0x36bb98 = $("#list-alertas\x20.list-selected")[_0x5f4787(0x1fa)](),
        _0x5ba6be =
            $(_0x5f4787(0x1f6))[_0x5f4787(0x1fa)]() + _0x5f4787(0x18d) + $(_0x5f4787(0x12e))[_0x5f4787(0x1fa)](),
        _0xb68530 = cultura[_0x5f4787(0x160)](0x0, 0x1)
            [_0x5f4787(0x20b)]()
            [_0x5f4787(0x17f)](cultura[_0x5f4787(0x160)](0x1)),
        _0x1c28bc = $(_0x5f4787(0x1ac))[_0x5f4787(0x219)](_0x5f4787(0x184))[_0x5f4787(0x185)]("|"),
        _0x423a20 = _0x1c28bc[0x0],
        _0x14c0d6 = _0x1c28bc[0x1],
        _0x46b292 = $(_0x5f4787(0x1f6))[_0x5f4787(0x1fa)](),
        _0x5aa658 = $("#station-name")[_0x5f4787(0x1fa)](),
        _0x1aa471 = $("#station-city")[_0x5f4787(0x1fa)]();
    $("#grafico-doenca")["html"](_0x5f4787(0x158));
    if (_0x14c0d6 == _0x5f4787(0x22e)) {
        var _0x3d1c88 =
            _0x5f4787(0x13d) +
            _0x46b292 +
            _0x5f4787(0x1d1) +
            _0x423a20 +
            _0x5f4787(0x126) +
            _0x14c0d6 +
            _0x5f4787(0x234) +
            inicio_periodo +
            _0x5f4787(0x136) +
            fim_periodo;
        $[_0x5f4787(0x21a)](_0x3d1c88, function (_0x31bebc) {
            var _0x5a2fa8 = _0x5f4787,
                _0x399547 = JSON[_0x5a2fa8(0x174)](_0x31bebc);
            initGraficoHorario(_0x399547, _0x5ba6be, _0x36bb98, _0x14c0d6);
        });
    } else {
        if (_0x14c0d6 == _0x5f4787(0x1ad)) {
            var _0x3448c5 = _0x5f4787(0x18f),
                _0x3fb60e =
                    _0x5f4787(0x18e) +
                    _0x46b292 +
                    _0x5f4787(0x1d1) +
                    _0x423a20 +
                    _0x5f4787(0x126) +
                    _0x3448c5 +
                    _0x5f4787(0x234) +
                    inicio_periodo +
                    _0x5f4787(0x136) +
                    fim_periodo,
                _0x3d1c88 =
                    _0x5f4787(0x18e) +
                    _0x46b292 +
                    "&cd_cultura=" +
                    _0x423a20 +
                    "&cd_variavel=" +
                    _0x14c0d6 +
                    _0x5f4787(0x234) +
                    inicio_periodo +
                    _0x5f4787(0x136) +
                    fim_periodo;
            $["post"](_0x3d1c88, function (_0x26555e) {
                var _0x31bb64 = _0x5f4787,
                    _0x40bc8e = JSON["parse"](_0x26555e);
                $[_0x31bb64(0x21a)](_0x3fb60e, function (_0x2c2b52) {
                    var _0x30ff93 = _0x31bb64,
                        _0x583943 = JSON[_0x30ff93(0x174)](_0x2c2b52);
                    initGraficoBovinoHorario(_0x40bc8e, _0x5ba6be, _0x36bb98, _0xb68530, _0x14c0d6, _0x583943);
                });
            });
        } else {
            if (_0x14c0d6 == "81" || _0x14c0d6 == "82" || _0x14c0d6 == "22")
                (_0x3d1c88 = _0x5f4787(0x15e) + _0x46b292 + _0x5f4787(0x126) + _0x14c0d6),
                    $[_0x5f4787(0x21a)](_0x3d1c88, function (_0x495436) {
                        var _0x5a86f6 = _0x5f4787,
                            _0x1f5fe5 = JSON[_0x5a86f6(0x174)](_0x495436);
                        $(_0x5a86f6(0x230))["show"](),
                            (periodo = null),
                            $(_0x5a86f6(0x230))[_0x5a86f6(0x12a)](),
                            mes_inicio >= 0x6 && mes_inicio <= 0xc
                                ? ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1))
                                : ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio)),
                            (periodo = _0x5a86f6(0x226) + ano_ini + "\x20Ã \x2020/06/" + ano_fim),
                            initGraficoGeracoes(_0x1f5fe5, _0x5ba6be, _0x36bb98, _0x14c0d6, periodo);
                    });
            else {
                var _0x3d1c88 =
                    _0x5f4787(0x18e) +
                    _0x46b292 +
                    _0x5f4787(0x1d1) +
                    _0x423a20 +
                    _0x5f4787(0x126) +
                    _0x14c0d6 +
                    _0x5f4787(0x234) +
                    inicio_periodo +
                    "&data_fim=" +
                    fim_periodo;
                $[_0x5f4787(0x21a)](_0x3d1c88, function (_0x254b95) {
                    var _0x417f28 = _0x5f4787,
                        _0x10fc2a = JSON[_0x417f28(0x174)](_0x254b95);
                    if (
                        _0x14c0d6 == "182" ||
                        _0x14c0d6 == _0x417f28(0x14b) ||
                        _0x14c0d6 == _0x417f28(0xed) ||
                        _0x14c0d6 == "431"
                    )
                        initGraficoDoencaHorario(_0x10fc2a, _0x5ba6be, _0x36bb98, _0xb68530, _0x14c0d6);
                    else
                        _0x14c0d6 == "92"
                            ? ($(_0x417f28(0x230))[_0x417f28(0x12a)](),
                              initGraficoDoencaMunic(_0x10fc2a, _0x5aa658, _0x36bb98, _0xb68530, _0x1aa471))
                            : initGraficoDoenca(_0x10fc2a, _0x5ba6be, _0x36bb98, _0xb68530);
                });
            }
        }
    }
    gtag(_0x5f4787(0x17b), _0x5f4787(0x216), {
        menu_selecionado: _0x1c28bc[0x3] + _0x5f4787(0x16d) + _0xb68530 + _0x5f4787(0x16d) + _0x36bb98,
        estacao_selecionada:
            $(_0x5f4787(0x1f6))["text"]() +
            _0x5f4787(0x18d) +
            $("#station-name")[_0x5f4787(0x1fa)]() +
            "\x20(" +
            _0xb68530 +
            _0x5f4787(0x16d) +
            _0x36bb98 +
            ")",
    });
}
function getDataSeriesHorario() {
    var _0x46bdbe = _0x1dda79,
        _0x42ec84 = nmvari_,
        _0x2ca176 = $("#station-code")[_0x46bdbe(0x1fa)]() + _0x46bdbe(0x18d) + $(_0x46bdbe(0x12e))[_0x46bdbe(0x1fa)](),
        _0xcbb681 = $(meteorSelected)[_0x46bdbe(0x219)](_0x46bdbe(0x1ff))["split"]("|"),
        _0x186b9f = _0xcbb681[0x0],
        _0x3a8635 = _0xcbb681[0x1],
        _0x94b5e5 = $(_0x46bdbe(0x1f6))[_0x46bdbe(0x1fa)]();
    $(_0x46bdbe(0x107))["html"](_0x46bdbe(0x158));
    if (_0x3a8635 == _0x46bdbe(0x1de))
        (insolacao =
            _0x46bdbe(0x243) +
            _0x94b5e5 +
            _0x46bdbe(0x126) +
            _0x3a8635 +
            _0x46bdbe(0x234) +
            inicio_periodo +
            _0x46bdbe(0x136) +
            fim_periodo),
            $["post"](insolacao, function (_0x100df9) {
                var _0x166c2c = _0x46bdbe,
                    _0x2ce877 = JSON[_0x166c2c(0x174)](_0x100df9),
                    _0x339127 = moment(inicio_periodo, _0x166c2c(0x12c)),
                    _0x3703ff = moment(fim_periodo, _0x166c2c(0x12c));
                initGraficoDiario(
                    _0x2ce877,
                    _0x2ca176,
                    _0x42ec84,
                    _0x3a8635,
                    ano,
                    _0x339127[_0x166c2c(0x108)](_0x166c2c(0x12c)),
                    _0x3703ff[_0x166c2c(0x108)](_0x166c2c(0x12c))
                );
            });
    else {
        if (_0x3a8635 == _0x46bdbe(0x235))
            var _0x327638 = _0x46bdbe(0x13b),
                _0x35eeb2 = _0x46bdbe(0xfd),
                _0x119cdd = _0x46bdbe(0x16e),
                _0x5031a3 = _0x46bdbe(0x223),
                _0x1f4555 =
                    "grafico-horario.jsp?cd_estacao=" +
                    _0x94b5e5 +
                    "&cd_cultura=" +
                    _0x186b9f +
                    "&cd_variavel=" +
                    _0x327638 +
                    _0x46bdbe(0x234) +
                    inicio_periodo +
                    "&data_fim=" +
                    fim_periodo,
                _0x2b0236 =
                    _0x46bdbe(0x13d) +
                    _0x94b5e5 +
                    "&cd_cultura=" +
                    _0x186b9f +
                    _0x46bdbe(0x126) +
                    _0x35eeb2 +
                    _0x46bdbe(0x234) +
                    inicio_periodo +
                    _0x46bdbe(0x136) +
                    fim_periodo,
                _0x172e74 =
                    _0x46bdbe(0x13d) +
                    _0x94b5e5 +
                    _0x46bdbe(0x1d1) +
                    _0x186b9f +
                    _0x46bdbe(0x126) +
                    _0x119cdd +
                    "&data_inicio=" +
                    inicio_periodo +
                    _0x46bdbe(0x136) +
                    fim_periodo,
                _0xc24eea =
                    _0x46bdbe(0x13d) +
                    _0x94b5e5 +
                    _0x46bdbe(0x1d1) +
                    _0x186b9f +
                    _0x46bdbe(0x126) +
                    _0x5031a3 +
                    _0x46bdbe(0x234) +
                    inicio_periodo +
                    _0x46bdbe(0x136) +
                    fim_periodo;
        var _0x1f8af0 =
            _0x46bdbe(0x13d) +
            _0x94b5e5 +
            _0x46bdbe(0x1d1) +
            _0x186b9f +
            "&cd_variavel=" +
            _0x3a8635 +
            "&data_inicio=" +
            inicio_periodo +
            _0x46bdbe(0x136) +
            fim_periodo;
        $[_0x46bdbe(0x21a)](_0x1f8af0, function (_0x462832) {
            var _0x5eca42 = _0x46bdbe,
                _0x50e05b = JSON[_0x5eca42(0x174)](_0x462832);
            _0x3a8635 == _0x5eca42(0x235)
                ? $[_0x5eca42(0x21a)](_0x1f4555, function (_0x4640fb) {
                      var _0x189869 = _0x5eca42,
                          _0x491cb7 = JSON[_0x189869(0x174)](_0x4640fb);
                      $[_0x189869(0x21a)](_0x2b0236, function (_0x1e7ebe) {
                          var _0x46fa2b = _0x189869,
                              _0x5807a3 = JSON[_0x46fa2b(0x174)](_0x1e7ebe);
                          $["post"](_0x172e74, function (_0x5156e1) {
                              var _0x3841e9 = _0x46fa2b,
                                  _0x1aeeb6 = JSON[_0x3841e9(0x174)](_0x5156e1);
                              $["post"](_0xc24eea, function (_0x622ce8) {
                                  var _0x4d5f44 = _0x3841e9,
                                      _0x594344 = JSON[_0x4d5f44(0x174)](_0x622ce8);
                                  initGraficoHorarioSolos(
                                      _0x50e05b,
                                      _0x2ca176,
                                      _0x42ec84,
                                      _0x3a8635,
                                      _0x491cb7,
                                      _0x5807a3,
                                      _0x1aeeb6,
                                      _0x594344
                                  );
                              });
                          });
                      });
                  })
                : initGraficoHorario(_0x50e05b, _0x2ca176, _0x42ec84, _0x3a8635);
        });
    }
    gtag("event", _0x46bdbe(0x216), {
        menu_selecionado: _0xcbb681[0x3] + _0x46bdbe(0x16d) + _0x42ec84,
        estacao_selecionada:
            $("#station-code")[_0x46bdbe(0x1fa)]() +
            "\x20:\x20" +
            $(_0x46bdbe(0x12e))["text"]() +
            "\x20(" +
            _0x42ec84 +
            ")",
    });
}
function getDataSeriesDiario() {
    var _0x521ce0 = _0x1dda79,
        _0x2efa1b = nmvari_,
        _0x1dce15 = $("#station-code")[_0x521ce0(0x1fa)]() + _0x521ce0(0x18d) + $("#station-name")[_0x521ce0(0x1fa)](),
        _0x2cdb81 = $(alertaDiariosSelected)[_0x521ce0(0x219)](_0x521ce0(0x11f))[_0x521ce0(0x185)]("|"),
        _0x48e483 = _0x2cdb81[0x0],
        _0x155de8 = _0x2cdb81[0x1],
        _0x50e28b = $(_0x521ce0(0x1f6))[_0x521ce0(0x1fa)](),
        _0x4ef938 = "",
        _0x5cc784 = "",
        _0x20bcde = "",
        _0x123590 = "",
        _0x5babd1 = "",
        _0x33ebdd = "",
        _0x4ca087 = "";
    $(_0x521ce0(0x107))[_0x521ce0(0x12d)](_0x521ce0(0x158));
    if (_0x155de8 == _0x521ce0(0x197))
        (_0x4ca087 =
            "grafico-diario.jsp?cd_estacao=" +
            _0x50e28b +
            _0x521ce0(0x1d1) +
            _0x48e483 +
            "&cd_variavel=" +
            _0x155de8 +
            _0x521ce0(0x234) +
            inicio_periodo +
            "&data_fim=" +
            fim_periodo),
            (_0x20bcde =
                _0x521ce0(0x1b2) +
                _0x50e28b +
                _0x521ce0(0x126) +
                _0x155de8 +
                "&data_inicio=" +
                inicio_periodo +
                _0x521ce0(0x136) +
                fim_periodo),
            $(_0x521ce0(0x230))[_0x521ce0(0xf4)](),
            $[_0x521ce0(0x21a)](_0x4ca087, function (_0x4ce93f) {
                var _0x154da2 = _0x521ce0,
                    _0x133208 = JSON[_0x154da2(0x174)](_0x4ce93f),
                    _0x5d9d8b = moment(inicio_periodo, _0x154da2(0x12c)),
                    _0x1ff835 = moment(fim_periodo, _0x154da2(0x12c));
                $["post"](_0x20bcde, function (_0x4a2fcb) {
                    var _0x22f948 = _0x154da2,
                        _0x5bb472 = JSON["parse"](_0x4a2fcb);
                    initGraficoDiarioPrecipNormal(
                        _0x133208,
                        _0x1dce15,
                        _0x2efa1b,
                        _0x155de8,
                        _0x5bb472,
                        _0x5d9d8b[_0x22f948(0x108)](_0x22f948(0x12c)),
                        _0x1ff835[_0x22f948(0x108)]("DD/MM/YYYY")
                    );
                });
            });
    else {
        if (_0x155de8 == _0x521ce0(0xf0) || _0x155de8 == "1052" || _0x155de8 == _0x521ce0(0x106))
            (_0x123590 =
                "grafico-acum-diario.jsp?cd_estacao=" +
                _0x50e28b +
                _0x521ce0(0x126) +
                _0x155de8 +
                _0x521ce0(0x234) +
                inicio_periodo +
                _0x521ce0(0x136) +
                fim_periodo),
                $(_0x521ce0(0x230))["show"](),
                $[_0x521ce0(0x21a)](_0x123590, function (_0x75dbe3) {
                    var _0x484f45 = _0x521ce0,
                        _0x570b31 = JSON[_0x484f45(0x174)](_0x75dbe3),
                        _0x4bc1e4 = moment(inicio_periodo, "DD/MM/YYYY"),
                        _0x597265 = moment(fim_periodo, _0x484f45(0x12c));
                    initGraficoDiario(
                        _0x570b31,
                        _0x1dce15,
                        _0x2efa1b,
                        _0x155de8,
                        ano,
                        _0x4bc1e4[_0x484f45(0x108)]("DD/MM/YYYY"),
                        _0x597265["format"]("DD/MM/YYYY")
                    );
                });
        else {
            if (_0x155de8 == _0x521ce0(0x232) || _0x155de8 == _0x521ce0(0x164))
                (_0x4ef938 = "01/04/" + ano),
                    (_0x5cc784 = _0x521ce0(0x22d) + ano),
                    (_0x5babd1 =
                        _0x521ce0(0x202) +
                        _0x50e28b +
                        "&cd_cultura=" +
                        _0x48e483 +
                        "&cd_variavel=" +
                        _0x155de8 +
                        "&data_inicio=" +
                        _0x4ef938 +
                        _0x521ce0(0x136) +
                        _0x5cc784),
                    $("#grafico-estacao-periodo")["hide"](),
                    $[_0x521ce0(0x21a)](_0x5babd1, function (_0x3f492c) {
                        var _0x524657 = _0x521ce0,
                            _0x23ac37 = JSON[_0x524657(0x174)](_0x3f492c);
                        initGraficoDiario(_0x23ac37, _0x1dce15, _0x2efa1b, _0x155de8, ano);
                    });
            else
                _0x155de8 == _0x521ce0(0x110) || _0x155de8 == "1313"
                    ? ((_0x4ef938 = _0x521ce0(0x183) + ano),
                      (_0x5cc784 = _0x521ce0(0x1e0) + ano),
                      (_0x33ebdd =
                          _0x521ce0(0x202) +
                          _0x50e28b +
                          _0x521ce0(0x1d1) +
                          _0x48e483 +
                          _0x521ce0(0x126) +
                          _0x155de8 +
                          _0x521ce0(0x234) +
                          _0x4ef938 +
                          "&data_fim=" +
                          _0x5cc784),
                      $("#grafico-estacao-periodo")["hide"](),
                      $[_0x521ce0(0x21a)](_0x33ebdd, function (_0x21bf2f) {
                          var _0x22ac8e = _0x521ce0,
                              _0x2b61e3 = JSON[_0x22ac8e(0x174)](_0x21bf2f);
                          initGraficoDiarioGeada(_0x2b61e3, _0x1dce15, _0x2efa1b, _0x155de8, ano);
                      }))
                    : ((_0x4ca087 =
                          "grafico-diario.jsp?cd_estacao=" +
                          _0x50e28b +
                          _0x521ce0(0x1d1) +
                          _0x48e483 +
                          _0x521ce0(0x126) +
                          _0x155de8 +
                          "&data_inicio=" +
                          inicio_periodo +
                          _0x521ce0(0x136) +
                          fim_periodo),
                      $(_0x521ce0(0x230))[_0x521ce0(0xf4)](),
                      $[_0x521ce0(0x21a)](_0x4ca087, function (_0x93b29e) {
                          var _0x231940 = _0x521ce0,
                              _0x432ff6 = JSON[_0x231940(0x174)](_0x93b29e),
                              _0x3bb54b = moment(inicio_periodo, "DD/MM/YYYY"),
                              _0x46f243 = moment(fim_periodo, _0x231940(0x12c));
                          initGraficoDiario(
                              _0x432ff6,
                              _0x1dce15,
                              _0x2efa1b,
                              _0x155de8,
                              ano,
                              _0x3bb54b[_0x231940(0x108)]("DD/MM/YYYY"),
                              _0x46f243["format"]("DD/MM/YYYY")
                          );
                      }));
        }
    }
    gtag(_0x521ce0(0x17b), _0x521ce0(0x216), {
        menu_selecionado: _0x2cdb81[0x3] + "\x20-\x20" + _0x2efa1b,
        estacao_selecionada:
            $(_0x521ce0(0x1f6))[_0x521ce0(0x1fa)]() +
            _0x521ce0(0x18d) +
            $(_0x521ce0(0x12e))[_0x521ce0(0x1fa)]() +
            "\x20(" +
            _0x2efa1b +
            ")",
    });
}
prrtyc = () => {
    var _0x3a02f1 = _0x1dda79;
    let _0x24a6cf = "",
        _0x48d0e4 = 0x0;
    for (let _0xafb7f1 = 0x0; _0xafb7f1 < lptya["length"]; _0xafb7f1 = _0xafb7f1 + 0x2) {
        _0x24a6cf = _0x24a6cf + keyy[_0x48d0e4++] + lptya[_0x3a02f1(0x160)](_0xafb7f1, _0xafb7f1 + 0x2);
    }
    return (_0x24a6cf = _0x24a6cf + _0x48d0e4), _0x24a6cf;
};
function getDataSeriesMonitoramento() {
    var _0xc73760 = _0x1dda79,
        _0x48db36 = nmvari_,
        _0x11267a =
            $(_0xc73760(0x1f6))[_0xc73760(0x1fa)]() + _0xc73760(0x18d) + $(_0xc73760(0x12e))[_0xc73760(0x1fa)](),
        _0x4fa501 = $(alertaMeteorSelected)["data"]("meteorologico")["split"]("|"),
        _0x211177 = _0x4fa501[0x0],
        _0x225fdf = _0x4fa501[0x1],
        _0x2018f1 = $(_0xc73760(0x1f6))["text"]();
    periodo = null;
    _0x225fdf == "10812" && (_0x225fdf = _0xc73760(0x114));
    $(_0xc73760(0x107))[_0xc73760(0x12d)](_0xc73760(0x158));
    var _0x174c5a;
    if (_0x225fdf == _0xc73760(0x260) || (_0x225fdf == _0xc73760(0x199)) | (_0x225fdf == "491"))
        _0x174c5a =
            _0xc73760(0x203) +
            _0x2018f1 +
            _0xc73760(0x1d1) +
            _0x211177 +
            _0xc73760(0x126) +
            _0x225fdf +
            _0xc73760(0x234) +
            inicio_periodo +
            _0xc73760(0x136) +
            fim_periodo;
    else {
        if (_0x225fdf == _0xc73760(0x114))
            _0x174c5a =
                _0xc73760(0x1f4) +
                _0x2018f1 +
                "&cd_cultura=" +
                _0x211177 +
                _0xc73760(0x126) +
                _0x225fdf +
                _0xc73760(0x234) +
                inicio_periodo +
                _0xc73760(0x136) +
                fim_periodo;
        else
            _0x225fdf == "9991" || _0x225fdf == _0xc73760(0x156) || _0x225fdf == _0xc73760(0x1a5)
                ? (_0x174c5a = _0xc73760(0x15e) + _0x2018f1 + _0xc73760(0x126) + _0x225fdf)
                : (_0x174c5a =
                      _0xc73760(0x1e9) +
                      _0x2018f1 +
                      _0xc73760(0x1d1) +
                      _0x211177 +
                      _0xc73760(0x126) +
                      _0x225fdf +
                      _0xc73760(0x234) +
                      inicio_periodo +
                      "&data_fim=" +
                      fim_periodo);
    }
    $[_0xc73760(0x21a)](_0x174c5a, function (_0x12066c) {
        var _0x27591e = _0xc73760,
            _0x1539cf = JSON[_0x27591e(0x174)](_0x12066c);
        $(_0x27591e(0x230))[_0x27591e(0xf4)](), (periodo = null);
        if (_0x225fdf == _0x27591e(0x1bf) || _0x225fdf == _0x27591e(0x156))
            $(_0x27591e(0x230))[_0x27591e(0x12a)](),
                mes_inicio >= 0x6 && mes_inicio <= 0xc
                    ? ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1))
                    : ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio)),
                (periodo = _0x27591e(0x24f) + ano_ini + _0x27591e(0x1a2) + ano_fim),
                initGraficoGeracoes(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf, periodo);
        else {
            if (_0x225fdf == _0x27591e(0x1a5))
                $(_0x27591e(0x230))[_0x27591e(0x12a)](),
                    mes_inicio >= 0x8 && mes_inicio <= 0xc
                        ? ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1))
                        : ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio)),
                    (periodo = "21/08/" + ano_ini + "\x20Ã \x2021/04/" + ano_fim),
                    initGraficoGeracoes(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf, periodo);
            else {
                if (_0x225fdf == _0x27591e(0x114))
                    initGraficoMonitoramentoHorarioDeslizamento(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf);
                else {
                    if (_0x225fdf == _0x27591e(0x260) || _0x225fdf == _0x27591e(0x199) || _0x225fdf == "491")
                        initGraficoMonitoramentoHorario(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf);
                    else {
                        if (_0x225fdf == "1141")
                            initGraficoMonitoramentoAnual(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf);
                        else {
                            if (_0x225fdf == _0x27591e(0x21f) || _0x225fdf == _0x27591e(0x1c2))
                                (periodo = "\x20"),
                                    initGraficoDiarioAnual(_0x1539cf, _0x11267a, _0x48db36, _0x225fdf, 0x1, "\x20");
                            else {
                                if (
                                    _0x225fdf == _0x27591e(0xeb) ||
                                    _0x225fdf == _0x27591e(0x18a) ||
                                    _0x225fdf == _0x27591e(0x1a4) ||
                                    _0x225fdf == _0x27591e(0x249)
                                )
                                    (periodo = "\x20"),
                                        initGraficoDiarioAnual(
                                            _0x1539cf,
                                            _0x11267a,
                                            _0x48db36,
                                            _0x225fdf,
                                            0x0,
                                            periodo
                                        );
                                else {
                                    if (_0x225fdf == _0x27591e(0x24c))
                                        mes_inicio >= 0x1 && mes_inicio <= 0x9
                                            ? ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio))
                                            : ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1)),
                                            (periodo = "01/10/" + ano_ini + _0x27591e(0x18b) + ano_fim),
                                            initGraficoDiarioAnual(
                                                _0x1539cf,
                                                _0x11267a,
                                                _0x48db36,
                                                _0x225fdf,
                                                0x1,
                                                periodo
                                            );
                                    else {
                                        periodo = null;
                                        if (_0x225fdf == "1171")
                                            mes_inicio >= 0x1 && mes_inicio <= 0x8
                                                ? ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio))
                                                : ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1)),
                                                (periodo = _0x27591e(0x129) + ano_ini + _0x27591e(0x22c) + ano_fim);
                                        else
                                            _0x225fdf == "1161" &&
                                                (mes_inicio >= 0x1 && mes_inicio <= 0x9
                                                    ? ((ano_ini = ano_inicio - 0x1), (ano_fim = ano_inicio))
                                                    : ((ano_ini = ano_inicio), (ano_fim = ano_inicio + 0x1)),
                                                (periodo = _0x27591e(0xe6) + ano_ini + "\x20Ã \x2031/03/" + ano_fim));
                                        initGraficoMonitoramentoDiario(
                                            _0x1539cf,
                                            _0x11267a,
                                            _0x48db36,
                                            _0x225fdf,
                                            periodo
                                        );
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }),
        gtag(_0xc73760(0x17b), _0xc73760(0x216), {
            menu_selecionado: _0x4fa501[0x3] + _0xc73760(0x16d) + _0x48db36,
            estacao_selecionada:
                $(_0xc73760(0x1f6))[_0xc73760(0x1fa)]() +
                _0xc73760(0x18d) +
                $(_0xc73760(0x12e))[_0xc73760(0x1fa)]() +
                "\x20(" +
                _0x48db36 +
                ")",
        });
}
function getDataSeriesDiarioAnual(_0x245f1e) {
    var _0x224529 = _0x1dda79,
        _0x10593d = nmvari_,
        _0xf12ab0 =
            $(_0x224529(0x1f6))[_0x224529(0x1fa)]() + _0x224529(0x18d) + $(_0x224529(0x12e))[_0x224529(0x1fa)](),
        _0x12fe25 = $(alertaMeteorSelected)[_0x224529(0x219)](_0x224529(0x231))[_0x224529(0x185)]("|"),
        _0x2f68cb = _0x12fe25[0x0],
        _0x28e64c = _0x12fe25[0x1],
        _0x59a7cf = $("#station-code")[_0x224529(0x1fa)]();
    if (_0x28e64c == _0x224529(0x21f) && _0x245f1e == 0x0) _0x28e64c = _0x224529(0xeb);
    else {
        if (_0x2f68cb == "29" && _0x28e64c == _0x224529(0x1c2) && _0x245f1e == 0x0) _0x28e64c = _0x224529(0x1a4);
        else {
            if (_0x2f68cb == "42" && _0x28e64c == _0x224529(0x1c2) && _0x245f1e == 0x0) _0x28e64c = "1153";
            else {
                if (_0x28e64c == _0x224529(0x24c) && _0x245f1e == 0x0) _0x28e64c = "1182";
                else {
                    if (_0x28e64c == _0x224529(0x18a) && _0x245f1e == 0x1)
                        (_0x28e64c = _0x224529(0x1c2)), (periodo = "\x20");
                    else {
                        if (_0x28e64c == _0x224529(0xeb) && _0x245f1e == 0x1) (_0x28e64c = "1151"), (periodo = "\x20");
                        else {
                            if (_0x28e64c == _0x224529(0x1a4) && _0x245f1e == 0x1) _0x28e64c = _0x224529(0x1c2);
                            else
                                _0x28e64c == _0x224529(0x24c) &&
                                    _0x245f1e == 0x1 &&
                                    ((_0x28e64c = _0x224529(0x24c)),
                                    (periodo = "01/10/" + ano_ini + _0x224529(0x18b) + ano_fim));
                        }
                    }
                }
            }
        }
    }
    $(_0x224529(0x107))[_0x224529(0x12d)](_0x224529(0x158));
    var _0x2035d6;
    (_0x2035d6 =
        _0x224529(0x1e9) +
        _0x59a7cf +
        "&cd_cultura=" +
        _0x2f68cb +
        _0x224529(0x126) +
        _0x28e64c +
        _0x224529(0x234) +
        inicio_periodo +
        _0x224529(0x136) +
        fim_periodo),
        $[_0x224529(0x21a)](_0x2035d6, function (_0x5416ad) {
            var _0xc96f90 = _0x224529,
                _0x18b3ec = JSON[_0xc96f90(0x174)](_0x5416ad);
            initGraficoDiarioAnual(_0x18b3ec, _0xf12ab0, _0x10593d, _0x28e64c, _0x245f1e, periodo);
        }),
        gtag(_0x224529(0x17b), _0x224529(0x216), {
            menu_selecionado: _0x12fe25[0x3] + _0x224529(0x16d) + _0x10593d,
            estacao_selecionada:
                $(_0x224529(0x1f6))[_0x224529(0x1fa)]() +
                "\x20:\x20" +
                $(_0x224529(0x12e))[_0x224529(0x1fa)]() +
                "\x20(" +
                _0x10593d +
                ")",
        });
}
function getDataSeriesDeslizamento(_0x675a33) {
    var _0x4d9c77 = _0x1dda79,
        _0xc0bbb1 = nmvari_,
        _0xc3e29e = $(_0x4d9c77(0x1f6))[_0x4d9c77(0x1fa)]() + "\x20:\x20" + $(_0x4d9c77(0x12e))[_0x4d9c77(0x1fa)](),
        _0x52ae2c = $(alertaMeteorSelected)[_0x4d9c77(0x219)](_0x4d9c77(0x231))[_0x4d9c77(0x185)]("|"),
        _0x521c43 = 0x0,
        _0xc366f4 = _0x52ae2c[0x1],
        _0x539036 = $(_0x4d9c77(0x1f6))[_0x4d9c77(0x1fa)]();
    _0xc366f4 == _0x4d9c77(0x22f) && (_0xc366f4 = _0x4d9c77(0x114));
    $(_0x4d9c77(0x107))[_0x4d9c77(0x12d)](_0x4d9c77(0x158));
    var _0x4aa31f;
    if (_0x675a33 == 0x0)
        _0x4aa31f =
            _0x4d9c77(0x203) +
            _0x539036 +
            _0x4d9c77(0x1d1) +
            _0x521c43 +
            "&cd_variavel=" +
            _0xc366f4 +
            _0x4d9c77(0x234) +
            inicio_periodo +
            _0x4d9c77(0x136) +
            fim_periodo;
    else
        _0x675a33 == 0x1 &&
            (_0x4aa31f =
                "grafico-monitoramento-horario-deslizamento.jsp?cd_estacao=" +
                _0x539036 +
                _0x4d9c77(0x1d1) +
                _0x521c43 +
                _0x4d9c77(0x126) +
                _0xc366f4 +
                _0x4d9c77(0x234) +
                inicio_periodo +
                _0x4d9c77(0x136) +
                fim_periodo);
    $["post"](_0x4aa31f, function (_0x1a23fc) {
        var _0x44704b = JSON["parse"](_0x1a23fc);
        if (_0x675a33 == 0x0) initGraficoMonitoramentoHorario(_0x44704b, _0xc3e29e, _0xc0bbb1, _0xc366f4);
        else
            _0x675a33 == 0x1 && initGraficoMonitoramentoHorarioDeslizamento(_0x44704b, _0xc3e29e, _0xc0bbb1, _0xc366f4);
    }),
        gtag(_0x4d9c77(0x17b), _0x4d9c77(0x216), {
            menu_selecionado: _0x52ae2c[0x3] + _0x4d9c77(0x16d) + _0xc0bbb1,
            estacao_selecionada:
                $(_0x4d9c77(0x1f6))["text"]() +
                _0x4d9c77(0x18d) +
                $(_0x4d9c77(0x12e))["text"]() +
                "\x20(" +
                _0xc0bbb1 +
                ")",
        });
}
function tabela(_0x1af5a6) {
    var _0x2109da = _0x1dda79,
        _0x443073 = $("#station-code")["text"]() + "\x20:\x20" + $("#station-name")[_0x2109da(0x1fa)](),
        _0x1c4c4d = $(_0x2109da(0x1f6))["text"](),
        _0x4cffba = "",
        _0x383695 = 0x0,
        _0x2490bd = 0x0,
        _0x5303eb = 0x0;
    if (_0x1af5a6 == "10812") (_0x1af5a6 = "1081"), (_0x4cffba = _0x2109da(0x142));
    else {
        if (_0x1af5a6 == _0x2109da(0x114)) _0x4cffba = _0x2109da(0x142);
        else {
            if (_0x1af5a6 == _0x2109da(0x1ad) || _0x1af5a6 == "92") _0x4cffba = _0x2109da(0x1e6);
            else
                (_0x1af5a6 == "9991" ||
                    _0x1af5a6 == _0x2109da(0x156) ||
                    _0x1af5a6 == _0x2109da(0x1a5) ||
                    _0x1af5a6 == "81" ||
                    _0x1af5a6 == "82" ||
                    _0x1af5a6 == "22") &&
                    (_0x4cffba = _0x2109da(0x17a));
        }
    }
    divMeteo("idClimo", _0x4cffba),
        (nameDIV = _0x4cffba),
        (document[_0x2109da(0x10e)](_0x2109da(0xfb))[_0x2109da(0xe7)] = "");
    var _0x4a3133 = document[_0x2109da(0x23a)](_0x2109da(0x15d));
    _0x4a3133["setAttribute"]("id", _0x2109da(0x22b));
    var _0x2be908 = _0x2109da(0x248) + nmestaclick + _0x2109da(0x18d) + _0x1c4c4d;
    (_0x4a3133[_0x2109da(0x150)] += _0x2109da(0x180)),
        (_0x4a3133[_0x2109da(0xe7)] = _0x2be908),
        document["getElementById"](_0x2109da(0x1c3))[_0x2109da(0x253)](_0x4a3133),
        (titidDiv = _0x2be908);
    var _0x342c79 = document["createElement"](_0x2109da(0x15d));
    (_0x342c79[_0x2109da(0xe7)] = _0x2109da(0x12f)),
        document[_0x2109da(0x10e)](_0x2109da(0xfb))[_0x2109da(0x253)](_0x342c79);
    var _0x59fee2 =
        _0x2109da(0x172) +
        _0x1c4c4d +
        _0x2109da(0x1d1) +
        _0x383695 +
        _0x2109da(0x25e) +
        _0x4cffba +
        _0x2109da(0x126) +
        _0x1af5a6 +
        _0x2109da(0x14f) +
        _0x2490bd +
        _0x2109da(0x131) +
        inicio_periodo +
        _0x2109da(0x136) +
        fim_periodo +
        _0x2109da(0x155) +
        _0x5303eb +
        _0x2109da(0x1fe) +
        _0x443073;
    $[_0x2109da(0x21a)](_0x59fee2, function (_0x5094be) {
        var _0x5da7e8 = _0x2109da,
            _0x15809a = _0x5094be[_0x5da7e8(0x1e8)](new RegExp("\x5cn", "g"), "");
        if (_0x5094be[_0x5da7e8(0x207)]() != "") {
            if (_0x15809a != "Tente\x20Novamente") {
                document[_0x5da7e8(0x10e)](_0x5da7e8(0xfb))[_0x5da7e8(0x105)](_0x342c79),
                    (_0x342c79 = document[_0x5da7e8(0x23a)]("DIV")),
                    (_0x342c79[_0x5da7e8(0x150)] += _0x5da7e8(0x104));
                var _0x30b872 = 0x20 + 0x28 + 0x2;
                (_0x342c79["style"]["cssText"] = "height:" + (sizeY - _0x30b872) + "px;"),
                    (_0x342c79["innerHTML"] = _0x5094be),
                    document["getElementById"](_0x5da7e8(0x1c3))["appendChild"](_0x342c79);
                try {
                    document[_0x5da7e8(0x10e)](_0x5da7e8(0x212))[_0x5da7e8(0x1cc)][_0x5da7e8(0x1e3)] =
                        parseInt(sizeX - 0x1e) + "px";
                } catch (_0x35c28c) {}
            } else document[_0x5da7e8(0x10e)](_0x5da7e8(0xfb))["innerHTML"] = _0x5da7e8(0x1ea);
        } else
            document["getElementById"](_0x5da7e8(0xfb))[_0x5da7e8(0x105)](_0x342c79),
                (_0x342c79 = document[_0x5da7e8(0x23a)](_0x5da7e8(0x15d))),
                (_0x342c79[_0x5da7e8(0xe7)] = _0x5da7e8(0x154)),
                document[_0x5da7e8(0x10e)]("idClimo")[_0x5da7e8(0x253)](_0x342c79);
    });
}
function updateChart() {
    var _0x1f4172 = _0x1dda79,
        _0x8ca298 = $("#list-alertas\x20.list-selected")["text"]();
    if (_0x8ca298 !== "" && _0x8ca298 !== null) getDataSeriesDoenca();
    else {
        if (menu_selecionado == "horario") getDataSeriesHorario();
        else {
            if (menu_selecionado == "diarios") getDataSeriesDiario();
            else menu_selecionado == _0x1f4172(0x1ee) && getDataSeriesMonitoramento();
        }
    }
}
function delizamentoChart(_0x3bf356) {
    if (_0x3bf356 == 0x1) getDataSeriesDeslizamento(0x1);
    else _0x3bf356 == 0x0 && getDataSeriesDeslizamento(0x0);
}
$("#btn-grafico")["click"](function () {
    var _0x583a0d = _0x1dda79;
    try {
        document[_0x583a0d(0x242)][_0x583a0d(0x105)](document[_0x583a0d(0x10e)](_0x583a0d(0x1c3)));
    } catch (_0x4bcde4) {}
    try {
        document["getElementById"]("produ2_")["style"][_0x583a0d(0x25b)] = _0x583a0d(0x1af);
    } catch (_0x5e4ba4) {}
    try {
        document[_0x583a0d(0x10e)](_0x583a0d(0x1ba))[_0x583a0d(0x1cc)][_0x583a0d(0x25b)] = _0x583a0d(0x1af);
    } catch (_0x117494) {}
    $(_0x583a0d(0x1fc))[_0x583a0d(0x1c9)](), janelaArrastavel(), updateChart();
}),
    $(_0x1dda79(0xe8))[_0x1dda79(0x137)](function () {
        var _0x4c2c5d = _0x1dda79;
        $(_0x4c2c5d(0x1fc))[_0x4c2c5d(0x192)]();
    });
function initGraficoDoenca(_0x1fe761, _0x473160, _0x4e9510, _0x10fce9) {
    var _0x2d29c8 = _0x1dda79,
        _0x8d242a = new Highcharts[_0x2d29c8(0x128)]({
            chart: { zoomType: "x", type: "spline", renderTo: _0x2d29c8(0x1f3) },
            title: { text: _0x473160, style: { fontSize: "13px", color: _0x2d29c8(0x244) } },
            subtitle: {
                text: _0x10fce9 + ":\x20" + _0x4e9510 + "\x0a",
                style: { fontSize: "12px", color: _0x2d29c8(0x244) },
            },
            colors: [_0x2d29c8(0x205)],
            xAxis: {
                labels: { style: { fontSize: _0x2d29c8(0x115) } },
                type: "datetime",
                dateTimeLabelFormats: { month: _0x2d29c8(0x1b3), year: "%b" },
                title: { text: null },
                labels: { style: { fontSize: _0x2d29c8(0x213) } },
            },
            yAxis: {
                title: { text: null },
                labels: { enabled: ![], style: { fontSize: _0x2d29c8(0x115) } },
                min: 0x0,
                max: 0x6,
                minorGridLineWidth: 0x0,
                gridLineWidth: 0x0,
                alternateGridColor: null,
                plotBands: [
                    {
                        from: 0x0,
                        to: 0x1,
                        color: shadeColor2("#808080", 0.2),
                        label: { text: _0x2d29c8(0x211), y: 0x0, style: { color: _0x2d29c8(0x17e), fontSize: "11px" } },
                    },
                    {
                        from: 0x1,
                        to: 0x2,
                        color: _0x2d29c8(0x165),
                        label: { text: "Sem\x20Risco", y: 0x0, style: { color: _0x2d29c8(0x17e), fontSize: "11px" } },
                    },
                    {
                        from: 0x2,
                        to: 0x3,
                        color: _0x2d29c8(0x18c),
                        label: {
                            text: _0x2d29c8(0x1da),
                            y: 0x0,
                            style: { color: _0x2d29c8(0x17e), fontSize: _0x2d29c8(0x240) },
                        },
                    },
                    {
                        from: 0x3,
                        to: 0x4,
                        color: _0x2d29c8(0x109),
                        label: {
                            text: _0x2d29c8(0x1d6),
                            y: 0x0,
                            style: { color: _0x2d29c8(0x17e), fontSize: _0x2d29c8(0x240) },
                        },
                    },
                    {
                        from: 0x4,
                        to: 0x5,
                        color: _0x2d29c8(0xe9),
                        label: {
                            text: _0x2d29c8(0x10a),
                            y: 0x0,
                            style: { color: _0x2d29c8(0x17e), fontSize: _0x2d29c8(0x240) },
                        },
                    },
                    {
                        from: 0x5,
                        to: 0x6,
                        color: "#005dff",
                        label: { text: _0x2d29c8(0xf7), y: 0x0, style: { color: "#111", fontSize: _0x2d29c8(0x240) } },
                    },
                ],
            },
            tooltip: {
                formatter: function () {
                    var _0x4e5cb0 = _0x2d29c8,
                        _0x3b8b82 = "",
                        _0x59e701 = Highcharts["dateFormat"]("%e\x20%b", this["x"]);
                    if (
                        this[_0x4e5cb0(0xea)][_0x4e5cb0(0x20c)] &&
                        this[_0x4e5cb0(0xea)][_0x4e5cb0(0x20c)][_0x4e5cb0(0xfa)]
                    ) {
                        var _0x5a0563 = this[_0x4e5cb0(0xea)][_0x4e5cb0(0x20c)][_0x4e5cb0(0xfa)][_0x4e5cb0(0x1e8)](
                                /^url\(|\)$/g,
                                ""
                            ),
                            _0xd687f8 = /fases-lua\/(.*)16x16/g,
                            _0x4b6cfb = _0xd687f8["exec"](_0x5a0563)[0x1][_0x4e5cb0(0x1e8)]("-", "\x20");
                        (_0x3b8b82 = _0x4e5cb0(0x257) + _0x5a0563 + _0x4e5cb0(0x11a)),
                            (_0x59e701 += _0x4e5cb0(0x256) + _0x3b8b82 + "\x20" + _0x4b6cfb);
                    }
                    return _0x59e701;
                },
                style: { fontSize: _0x2d29c8(0x19a) },
                useHTML: !![],
                crosshairs: !![],
            },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [{ showInLegend: ![], data: _0x1fe761 }],
            navigation: { menuItemStyle: { fontSize: _0x2d29c8(0x240) } },
        });
}
function initGraficoBovinoHorario(_0x294c46, _0x65aed0, _0x925195, _0x42991e, _0xe189b7, _0x6c0a2a) {
    var _0x3f3dd6 = _0x1dda79,
        _0x240c95 = null,
        _0x599375 = null,
        _0x1be647 = null,
        _0x5c1d7e = null,
        _0xb2efba = null,
        _0x34d674 = null,
        _0x2b38ca = null,
        _0x4f4b39 = null,
        _0xe2bd4b = null,
        _0x338939 = null,
        _0xa22305 = null;
    (_0x599375 = _0x3f3dd6(0x178)),
        (_0x5c1d7e = "Pequeno"),
        (_0x34d674 = _0x3f3dd6(0x1fb)),
        (_0x4f4b39 = _0x3f3dd6(0x1b5)),
        (_0x338939 = _0x3f3dd6(0x23d)),
        (_0x1be647 = _0x3f3dd6(0x1f2)),
        (_0xb2efba = _0x3f3dd6(0xfc)),
        (_0x2b38ca = _0x3f3dd6(0x124)),
        (_0xe2bd4b = _0x3f3dd6(0x16c)),
        (_0xa22305 = "#FF0000"),
        (_0x240c95 = _0x3f3dd6(0x195));
    var _0x55a608 = new Highcharts["Chart"]({
        chart: { zoomType: "x", type: _0x3f3dd6(0x1a6), renderTo: _0x3f3dd6(0x1f3), height: "350px" },
        title: { text: _0x65aed0, style: { fontSize: _0x3f3dd6(0x134), color: _0x3f3dd6(0x244) } },
        subtitle: {
            text: _0x42991e + ":\x20" + _0x925195 + "\x0a",
            style: { fontSize: _0x3f3dd6(0x19a), color: _0x3f3dd6(0x244) },
        },
        colors: [_0x3f3dd6(0x205)],
        xAxis: {
            labels: { style: { fontSize: _0x3f3dd6(0x115) } },
            type: _0x3f3dd6(0x166),
            dateTimeLabelFormats: { month: _0x3f3dd6(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            title: { text: null },
            labels: { enabled: ![], style: { fontSize: "9px" } },
            min: 0x0,
            max: 0x6,
            minorGridLineWidth: 0x0,
            gridLineWidth: 0x0,
            alternateGridColor: null,
            plotBands: [
                {
                    from: 0x0,
                    to: 0x1,
                    color: shadeColor2(_0x3f3dd6(0x1ce), 0.2),
                    label: {
                        text: _0x3f3dd6(0x211),
                        y: 0x0,
                        style: { color: _0x3f3dd6(0x17e), fontSize: _0x3f3dd6(0x240) },
                    },
                },
                {
                    from: 0x1,
                    to: 0x2,
                    color: _0x1be647,
                    label: { text: _0x599375, y: 0x0, style: { color: _0x3f3dd6(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x2,
                    to: 0x3,
                    color: _0xb2efba,
                    label: { text: _0x5c1d7e, y: 0x0, style: { color: _0x3f3dd6(0x17e), fontSize: _0x3f3dd6(0x240) } },
                },
                {
                    from: 0x3,
                    to: 0x4,
                    color: _0x2b38ca,
                    label: { text: _0x34d674, y: 0x0, style: { color: _0x3f3dd6(0x17e), fontSize: _0x3f3dd6(0x240) } },
                },
                {
                    from: 0x4,
                    to: 0x5,
                    color: _0xe2bd4b,
                    label: { text: _0x4f4b39, y: 0x0, style: { color: _0x3f3dd6(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x5,
                    to: 0x6,
                    color: _0xa22305,
                    label: { text: _0x338939, y: 0x0, style: { color: _0x3f3dd6(0x17e), fontSize: _0x3f3dd6(0x240) } },
                },
            ],
        },
        legend: { enabled: !![], layout: _0x3f3dd6(0x1ca), align: _0x3f3dd6(0x198), verticalAlign: _0x3f3dd6(0x1a1) },
        tooltip: {
            formatter: function () {
                var _0x20a633 = _0x3f3dd6,
                    _0x324cca = Highcharts[_0x20a633(0x1c1)]("%e\x20%b\x20%y\x20%H:%M", this["x"]);
                _0x324cca += _0x20a633(0x256) + _0x240c95 + this["point"][_0x20a633(0x20c)][_0x20a633(0x1e5)];
                if (this["series"][_0x20a633(0x14a)] === _0x20a633(0xf9)) _0x324cca += _0x20a633(0x10f);
                else this[_0x20a633(0x157)][_0x20a633(0x14a)] === "ITU\x20Previsto" && (_0x324cca += _0x20a633(0x218));
                return _0x324cca;
            },
            useHTML: !![],
            crosshairs: !![],
        },
        plotOptions: {
            spline: { lineWidth: 0x2, states: { hover: { lineWidth: 0x3 } }, marker: { enabled: !![], radius: 0x3 } },
        },
        series: [
            {
                name: _0x3f3dd6(0xf9),
                showInLegend: !![],
                data: _0x294c46,
                dashStyle: _0x3f3dd6(0x132),
                fontSize: _0x3f3dd6(0x179),
                marker: { enabled: ![] },
            },
            {
                name: _0x3f3dd6(0x169),
                showInLegend: !![],
                data: _0x6c0a2a,
                color: "#FF0000",
                dashStyle: _0x3f3dd6(0x221),
                fontSize: _0x3f3dd6(0x179),
                connectNulls: ![],
                marker: { enabled: ![] },
            },
        ],
        exporting: {
            buttons: {
                contextButton: { enabled: !![] },
                tabelaButton: {
                    text: "Tabela\x20ITU",
                    _titleKey: "Tabela\x20ITU",
                    onclick: function () {
                        tabela(_0xe189b7);
                    },
                    theme: {
                        fill: _0x3f3dd6(0x1cd),
                        stroke: "#888",
                        r: 0x4,
                        style: { color: _0x3f3dd6(0x1a0), fontWeight: "bold" },
                    },
                    y: 0x127,
                    x: -0x50,
                },
            },
        },
        navigation: { menuItemStyle: { fontSize: _0x3f3dd6(0x240) } },
    });
}
function initGraficoDoencaMunic(_0x2b9477, _0x381e8b, _0x3e0517, _0x160a69, _0x7c1136) {
    var _0x162b2f = _0x1dda79,
        _0x46a4fa = new Highcharts["Chart"]({
            chart: { zoomType: "x", type: _0x162b2f(0x1a6), renderTo: _0x162b2f(0x1f3) },
            title: {
                text: _0x162b2f(0x120) + _0x381e8b + _0x162b2f(0x256) + _0x162b2f(0xe4) + _0x7c1136,
                style: { fontSize: _0x162b2f(0x134), color: _0x162b2f(0x244) },
            },
            subtitle: {
                text: _0x160a69 + ":\x20" + _0x3e0517 + "\x0a",
                style: { fontSize: "12px", color: _0x162b2f(0x244) },
            },
            colors: [_0x162b2f(0x205)],
            xAxis: {
                labels: { style: { fontSize: _0x162b2f(0x115) } },
                type: _0x162b2f(0x166),
                dateTimeLabelFormats: { month: _0x162b2f(0x1b3), year: "%b" },
                title: { text: null },
            },
            yAxis: {
                title: { text: null },
                labels: { enabled: ![], style: { fontSize: _0x162b2f(0x115) } },
                min: 0x0,
                max: 0x4,
                minorGridLineWidth: 0x0,
                gridLineWidth: 0x0,
                alternateGridColor: null,
                plotBands: [
                    {
                        from: 0x0,
                        to: 0x1,
                        color: shadeColor2(_0x162b2f(0x1ce), 0.2),
                        label: {
                            text: _0x162b2f(0x1c6),
                            y: 0x0,
                            style: { color: _0x162b2f(0x17e), fontSize: _0x162b2f(0x240) },
                        },
                    },
                    {
                        from: 0x1,
                        to: 0x2,
                        color: _0x162b2f(0xe9),
                        label: { text: _0x162b2f(0x16b), y: 0x0, style: { color: _0x162b2f(0x17e), fontSize: "11px" } },
                    },
                    {
                        from: 0x2,
                        to: 0x3,
                        color: _0x162b2f(0x165),
                        label: {
                            text: "Negativo",
                            y: 0x0,
                            style: { color: _0x162b2f(0x17e), fontSize: _0x162b2f(0x240) },
                        },
                    },
                    {
                        from: 0x3,
                        to: 0x4,
                        color: _0x162b2f(0xfc),
                        label: { text: _0x162b2f(0x24d), y: 0x0, style: { color: "#111", fontSize: _0x162b2f(0x240) } },
                    },
                ],
            },
            tooltip: {
                formatter: function () {
                    var _0x1faabd = _0x162b2f,
                        _0x2f16e2 = "",
                        _0x586821 = Highcharts[_0x1faabd(0x1c1)]("%e\x20%b", this["x"]);
                    if (
                        this[_0x1faabd(0xea)][_0x1faabd(0x20c)] &&
                        this[_0x1faabd(0xea)][_0x1faabd(0x20c)][_0x1faabd(0xfa)]
                    ) {
                        var _0xf9bf50 = this[_0x1faabd(0xea)][_0x1faabd(0x20c)][_0x1faabd(0xfa)][_0x1faabd(0x1e8)](
                                /^url\(|\)$/g,
                                ""
                            ),
                            _0x2fcab2 = /fases-lua\/(.*)16x16/g,
                            _0xa0efde = _0x2fcab2[_0x1faabd(0x251)](_0xf9bf50)[0x1][_0x1faabd(0x1e8)]("-", "\x20");
                        (_0x2f16e2 = "<img\x20src=\x22" + _0xf9bf50 + _0x1faabd(0x11a)),
                            (_0x586821 += _0x1faabd(0x256) + _0x2f16e2 + "\x20" + _0xa0efde);
                    }
                    return _0x586821;
                },
                style: { fontSize: _0x162b2f(0x19a) },
                useHTML: !![],
                crosshairs: !![],
            },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [{ showInLegend: ![], data: _0x2b9477 }],
            exporting: {
                buttons: {
                    contextButton: { enabled: !![] },
                    tabelaButton: {
                        text: _0x162b2f(0x112),
                        _titleKey: _0x162b2f(0x15c),
                        onclick: function () {
                            tabela(0x5c);
                        },
                        theme: {
                            fill: "#fff",
                            stroke: "#888",
                            r: 0x4,
                            style: { color: _0x162b2f(0x1a0), fontWeight: _0x162b2f(0x121) },
                        },
                        y: 0x3,
                        x: -0x50,
                    },
                },
            },
            navigation: { menuItemStyle: { fontSize: _0x162b2f(0x240) } },
        });
}
function _0x2ef3() {
    var _0x485da7 = [
        "<img\x20src=\x22./img/loading3.gif\x22\x20width=100\x20height=100/>",
        "setOptions",
        "&data=",
        "ShortDot",
        "T(Â°C)\x20Solo\x2020cm",
        "13px",
        "\x20a\x20",
        "&data_fim=",
        "click",
        "left",
        "Huglin\x20(01/10\x20a\x2031/03):\x20",
        "1193",
        "931",
        ":visible",
        "grafico-horario.jsp?cd_estacao=",
        "MarÃ§o",
        "FMA-Risco\x20Inc.\x20(Ã­ndice):\x20",
        "<div\x20style=\x22margin:\x202px;\x22>Dias\x20Acumulados&nbsp;&nbsp;<img\x20src\x20=\x20\x22https://ciram.epagri.sc.gov.br/agroconnect/img/geada.png\x22\x20width\x20=\x20\x2218px\x22\x20height\x20=\x20\x2218px\x22\x20;\x22>&nbsp;&nbsp;Dia\x20com\x20Temp.\x20MÃ­nima\x20<=\x203Â°C</div>",
        "Muito\x20Frio",
        "dados_risco_deslizamento",
        "358896JXuLHr",
        "GrÃ¡fico\x20EvoluÃ§Ã£o",
        "HF\x20MÃ©dia",
        "431",
        "7038960vsvxRE",
        "Noite\x20Quente\x20>16Â°C\x20e\x20<=18Â°C",
        "Total\x20de\x20dias",
        "name",
        "183",
        "\x20dias",
        "#bada55",
        "291",
        "&grupo=",
        "className",
        "PrecipitaÃ§Ã£o\x20Normal\x20(mm)(INMET)",
        "Acumulado\x20de\x20Horas\x20de\x20Frio",
        "Seca\x20Forte\x20IS+2",
        "<center><p\x20class=\x22semDadosProduto\x22>NÃ£o\x20Existem\x20Dados\x20Suficiente\x20para\x20Confeccionar\x20este\x20Produto\x20para\x20esta\x20EstaÃ§Ã£o</p></center>",
        "&nhoras=",
        "9994",
        "series",
        "<img\x20src=\x27img/loading3.gif\x27\x20class=\x27grafico-loading\x27>",
        "21087638BakdpY",
        "Chuva\x20Leve\x20(<5mm/h)",
        "Domingo",
        "Tabela\x20GeraÃ§Ãµes",
        "DIV",
        "grafico-geracoes.jsp?cd_estacao=",
        "3-4\x20Dias\x20TempMax\x20>=\x2035Â°C",
        "substring",
        "0-2\x20Dias\x20TempMax\x20>=\x2035Â°C",
        "rgba(156,\x2058,\x2058)",
        "GrÃ¡fico\x20Risco",
        "1023",
        "#3bcf3e",
        "datetime",
        "#ddd",
        "3\x20Dias\x20Precip\x20>\x205mm",
        "ITU\x20Previsto",
        "T(Â°C)\x20Solo\x2030cm",
        "Positivo",
        "#B97A57",
        "\x20-\x20",
        "391",
        "1171",
        "Temperado",
        "Setembro",
        "busca-outros-produtos.jsp?cd_estacao=",
        "#ce39ba",
        "parse",
        "Mostra\x20grÃ¡fico\x20Anual",
        "Julho",
        "Ãndice\x20de\x20IncidÃªncia:\x20",
        "Nulo",
        "19px",
        "dados_geracoes",
        "event",
        "15tAkLrE",
        "Noite\x20Temperada\x20>14Â°C\x20e\x20<=16Â°C",
        "#111",
        "concat",
        "\x20nmdiv",
        "TerÃ§a",
        "Set",
        "01/01/",
        "alerta",
        "split",
        "Fevereiro",
        "Chuva\x20Forte\x20(25\x20a\x2049,9mm/h)",
        "Chuva\x20Muito\x20Forte\x20(>=50mm/h)",
        "29100",
        "1153",
        "\x20Ã \x2031/03/",
        "#ffff03",
        "\x20:\x20",
        "grafico-doenca.jsp?cd_estacao=",
        "999",
        "1141",
        "days",
        "fadeOut",
        "HF\x20MÃ­nimo",
        "{value:.,0f}",
        "ITU:\x20",
        "Muito\x20Quente",
        "1251",
        "center",
        "271",
        "12px",
        "endOf",
        "Abril",
        "Horas\x20de\x20Frio\x20<=\x207.2ÂºC",
        "T(Â°C)\x20Solo\x2050cm",
        "#4056c4",
        "#000",
        "bottom",
        "\x20Ã \x2023/06/",
        "5-6\x20Dias\x20TempMax\x20>=\x2035Â°C",
        "1155",
        "9996",
        "spline",
        "#005dff",
        "Total\x20HF:\x20",
        "Precip.\x20(mm):\x20",
        "some_key2",
        "Mostra\x20outro\x20tipo\x20de\x20grÃ¡fico",
        "#list-alertas\x20.list-selected",
        "462",
        "Novembro",
        "none",
        "Dia\x20Precip\x20>\x205mm",
        "valor",
        "busca-normal.jsp?cd_estacao=",
        "%e\x20%b",
        "182",
        "Alto",
        "2082UTlmJC",
        "YYYY",
        "chart",
        "Jul",
        "photo",
        "Vento\x20Max\x2027\x20a\x2034.9km/h",
        "109724QCoXRM",
        "Cigarrinha-do-Milho\x20-\x20NÃºmero\x20de\x20GeraÃ§Ãµes",
        "Jan",
        "9991",
        "366580TZbQHJ",
        "dateFormat",
        "1154",
        "idClimo",
        "10LYlxNs",
        "Noite\x20Fria\x20>12Â°C\x20e\x20<=14Â°C",
        "NÃ£o\x20Avaliado",
        "#000000",
        "1231",
        "toggle",
        "horizontal",
        "Temp.\x20MÃ©dia\x2015Â°C\x20a\x2018,9Â°C",
        "style",
        "#fff",
        "#808080",
        "down",
        "Janeiro",
        "&cd_cultura=",
        "#EB2A94",
        "Spodoptera\x20-\x20NÃºmero\x20de\x20GeraÃ§Ãµes",
        "substr",
        "{value}",
        "Risco\x20Moderado",
        "Noite\x20Muito\x20Quente\x20>18Â°C",
        "Noite\x20Muito\x20Fria\x20<=12Â°C",
        "day",
        "Risco\x20Leve",
        "colors",
        "Salvar\x20imagem\x20em\x20JPEG",
        "Temp.\x20MÃ©dia\x20>\x2028Â°C\x20ou\x20Temp.\x20MÃ©dia\x20<\x2015Â°C",
        "411",
        "301",
        "31/12/",
        "12481TeJuNo",
        "startOf",
        "width",
        "#FF6F00",
        "indice",
        "dados_doenca",
        "Nov",
        "replace",
        "grafico-monitoramento.jsp?cd_estacao=",
        "<br><div\x20class=\x22semDadosProduto\x22>Tente\x20novamente</div>",
        "0,06\x20Ã \x201,0\x20E.\x20Desejada",
        "#btn-grafico",
        "Ãndice):\x20",
        "monitoramento",
        "PrecipitaÃ§Ã£o\x2096hrs.",
        "enableMouseTracking",
        "Vento\x20Max\x20<\x2020km/h",
        "#39CE3C",
        "grafico-doenca",
        "grafico-monitoramento-horario-deslizamento.jsp?cd_estacao=",
        "DD-MM-YYYY",
        "#station-code",
        "Temperado\x20Quente",
        "Para",
        "Personalizado",
        "text",
        "MÃ©dio",
        "#grafico",
        "Moderado-Fraco\x20(20\x20a\x2049km/h)",
        "&idestacao=",
        "var-meteor",
        "\x20DuraÃ§Ã£o:\x20",
        "Calmo-Brisa\x20Fraca\x20(<1\x20a\x2019km/h)",
        "grafico-diario.jsp?cd_estacao=",
        "grafico-monitoramento-horario.jsp?cd_estacao=",
        "Frio",
        "#434348",
        "Temperatura\x20Solo",
        "trim",
        "512025PrVAXm",
        "Exportar",
        "middle",
        "toUpperCase",
        "marker",
        "Temp.\x20MÃ©dia\x20das\x20MÃ­nimas\x20de\x20MarÃ§o/",
        "SÃ¡bado",
        "Seca\x20Moderada\x20IS+1",
        "Temp.\x20MÃ©dia\x2019Â°C\x20a\x2023,9Â°C",
        "EstaÃ§Ã£o\x20Sem\x20Dados",
        "tabelaprod",
        "10px",
        "GeraÃ§Ã£o:\x20",
        "apply",
        "Grafico",
        "stringify",
        "<br/><span\x20style=\x22color:red\x22>â—</span>\x20ITU\x20Previsto",
        "data",
        "post",
        "(ÂºC)",
        "Subumido\x20IS-1",
        "Noite\x20Temperada\x20>14Â°C\x20e\x20<=18Â°C",
        "Agosto",
        "1151",
        "Salvar\x20imagem\x20em\x20PNG",
        "LongDash",
        "571",
        "341",
        "slideDown",
        "Vento\x20Max\x2020\x20a\x2026.9km/h",
        "21/06/",
        "Mostra\x20grÃ¡fico\x20DiÃ¡rio",
        "horario",
        "Jun",
        "GeraÃ§Ãµes",
        "_NMDIV",
        "\x20Ã \x2031/05/",
        "30/09/",
        "9641",
        "10812",
        "#grafico-estacao-periodo",
        "meteorologico",
        "1013",
        "Acumulado\x20no\x20perÃ­odo\x20de\x2001/01\x20a\x2031/12/",
        "&data_inicio=",
        "871",
        "PrecipitaÃ§Ã£o\x2024hrs.",
        "Imprimir\x20GrÃ¡fico",
        "PrecipitaÃ§Ã£o\x2024hrs",
        "AtÃ©",
        "createElement",
        "1161",
        "Noite\x20Quente\x20>18Â°C",
        "Muito\x20Alto",
        "T(Â°C)\x20Solo\x2010cm",
        "#088224",
        "11px",
        "1221",
        "body",
        "grafico-acum-diario.jsp?cd_estacao=",
        "#484747",
        "Sem\x20Risco",
        "HF\x20MÃ¡ximo",
        "Quente",
        "<i\x20class=\x22fa\x20fa-flag\x22\x20style=\x22margin-right:\x204px;\x22></i>",
        "1182",
        "#888",
        "Maio",
        "1181",
        "Sintoma\x20Planta",
        "2\x20Dias\x20Precip\x20>\x205mm",
        "24/06/",
        "%m/%y",
        "exec",
        "Cancelar",
        "appendChild",
        "DD\x20MMM\x20YYYY",
        "right",
        "<br/>",
        "<img\x20src=\x22",
        "Salvar\x20imagem\x20em\x20SVG",
        "1313",
        "1041",
        "display",
        "silver",
        "1052",
        "&produto=",
        "-zoom",
        "1091",
        "0,04\x20Ã \x200,06\x20E.\x20Normal",
        "line",
        "daterangepicker",
        "add",
        "wrap",
        "subtract",
        "MunicÃ­pio:\x20",
        "setItemEvents",
        "01/10/",
        "innerHTML",
        "#hide-grafico",
        "#ff0303",
        "point",
        "1152",
        "weekdaysMin",
        "292",
        "Mostra\x20tabela\x20alertas",
        "PrecipitaÃ§Ã£o\x20Normal\x20(INMET)",
        "1051",
        "GrÃ¡fico\x20Ãndice\x20Anual",
        "%e\x20%b\x20%y",
        "%e\x20%b\x20%y\x20%H:%M",
        "show",
        ">=\x207\x20Dias\x20com\x20TempMax\x20>=\x2035Â°C",
        "Out",
        "Precip.24hrs\x20maior\x2025mm",
        "getOptions",
        "ITU\x20Real",
        "symbol",
        "lidClimo",
        "#FFFF00",
        "331",
        "#FFFFFF",
        "#FF0000",
        "month",
        "Mai",
        "vertical",
        "Ciclo:\x20",
        "\x20includeData",
        "removeChild",
        "1053",
        "#grafico-doenca",
        "format",
        "#ff9a03",
        "Risco\x20Severo",
        "Ãšmido\x20IS-2",
        "63IOHpbM",
        "350px",
        "getElementById",
        "<br/><span\x20style=\x22color:black\x22>â—</span>\x20ITU\x20Real",
        "1063",
        "Pequeno",
        "Tabela",
        "Fev",
        "1081",
        "9px",
        "some_key",
        "491",
        "Ago",
        "SVSD:\x20",
        "\x22\x20alt=\x22Marker\x22\x20/>",
        "Salvar\x20documento\x20PDF",
        "Outubro",
        "#53b0db",
        "Junho",
        "diarios",
        "Ponto:\x20",
        "bold",
        "top",
        "PrecipitaÃ§Ã£o\x2096hrs.:\x20",
        "#FF9900",
        ">=\x204\x20Dias\x20Precip\x20>\x205mm",
        "&cd_variavel=",
        "Aplicar",
        "Chart",
        "01/09/",
        "hide",
        "Vento\x20Max\x20>\x2035km/h",
        "DD/MM/YYYY",
        "html",
        "#station-name",
    ];
    _0x2ef3 = function () {
        return _0x485da7;
    };
    return _0x2ef3();
}
function initGraficoDoencaHorario(_0x35cb7d, _0x3d8527, _0x1cb194, _0x30f552, _0x1ab48a) {
    var _0x34794e = _0x1dda79,
        _0x383eeb = null,
        _0x599ba2 = null,
        _0x41dc6f = null,
        _0x3ca457 = null,
        _0x327311 = null,
        _0x27fd1c = null,
        _0x4b8aee = null,
        _0x4b329a = null,
        _0x15702a = null,
        _0x4721fb = null,
        _0x2ce21e = null,
        _0x1569b3 = null,
        _0x58a1c5 = null;
    if (_0x1ab48a == _0x34794e(0x146))
        (_0x599ba2 = _0x34794e(0x178)),
            (_0x3ca457 = _0x34794e(0x111)),
            (_0x27fd1c = _0x34794e(0x1fb)),
            (_0x4b329a = _0x34794e(0x1b5)),
            (_0x4721fb = _0x34794e(0x23d)),
            (_0x41dc6f = "#39CE3C"),
            (_0x327311 = _0x34794e(0xfc)),
            (_0x4b8aee = _0x34794e(0x124)),
            (_0x15702a = _0x34794e(0x1d2)),
            (_0x2ce21e = _0x34794e(0xff)),
            (_0x383eeb = "Entalpia:\x20");
    else
        (_0x1ab48a == _0x34794e(0x1b4) || _0x1ab48a == _0x34794e(0x14b) || _0x1ab48a == _0x34794e(0xed)) &&
            ((_0x599ba2 = _0x34794e(0x245)),
            (_0x3ca457 = _0x34794e(0x1da)),
            (_0x27fd1c = "Risco\x20Moderado"),
            (_0x4b329a = _0x34794e(0x10a)),
            (_0x4721fb = _0x34794e(0xf7)),
            (_0x41dc6f = _0x34794e(0x165)),
            (_0x327311 = "#ffff03"),
            (_0x4b8aee = _0x34794e(0x109)),
            (_0x15702a = _0x34794e(0xe9)),
            (_0x2ce21e = _0x34794e(0x1a7)),
            _0x1ab48a == _0x34794e(0xed) ? (_0x383eeb = _0x34794e(0x177)) : (_0x383eeb = _0x34794e(0x119)));
    var _0x2493fd = new Highcharts[_0x34794e(0x128)]({
        chart: { zoomType: "x", type: _0x34794e(0x1a6), renderTo: "grafico-doenca" },
        title: { text: _0x3d8527, style: { fontSize: _0x34794e(0x134), color: "#484747" } },
        subtitle: {
            text: _0x30f552 + ":\x20" + _0x1cb194 + "\x0a",
            style: { fontSize: _0x34794e(0x19a), color: _0x34794e(0x244) },
        },
        colors: ["#434348"],
        xAxis: {
            labels: { style: { fontSize: _0x34794e(0x115) } },
            type: _0x34794e(0x166),
            dateTimeLabelFormats: { month: _0x34794e(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            title: { text: null },
            labels: { enabled: ![], style: { fontSize: _0x34794e(0x115) } },
            min: 0x0,
            max: 0x6,
            minorGridLineWidth: 0x0,
            gridLineWidth: 0x0,
            alternateGridColor: null,
            plotBands: [
                {
                    from: 0x0,
                    to: 0x1,
                    color: shadeColor2("#808080", 0.2),
                    label: {
                        text: "EstaÃ§Ã£o\x20Sem\x20Dados",
                        y: 0x0,
                        style: { color: "#111", fontSize: _0x34794e(0x240) },
                    },
                },
                {
                    from: 0x1,
                    to: 0x2,
                    color: _0x41dc6f,
                    label: { text: _0x599ba2, y: 0x0, style: { color: _0x34794e(0x17e), fontSize: _0x34794e(0x240) } },
                },
                {
                    from: 0x2,
                    to: 0x3,
                    color: _0x327311,
                    label: { text: _0x3ca457, y: 0x0, style: { color: _0x34794e(0x17e), fontSize: _0x34794e(0x240) } },
                },
                {
                    from: 0x3,
                    to: 0x4,
                    color: _0x4b8aee,
                    label: { text: _0x27fd1c, y: 0x0, style: { color: _0x34794e(0x17e), fontSize: _0x34794e(0x240) } },
                },
                {
                    from: 0x4,
                    to: 0x5,
                    color: _0x15702a,
                    label: { text: _0x4b329a, y: 0x0, style: { color: _0x34794e(0x17e), fontSize: _0x34794e(0x240) } },
                },
                {
                    from: 0x5,
                    to: 0x6,
                    color: _0x2ce21e,
                    label: { text: _0x4721fb, y: 0x0, style: { color: _0x34794e(0x17e), fontSize: "11px" } },
                },
            ],
        },
        tooltip: {
            style: { fontSize: "11px" },
            formatter: function () {
                var _0x33b69e = _0x34794e,
                    _0x56c469 = Highcharts[_0x33b69e(0x1c1)](_0x33b69e(0xf3), this["x"]);
                return (_0x56c469 += "<br/>" + _0x383eeb + this[_0x33b69e(0xea)]["marker"]["indice"]), _0x56c469;
            },
            style: { fontSize: _0x34794e(0x19a) },
            useHTML: !![],
            crosshairs: !![],
        },
        plotOptions: {
            spline: { lineWidth: 0x2, states: { hover: { lineWidth: 0x3 } }, marker: { enabled: !![], radius: 0x3 } },
        },
        series: [{ showInLegend: ![], data: _0x35cb7d }],
        navigation: { menuItemStyle: { fontSize: _0x34794e(0x240) } },
    });
}
function initGraficoHorario(_0x5a2c80, _0x55079a, _0x19b3b6, _0x5ca77c) {
    var _0x3ef1a8 = _0x1dda79,
        _0x3ed8b4 = 0x0;
    (_0x5ca77c == "192" ||
        _0x5ca77c == "201" ||
        _0x5ca77c == "203" ||
        _0x5ca77c == _0x3ef1a8(0x222) ||
        _0x5ca77c == _0x3ef1a8(0x22e)) &&
        (_0x3ed8b4 = null);
    var _0x4741f4 = null,
        _0x43169f = !![],
        _0x165863 = null;
    if (_0x5ca77c == _0x3ef1a8(0x1df)) (_0x165863 = 1.1), (_0x43169f = ![]), (_0x4741f4 = 0.1);
    else {
        if (_0x5ca77c == "212") (_0x165863 = 0x6e), (_0x43169f = ![]), (_0x4741f4 = 0xa);
        else {
            if (_0x5ca77c == _0x3ef1a8(0x14e) || _0x5ca77c == _0x3ef1a8(0x189))
                (_0x165863 = null), (_0x43169f = ![]), (_0x4741f4 = 0x1), (_0x3ed8b4 = null);
            else
                _0x5ca77c == _0x3ef1a8(0x1de) &&
                    ((_0x165863 = 1.1), (_0x43169f = ![]), (_0x4741f4 = 0.25), (_0x3ed8b4 = null));
        }
    }
    var _0x1b6afa = _0x3ef1a8(0x1a6);
    _0x5ca77c == "271" && (_0x1b6afa = "column");
    var _0x2fb1ec = new Highcharts["Chart"]({
        chart: { zoomType: "x", type: _0x1b6afa, renderTo: "grafico-doenca" },
        title: { text: _0x55079a, style: { fontSize: _0x3ef1a8(0x134), color: _0x3ef1a8(0x244) } },
        subtitle: { text: _0x19b3b6 + "\x0a", style: { fontSize: _0x3ef1a8(0x19a), color: _0x3ef1a8(0x244) } },
        colors: [_0x3ef1a8(0x205)],
        xAxis: {
            labels: { style: { fontSize: _0x3ef1a8(0x115) } },
            type: _0x3ef1a8(0x166),
            dateTimeLabelFormats: { month: _0x3ef1a8(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            min: _0x3ed8b4,
            max: _0x165863,
            showLastLabel: _0x43169f,
            tickInterval: _0x4741f4,
            title: { text: _0x19b3b6, style: { fontSize: "12px" } },
            labels: { style: { fontSize: _0x3ef1a8(0x115) } },
        },
        tooltip: { style: { fontSize: _0x3ef1a8(0x19a) }, crosshairs: !![], shared: !![] },
        legend: { enabled: ![] },
        plotOptions: {
            line: {
                dataLabels: { enabled: !![] },
                enableMouseTracking: ![],
                marker: { radius: 0x2 },
                lineWidth: 0x1,
                states: { hover: { lineWidth: 0x1 } },
                threshold: null,
            },
        },
        series: [{ turboThreshold: 0x1388, name: _0x19b3b6, showInLegend: ![], data: _0x5a2c80 }],
        navigation: { menuItemStyle: { fontSize: _0x3ef1a8(0x240) } },
    });
}
function initGraficoHorarioSolos(
    _0x4e7ff4,
    _0x4ee08a,
    _0x59c758,
    _0x12be33,
    _0x4c4266,
    _0x3804b4,
    _0x4f5970,
    _0x3d6e26
) {
    var _0x48208d = _0x1dda79,
        _0x495fdd = null,
        _0x21d9be = 1.5,
        _0xc637e6 = !![],
        _0x49b2af = null,
        _0x1f979c = _0x48208d(0x1a6),
        _0xe0cc21 = new Highcharts["Chart"]({
            chart: { zoomType: "x", type: _0x1f979c, renderTo: _0x48208d(0x1f3) },
            title: { text: _0x4ee08a, style: { fontSize: _0x48208d(0x134), color: _0x48208d(0x244) } },
            subtitle: {
                text: _0x59c758 + ",\x2010cm,\x2020cm,\x2030cm\x20e\x2050cm\x20" + "\x0a",
                style: { fontSize: "12px", color: "#484747" },
            },
            colors: [_0x48208d(0x205)],
            xAxis: {
                labels: { style: { fontSize: _0x48208d(0x115) } },
                type: _0x48208d(0x166),
                dateTimeLabelFormats: { month: "%e\x20%b", year: "%b" },
                title: { text: null },
            },
            yAxis: {
                min: _0x495fdd,
                max: _0x49b2af,
                showLastLabel: _0xc637e6,
                tickInterval: _0x21d9be,
                title: { text: _0x48208d(0x206), style: { fontSize: _0x48208d(0x240) } },
                labels: { style: { fontSize: "9px" } },
            },
            tooltip: { style: { fontSize: _0x48208d(0x19a) }, crosshairs: !![], shared: !![] },
            legend: { layout: _0x48208d(0x102), align: _0x48208d(0x255), verticalAlign: _0x48208d(0x20a) },
            plotOptions: {
                line: {
                    dataLabels: { enabled: !![] },
                    enableMouseTracking: ![],
                    marker: { radius: 0x2 },
                    lineWidth: 0x1,
                    states: { hover: { lineWidth: 0x1 } },
                    threshold: null,
                },
            },
            series: [
                { turboThreshold: 0x1388, name: _0x59c758, showInLegend: ![], color: corVermelho, data: _0x4e7ff4 },
                { turboThreshold: 0x1388, name: _0x48208d(0x23e), showInLegend: ![], color: corRosa, data: _0x4c4266 },
                { turboThreshold: 0x1388, name: _0x48208d(0x133), showInLegend: ![], color: corPreto, data: _0x3804b4 },
                { turboThreshold: 0x1388, name: _0x48208d(0x16a), showInLegend: ![], color: corVerde, data: _0x4f5970 },
                { turboThreshold: 0x1388, name: _0x48208d(0x19e), showInLegend: ![], color: corAzul, data: _0x3d6e26 },
            ],
            navigation: { menuItemStyle: { fontSize: _0x48208d(0x240) } },
        });
}
function initGraficoDiarioGeada(_0x1829c3, _0x40eece, _0x511f1d, _0x15cd19, _0x167243) {
    var _0x44de7b = _0x1dda79,
        _0x520d80 = 0x0,
        _0xae43fc = null,
        _0x4efd9d = !![],
        _0x2637c6 = null,
        _0x219ad7 = "";
    (_0x15cd19 == _0x44de7b(0x110) || _0x15cd19 == _0x44de7b(0x259)) && (subTitulo = _0x44de7b(0x233) + _0x167243);
    (function (_0x3bb33e) {
        var _0xe1a527 = _0x44de7b;
        _0x3bb33e[_0xe1a527(0xe2)](
            _0x3bb33e["Legend"]["prototype"],
            "init",
            function (_0x45a442, _0x2efcf4, _0x5bf37c) {
                var _0x42d555 = _0xe1a527;
                _0x5bf37c[_0x42d555(0x1f0)] === ![] && (this[_0x42d555(0xe5)] = ![]),
                    _0x45a442[_0x42d555(0x215)](this, [_0x2efcf4, _0x5bf37c]);
            }
        );
    })(Highcharts);
    var _0x112efa = new Highcharts["Chart"]({
        chart: { zoomType: "x", type: _0x44de7b(0x1a6), renderTo: _0x44de7b(0x1f3) },
        title: { text: _0x40eece, style: { fontSize: _0x44de7b(0x134), color: "#484747" } },
        subtitle: {
            text: _0x511f1d + _0x44de7b(0x256) + subTitulo,
            style: { fontSize: "12px", color: _0x44de7b(0x244) },
        },
        tooltip: { enabled: !![], style: { fontSize: _0x44de7b(0x19a) } },
        legend: {
            enabled: !![],
            useHTML: !![],
            align: _0x44de7b(0x198),
            enableMouseTracking: ![],
            squareSymbol: !![],
            symbolHeight: 0.8,
            labelFormatter: function () {
                var _0x2419e4 = _0x44de7b;
                return _0x2419e4(0x140);
            },
        },
        colors: [_0x44de7b(0x205)],
        xAxis: {
            labels: { style: { fontSize: _0x44de7b(0x115) } },
            type: _0x44de7b(0x166),
            dateTimeLabelFormats: { month: _0x44de7b(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: [
            {
                min: _0x520d80,
                max: _0x2637c6,
                showLastLabel: _0x4efd9d,
                tickInterval: _0xae43fc,
                title: { text: _0x44de7b(0x149), style: { fontSize: _0x44de7b(0x240) } },
            },
        ],
        series: [
            {
                lineWidth: 0x0,
                name: _0x511f1d,
                data: _0x1829c3,
                shadow: ![],
                marker: {
                    enabled: !![],
                    fillColor: "#484747",
                    style: { fontSize: _0x44de7b(0x19a) },
                    formatter: function () {
                        var _0x420a01 = _0x44de7b,
                            _0x3585df = "";
                        if (this["y"] > 0x0)
                            return (
                                (_0x3585df =
                                    _0x420a01(0x257) +
                                    this["point"][_0x420a01(0x20c)][_0x420a01(0xfa)][_0x420a01(0x1e8)](
                                        /^url\(|\)$/g,
                                        ""
                                    ) +
                                    "/>"),
                                (tooltip = _0x3585df),
                                tooltip
                            );
                    },
                },
            },
        ],
    });
}
function initGraficoDiario(_0x2e3092, _0x1c73ed, _0x87181, _0x345ff4, _0x45167c, _0x122d9f, _0x1dd35d) {
    var _0x217eb5 = _0x1dda79,
        _0x20eb28 = 0x0,
        _0x1a2c92 = null,
        _0x44d0f3 = !![],
        _0x218274 = null,
        _0x18fd4e = corPreto,
        _0x54dc41 = null;
    _0x345ff4 == _0x217eb5(0x232) || _0x345ff4 == _0x217eb5(0x164)
        ? (_0x54dc41 = "\x20-\x20perÃ­odo\x20de\x2001/04\x20a\x2030/09/" + _0x45167c)
        : (_0x54dc41 = _0x217eb5(0x16d) + _0x122d9f + _0x217eb5(0x135) + _0x1dd35d);
    if (_0x345ff4 == "1033") (_0x218274 = 0x0), (_0x20eb28 = null), (_0x44d0f3 = ![]), (_0x1a2c92 = 0xa);
    else {
        if (_0x345ff4 == _0x217eb5(0x25a)) (_0x218274 = null), (_0x20eb28 = null), (_0x44d0f3 = ![]), (_0x1a2c92 = 0xa);
        else
            (_0x345ff4 == _0x217eb5(0xf0) ||
                _0x345ff4 == _0x217eb5(0x25d) ||
                _0x345ff4 == _0x217eb5(0x106) ||
                _0x345ff4 == _0x217eb5(0x1de)) &&
                (_0x18fd4e = corLaranja);
    }
    var _0x2ecc2f = "spline";
    _0x345ff4 == _0x217eb5(0x199) && (_0x2ecc2f = "column");
    var _0x1a6541 = new Highcharts[_0x217eb5(0x128)]({
        chart: { zoomType: "x", type: _0x2ecc2f, renderTo: _0x217eb5(0x1f3) },
        title: { text: _0x1c73ed, style: { fontSize: _0x217eb5(0x134), color: _0x217eb5(0x244) } },
        subtitle: {
            text: _0x87181 + "\x0a" + _0x54dc41,
            style: { fontSize: _0x217eb5(0x19a), color: _0x217eb5(0x244) },
        },
        colors: ["#434348"],
        xAxis: {
            labels: { style: { fontSize: _0x217eb5(0x115) } },
            type: _0x217eb5(0x166),
            dateTimeLabelFormats: { month: _0x217eb5(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            min: _0x20eb28,
            max: _0x218274,
            showLastLabel: _0x44d0f3,
            tickInterval: _0x1a2c92,
            title: { text: _0x87181, style: { fontSize: _0x217eb5(0x240) } },
            labels: { style: { fontSize: _0x217eb5(0x115) } },
        },
        tooltip: { style: { fontSize: _0x217eb5(0x19a) }, crosshairs: !![], shared: !![] },
        legend: { enabled: ![] },
        plotOptions: {
            line: {
                dataLabels: { enabled: !![] },
                enableMouseTracking: ![],
                marker: { radius: 0x2 },
                lineWidth: 0x1,
                states: { hover: { lineWidth: 0x1 } },
                threshold: null,
            },
        },
        series: [{ name: _0x87181, showInLegend: ![], data: _0x2e3092, color: _0x18fd4e }],
        navigation: { menuItemStyle: { fontSize: _0x217eb5(0x240) } },
    });
}
function initGraficoDiarioPrecipNormal(_0x2f6b5f, _0x1e03dc, _0x5a7df8, _0x59a8cc, _0x1e2de2, _0x860145, _0x4d9747) {
    var _0x3c6c65 = _0x1dda79,
        _0x27b7bf = new Highcharts[_0x3c6c65(0x128)]({
            chart: { zoomType: "x", type: _0x3c6c65(0x1a6), renderTo: _0x3c6c65(0x1f3) },
            title: { text: _0x1e03dc, style: { fontSize: _0x3c6c65(0x134), color: _0x3c6c65(0x244) } },
            subtitle: {
                text: _0x5a7df8 + _0x3c6c65(0x16d) + _0x860145 + _0x3c6c65(0x135) + _0x4d9747 + "\x0a",
                style: { fontSize: _0x3c6c65(0x19a), color: _0x3c6c65(0x244) },
            },
            colors: ["#434348"],
            xAxis: {
                labels: { style: { fontSize: "9px" } },
                type: "datetime",
                dateTimeLabelFormats: { month: "%e\x20%b", year: "%b" },
                title: { text: null },
            },
            yAxis: [
                {
                    title: { text: _0x5a7df8, style: { color: corAzul, fontSize: _0x3c6c65(0x240) } },
                    labels: { align: _0x3c6c65(0x138), x: 0x3, y: 0x10, format: "{value:.,0f}" },
                    showFirstLabel: ![],
                },
                {
                    linkedTo: 0x0,
                    gridLineWidth: 0x0,
                    opposite: !![],
                    title: { text: _0x3c6c65(0x151), style: { color: corVerdeEscuro, fontSize: _0x3c6c65(0x240) } },
                    labels: { align: _0x3c6c65(0x255), x: -0x3, y: 0x10, format: _0x3c6c65(0x194) },
                    showFirstLabel: ![],
                },
            ],
            tooltip: { style: { fontSize: "12px" }, crosshairs: !![], shared: !![] },
            legend: { enabled: ![] },
            plotOptions: {
                line: {
                    dataLabels: { enabled: !![] },
                    enableMouseTracking: ![],
                    marker: { radius: 0x2 },
                    lineWidth: 0x1,
                    states: { hover: { lineWidth: 0x1 } },
                    threshold: null,
                },
            },
            series: [
                { name: _0x5a7df8, showInLegend: ![], data: _0x2f6b5f, color: corAzul },
                {
                    name: _0x3c6c65(0xef),
                    data: _0x1e2de2,
                    color: corVerdeEscuro,
                    style: { fontSize: _0x3c6c65(0x19a) },
                    tooltip: { valueSuffix: "mm" },
                },
            ],
            navigation: { menuItemStyle: { fontSize: _0x3c6c65(0x240) } },
        });
}
function initGraficoMonitoramentoAnual(_0x18b654, _0x2f82b3, _0x296ee0, _0x209e89) {
    var _0x5cac1c = _0x1dda79,
        _0x1ced07 = "",
        _0x4b7323 = null,
        _0x5a9fd8 = null,
        _0x2cbac9 = null,
        _0x5a86de = null,
        _0x1e5f96 = null,
        _0x129263 = null,
        _0x442c62 = null,
        _0x3418b4 = null,
        _0x5a33ec = null,
        _0x2fbadf = null,
        _0x8a8de4 = null,
        _0x296e90 = null;
    _0x296ee0 = _0x296ee0[_0x5cac1c(0x207)]();
    if (_0x209e89 == _0x5cac1c(0x190)) {
        (_0x4b7323 = _0x5cac1c(0x141)),
            (_0x2cbac9 = _0x5cac1c(0x204)),
            (_0x1e5f96 = _0x5cac1c(0x170)),
            (_0x442c62 = _0x5cac1c(0x1f7)),
            (_0x5a33ec = _0x5cac1c(0x247)),
            (_0x8a8de4 = _0x5cac1c(0x196)),
            (_0x5a9fd8 = "#4056c4"),
            (_0x5a86de = "#53b0db"),
            (_0x129263 = _0x5cac1c(0x165)),
            (_0x3418b4 = _0x5cac1c(0x18c)),
            (_0x2fbadf = _0x5cac1c(0x109)),
            (_0x296e90 = "#ff0303");
        var _0xa025d7 = new Highcharts[_0x5cac1c(0x128)]({
            chart: { zoomType: "x", type: _0x5cac1c(0x1a6), renderTo: _0x5cac1c(0x1f3) },
            title: { text: _0x2f82b3, style: { fontSize: _0x5cac1c(0x134), color: _0x5cac1c(0x244) } },
            subtitle: { text: _0x296ee0 + "\x0a", style: { fontSize: _0x5cac1c(0x19a), color: _0x5cac1c(0x244) } },
            colors: [_0x5cac1c(0x205)],
            xAxis: {
                labels: { style: { fontSize: "9px" } },
                type: _0x5cac1c(0x166),
                dateTimeLabelFormats: { month: "%e\x20%b" },
                title: { text: null },
            },
            yAxis: {
                title: { text: null },
                labels: { enabled: ![], style: { fontSize: _0x5cac1c(0x115) } },
                min: 0x0,
                max: 0x7,
                minorGridLineWidth: 0x0,
                gridLineWidth: 0x0,
                alternateGridColor: null,
                plotBands: [
                    {
                        from: 0x0,
                        to: 0x1,
                        color: shadeColor2(_0x5cac1c(0x1ce), 0.2),
                        label: { text: _0x5cac1c(0x211), y: 0x0, style: { color: "#111" } },
                    },
                    {
                        from: 0x1,
                        to: 0x2,
                        color: _0x5a9fd8,
                        label: { text: _0x4b7323, y: 0x0, style: { color: _0x5cac1c(0x17e) } },
                    },
                    {
                        from: 0x2,
                        to: 0x3,
                        color: _0x5a86de,
                        label: { text: _0x2cbac9, y: 0x0, style: { color: _0x5cac1c(0x17e) } },
                    },
                    {
                        from: 0x3,
                        to: 0x4,
                        color: _0x129263,
                        label: { text: _0x1e5f96, y: 0x0, style: { color: _0x5cac1c(0x17e) } },
                    },
                    {
                        from: 0x4,
                        to: 0x5,
                        color: _0x3418b4,
                        label: { text: _0x442c62, y: 0x0, style: { color: _0x5cac1c(0x17e) } },
                    },
                    {
                        from: 0x5,
                        to: 0x6,
                        color: _0x2fbadf,
                        label: { text: _0x5a33ec, y: 0x0, style: { color: "#111" } },
                    },
                    {
                        from: 0x6,
                        to: 0x7,
                        color: _0x296e90,
                        label: { text: _0x8a8de4, y: 0x0, style: { color: "#111" } },
                    },
                ],
            },
            tooltip: {
                formatter: function () {
                    var _0x4d1568 = _0x5cac1c,
                        _0x3edd12 = Highcharts[_0x4d1568(0x1c1)]("%e\x20%b\x20%y", this["x"]);
                    return (
                        (_0x3edd12 +=
                            _0x4d1568(0x256) + _0x4d1568(0x139) + this[_0x4d1568(0xea)]["marker"][_0x4d1568(0x219)]),
                        _0x3edd12
                    );
                },
                style: { fontSize: _0x5cac1c(0x19a) },
                useHTML: !![],
                crosshairs: !![],
            },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [{ showInLegend: ![], data: _0x18b654 }],
            navigation: { menuItemStyle: { fontSize: _0x5cac1c(0x240) } },
        });
    }
}
function initGraficoMonitoramentoDiario(_0x24bdf9, _0x3e7e52, _0x581a30, _0x5c0adb, _0x56c910) {
    var _0x465e92 = _0x1dda79,
        _0x59ac2e = "",
        _0x25846d = null,
        _0x5340e3 = null,
        _0x459514 = null,
        _0x420e36 = null,
        _0x16839a = null,
        _0x30d9bc = null,
        _0x4afcf5 = null,
        _0x8ca9be = null,
        _0xfdd76b = null,
        _0x223a72 = null,
        _0x6a5b6a = null,
        _0x5ef3cd = null;
    _0x581a30 = _0x581a30[_0x465e92(0x207)]();
    if (_0x5c0adb == _0x465e92(0x23b))
        (_0x25846d = _0x465e92(0x1b0)),
            (_0x459514 = _0x465e92(0x24e)),
            (_0x16839a = _0x465e92(0x168)),
            (_0x4afcf5 = _0x465e92(0x125)),
            (_0x5340e3 = _0x465e92(0x165)),
            (_0x420e36 = _0x465e92(0x18c)),
            (_0x30d9bc = _0x465e92(0x109)),
            (_0x8ca9be = _0x465e92(0xe9)),
            (_0x59ac2e = "(mm)");
    else {
        if (_0x5c0adb == "1181")
            (_0x25846d = _0x465e92(0x10b)),
                (_0x459514 = _0x465e92(0x21c)),
                (_0x16839a = _0x465e92(0x20f)),
                (_0x4afcf5 = _0x465e92(0x153)),
                (_0x5340e3 = "#ff0303"),
                (_0x420e36 = _0x465e92(0x109)),
                (_0x30d9bc = _0x465e92(0x18c)),
                (_0x8ca9be = _0x465e92(0x165));
        else {
            if (_0x5c0adb == "1192" || _0x5c0adb == _0x465e92(0x13a))
                (_0x25846d = _0x465e92(0x245)),
                    (_0x459514 = "Risco\x20Leve"),
                    (_0x16839a = _0x465e92(0x1d6)),
                    (_0x4afcf5 = _0x465e92(0x10a)),
                    (_0x5340e3 = _0x465e92(0x165)),
                    (_0x420e36 = _0x465e92(0x18c)),
                    (_0x30d9bc = _0x465e92(0x109)),
                    (_0x8ca9be = _0x465e92(0xe9));
            else {
                if (_0x5c0adb == _0x465e92(0x16f))
                    (_0x25846d = _0x465e92(0x161)),
                        (_0x459514 = _0x465e92(0x15f)),
                        (_0x16839a = _0x465e92(0x1a3)),
                        (_0x4afcf5 = _0x465e92(0xf5)),
                        (_0x5340e3 = "#3bcf3e"),
                        (_0x420e36 = _0x465e92(0x18c)),
                        (_0x30d9bc = "#ff9a03"),
                        (_0x8ca9be = "#ff0303");
                else {
                    if (_0x5c0adb == _0x465e92(0x241))
                        (_0x25846d = _0x465e92(0x1cb)),
                            (_0x459514 = _0x465e92(0x210)),
                            (_0x16839a = "Temp.\x20MÃ©dia\x2024Â°C\x20a\x2027,9Â°C"),
                            (_0x4afcf5 = _0x465e92(0x1dd)),
                            (_0x5340e3 = _0x465e92(0x165)),
                            (_0x420e36 = _0x465e92(0x18c)),
                            (_0x30d9bc = _0x465e92(0x109)),
                            (_0x8ca9be = _0x465e92(0xe9));
                    else {
                        if (_0x5c0adb == _0x465e92(0x1c8))
                            (_0x25846d = _0x465e92(0x1f1)),
                                (_0x459514 = _0x465e92(0x225)),
                                (_0x16839a = _0x465e92(0x1bb)),
                                (_0x4afcf5 = _0x465e92(0x12b)),
                                (_0x5340e3 = _0x465e92(0x165)),
                                (_0x420e36 = _0x465e92(0x18c)),
                                (_0x30d9bc = _0x465e92(0x109)),
                                (_0x8ca9be = _0x465e92(0xe9)),
                                (_0x59ac2e = "(km/h)");
                        else
                            _0x5c0adb == "1191" &&
                                ((_0x25846d = "Abaixo\x20de\x200,02\x20E.\x20Quase\x20Nula"),
                                (_0x459514 = "0,02\x20Ã \x200,04\x20E.\x20Lenta"),
                                (_0x16839a = _0x465e92(0x261)),
                                (_0x4afcf5 = _0x465e92(0x1eb)),
                                (_0xfdd76b = "Acima\x20de\x201,0\x20E.\x20Excessiva"),
                                (_0x5340e3 = _0x465e92(0xe9)),
                                (_0x420e36 = _0x465e92(0x109)),
                                (_0x30d9bc = _0x465e92(0x18c)),
                                (_0x8ca9be = "#3bcf3e"),
                                (_0x223a72 = _0x465e92(0x19f)));
                    }
                }
            }
        }
    }
    var _0x27f77b = new Highcharts[_0x465e92(0x128)]({
        chart: { zoomType: "x", type: "spline", renderTo: "grafico-doenca" },
        title: { text: _0x3e7e52, style: { fontSize: _0x465e92(0x134), color: "#484747" } },
        subtitle: {
            text: _0x581a30 + _0x465e92(0x256) + _0x56c910,
            style: { fontSize: _0x465e92(0x19a), color: _0x465e92(0x244) },
        },
        colors: [_0x465e92(0x205)],
        xAxis: {
            labels: { style: { fontSize: _0x465e92(0x115) } },
            type: "datetime",
            dateTimeLabelFormats: { month: _0x465e92(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            title: { text: null },
            labels: { enabled: ![], style: { fontSize: _0x465e92(0x115) } },
            min: 0x0,
            max: 0x6,
            minorGridLineWidth: 0x0,
            gridLineWidth: 0x0,
            alternateGridColor: null,
            plotBands: [
                {
                    from: 0x0,
                    to: 0x1,
                    color: shadeColor2(_0x465e92(0x1ce), 0.2),
                    label: { text: _0x465e92(0x211), y: 0x0, style: { color: _0x465e92(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x1,
                    to: 0x2,
                    color: _0x5340e3,
                    label: { text: _0x25846d, y: 0x0, style: { color: _0x465e92(0x17e), fontSize: _0x465e92(0x240) } },
                },
                {
                    from: 0x2,
                    to: 0x3,
                    color: _0x420e36,
                    label: { text: _0x459514, y: 0x0, style: { color: _0x465e92(0x17e), fontSize: _0x465e92(0x240) } },
                },
                {
                    from: 0x3,
                    to: 0x4,
                    color: _0x30d9bc,
                    label: { text: _0x16839a, y: 0x0, style: { color: _0x465e92(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x4,
                    to: 0x5,
                    color: _0x8ca9be,
                    label: { text: _0x4afcf5, y: 0x0, style: { color: _0x465e92(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x5,
                    to: 0x6,
                    color: _0x223a72,
                    label: { text: _0xfdd76b, y: 0x0, style: { color: _0x465e92(0x17e), fontSize: _0x465e92(0x240) } },
                },
            ],
        },
        tooltip: {
            formatter: function () {
                var _0x36006b = _0x465e92,
                    _0x51dade = Highcharts[_0x36006b(0x1c1)](_0x36006b(0xf2), this["x"]);
                return (
                    (_0x51dade +=
                        _0x36006b(0x256) +
                        _0x581a30 +
                        ":\x20" +
                        this[_0x36006b(0xea)][_0x36006b(0x20c)][_0x36006b(0x219)] +
                        _0x59ac2e),
                    _0x51dade
                );
            },
            style: { fontSize: _0x465e92(0x19a) },
            useHTML: !![],
            crosshairs: !![],
        },
        plotOptions: {
            spline: { lineWidth: 0x2, states: { hover: { lineWidth: 0x3 } }, marker: { enabled: !![], radius: 0x3 } },
        },
        series: [{ showInLegend: ![], data: _0x24bdf9 }],
        navigation: { menuItemStyle: { fontSize: _0x465e92(0x240) } },
    });
}
function initGraficoDiarioAnual(_0x4de627, _0xceda15, _0x5d90af, _0x4b1b1d, _0x3af9f8, _0xd4c94f) {
    var _0x4e8e87 = _0x1dda79,
        _0x94f0d5 = "",
        _0x1e067d = null,
        _0x3c42a9 = null,
        _0x51798a = null,
        _0x49ad76 = null,
        _0x180fc4 = null,
        _0x4d1ec3 = null,
        _0x42d600 = null,
        _0x2ccff8 = null,
        _0x18416c = null,
        _0xc51dbb = null,
        _0x1ff458 = null,
        _0x5bb0c9 = null;
    _0x5d90af = _0x5d90af["trim"]();
    var _0x426517 = !![];
    if (_0x4b1b1d == _0x4e8e87(0x24c) || _0x4b1b1d == _0x4e8e87(0x249))
        (_0x1e067d = "Ãšmido\x20IS-2"),
            (_0x51798a = _0x4e8e87(0x21c)),
            (_0x180fc4 = _0x4e8e87(0x20f)),
            (_0x42d600 = _0x4e8e87(0x153)),
            (_0x3c42a9 = "#ff0303"),
            (_0x49ad76 = _0x4e8e87(0x109)),
            (_0x4d1ec3 = "#ffff03"),
            (_0x2ccff8 = "#3bcf3e");
    else {
        if (_0x4b1b1d == _0x4e8e87(0x21f) || _0x4b1b1d == _0x4e8e87(0xeb))
            (_0x1e067d = _0x4e8e87(0x23c)),
                (_0x51798a = _0x4e8e87(0x21d)),
                (_0x180fc4 = _0x4e8e87(0x1c5)),
                (_0x42d600 = _0x4e8e87(0x1d8)),
                (_0x3c42a9 = "#ff0303"),
                (_0x49ad76 = "#ff9a03"),
                (_0x4d1ec3 = "#53b0db"),
                (_0x2ccff8 = _0x4e8e87(0x19f)),
                (_0x94f0d5 = _0x4e8e87(0x21b));
        else
            (_0x4b1b1d == "1153" || _0x4b1b1d == _0x4e8e87(0x1c2) || _0x4b1b1d == _0x4e8e87(0x1a4)) &&
                ((_0x18416c = _0x4e8e87(0x1d7)),
                (_0x42d600 = _0x4e8e87(0x148)),
                (_0x180fc4 = _0x4e8e87(0x17d)),
                (_0x51798a = "Noite\x20Fria\x20>12Â°C\x20e\x20<=14Â°C"),
                (_0x1e067d = _0x4e8e87(0x1d8)),
                (_0xc51dbb = _0x4e8e87(0xe9)),
                (_0x2ccff8 = "#ff9a03"),
                (_0x4d1ec3 = "#FFD700"),
                (_0x49ad76 = _0x4e8e87(0x11d)),
                (_0x3c42a9 = "#4056c4"),
                (_0x94f0d5 = "(ÂºC)"));
    }
    if (_0x3af9f8 == 0x1)
        var _0x1f997a = new Highcharts[_0x4e8e87(0x128)]({
            chart: { zoomType: "x", type: _0x4e8e87(0x1a6), renderTo: _0x4e8e87(0x1f3) },
            title: { text: _0xceda15, style: { fontSize: _0x4e8e87(0x134), color: _0x4e8e87(0x244) } },
            subtitle: {
                text: _0x5d90af + _0x4e8e87(0x256) + _0xd4c94f,
                style: { fontSize: _0x4e8e87(0x19a), color: _0x4e8e87(0x244) },
            },
            colors: [_0x4e8e87(0x205)],
            xAxis: {
                labels: { style: { fontSize: _0x4e8e87(0x115) } },
                type: "datetime",
                dateTimeLabelFormats: { month: "%e\x20%b", year: "%b" },
                title: { text: null },
            },
            yAxis: {
                title: { text: null },
                labels: { enabled: ![], style: { fontSize: "9px" } },
                min: 0x0,
                max: 0x6,
                minorGridLineWidth: 0x0,
                gridLineWidth: 0x0,
                alternateGridColor: null,
                plotBands: [
                    {
                        from: 0x0,
                        to: 0x1,
                        color: shadeColor2(_0x4e8e87(0x1ce), 0.2),
                        label: {
                            text: _0x4e8e87(0x211),
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x1,
                        to: 0x2,
                        color: _0x3c42a9,
                        label: { text: _0x1e067d, y: 0x0, style: { color: "#111", fontSize: _0x4e8e87(0x240) } },
                    },
                    {
                        from: 0x2,
                        to: 0x3,
                        color: _0x49ad76,
                        label: { text: _0x51798a, y: 0x0, style: { color: _0x4e8e87(0x17e), fontSize: "11px" } },
                    },
                    {
                        from: 0x3,
                        to: 0x4,
                        color: _0x4d1ec3,
                        label: {
                            text: _0x180fc4,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x4,
                        to: 0x5,
                        color: _0x2ccff8,
                        label: {
                            text: _0x42d600,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x5,
                        to: 0x6,
                        color: _0xc51dbb,
                        label: { text: _0x18416c, y: 0x0, style: { color: "#111", fontSize: _0x4e8e87(0x240) } },
                    },
                ],
            },
            tooltip: {
                formatter: function () {
                    var _0x3c88a2 = _0x4e8e87,
                        _0x4cd63d = Highcharts[_0x3c88a2(0x1c1)](_0x3c88a2(0xf2), this["x"]);
                    return (
                        (_0x4cd63d +=
                            _0x3c88a2(0x256) +
                            _0x5d90af +
                            ":\x20" +
                            this["point"][_0x3c88a2(0x20c)]["data"] +
                            _0x94f0d5),
                        _0x4cd63d
                    );
                },
                style: { fontSize: _0x4e8e87(0x19a) },
                useHTML: !![],
                crosshairs: !![],
            },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [{ showInLegend: ![], data: _0x4de627 }],
            lang: { some_key: _0x4e8e87(0x175) },
            exporting: {
                buttons: {
                    contextButton: { enabled: ![] },
                    graficoButton: {
                        text: _0x4e8e87(0xf1),
                        _titleKey: _0x4e8e87(0x116),
                        fill: _0x4e8e87(0x167),
                        stroke: _0x4e8e87(0x24a),
                        onclick: function () {
                            getDataSeriesDiarioAnual(0x0);
                        },
                    },
                },
            },
            navigation: {
                buttonOptions: {
                    theme: {
                        "stroke-width": 0x1,
                        stroke: _0x4e8e87(0x25c),
                        fill: _0x4e8e87(0x14d),
                        r: 0x0,
                        states: { hover: { fill: _0x4e8e87(0x14d) } },
                        style: { fontSize: _0x4e8e87(0x213) },
                    },
                },
            },
        });
    else
        var _0x1f997a = new Highcharts[_0x4e8e87(0x128)]({
            chart: { zoomType: "x", type: _0x4e8e87(0x1a6), renderTo: _0x4e8e87(0x1f3) },
            title: { text: _0xceda15, style: { fontSize: "13px", color: _0x4e8e87(0x244) } },
            subtitle: { text: _0x5d90af + "\x0a", style: { fontSize: _0x4e8e87(0x19a), color: _0x4e8e87(0x244) } },
            colors: [_0x4e8e87(0x205)],
            xAxis: {
                labels: { style: { fontSize: "9px" } },
                type: "datetime",
                dateTimeLabelFormats: { month: "%b\x20\x27%y", year: "%Y" },
                title: { text: null },
            },
            yAxis: {
                title: { text: null },
                labels: { enabled: ![], style: { fontSize: _0x4e8e87(0x115) } },
                min: 0x0,
                max: 0x6,
                minorGridLineWidth: 0x0,
                gridLineWidth: 0x0,
                alternateGridColor: null,
                plotBands: [
                    {
                        from: 0x0,
                        to: 0x1,
                        color: shadeColor2(_0x4e8e87(0x1ce), 0.2),
                        label: { text: _0x4e8e87(0x211), y: 0x0, style: { color: "#111", fontSize: _0x4e8e87(0x240) } },
                    },
                    {
                        from: 0x1,
                        to: 0x2,
                        color: _0x3c42a9,
                        label: {
                            text: _0x1e067d,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x2,
                        to: 0x3,
                        color: _0x49ad76,
                        label: {
                            text: _0x51798a,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x3,
                        to: 0x4,
                        color: _0x4d1ec3,
                        label: {
                            text: _0x180fc4,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x4,
                        to: 0x5,
                        color: _0x2ccff8,
                        label: {
                            text: _0x42d600,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                    {
                        from: 0x5,
                        to: 0x6,
                        color: _0xc51dbb,
                        label: {
                            text: _0x18416c,
                            y: 0x0,
                            style: { color: _0x4e8e87(0x17e), fontSize: _0x4e8e87(0x240) },
                        },
                    },
                ],
            },
            tooltip: {
                formatter: function () {
                    var _0x50d705 = _0x4e8e87,
                        _0x586eaf = Highcharts[_0x50d705(0x1c1)]("%e\x20%b\x20%y", this["x"]),
                        _0x544d84 = Highcharts[_0x50d705(0x1c1)]("%y", this["x"]),
                        _0x1de9fc = Highcharts[_0x50d705(0x1c1)]("%b", this["x"]);
                    if (_0x4b1b1d == _0x50d705(0xeb) || _0x4b1b1d == _0x50d705(0x1a4))
                        _0x586eaf +=
                            _0x50d705(0x256) +
                            _0x50d705(0x20d) +
                            _0x544d84 +
                            ":\x20" +
                            this[_0x50d705(0xea)][_0x50d705(0x20c)][_0x50d705(0x219)];
                    else
                        _0x4b1b1d == "1153"
                            ? (_0x586eaf +=
                                  _0x50d705(0x256) +
                                  "Temp.\x20MÃ©dia\x20das\x20MÃ­nimas\x20de\x20" +
                                  _0x1de9fc +
                                  "/" +
                                  _0x544d84 +
                                  ":\x20" +
                                  this[_0x50d705(0xea)]["marker"][_0x50d705(0x219)])
                            : (_0x586eaf +=
                                  "<br/>" + _0x5d90af + ":\x20" + this[_0x50d705(0xea)]["marker"][_0x50d705(0x219)]);
                    return _0x586eaf;
                },
                style: { fontSize: _0x4e8e87(0x19a) },
                useHTML: !![],
                crosshairs: !![],
            },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [{ showInLegend: ![], data: _0x4de627 }],
            lang: { some_key: _0x4e8e87(0x227) },
            exporting: {
                buttons: {
                    contextButton: { enabled: ![] },
                    graficoButton: {
                        enabled: _0x426517,
                        text: "GrÃ¡fico\x20Ãndice\x20DiÃ¡rio",
                        _titleKey: _0x4e8e87(0x116),
                        fill: _0x4e8e87(0x167),
                        stroke: _0x4e8e87(0x24a),
                        onclick: function () {
                            getDataSeriesDiarioAnual(0x1);
                        },
                    },
                },
            },
            navigation: {
                buttonOptions: {
                    theme: {
                        "stroke-width": 0x1,
                        stroke: "silver",
                        fill: _0x4e8e87(0x14d),
                        r: 0x0,
                        states: { hover: { fill: _0x4e8e87(0x14d) } },
                        style: { fontSize: "10px" },
                    },
                },
            },
        });
}
function initGraficoMonitoramentoHorario(_0x5dd333, _0x5809eb, _0x16b91b, _0x20c4cf) {
    var _0x443c73 = _0x1dda79,
        _0x240fee = null,
        _0x28af03 = ![],
        _0x1997cc = null,
        _0x226685 = null,
        _0x223669 = null,
        _0x17df20 = null,
        _0x3948a9 = null,
        _0x126fb7 = null,
        _0x35787d = null,
        _0x5f2113 = null,
        _0x589371 = null,
        _0x2e005c = null,
        _0x2d5492 = null,
        _0x45f48f = null,
        _0xed3ffa = null;
    if (_0x20c4cf == _0x443c73(0x146))
        (_0x226685 = _0x443c73(0x178)),
            (_0x17df20 = _0x443c73(0x111)),
            (_0x126fb7 = _0x443c73(0x1fb)),
            (_0x5f2113 = "Alto"),
            (_0x2e005c = "Muito\x20Alto"),
            (_0x223669 = _0x443c73(0x1f2)),
            (_0x3948a9 = _0x443c73(0xfc)),
            (_0x35787d = _0x443c73(0x124)),
            (_0x589371 = _0x443c73(0x1d2)),
            (_0x2d5492 = _0x443c73(0xff)),
            (_0x240fee = 0x6),
            (_0x1997cc = _0x443c73(0x1ed));
    else {
        if (_0x20c4cf == _0x443c73(0x114))
            (_0x226685 = _0x443c73(0x245)),
                (_0x17df20 = "Risco\x20de\x20Deslizamento"),
                (_0x223669 = _0x443c73(0x165)),
                (_0x3948a9 = _0x443c73(0xe9)),
                (_0x240fee = 0x3),
                (_0x28af03 = !![]),
                (_0x1997cc = "");
        else {
            if (_0x20c4cf == "1091")
                (_0x226685 = "Sem\x20Risco"),
                    (_0x17df20 = _0x443c73(0x1da)),
                    (_0x126fb7 = _0x443c73(0x1d6)),
                    (_0x5f2113 = _0x443c73(0x10a)),
                    (_0x223669 = "#3bcf3e"),
                    (_0x3948a9 = _0x443c73(0x18c)),
                    (_0x35787d = _0x443c73(0x109)),
                    (_0x589371 = "#ff0303"),
                    (_0x240fee = 0x5),
                    (_0x28af03 = ![]),
                    (_0x1997cc = _0x443c73(0x13f));
            else {
                if (_0x20c4cf == _0x443c73(0x199))
                    (_0x226685 = _0x443c73(0x15a)),
                        (_0x17df20 = "Chuva\x20Moderada\x20(5\x20a\x2024,9mm/h)"),
                        (_0x126fb7 = _0x443c73(0x187)),
                        (_0x5f2113 = _0x443c73(0x188)),
                        (_0x223669 = _0x443c73(0x165)),
                        (_0x3948a9 = _0x443c73(0x18c)),
                        (_0x35787d = "#ff9a03"),
                        (_0x589371 = "#ff0303"),
                        (_0x240fee = 0x5),
                        (_0x28af03 = ![]),
                        (_0x1997cc = _0x443c73(0x1a9));
                else
                    _0x20c4cf == _0x443c73(0x117) &&
                        ((_0x226685 = _0x443c73(0x201)),
                        (_0x17df20 = _0x443c73(0x1fd)),
                        (_0x126fb7 = "Forte-Ventania\x20(50\x20a\x2088km/h)"),
                        (_0x5f2113 = "Tempestade-FuracÃ£o\x20(89\x20>118km/h)"),
                        (_0x223669 = _0x443c73(0x165)),
                        (_0x3948a9 = "#ffff03"),
                        (_0x35787d = "#ff9a03"),
                        (_0x589371 = _0x443c73(0xe9)),
                        (_0x1997cc = "Veloc.Vento\x20(km/h):\x20"),
                        (_0x240fee = 0x5),
                        (_0x28af03 = ![]));
            }
        }
    }
    var _0x2f0964 = new Highcharts[_0x443c73(0x128)]({
        chart: { zoomType: "x", type: "spline", renderTo: _0x443c73(0x1f3) },
        title: { text: _0x5809eb, style: { fontSize: _0x443c73(0x134), color: _0x443c73(0x244) } },
        subtitle: { text: _0x16b91b + "\x0a", style: { fontSize: _0x443c73(0x19a), color: _0x443c73(0x244) } },
        colors: ["#434348"],
        xAxis: {
            labels: { style: { fontSize: _0x443c73(0x115) } },
            type: _0x443c73(0x166),
            dateTimeLabelFormats: { month: _0x443c73(0x1b3), year: "%b" },
            title: { text: null },
        },
        yAxis: {
            min: 0x0,
            max: _0x240fee,
            title: { text: null },
            labels: { enabled: ![], style: { fontSize: _0x443c73(0x115) } },
            minorGridLineWidth: 0x0,
            gridLineWidth: 0x0,
            alternateGridColor: null,
            plotBands: [
                {
                    from: 0x0,
                    to: 0x1,
                    color: shadeColor2(_0x443c73(0x1ce), 0.2),
                    label: {
                        text: "EstaÃ§Ã£o\x20Sem\x20Dados",
                        y: 0x0,
                        style: { color: _0x443c73(0x17e), fontSize: "11px" },
                    },
                },
                {
                    from: 0x1,
                    to: 0x2,
                    color: _0x223669,
                    label: { text: _0x226685, y: 0x0, style: { color: _0x443c73(0x17e), fontSize: "11px" } },
                },
                {
                    from: 0x2,
                    to: 0x3,
                    color: _0x3948a9,
                    label: { text: _0x17df20, y: 0x0, style: { color: _0x443c73(0x17e), fontSize: _0x443c73(0x240) } },
                },
                {
                    from: 0x3,
                    to: 0x4,
                    color: _0x35787d,
                    label: { text: _0x126fb7, y: 0x0, style: { color: _0x443c73(0x17e), fontSize: _0x443c73(0x240) } },
                },
                {
                    from: 0x4,
                    to: 0x5,
                    color: _0x589371,
                    label: { text: _0x5f2113, y: 0x0, style: { color: _0x443c73(0x17e), fontSize: _0x443c73(0x240) } },
                },
            ],
        },
        tooltip: {
            formatter: function () {
                var _0x23688a = _0x443c73,
                    _0x31b181 = Highcharts[_0x23688a(0x1c1)](_0x23688a(0xf3), this["x"]);
                return (
                    _0x20c4cf != "1081" &&
                        (_0x31b181 += "<br/>" + _0x1997cc + this["point"][_0x23688a(0x20c)][_0x23688a(0x1e5)]),
                    _0x31b181
                );
            },
            style: { fontSize: "12px" },
            useHTML: !![],
            crosshairs: !![],
        },
        plotOptions: {
            spline: { lineWidth: 0x2, states: { hover: { lineWidth: 0x5 } }, marker: { enabled: !![], radius: 0x1 } },
        },
        series: [{ turboThreshold: 0x1388, name: _0x16b91b, showInLegend: ![], data: _0x5dd333 }],
        lang: { some_key: _0x443c73(0x1ab), some_key2: "Mostra\x20tabela\x20alertas" },
        exporting: {
            buttons: {
                contextButton: { enabled: ![] },
                graficoButton: {
                    text: _0x443c73(0x144),
                    _titleKey: _0x443c73(0x116),
                    fill: _0x443c73(0x167),
                    stroke: _0x443c73(0x24a),
                    enabled: _0x28af03,
                    onclick: function () {
                        delizamentoChart(0x1);
                    },
                },
                tabelaButton: {
                    text: "Tabela",
                    _titleKey: _0x443c73(0x1aa),
                    fill: _0x443c73(0x167),
                    stroke: "#888",
                    enabled: _0x28af03,
                    onclick: function () {
                        tabela(_0x20c4cf);
                    },
                },
            },
        },
        navigation: {
            buttonOptions: {
                theme: {
                    "stroke-width": 0x1,
                    stroke: _0x443c73(0x25c),
                    fill: _0x443c73(0x14d),
                    r: 0x0,
                    states: { hover: { fill: _0x443c73(0x14d) } },
                    style: { fontSize: "10px" },
                },
            },
        },
    });
}
function initGraficoMonitoramentoHorarioDeslizamento(_0x507537, _0x2f260d, _0x53f1ac, _0x31b7d9) {
    var _0x52937a = _0x1dda79,
        _0x5abf26 = new Highcharts[_0x52937a(0x128)](_0x52937a(0x1f3), {
            title: { text: _0x2f260d, style: { fontSize: _0x52937a(0x134), color: _0x52937a(0x244) } },
            subtitle: { text: _0x53f1ac + "\x0a", style: { fontSize: _0x52937a(0x19a), color: _0x52937a(0x244) } },
            xAxis: {
                min: 0x0,
                max: 0x15e,
                labels: { style: { fontSize: _0x52937a(0x115) } },
                title: { enabled: !![], text: _0x52937a(0x1ef), style: { fontSize: _0x52937a(0x240) } },
                startOnTick: !![],
                endOnTick: !![],
                showLastLabel: !![],
            },
            yAxis: {
                min: 0x0,
                tickInterval: 0x14,
                title: { text: _0x52937a(0x236), style: { fontSize: _0x52937a(0x240) } },
                labels: { style: { fontSize: "9px" } },
            },
            legend: {
                layout: "vertical",
                align: _0x52937a(0x138),
                verticalAlign: _0x52937a(0x122),
                x: 0x64,
                y: 0x28,
                floating: !![],
                backgroundColor: _0x52937a(0xfe),
                borderWidth: 0x1,
                itemStyle: { fontSize: _0x52937a(0x213) },
            },
            tooltip: {
                formatter: function () {
                    var _0x3b1a2f = _0x52937a,
                        _0x29100d =
                            _0x3b1a2f(0x123) +
                            this["x"] +
                            "mm" +
                            _0x3b1a2f(0x256) +
                            "PrecipitaÃ§Ã£o\x2024hrs.:\x20" +
                            this["y"] +
                            "mm",
                        _0x49e0d6 = this["point"][_0x3b1a2f(0x20c)]["data"];
                    return (_0x29100d += "<br/>" + Highcharts[_0x3b1a2f(0x1c1)](_0x3b1a2f(0xf3), _0x49e0d6)), _0x29100d;
                },
                style: { fontSize: "12px" },
            },
            series: [
                {
                    type: _0x52937a(0xdf),
                    name: "Limiar\x20de\x20deslizamento",
                    data: [
                        [0xa, 103.52],
                        [0x14, 97.88],
                        [0x28, 87.51],
                        [0x3c, 78.24],
                        [0x50, 70.03],
                        [0x60, 63.81],
                        [0x71, 58.28],
                        [0x92, 48.39],
                        [0x9e, 45.14],
                        [0xc8, 35.72],
                        [0x12c, 20.4],
                    ],
                    marker: { enabled: ![] },
                    states: { hover: { lineWidth: 0x0 } },
                    enableMouseTracking: ![],
                },
                {
                    type: "spline",
                    color: _0x52937a(0x162),
                    name: _0x52937a(0x238),
                    data: _0x507537,
                    marker: { enabled: !![], symbol: "circle", radius: 0x3 },
                },
            ],
            lang: { some_key: "Mostra\x20outro\x20tipo\x20de\x20grÃ¡fico", some_key2: _0x52937a(0xee) },
            exporting: {
                buttons: {
                    contextButton: { enabled: ![] },
                    graficoButton: {
                        text: _0x52937a(0x163),
                        _titleKey: _0x52937a(0x116),
                        fill: _0x52937a(0x167),
                        stroke: _0x52937a(0x24a),
                        onclick: function () {
                            delizamentoChart(0x0);
                        },
                    },
                    tabelaButton: {
                        text: _0x52937a(0x112),
                        _titleKey: "some_key2",
                        onclick: function () {
                            tabela(_0x31b7d9);
                        },
                    },
                },
            },
            navigation: {
                buttonOptions: {
                    theme: {
                        "stroke-width": 0x1,
                        stroke: _0x52937a(0x25c),
                        fill: _0x52937a(0x14d),
                        r: 0x0,
                        states: { hover: { fill: _0x52937a(0x14d) } },
                        style: { fontSize: _0x52937a(0x213) },
                    },
                },
            },
        });
}
function initGraficoGeracoes(_0x375e57, _0x41afee, _0x489ad3, _0x3d8ea8, _0x4d3208) {
    var _0x3c1ec8 = _0x1dda79,
        _0xba7525 = 0x0,
        _0x25947b = null,
        _0x213ea4 = !![],
        _0x95a535 = null,
        _0x43fc94 = corPreto,
        _0x1eea18 = null,
        _0x489ad3 = _0x3c1ec8(0x22a);
    if (_0x3d8ea8 == _0x3c1ec8(0x1bf)) _0x1eea18 = "Mosquito\x20da\x20Dengue\x20-\x20NÃºmero\x20de\x20GeraÃ§Ãµes";
    else {
        if (_0x3d8ea8 == _0x3c1ec8(0x156)) _0x1eea18 = "Frankliniella\x20-\x20NÃºmero\x20de\x20GeraÃ§Ãµes";
        else {
            if (_0x3d8ea8 == _0x3c1ec8(0x1a5)) _0x1eea18 = "Grapholita\x20-\x20NÃºmero\x20de\x20GeraÃ§Ãµes";
            else {
                if (_0x3d8ea8 == "81") _0x1eea18 = _0x3c1ec8(0x1bd);
                else (_0x3d8ea8 == "22" || _0x3d8ea8 == "82") && (_0x1eea18 = _0x3c1ec8(0x1d3));
            }
        }
    }
    var _0x3576bd = _0x3c1ec8(0x1a6),
        _0x50d35f = new Highcharts[_0x3c1ec8(0x128)]({
            chart: { zoomType: "x", type: _0x3576bd, renderTo: _0x3c1ec8(0x1f3), height: _0x3c1ec8(0x10d) },
            title: { text: _0x41afee, style: { fontSize: _0x3c1ec8(0x134), color: _0x3c1ec8(0x244) } },
            subtitle: { text: _0x1eea18, style: { fontSize: "12px", color: "#484747" } },
            colors: [_0x3c1ec8(0x205)],
            xAxis: {
                labels: { style: { fontSize: _0x3c1ec8(0x115) } },
                type: _0x3c1ec8(0x166),
                dateTimeLabelFormats: { month: "%e\x20%b", year: "%b" },
                title: { text: null },
            },
            yAxis: {
                min: _0xba7525,
                max: _0x95a535,
                showLastLabel: _0x213ea4,
                tickInterval: _0x25947b,
                title: { text: _0x489ad3, style: { fontSize: _0x3c1ec8(0x19a) } },
                labels: { style: { fontSize: "9px" } },
            },
            tooltip: {
                formatter: function () {
                    var _0x242446 = _0x3c1ec8,
                        _0x5deda1 = _0x242446(0x103) + this[_0x242446(0xea)]["referente"]["ciclo"];
                    return (
                        (_0x5deda1 +=
                            _0x242446(0x256) +
                            _0x242446(0x214) +
                            this["y"] +
                            _0x242446(0x256) +
                            _0x242446(0x200) +
                            this[_0x242446(0xea)][_0x242446(0x1b1)]["duracao"] +
                            _0x242446(0x14c)),
                        (_0x5deda1 += _0x242446(0x256) + Highcharts[_0x242446(0x1c1)](_0x242446(0xf2), this["x"])),
                        _0x5deda1
                    );
                },
                style: { fontSize: "12px" },
            },
            legend: { enabled: !![], layout: "horizontal", align: _0x3c1ec8(0x198), verticalAlign: _0x3c1ec8(0x1a1) },
            plotOptions: {
                spline: {
                    lineWidth: 0x2,
                    states: { hover: { lineWidth: 0x3 } },
                    marker: { enabled: !![], radius: 0x3 },
                },
            },
            series: [
                {
                    name: _0x489ad3,
                    showInLegend: ![],
                    data: _0x375e57,
                    color: corPreto,
                    dataLabels: { style: { fontSize: _0x3c1ec8(0x115) }, enabled: !![], format: "{y}" },
                },
            ],
            lang: { some_key: "Mostra\x20tabela" },
            exporting: {
                buttons: {
                    contextButton: { enabled: !![] },
                    tabelaButton: {
                        text: "Tabela",
                        _titleKey: _0x3c1ec8(0x15c),
                        onclick: function () {
                            tabela(_0x3d8ea8);
                        },
                        theme: {
                            fill: "#fff",
                            stroke: _0x3c1ec8(0x24a),
                            r: 0x4,
                            style: { color: _0x3c1ec8(0x1a0), fontWeight: "bold" },
                        },
                        y: 0x3,
                        x: -0x50,
                    },
                },
            },
            navigation: {
                menuItemStyle: { fontSize: _0x3c1ec8(0x240) },
                buttonOptions: {
                    theme: {
                        "stroke-width": 0x1,
                        stroke: _0x3c1ec8(0x25c),
                        fill: _0x3c1ec8(0x14d),
                        r: 0x0,
                        states: { hover: { fill: _0x3c1ec8(0x14d) } },
                        style: { fontSize: "10px" },
                    },
                },
            },
        });
}
function initGraficoHorasUnidadesFrio(_0x10638c, _0x467410, _0x24aa0c, _0x301821, _0x597e64, _0x590283) {
    var _0x3640ec = _0x1dda79,
        _0x24f53f = Highcharts[_0x3640ec(0x1c1)](_0x3640ec(0x1b3), this["x"]),
        _0x2477bc = new Highcharts[_0x3640ec(0x1b8)](_0x3640ec(0x1f3), {
            chart: { zoomType: "x", type: "spline", renderTo: _0x3640ec(0x1f3) },
            title: { text: _0x467410, style: { fontSize: "13px", color: _0x3640ec(0x244) } },
            subtitle: { text: _0x3640ec(0x19d), style: { fontSize: _0x3640ec(0x19a), color: _0x3640ec(0x244) } },
            xAxis: {
                labels: { style: { fontSize: _0x3640ec(0x115) } },
                type: _0x3640ec(0x166),
                dateTimeLabelFormats: { second: _0x3640ec(0x250) },
            },
            yAxis: [
                {
                    labels: {
                        format: _0x3640ec(0x1d5),
                        style: { color: Highcharts[_0x3640ec(0xf8)]()[_0x3640ec(0x1db)][0x1] },
                    },
                    title: {
                        text: "Horas\x20de\x20Frio\x20<=\x207.2ÂºC",
                        style: { color: Highcharts["getOptions"]()[_0x3640ec(0x1db)][0x1] },
                    },
                },
                {
                    linkedTo: 0x0,
                    gridLineWidth: 0x0,
                    opposite: !![],
                    title: {
                        text: _0x3640ec(0x152),
                        style: { color: Highcharts["getOptions"]()[_0x3640ec(0x1db)][0x0] },
                    },
                    labels: { align: _0x3640ec(0x255), x: -0x3, y: 0x10, format: "{value:.,0f}" },
                    showFirstLabel: ![],
                },
            ],
            tooltip: {
                formatter: function () {
                    var _0x43a503 = _0x3640ec,
                        _0x1c85f9 = Highcharts[_0x43a503(0x1c1)]("%e\x20%b", this["x"]);
                    return (_0x1c85f9 += _0x43a503(0x256) + _0x43a503(0x1a8) + this["y"]), _0x1c85f9;
                },
                style: { fontSize: "12px" },
                useHTML: !![],
                crosshairs: !![],
            },
            legend: {
                layout: _0x3640ec(0x102),
                align: _0x3640ec(0x138),
                x: 0x64,
                verticalAlign: _0x3640ec(0x122),
                y: 0x32,
                floating: !![],
            },
            series: [
                {
                    name:
                        _0x24aa0c +
                        _0x3640ec(0x16d) +
                        JSON[_0x3640ec(0x217)](_0x10638c[0x0]["ano"])[_0x3640ec(0x1d4)](0x1, 0x4),
                    showInLegend: !![],
                    data: _0x10638c,
                    color: corAzul,
                    lineWidth: 0x5,
                },
                { name: _0x3640ec(0x246), data: _0x597e64, color: corVerde },
                { name: _0x3640ec(0x193), data: _0x301821, color: corVermelho },
                { name: _0x3640ec(0x145), data: _0x590283, color: corLaranja, dashStyle: "shortdash" },
            ],
        });
}
