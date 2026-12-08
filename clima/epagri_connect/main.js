var _0x1c5ef7 = _0x1c86;
(function (_0x23c848, _0x40ac39) {
    var _0x19aacd = _0x1c86,
        _0x2bb8ed = _0x23c848();
    while (!![]) {
        try {
            var _0x2371dc =
                (parseInt(_0x19aacd(0x6ae)) / 0x1) * (parseInt(_0x19aacd(0x780)) / 0x2) +
                (-parseInt(_0x19aacd(0x5bc)) / 0x3) * (-parseInt(_0x19aacd(0x63b)) / 0x4) +
                parseInt(_0x19aacd(0x9d9)) / 0x5 +
                -parseInt(_0x19aacd(0x75a)) / 0x6 +
                (-parseInt(_0x19aacd(0xaf1)) / 0x7) * (parseInt(_0x19aacd(0x541)) / 0x8) +
                (-parseInt(_0x19aacd(0x55d)) / 0x9) * (parseInt(_0x19aacd(0xb46)) / 0xa) +
                (-parseInt(_0x19aacd(0xac3)) / 0xb) * (-parseInt(_0x19aacd(0x7cd)) / 0xc);
            if (_0x2371dc === _0x40ac39) break;
            else _0x2bb8ed["push"](_0x2bb8ed["shift"]());
        } catch (_0x3a8144) {
            _0x2bb8ed["push"](_0x2bb8ed["shift"]());
        }
    }
})(_0x1a69, 0x47f1c);
var defaultFolderDivisao = _0x1c5ef7(0x293),
    d = new Date(),
    h = screen["height"],
    w = screen["width"];
document[_0x1c5ef7(0xa0a)] &&
    document[_0x1c5ef7(0xa0a)]["offsetWidth"] &&
    ((w = document[_0x1c5ef7(0xa0a)][_0x1c5ef7(0xa4c)]), (h = document[_0x1c5ef7(0xa0a)]["offsetHeight"]));
document[_0x1c5ef7(0x9c2)] == _0x1c5ef7(0x699) &&
    document["documentElement"] &&
    document[_0x1c5ef7(0x4b8)][_0x1c5ef7(0xa4c)] &&
    ((w = document["documentElement"]["offsetWidth"]), (h = document[_0x1c5ef7(0x4b8)]["offsetHeight"]));
window["innerWidth"] && window[_0x1c5ef7(0x92c)] && ((w = window["innerWidth"]), (h = window[_0x1c5ef7(0x92c)]));
var currentSelected = "",
    alertSelected = "",
    meteorSelected = "",
    alertaMeteorSelected = "",
    alertaDiariosSelected = "",
    menu_selecionado = "",
    kmlLayersMap = {},
    req = null,
    cd_var = "",
    cd_varia = "",
    grupo_ = "",
    cultu_ = "0",
    tip_ = "",
    tip_lowercase = "",
    tipo_ = "",
    idvar_ = "",
    tipoale_ = "",
    estado_ = "",
    reqok = 0x0,
    reqtim,
    marker_ = [],
    marker_2 = [],
    label1_ = [],
    nmeta = 0x1,
    nmestaclick = "",
    cd_estac = 0x0,
    curr_marker_clicked = null,
    curr_marker_image = null,
    desc_extra = "",
    data_fim_hf = "",
    ano_hf = "",
    data_value = "",
    data_ocorrencia = "",
    data_single = "",
    hora_single = "",
    ano_passado = "",
    nhoras = "",
    data_inicio2 = "",
    data_fim2 = "",
    varhora = [
        "T(ÂºC)\x20MÃ¡xima",
        _0x1c5ef7(0x4ff),
        _0x1c5ef7(0x3d0),
        _0x1c5ef7(0x4ab),
        "T(ÂºC)\x20Solo\x205cm",
        _0x1c5ef7(0x6ca),
        _0x1c5ef7(0x781),
        _0x1c5ef7(0x9d6),
        _0x1c5ef7(0x7f1),
        _0x1c5ef7(0xa11),
        _0x1c5ef7(0x30f),
        _0x1c5ef7(0xc0f),
        _0x1c5ef7(0x8f4),
        "Brilho\x20Solar\x20(h\x20e\x20dec)",
        _0x1c5ef7(0x6a9),
        _0x1c5ef7(0x810),
        _0x1c5ef7(0x6d4),
        "Vento\x20MÃ¡ximo(km/h)",
        _0x1c5ef7(0x40e),
    ],
    varmonitoramento = [_0x1c5ef7(0x620), _0x1c5ef7(0x870)],
    vardiarias = [
        "ET0\x20(mm)",
        _0x1c5ef7(0x41c),
        _0x1c5ef7(0x18e),
        _0x1c5ef7(0xa87),
        _0x1c5ef7(0x475),
        _0x1c5ef7(0x97c),
        "Deficit\x20(mm)",
        _0x1c5ef7(0xba8),
        "Unidades\x20Frio\x20(Total)",
        _0x1c5ef7(0xad6),
        _0x1c5ef7(0x5c2),
        _0x1c5ef7(0x792),
        "Graus\x20Dia\x20(TB14Â°C)",
        _0x1c5ef7(0x801),
        _0x1c5ef7(0x6b6),
        _0x1c5ef7(0x5a3),
    ],
    varalertadoenca = [],
    _produto_selected = null,
    NmClassAleD = [],
    ColoClassAleD = [],
    IDClassAleD = [],
    ColoClassD = [],
    TipoAle = [],
    NmClassAle = [],
    ColoClassAle = [],
    IDClassAle = [],
    TipoAleCli = [],
    NmClassAleCli = [],
    ColoClassAleCli = [],
    IDClassAleCli = [];
let lptya = _0x1c5ef7(0x59d);
function executeFunctionByName(_0x382252, _0x4c8ede) {
    var _0x421805 = _0x1c5ef7,
        _0x7292e1 = Array[_0x421805(0xb8a)][_0x421805(0x4a0)][_0x421805(0x2db)](arguments, 0x2),
        _0x4f67f4 = _0x382252["split"]("."),
        _0x10903f = _0x4f67f4[_0x421805(0x8bf)]();
    for (var _0x572c55 = 0x0; _0x572c55 < _0x4f67f4["length"]; _0x572c55++) {
        _0x4c8ede = _0x4c8ede[_0x4f67f4[_0x572c55]];
    }
    return _0x4c8ede[_0x10903f][_0x421805(0x6ad)](_0x4c8ede, _0x7292e1);
}
ack3uk = (_0x251977, _0x312069) => {
    var _0x2b1889 = _0x1c5ef7;
    let _0x303052 = _0x251977[_0x2b1889(0xb4b)](prrtyc()),
        _0x128f59 = _0x251977["substring"](0x0, _0x303052);
    _0x128f59 = swtu258(_0x128f59);
    let _0x4a814c = _0x128f59[_0x2b1889(0x6ee)];
    _0x128f59 = _0x128f59[_0x2b1889(0x1e4)](0x0, _0x4a814c);
    let _0xd83ce4 = 0x0,
        _0xcd38f4 = cHkdr4;
    _0xcd38f4 += _0x312069;
    for (let _0x514895 = 0x0; _0x514895 < Math[_0x2b1889(0x2ac)](_0x4a814c / 0x2); _0x514895++) {
        _0xd83ce4 >= _0xcd38f4["length"] && (_0xd83ce4 = 0x0);
        let _0x45d2f2 = getARc(getRof(_0x128f59, _0x514895) ^ getRof(_0xcd38f4, _0xd83ce4)),
            _0x3a3406 = getARc(getRof(_0x128f59, _0x4a814c - 0x1 - _0x514895) ^ getRof(_0xcd38f4, _0xd83ce4));
        (_0x128f59 = prwst568(_0x128f59, _0x514895, _0x3a3406)),
            (_0x128f59 = prwst568(_0x128f59, _0x4a814c - 0x1 - _0x514895, _0x45d2f2)),
            _0xd83ce4++;
    }
    return _0x128f59;
};
function addKML(_0x4ee2e7) {
    var _0x2a0b6d = _0x1c5ef7,
        _0xdc9bfa = new L[_0x2a0b6d(0x3ac)](_0x2a0b6d(0xaa5) + _0x4ee2e7 + "/doc.kml", { async: ![] });
    _0xdc9bfa["on"](_0x2a0b6d(0x4a7), function (_0x2a4711) {
        var _0x2259ef = _0x2a0b6d;
        map[_0x2259ef(0x9ac)](_0x2a4711[_0x2259ef(0x9a9)]["getBounds"]());
    }),
        map[_0x2a0b6d(0xbb8)](_0xdc9bfa);
}
function addKMZ(_0x5d516f) {
    var _0x4dcc8f = _0x1c5ef7,
        _0x22f1dc = L[_0x4dcc8f(0x54d)]()[_0x4dcc8f(0x4cf)](map);
    _0x22f1dc["on"](_0x4dcc8f(0xbb1), function (_0x15fa5f) {
        var _0x4efb20 = _0x4dcc8f;
        _0x15fa5f[_0x4efb20(0x97e)]["addTo"](map);
    });
}
function addShape(_0x2c850a, _0xe6e3eb) {
    var _0x346b1a = _0x1c5ef7,
        _0x15d702 = L["geoJson"](
            { features: [] },
            {
                onEachFeature: function _0x391824(_0x2a4ef5, _0x57d32e) {
                    var _0x1567fc = _0x1c86,
                        _0x38f91e = [];
                    if (_0x2a4ef5[_0x1567fc(0x322)]) {
                        for (var _0x3787c7 in _0x2a4ef5[_0x1567fc(0x322)]) {
                            _0x38f91e[_0x1567fc(0x8d6)](_0x3787c7 + ":\x20" + _0x2a4ef5["properties"][_0x3787c7]);
                        }
                        _0x57d32e[_0x1567fc(0x42d)](_0x38f91e[_0x1567fc(0xaa4)](_0x1567fc(0xb0a)));
                    }
                },
            }
        )[_0x346b1a(0x4cf)](map),
        _0x5f4617 = window[_0x346b1a(0x28c)][_0x346b1a(0x945)] + "maps/" + _0x2c850a + _0xe6e3eb;
    shp(_0x5f4617)["then"](function (_0x2a8651) {
        var _0x4d7b09 = _0x346b1a;
        _0x15d702[_0x4d7b09(0x423)](_0x2a8651);
    });
}
function addImage(_0x194c66) {
    var _0x101f41 = _0x1c5ef7,
        _0x5fc25c = _0x101f41(0xaa5) + _0x194c66 + _0x101f41(0x6d0),
        _0x77f56f = new XMLHttpRequest();
    (_0x77f56f["onerror"] = function () {
        var _0x4fad1e = _0x101f41;
        console[_0x4fad1e(0x8aa)]("Error\x20while\x20getting\x20XML.");
    }),
        _0x77f56f["overrideMimeType"](_0x101f41(0xb64));
    try {
        _0x77f56f["open"](_0x101f41(0xb1c), _0x5fc25c, ![]), _0x77f56f[_0x101f41(0x540)]();
        var _0x30889c = parseFloat(
                _0x77f56f[_0x101f41(0xbed)][_0x101f41(0xbd3)](_0x101f41(0x631))[0x0][_0x101f41(0xb99)]
            )["toFixed"](0x3),
            _0x1e8e6f = parseFloat(_0x77f56f[_0x101f41(0xbed)][_0x101f41(0xbd3)]("south")[0x0][_0x101f41(0xb99)])[
                _0x101f41(0x2e1)
            ](0x3),
            _0x500d82 = parseFloat(_0x77f56f["responseXML"][_0x101f41(0xbd3)](_0x101f41(0x39a))[0x0][_0x101f41(0xb99)])[
                _0x101f41(0x2e1)
            ](0x3),
            _0x389cb8 = parseFloat(
                _0x77f56f[_0x101f41(0xbed)][_0x101f41(0xbd3)](_0x101f41(0x5e5))[0x0][_0x101f41(0xb99)]
            )[_0x101f41(0x2e1)](0x3),
            _0x1dd52f = _0x101f41(0xaa5) + _0x194c66 + _0x101f41(0x2e7);
        imageBounds = [
            [_0x30889c, _0x500d82],
            [_0x1e8e6f, _0x389cb8],
        ];
        var _0x1cf303 = new L[_0x101f41(0x1b0)](_0x1dd52f, imageBounds);
        _0x1cf303[_0x101f41(0x4cf)](map);
    } catch (_0x27510f) {
        console[_0x101f41(0xc14)](_0x27510f[_0x101f41(0x280)]);
    }
}
function swtu258(_0x3c8b9f) {
    var _0x36750d = _0x1c5ef7;
    return decodeURIComponent(
        atob(_0x3c8b9f)
            ["split"]("")
            [_0x36750d(0x56e)](function (_0x43ad07) {
                var _0x47b4d1 = _0x36750d;
                return "%" + ("00" + _0x43ad07[_0x47b4d1(0xb1f)](0x0)[_0x47b4d1(0xb31)](0x10))[_0x47b4d1(0x4a0)](-0x2);
            })
            ["join"]("")
    );
}
window[_0x1c5ef7(0x4c8)](function () {
    var _0x5a0846 = _0x1c5ef7;
    if (alertSelected) $("#list-alertas\x20.list-selected")[_0x5a0846(0x6b4)]();
    else {
        if (meteorSelected) $(".var-meteor-selected")["click"]();
        else {
            if (alertaMeteorSelected) $(_0x5a0846(0x6e6))[_0x5a0846(0x6b4)]();
            else alertaDiariosSelected && $(".alerta-diarios-selected")["click"]();
        }
    }
}, 0x927c0),
    $(_0x1c5ef7(0xa80))[_0x1c5ef7(0x32c)](function () {
        var _0x3f9791 = _0x1c5ef7,
            _0xa2e144 = $(this),
            _0x3a6e4d = _0xa2e144[_0x3f9791(0x5ed)](),
            _0x47e1a9 = defaultFolderDivisao,
            _0x2db9cb = _0xa2e144["prop"](_0x3f9791(0x7fd)),
            _0x5032bb = _0x3a6e4d == _0x3f9791(0xa81),
            _0x15ec93 = _0x3a6e4d == "sc",
            _0x31d257 = _0x3a6e4d == "ig",
            _0x118990 = _0x3a6e4d == _0x3f9791(0xa8f),
            _0x288ce3 = _0x3a6e4d == "outras",
            _0x1ea67f = _0x3a6e4d == _0x3f9791(0x67e),
            _0x40da1b = _0x3a6e4d == _0x3f9791(0x556),
            _0x57e80a = _0x3a6e4d == _0x3f9791(0x6b3),
            _0x15c743 = _0x3a6e4d == _0x3f9791(0xc09),
            _0x1da8fb,
            _0x228a25;
        _0x2db9cb
            ? ((_0x15ec93 || _0x118990 || _0x288ce3) && atualizaVariavelSelecionada(),
              _0x57e80a && hasM["get"](_0x3f9791(0x922) + cultura)[_0x3f9791(0x33d)](),
              _0x5032bb &&
                  hasM[_0x3f9791(0x8ae)](_0x3f9791(0xa81) + cultura) &&
                  hasM[_0x3f9791(0x9f8)]("zoneamento" + cultura)[_0x3f9791(0x33d)](),
              _0x40da1b && hasM[_0x3f9791(0x9f8)](_0x3f9791(0x922) + cultura)[_0x3f9791(0x33d)](),
              _0x15c743 && hasM[_0x3f9791(0x9f8)](_0x3f9791(0x922) + cultura)[_0x3f9791(0x33d)](),
              _0x31d257 &&
                  (hasM[_0x3f9791(0x9f8)](_0x3f9791(0x723))["show"](),
                  hasM["get"](_0x3f9791(0x75f))[_0x3f9791(0x33d)](),
                  hasM[_0x3f9791(0x9f8)](_0x3f9791(0x21b))[_0x3f9791(0x33d)]()))
            : ((_0x15ec93 || _0x118990 || _0x288ce3) && atualizaVariavelSelecionada(),
              _0x57e80a && hasM[_0x3f9791(0x9f8)](_0x3f9791(0x922) + cultura)[_0x3f9791(0x375)](),
              _0x40da1b && hasM[_0x3f9791(0x9f8)]("mapa" + cultura)["hide"](),
              _0x15c743 && hasM[_0x3f9791(0x9f8)](_0x3f9791(0x922) + cultura)[_0x3f9791(0x375)](),
              _0x5032bb &&
                  hasM[_0x3f9791(0x8ae)]("zoneamento" + cultura) &&
                  hasM[_0x3f9791(0x9f8)]("zoneamento" + cultura)[_0x3f9791(0x375)](),
              _0x31d257 &&
                  (hasM[_0x3f9791(0x9f8)](_0x3f9791(0x723))["hide"](),
                  hasM[_0x3f9791(0x9f8)](_0x3f9791(0x75f))[_0x3f9791(0x375)](),
                  hasM[_0x3f9791(0x9f8)]("igvideiracampanha")["hide"]()));
    }),
    $(_0x1c5ef7(0x2cf))[_0x1c5ef7(0x6b4)](function (_0x3beaea) {
        var _0x36ee18 = _0x1c5ef7;
        _0x3beaea[_0x36ee18(0xbe3)](), $(_0x36ee18(0xa2b))[_0x36ee18(0x55e)](_0x36ee18(0xb7f));
        if ($(_0x36ee18(0xa2b))[_0x36ee18(0x4ed)](_0x36ee18(0xb7f))) {
        }
    }),
    $("#btn-boletim")[_0x1c5ef7(0x6b4)](function (_0x433277) {
        var _0x41d4b3 = _0x1c5ef7;
        _0x433277["preventDefault"](),
            $(_0x41d4b3(0x39c))[_0x41d4b3(0x55e)](_0x41d4b3(0x8ed)),
            $(_0x41d4b3(0x62d))["length"] > 0x0
                ? ($(_0x41d4b3(0x3ee))[_0x41d4b3(0xb14)](_0x41d4b3(0x9c3), _0x41d4b3(0x488)),
                  gtag(_0x41d4b3(0x683), _0x41d4b3(0x87e), {
                      cultura_selecionada: cultura + _0x41d4b3(0xb43) + data_single[_0x41d4b3(0x2e4)](_0x41d4b3(0xa10)),
                  }),
                  gtag(_0x41d4b3(0x683), _0x41d4b3(0xbae) + cultura, {
                      cultura_selecionada: cultura + _0x41d4b3(0xb43) + data_single[_0x41d4b3(0x2e4)](_0x41d4b3(0xa10)),
                  }))
                : $(_0x41d4b3(0x3ee))[_0x41d4b3(0xb14)]("background-color", _0x41d4b3(0x25a)),
            closeDadosEstacao();
    });
function openBoletim() {
    var _0x4967b1 = _0x1c5ef7;
    $(_0x4967b1(0x3ee))[_0x4967b1(0xb14)](_0x4967b1(0x9c3), "#83d082"),
        $(_0x4967b1(0x39c))[_0x4967b1(0x312)](_0x4967b1(0x8ed)),
        closeDadosEstacao();
}
function closeBoletim() {
    var _0x9f6df5 = _0x1c5ef7;
    $(_0x9f6df5(0x3ee))[_0x9f6df5(0xb14)](_0x9f6df5(0x9c3), _0x9f6df5(0x25a)),
        $("#boletim-quick-sidebar-wrapper")[_0x9f6df5(0x905)](_0x9f6df5(0x8ed));
}
var currentFont = null,
    elementsChangeFont =
        ".page-sidebar-wrapper,\x20.page-sidebar-wrapper\x20*,\x20.form-top-kml\x20*,\x20.page-quick-sidebar-wrapper\x20*";
$(_0x1c5ef7(0x7c0))[_0x1c5ef7(0x6b4)](function () {
    var _0x507856 = _0x1c5ef7;
    if (currentFont === null)
        $(elementsChangeFont)[_0x507856(0x312)](_0x507856(0x41d)), (currentFont = _0x507856(0x41d));
    else {
        if (currentFont == _0x507856(0x41d))
            $(elementsChangeFont)["addClass"]("font-size16"),
                $(elementsChangeFont)[_0x507856(0x905)](_0x507856(0x41d)),
                (currentFont = _0x507856(0x9d2));
        else
            currentFont == _0x507856(0x9d2) &&
                ($(elementsChangeFont)[_0x507856(0x905)](_0x507856(0x9d2)), (currentFont = null));
    }
}),
    $(_0x1c5ef7(0x915))[_0x1c5ef7(0x6b4)](function () {
        var _0x2c9278 = _0x1c5ef7,
            _0x3f6cd2 = $("body"),
            _0x5ed363 = $(_0x2c9278(0xaa7)),
            _0x4a7921 = _0x5ed363[_0x2c9278(0x53c)](),
            _0x3c2254 = $("<div>"),
            _0x1e54f0 = $(_0x2c9278(0x8f5))
                ["clone"]()
                [_0x2c9278(0xb14)]({ position: "absolute", "z-index": _0x2c9278(0x38a) }),
            _0xa2a5a0 = $("#legenda")[_0x2c9278(0x487)]()[_0x2c9278(0x312)](_0x2c9278(0x37e));
        (meteorSelected || alertaMeteorSelected || alertaDiariosSelected || alertSelected) &&
            _0xa2a5a0[_0x2c9278(0x33d)]();
        _0x3c2254[_0x2c9278(0x312)](_0x2c9278(0xa8c))
            [_0x2c9278(0xb14)]("position", _0x2c9278(0x833))
            [_0x2c9278(0xb8d)](0x2bc)
            [_0x2c9278(0xbe5)](_0x1e54f0)
            [_0x2c9278(0xbe5)](_0xa2a5a0)
            ["append"](_0x5ed363)
            ["prependTo"](_0x3f6cd2);
        var _0x24aa26 = _0x3f6cd2[_0x2c9278(0x83e)]()
            [_0x2c9278(0xbe8)](_0x2c9278(0xb95))
            [_0x2c9278(0xbe8)](_0x3c2254)
            [_0x2c9278(0x21d)]();
        $(_0x2c9278(0x94e))[_0x2c9278(0x375)]();
        var _0x249328 = $(_0x2c9278(0x866))
            ["attr"](_0x2c9278(0x3a8), _0x2c9278(0x3a9))
            [_0x2c9278(0x53e)](_0x2c9278(0x3aa) + _0x2c9278(0xa0f))
            [_0x2c9278(0x2cc)](_0x2c9278(0x7ad));
        window[_0x2c9278(0x3a9)](),
            _0x3f6cd2[_0x2c9278(0x896)](_0x24aa26),
            _0x4a7921[_0x2c9278(0x896)](_0x5ed363),
            _0x3c2254[_0x2c9278(0x4ae)](),
            _0x249328[_0x2c9278(0x4ae)](),
            $("#pac-input")[_0x2c9278(0x33d)]();
    }),
    $("#btn-more-info")[_0x1c5ef7(0x6b4)](function (_0x40b487) {
        var _0x4a0a44 = _0x1c5ef7;
        _0x40b487[_0x4a0a44(0xbe3)](),
            $(_0x4a0a44(0xb81))["toggleClass"]("right-menu-open"),
            $(_0x4a0a44(0x505))["length"] > 0x0
                ? $("#btn-more-info")[_0x4a0a44(0xb14)](_0x4a0a44(0x9c3), _0x4a0a44(0x488))
                : $(_0x4a0a44(0x1c8))["css"](_0x4a0a44(0x9c3), "#FEFEFE"),
            closeBoletim();
    });
function openDadosEstacao() {
    var _0xe78148 = _0x1c5ef7;
    $(_0xe78148(0x1c8))[_0xe78148(0xb14)]("background-color", "#83d082"),
        $(_0xe78148(0xb81))[_0xe78148(0x312)](_0xe78148(0x8ed)),
        closeBoletim();
}
function closeDadosEstacao() {
    var _0xbebdfa = _0x1c5ef7;
    $(_0xbebdfa(0x1c8))[_0xbebdfa(0xb14)](_0xbebdfa(0x9c3), _0xbebdfa(0x25a)),
        $(_0xbebdfa(0xb81))["removeClass"](_0xbebdfa(0x8ed));
}
$(_0x1c5ef7(0x971))[_0x1c5ef7(0x6b4)](function (_0x24c98d) {
    var _0x5808ae = _0x1c5ef7;
    _0x24c98d[_0x5808ae(0xbe3)](),
        $(_0x5808ae(0x965))["slideToggle"](_0x5808ae(0xaf0), () => {
            var _0x5f0ed0 = _0x5808ae;
            $("#legenda")["is"](_0x5f0ed0(0x486))
                ? $(_0x5f0ed0(0x971))[_0x5f0ed0(0xb14)]("background-color", "#83d082")
                : $(_0x5f0ed0(0x971))[_0x5f0ed0(0xb14)](_0x5f0ed0(0x9c3), _0x5f0ed0(0x25a));
        });
});
function openLegenda() {
    var _0x387472 = _0x1c5ef7;
    $("#btn-legenda")["css"](_0x387472(0x9c3), _0x387472(0x488)), $("#legenda")[_0x387472(0x735)](_0x387472(0xaf0));
}
function closeLegenda() {
    var _0x166cab = _0x1c5ef7;
    $("#btn-legenda")[_0x166cab(0xb14)](_0x166cab(0x9c3), _0x166cab(0x25a)),
        $("#legenda")[_0x166cab(0x60a)](_0x166cab(0xaf0));
}
$(_0x1c5ef7(0x6d7))[_0x1c5ef7(0x6b4)](function () {
    alert("clicou");
});
var currMeteorOpened = null,
    currMeteorOpenedList = "",
    currDiariosOpened = null,
    currDiariosOpenedList = "",
    flagSelecionaEstado = 0x0,
    flagSelecionaTipoEstacao = 0x0;
function dataClickHandler(_0x4d3cec) {
    var _0xd0e3fb = _0x1c5ef7,
        _0x29df77 = _0x4d3cec[_0xd0e3fb(0x93b)](_0xd0e3fb(0x8bc)),
        _0x129ec7 = _0x4d3cec[_0xd0e3fb(0x93b)]("meteorologico"),
        _0x4a36b3 = _0x4d3cec[_0xd0e3fb(0x93b)](_0xd0e3fb(0x22d)),
        _0xce31ed = "";
    deselectCurrentView(_0x4d3cec), closeDadosEstacao(), openLegenda(), showLegendaLoading();
    var _0x244b07 = "";
    if (_0x29df77) {
        if (_0x29df77 == "list-radio-items") {
            var _0x3758d3 = _0x4d3cec[_0xd0e3fb(0x2f4)](".radio-list")["find"](_0xd0e3fb(0x7e4))["first"]();
            _0x3758d3[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd), !![]);
            var _0xa6ea60 = $(_0xd0e3fb(0x1a2) + _0x3758d3[_0xd0e3fb(0x67b)](_0xd0e3fb(0x608)) + "]");
            $[_0xd0e3fb(0x636)][_0xd0e3fb(0x851)](_0xa6ea60),
                (_0x29df77 = _0x3758d3["data"](_0xd0e3fb(0x8bc))),
                (currMeteorOpenedList = _0x4d3cec[_0xd0e3fb(0x67b)]("id")),
                (_0x4d3cec = _0x3758d3);
        } else {
            _0x4d3cec[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd), !![]);
            var _0xa6ea60 = $(_0xd0e3fb(0x1a2) + _0x4d3cec[_0xd0e3fb(0x67b)](_0xd0e3fb(0x608)) + "]");
            $["uniform"]["update"](_0xa6ea60);
        }
        (_0x244b07 = _0x29df77[_0xd0e3fb(0x2fe)]("|")),
            (currMeteorOpened = _0x4d3cec[_0xd0e3fb(0xb7c)]("li")[_0xd0e3fb(0x312)](_0xd0e3fb(0x242))),
            (meteorSelected = _0x4d3cec["addClass"](_0xd0e3fb(0x493))),
            (currentSelected = meteorSelected),
            openSelecaoHorario(),
            (_0xce31ed = _0xd0e3fb(0x3f9));
    } else {
        if (_0x129ec7)
            (_0x244b07 = _0x129ec7[_0xd0e3fb(0x2fe)]("|")),
                (alertaMeteorSelected = _0x4d3cec[_0xd0e3fb(0x312)]("alerta-meteor-selected")),
                (currentSelected = alertaMeteorSelected),
                closeSelecaoHorario(),
                (_0xce31ed = _0xd0e3fb(0xba3));
        else {
            if (_0x4a36b3) {
                if (_0x4a36b3 == _0xd0e3fb(0xbde)) {
                    var _0x45adef = _0x4d3cec[_0xd0e3fb(0x2f4)](_0xd0e3fb(0xbf6))
                        [_0xd0e3fb(0x275)](_0xd0e3fb(0x7e4))
                        [_0xd0e3fb(0x708)]();
                    _0x45adef[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd), !![]);
                    var _0x36d07c = $(_0xd0e3fb(0x1a2) + _0x45adef["attr"]("name") + "]");
                    $[_0xd0e3fb(0x636)][_0xd0e3fb(0x851)](_0x36d07c),
                        (_0x4a36b3 = _0x45adef["data"](_0xd0e3fb(0x22d))),
                        (currDiariosOpenedList = _0x4d3cec[_0xd0e3fb(0x67b)]("id")),
                        (_0x4d3cec = _0x45adef);
                } else {
                    _0x4d3cec[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd), !![]);
                    var _0xa6ea60 = $(_0xd0e3fb(0x1a2) + _0x4d3cec[_0xd0e3fb(0x67b)]("name") + "]");
                    $[_0xd0e3fb(0x636)][_0xd0e3fb(0x851)](_0xa6ea60);
                }
                nhoras != 0x1 && clickReportSinglehour(_0xd0e3fb(0x90f)),
                    (_0x244b07 = _0x4a36b3["split"]("|")),
                    (currDiariosOpened = _0x4d3cec[_0xd0e3fb(0xb7c)]("li")[_0xd0e3fb(0x312)](_0xd0e3fb(0x5b8))),
                    (alertaDiariosSelected = _0x4d3cec[_0xd0e3fb(0x312)](_0xd0e3fb(0x4b7))),
                    (currentSelected = alertaDiariosSelected),
                    closeSelecaoHorario(),
                    (_0xce31ed = _0xd0e3fb(0x2b4));
            }
        }
    }
    menu_selecionado = _0x244b07[0x3]["toLowerCase"]();
    var _0x1373b8 = $(_0xd0e3fb(0x5b2))[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd));
    _0x1373b8
        ? ((flagSelecionaEstado = "42"),
          cultu_ == _0xd0e3fb(0x84f) || cultu_ == "0" ? (flagSelecionaEstado = "42") : (flagSelecionaEstado = "0"))
        : (flagSelecionaEstado = "0");
    var _0x238453 = $(_0xd0e3fb(0xb36))[_0xd0e3fb(0x8a7)](_0xd0e3fb(0x7fd)),
        _0x44ec00 = $(_0xd0e3fb(0x9bd))["prop"](_0xd0e3fb(0x7fd));
    if (_0x238453 == !![] && _0x44ec00 == ![])
        (flagSelecionaTipoEstacao = "epagri"),
            cultu_ == _0xd0e3fb(0x84f) || cultu_ == "0"
                ? (flagSelecionaTipoEstacao = _0xd0e3fb(0xa8f))
                : (flagSelecionaTipoEstacao = "0");
    else {
        if (_0x238453 == !![] && _0x44ec00 == !![])
            (flagSelecionaTipoEstacao = _0xd0e3fb(0x6eb)),
                cultu_ == _0xd0e3fb(0x84f) || cultu_ == "0"
                    ? (flagSelecionaTipoEstacao = "todas")
                    : (flagSelecionaTipoEstacao = "0");
        else {
            if (_0x238453 == ![] && _0x44ec00 == !![])
                (flagSelecionaTipoEstacao = _0xd0e3fb(0x7ee)),
                    cultu_ == _0xd0e3fb(0x84f) || cultu_ == "0"
                        ? (flagSelecionaTipoEstacao = _0xd0e3fb(0x7ee))
                        : (flagSelecionaTipoEstacao = "0");
            else
                _0x238453 == ![] &&
                    _0x44ec00 == ![] &&
                    ((flagSelecionaTipoEstacao = _0xd0e3fb(0x6eb)),
                    cultu_ == _0xd0e3fb(0x84f) || cultu_ == "0"
                        ? (flagSelecionaTipoEstacao = _0xd0e3fb(0x6eb))
                        : (flagSelecionaTipoEstacao = "0"));
        }
    }
    getDados(
        _0x244b07[0x0],
        _0x244b07[0x1],
        _0x244b07[0x2],
        _0x244b07[0x3],
        _0x244b07[0x4],
        _0x244b07[0x5],
        flagSelecionaEstado,
        flagSelecionaTipoEstacao
    );
}
$(_0x1c5ef7(0xc0d))[_0x1c5ef7(0x6b4)](function () {
    dataClickHandler($(this));
});
function deselectCurrentView(_0x389a51) {
    var _0x3c2499 = _0x1c5ef7;
    cd_estac = 0x0;
    if (meteorSelected) {
        meteorSelected[_0x3c2499(0x905)](_0x3c2499(0x493)), (meteorSelected = "");
        var _0x553129 = _0x389a51 ? _0x389a51["attr"](_0x3c2499(0x608)) : _0x3c2499(0x874);
        currMeteorOpened &&
            currMeteorOpenedList != _0x553129 &&
            (currMeteorOpened["removeClass"]("list-variaveis-open"),
            (currMeteorOpened = null),
            (currMeteorOpenedList = ""));
    }
    alertaMeteorSelected && (alertaMeteorSelected[_0x3c2499(0x905)](_0x3c2499(0xa0b)), (alertaMeteorSelected = ""));
    if (alertaDiariosSelected) {
        alertaDiariosSelected[_0x3c2499(0x905)](_0x3c2499(0x4b7)), (alertaDiariosSelected = "");
        var _0x1a0753 = _0x389a51 ? _0x389a51[_0x3c2499(0x67b)](_0x3c2499(0x608)) : _0x3c2499(0x874);
        currDiariosOpened &&
            currDiariosOpenedList != _0x1a0753 &&
            (currDiariosOpened[_0x3c2499(0x905)](_0x3c2499(0x5b8)),
            (currDiariosOpened = null),
            (currDiariosOpenedList = ""));
    }
    alertSelected && (alertSelected[_0x3c2499(0x905)](_0x3c2499(0x18a)), (alertSelected = ""));
}
$(_0x1c5ef7(0x94e))[_0x1c5ef7(0xa25)](function () {
    var _0x2b8372 = _0x1c5ef7;
    !this[_0x2b8372(0x415)] ? changeToSearchIcon() : changeToClearIcon();
}),
    $("#pac-search-icon")[_0x1c5ef7(0x6b4)](function () {
        var _0x29451f = _0x1c5ef7;
        if ($(this)[_0x29451f(0x4ed)]("fa-close")) {
            $(_0x29451f(0x94e))[_0x29451f(0x5ed)]("");
            try {
                cityCircle["setMap"](null);
            } catch (_0x21dfe5) {
                console["error"](_0x21dfe5["message"]);
            }
            changeToSearchIcon();
        }
    });
function changeToSearchIcon() {
    var _0x2e9f35 = _0x1c5ef7;
    !$(_0x2e9f35(0x58f))[_0x2e9f35(0x4ed)](_0x2e9f35(0xbf7)) &&
        $(_0x2e9f35(0x58f))[_0x2e9f35(0x905)](_0x2e9f35(0x71e))["addClass"]("fa-search");
}
function changeToClearIcon() {
    var _0x4c54e9 = _0x1c5ef7;
    !$("#pac-search-icon")[_0x4c54e9(0x4ed)](_0x4c54e9(0x71e)) &&
        $(_0x4c54e9(0x58f))[_0x4c54e9(0x905)](_0x4c54e9(0xbf7))[_0x4c54e9(0x312)](_0x4c54e9(0x71e));
}
function updateInfomenuAlertaDoenca() {
    var _0x1dca4a = _0x1c5ef7;
    $(_0x1dca4a(0x642))[_0x1dca4a(0xb14)]("background-color", "")["attr"](_0x1dca4a(0x974), "");
    var _0x414fbc = data_single[_0x1dca4a(0x2e4)](_0x1dca4a(0xa10));
    $[_0x1dca4a(0x927)](_0x1dca4a(0x3a1), { cd_cultura: cultu_, data_ocorrencia: _0x414fbc }, function (_0x5c39c1) {
        var _0xaf0e2 = _0x1dca4a;
        for (var _0x340512 = 0x0; _0x340512 < _0x5c39c1["length"]; _0x340512++) {
            var _0x5c9e69 = _0x5c39c1[_0x340512];
            $(_0xaf0e2(0x44c) + _0x5c9e69[_0xaf0e2(0x1a6)])
                [_0xaf0e2(0xb14)]("background-color", _0x5c9e69[_0xaf0e2(0x3c4)])
                [_0xaf0e2(0x67b)]("title", _0x5c9e69["alerta"]);
        }
    });
}
var is_alerts_visible = ![],
    cultura = null;
$(_0x1c5ef7(0x3b3))[_0x1c5ef7(0x32c)](function () {
    var _0x5dc852 = _0x1c5ef7;
    closeLegenda(), closeDadosEstacao(), deselectCurrentView(), closeSelecaoHorario();
    try {
        removemarkers();
    } catch (_0x50b683) {
        console[_0x5dc852(0xc14)](_0x50b683["message"]);
    }
    var _0x3be11e = $(_0x5dc852(0x2a5));
    cultu_ = _0x3be11e[_0x5dc852(0x5ed)]();
    var _0x26d6a1 = cultu_ != _0x5dc852(0x84f),
        _0x2f19a4 = $(_0x5dc852(0x778))[_0x5dc852(0x8a7)](_0x5dc852(0x7fd)),
        _0x4c3246 = $(_0x5dc852(0x16b))[_0x5dc852(0x8a7)](_0x5dc852(0x7fd)),
        _0x2f6c59 = $(_0x5dc852(0x1c3))[_0x5dc852(0x8a7)](_0x5dc852(0x7fd)),
        _0x4818c2 = $(".checkbox-divisao[value=mapa_arroz]")["prop"]("checked"),
        _0x6ce38 = $(_0x5dc852(0x784))[_0x5dc852(0x8a7)](_0x5dc852(0x7fd));
    cultura = _0x3be11e[_0x5dc852(0x93b)](_0x5dc852(0x9eb));
    for (var [_0x55feff, _0x5247d7] of hasM["entries"]()) {
        _0x5247d7[_0x5dc852(0xac8)] == ![] && _0x5247d7[_0x5dc852(0x375)]();
    }
    cultu_ == "100" &&
        ($(_0x5dc852(0x637))["show"](), $(_0x5dc852(0x953))["show"](), $(_0x5dc852(0x551))[_0x5dc852(0x33d)]());
    if (_0x2f19a4) {
        if (_0x26d6a1) {
            if (hasM[_0x5dc852(0x8ae)]("zoneamento" + cultura))
                hasM[_0x5dc852(0x9f8)]("zoneamento" + cultura)["show"]();
            else {
                let _0x4a53da = createOverlayKML(_0x5dc852(0x630) + cultura);
                addLayerOnArray(_0x5dc852(0xa81) + cultura, _0x4a53da),
                    hasM[_0x5dc852(0x8ae)](_0x5dc852(0xa81) + cultura) &&
                        hasM[_0x5dc852(0x9f8)](_0x5dc852(0xa81) + cultura)[_0x5dc852(0x33d)]();
            }
        }
    } else hasM[_0x5dc852(0x8ae)](_0x5dc852(0xa81) + cultura) && hasM["get"](_0x5dc852(0xa81) + cultura)["hide"]();
    cultu_ == "23" || cultu_ == "42"
        ? ($("#cultura")[_0x5dc852(0x97b)](cultura), $(_0x5dc852(0xaee))[_0x5dc852(0x33d)]())
        : $("#texto-cadastro")[_0x5dc852(0x375)]();
    if (cultu_ == "2") {
        $(_0x5dc852(0x640))[_0x5dc852(0xa73)]();
        if (hasM[_0x5dc852(0x8ae)](_0x5dc852(0x669)) == ![]) {
            let _0x4000ff = global[_0x5dc852(0x612)](_0x5dc852(0x260), _0x5dc852(0x177));
            addLayerOnArray(_0x5dc852(0x669), _0x4000ff);
        }
        _0x4818c2 && hasM[_0x5dc852(0x9f8)]("mapaarroz")[_0x5dc852(0x33d)](), $(_0x5dc852(0x568))[_0x5dc852(0x33d)]();
    } else $("#mapa_arroz")[_0x5dc852(0x9d8)](), $("#mapa-arroz-irrigado")[_0x5dc852(0x375)]();
    cultu_ == "8" ? $(_0x5dc852(0x349))[_0x5dc852(0x33d)]() : $("#boletim-tecnico-milho")[_0x5dc852(0x375)]();
    cultu_ == "9"
        ? ($(_0x5dc852(0x3c0))[_0x5dc852(0xa73)](), $(_0x5dc852(0x862))[_0x5dc852(0xa73)]())
        : ($(_0x5dc852(0x3c0))["fadeOut"](), $(_0x5dc852(0x862))[_0x5dc852(0x9d8)]());
    cultu_ == "13" ? $("#cebolanet")["fadeIn"]() : $(_0x5dc852(0xa4d))[_0x5dc852(0x9d8)]();
    if (cultu_ == "20") {
        $(_0x5dc852(0x627))[_0x5dc852(0xa73)](),
            $("#bananacrescimentofolha")["fadeOut"](),
            $(_0x5dc852(0x262))[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0x765))[_0x5dc852(0xa73)]();
        if (hasM[_0x5dc852(0x8ae)](_0x5dc852(0x8c4)) == ![]) {
            let _0x1c5e61 = global[_0x5dc852(0x612)]("cultura/banana", "/banana.zip");
            addLayerOnArray("mapabanana", _0x1c5e61);
        }
        _0x6ce38 && hasM[_0x5dc852(0x9f8)](_0x5dc852(0x8c4))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0xb5d))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x46c))["show"](),
            $(_0x5dc852(0xbd0))["show"](),
            $(_0x5dc852(0x160))[_0x5dc852(0x33d)]();
    } else
        $(_0x5dc852(0x627))[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0x570))[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0x262))[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0xb5d))[_0x5dc852(0x375)](),
            $("#mapa_banana")[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0x46c))[_0x5dc852(0x375)](),
            $(_0x5dc852(0xbd0))["hide"](),
            $("#metodologia-banana-efolhas")[_0x5dc852(0x375)]();
    cultu_ == "22" ? $(_0x5dc852(0xbe0))[_0x5dc852(0x33d)]() : $(_0x5dc852(0xbe0))["hide"]();
    if (cultu_ == "23") {
        $(_0x5dc852(0x1d2))["fadeIn"]();
        if (hasM[_0x5dc852(0x8ae)](_0x5dc852(0x994)) == ![]) {
            let _0x2fe472 = global[_0x5dc852(0x612)]("cultura/maca/mapeamento", _0x5dc852(0x36a));
            addLayerOnArray(_0x5dc852(0x994), _0x2fe472);
        }
        _0x2f6c59 && hasM[_0x5dc852(0x9f8)](_0x5dc852(0x994))["show"](),
            $("#boletim-maca")["show"](),
            $(_0x5dc852(0xc1d))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x3f6))["show"](),
            $(_0x5dc852(0xbb6))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x624))[_0x5dc852(0x33d)]();
    } else
        $(_0x5dc852(0x1d2))[_0x5dc852(0x9d8)](),
            $("#boletim-maca")[_0x5dc852(0x375)](),
            $(_0x5dc852(0xc1d))[_0x5dc852(0x375)](),
            $("#monitoramento-frio-maca")[_0x5dc852(0x375)](),
            $(_0x5dc852(0xbb6))[_0x5dc852(0x375)](),
            $(_0x5dc852(0x624))[_0x5dc852(0x375)]();
    if (cultu_ == "29") {
        $("#ig")[_0x5dc852(0xa73)]();
        if (hasM[_0x5dc852(0x8ae)](_0x5dc852(0x723)) == ![]) {
            let _0x2f51ff = global[_0x5dc852(0x469)](_0x5dc852(0xa5b), _0x5dc852(0x6d0));
            addLayerOnArray(_0x5dc852(0x723), _0x2f51ff),
                (_0x2f51ff = global[_0x5dc852(0x469)](_0x5dc852(0x632), _0x5dc852(0x6d0))),
                addLayerOnArray(_0x5dc852(0x21b), _0x2f51ff),
                (_0x2f51ff = global[_0x5dc852(0x469)]("cultura/videira/igsc", _0x5dc852(0x6d0))),
                addLayerOnArray("igscvideira", _0x2f51ff);
        }
        _0x4c3246 &&
            (hasM[_0x5dc852(0x9f8)](_0x5dc852(0x723))[_0x5dc852(0x33d)](),
            hasM["get"](_0x5dc852(0x75f))[_0x5dc852(0x33d)](),
            hasM[_0x5dc852(0x9f8)](_0x5dc852(0x21b))[_0x5dc852(0x33d)]()),
            $("#metodologia-videira-podridao")[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x718))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x932))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x77c))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x5a7))[_0x5dc852(0x33d)](),
            $(_0x5dc852(0x431))["show"]();
    } else
        $(_0x5dc852(0x1dc))[_0x5dc852(0x9d8)](),
            $(_0x5dc852(0x841))[_0x5dc852(0x375)](),
            $("#metodologia-videira-mildio")[_0x5dc852(0x375)](),
            $(_0x5dc852(0x932))[_0x5dc852(0x375)](),
            $(_0x5dc852(0x77c))[_0x5dc852(0x375)](),
            $(_0x5dc852(0x5a7))[_0x5dc852(0x375)](),
            $(_0x5dc852(0x431))[_0x5dc852(0x375)]();
    cultu_ == "35" ? $(_0x5dc852(0x453))[_0x5dc852(0x33d)]() : $(_0x5dc852(0x453))["hide"]();
    cultu_ == "42"
        ? ($(_0x5dc852(0x8a1))[_0x5dc852(0xa73)](),
          $(_0x5dc852(0x715))["show"](),
          $("#metodologia-apicultura")[_0x5dc852(0x33d)](),
          $(_0x5dc852(0x83a))[_0x5dc852(0x33d)](),
          $(_0x5dc852(0x682))[_0x5dc852(0x33d)]())
        : ($(_0x5dc852(0x8a1))[_0x5dc852(0x9d8)](),
          $(_0x5dc852(0x715))[_0x5dc852(0x375)](),
          $(_0x5dc852(0x645))["hide"](),
          $(_0x5dc852(0x83a))[_0x5dc852(0x375)](),
          $("#boletim-cadastro-associacao")[_0x5dc852(0x375)]());
    cultu_ == "43" ? $(_0x5dc852(0x950))[_0x5dc852(0x33d)]() : $("#metodologia-stressaves")["hide"]();
    cultu_ == "46" ? $(_0x5dc852(0x73b))[_0x5dc852(0x33d)]() : $(_0x5dc852(0x73b))[_0x5dc852(0x375)]();
    gtag(_0x5dc852(0x683), _0x5dc852(0xb72) + cultura, {
        cultura_selecionada: cultura + _0x5dc852(0xb43) + data_single[_0x5dc852(0x2e4)](_0x5dc852(0xa10)),
        value: data_single["format"](_0x5dc852(0xa10)),
    }),
        gtag("event", _0x5dc852(0x848), {
            cultura_selecionada: cultura + "\x20-\x20" + data_single[_0x5dc852(0x2e4)](_0x5dc852(0xa10)),
            value: data_single["format"](_0x5dc852(0xa10)),
        });
    !is_alerts_visible &&
        _0x26d6a1 &&
        ($(".note-alertas")[_0x5dc852(0x735)](), $("#zoneamento")[_0x5dc852(0xa73)](), (is_alerts_visible = !![]));
    cultu_ == "100"
        ? ($("#sc")["fadeIn"](), $(_0x5dc852(0x953))[_0x5dc852(0xa73)](), $(_0x5dc852(0x551))["fadeIn"]())
        : ($(_0x5dc852(0x637))[_0x5dc852(0x9d8)](),
          $(_0x5dc852(0x953))["fadeOut"](),
          $(_0x5dc852(0x551))[_0x5dc852(0x9d8)]());
    var _0x19c1f1 = _0x5dc852(0x940);
    $("#list-alertas\x20li[data-alerta]")[_0x5dc852(0x6d1)](_0x5dc852(0x6b4)),
        $(_0x5dc852(0xb74))[_0x5dc852(0x6d1)]("click"),
        $(_0x5dc852(0x494))["html"](_0x5dc852(0x1ba) + _0x19c1f1 + _0x5dc852(0xa6d)),
        _0x26d6a1
            ? ($(_0x5dc852(0xbe2))[_0x5dc852(0x97b)](_0x5dc852(0x1ba) + _0x19c1f1 + _0x5dc852(0xa6d)),
              $(_0x5dc852(0x6ea))["css"](_0x5dc852(0x9c3), "#DFDFDF"))
            : ($(_0x5dc852(0x6ea))[_0x5dc852(0x60a)](_0x5dc852(0xaf0)),
              (is_alerts_visible = ![]),
              $(_0x5dc852(0x947))[_0x5dc852(0x9d8)](),
              $(_0x5dc852(0x1dc))[_0x5dc852(0x9d8)](),
              $(_0x5dc852(0x3c0))[_0x5dc852(0x9d8)](),
              $(_0x5dc852(0x1d2))[_0x5dc852(0x9d8)]()),
        getListaAlertaMeteor(cultu_),
        $[_0x5dc852(0x927)](_0x5dc852(0x5a8), { atividade_id: cultu_ }, function (_0x4f6276) {
            var _0x1c64c1 = _0x5dc852,
                _0x48d284 = [];
            varalertadoenca = [];
            var _0x49caa5 = null;
            for (var _0x1863a6 = 0x0; _0x1863a6 < _0x4f6276[_0x1c64c1(0x6ee)]; _0x1863a6++) {
                var _0x40fdcf = _0x4f6276[_0x1863a6],
                    _0x573fc3 = _0x40fdcf["cdCultura"],
                    _0x3da5f0 = _0x40fdcf[_0x1c64c1(0x98f)],
                    _0x487167 = _0x40fdcf["nomeDoenca"],
                    _0x1eb095 = _0x40fdcf["inicio"],
                    _0x48cf3b = _0x40fdcf["termino"],
                    _0xed9ec9 = _0x40fdcf[_0x1c64c1(0xaa0)],
                    _0x45acd2 = _0x40fdcf[_0x1c64c1(0x20b)],
                    _0x29ee8f =
                        _0x573fc3 + "|" + _0x3da5f0 + "|" + 0x0 + _0x1c64c1(0xa26) + _0x1863a6 + "|" + _0xed9ec9,
                    _0x2118f3 =
                        _0x573fc3 + "-" + _0x3da5f0 + "-" + 0x0 + "-Alerta_Doenca-" + _0x1863a6 + "-" + _0xed9ec9,
                    _0x58c798 =
                        _0x1c64c1(0x575) +
                        _0x29ee8f +
                        _0x1c64c1(0x3dd) +
                        _0x2118f3 +
                        "\x27>" +
                        _0x1c64c1(0xabe) +
                        _0x487167 +
                        _0x1c64c1(0x502) +
                        "<i\x20class=\x27alerta-fitossanitario\x27\x20id=\x27info-alerta-" +
                        _0x3da5f0 +
                        _0x1c64c1(0x9db) +
                        "</p>" +
                        _0x1c64c1(0xa6d);
                _0x48d284[_0x1c64c1(0x8d6)](_0x58c798),
                    (varalertadoenca[_0x1863a6] = _0x487167),
                    _0x49caa5 === null && (_0x49caa5 = _0x2118f3);
            }
            $[_0x1c64c1(0x9f8)](_0x1c64c1(0x15b), { cd_cultura: cultu_ }, function (_0x4f757b) {
                var _0x56ae6b = _0x1c64c1,
                    _0x4c0374 = $[_0x56ae6b(0x563)](_0x4f757b)[_0x56ae6b(0x2fe)](";;");
                for (var _0x1863a2 = 0x0; _0x1863a2 < _0x4c0374["length"]; _0x1863a2++) {
                    var _0x1a1dee = _0x4c0374[_0x1863a2][_0x56ae6b(0x2fe)]("::"),
                        _0x5b5fb2 = _0x1a1dee[0x0],
                        _0x5bf803 = eval(_0x1a1dee[0x1]);
                    window[_0x5b5fb2] = _0x5bf803;
                }
                $(_0x56ae6b(0x6ea))[_0x56ae6b(0xb14)](_0x56ae6b(0x9c3), "");
                if (_0x48d284[_0x56ae6b(0x6ee)] > 0x0)
                    $(_0x56ae6b(0xbe2))[_0x56ae6b(0x97b)](_0x48d284),
                        $("#list-alertas\x20li[data-alerta]")["on"](_0x56ae6b(0x6b4), function () {
                            var _0x511b37 = _0x56ae6b;
                            closeDadosEstacao(),
                                deselectCurrentView(),
                                (alertSelected = $(this)[_0x511b37(0x312)](_0x511b37(0x18a))),
                                (currentSelected = alertSelected),
                                closeSelecaoHorario();
                            var _0x160348 = $(this)[_0x511b37(0x93b)](_0x511b37(0xbaf))["split"]("|");
                            getDados(
                                _0x160348[0x0],
                                _0x160348[0x1],
                                _0x160348[0x2],
                                _0x160348[0x3],
                                _0x160348[0x4],
                                _0x160348[0x5]
                            );
                        }),
                        updateInfomenuAlertaDoenca(),
                        $("#" + _0x49caa5)[_0x56ae6b(0x6b4)]();
                else
                    _0x26d6a1
                        ? ($(_0x56ae6b(0xbe2))["html"](_0x56ae6b(0xba7)), $(_0x56ae6b(0x594))[_0x56ae6b(0x6b4)]())
                        : $(_0x56ae6b(0x594))[_0x56ae6b(0x6b4)]();
            });
        });
}),
    getListaAlertaMeteor("0");
function getListaAlertaMeteor(_0x1dd194) {
    var _0x1ef3ac = _0x1c5ef7;
    $[_0x1ef3ac(0x9f8)]("lista-alerta-meteorologico.jsp", { cd_cultura: _0x1dd194 }, function (_0x5dd64f) {
        var _0x12ab6c = _0x1ef3ac;
        _0x5dd64f = $[_0x12ab6c(0x563)](_0x5dd64f);
        var _0x233ce6 = _0x5dd64f[_0x12ab6c(0x2fe)]("::");
        $(_0x12ab6c(0x494))[_0x12ab6c(0x97b)](_0x233ce6[0x0]), (varmonitoramento = []);
        var _0x3e960e = _0x233ce6[0x1]["split"](","),
            _0x48f15f = _0x3e960e[_0x12ab6c(0x6ee)];
        for (var _0x209042 = 0x0; _0x209042 < _0x48f15f; _0x209042++) {
            varmonitoramento[_0x12ab6c(0x8d6)](_0x3e960e[_0x209042]);
        }
        $(_0x12ab6c(0xb74))["on"](_0x12ab6c(0x6b4), function () {
            dataClickHandler($(this));
        });
    });
}
moment[_0x1c5ef7(0x50f)](_0x1c5ef7(0x7cf), {
    months: _0x1c5ef7(0x3e1)[_0x1c5ef7(0x2fe)]("_"),
    monthsShort: _0x1c5ef7(0x27c)[_0x1c5ef7(0x2fe)]("_"),
    weekdays: _0x1c5ef7(0x88c)[_0x1c5ef7(0x2fe)]("_"),
    weekdaysShort: "Dom_Seg_Ter_Qua_Qui_Sex_SÃ¡b"["split"]("_"),
    weekdaysMin: _0x1c5ef7(0xa3c)[_0x1c5ef7(0x2fe)]("_"),
    longDateFormat: {
        LT: "HH:mm",
        LTS: _0x1c5ef7(0x844),
        L: _0x1c5ef7(0x4bb),
        LL: _0x1c5ef7(0x272),
        LLL: _0x1c5ef7(0x62f),
        LLLL: _0x1c5ef7(0x902),
    },
    calendar: {
        sameDay: _0x1c5ef7(0x364),
        nextDay: _0x1c5ef7(0x405),
        nextWeek: _0x1c5ef7(0xa7a),
        lastDay: _0x1c5ef7(0x809),
        lastWeek: function () {
            var _0x5c4b84 = _0x1c5ef7;
            return this["day"]() == 0x0 || this[_0x5c4b84(0x73e)]() == 0x6 ? _0x5c4b84(0x56d) : _0x5c4b84(0x9e1);
        },
        sameElse: "L",
    },
    relativeTime: {
        future: _0x1c5ef7(0x408),
        past: _0x1c5ef7(0x360),
        s: _0x1c5ef7(0xc02),
        m: _0x1c5ef7(0x82d),
        mm: _0x1c5ef7(0xab6),
        h: _0x1c5ef7(0x7d1),
        hh: _0x1c5ef7(0x690),
        d: "um\x20dia",
        dd: _0x1c5ef7(0xa44),
        M: _0x1c5ef7(0xb87),
        MM: _0x1c5ef7(0x825),
        y: "um\x20ano",
        yy: "%d\x20anos",
    },
    ordinalParse: /\d{1,2}Âº/,
    ordinal: _0x1c5ef7(0x4cb),
}),
    (data_single = moment()),
    (hora_single = _0x1c5ef7(0x90f)),
    (data_inicio2 = moment()[_0x1c5ef7(0x606)](0x1, _0x1c5ef7(0x44d))),
    (data_fim2 = moment()),
    $(_0x1c5ef7(0xa71))[_0x1c5ef7(0x6b4)](function (_0x4ae91a) {
        var _0x5c63ec = _0x1c5ef7;
        reportSingledateCallback(moment()), clickReportSinglehour(_0x5c63ec(0x90f)), openSelecaoHorario();
    });
function reportRangeCallback(_0x3f93d8, _0x1f4ca5) {
    var _0x17a7ea = _0x1c5ef7;
    $(_0x17a7ea(0x8a6))[_0x17a7ea(0x97b)](
        _0x3f93d8[_0x17a7ea(0x2e4)](_0x17a7ea(0x4bb)) + "\x20-\x20" + _0x1f4ca5[_0x17a7ea(0x2e4)](_0x17a7ea(0x4bb))
    );
}
reportRangeCallback(data_inicio2, data_fim2),
    (data_inicio2 = data_inicio2["format"]("DD/MM/YYYY")),
    (data_fim2 = data_fim2[_0x1c5ef7(0x2e4)]("DD/MM/YYYY")),
    $(_0x1c5ef7(0x614))
        ["daterangepicker"](
            {
                locale: {
                    format: "DD/MM/YYYY",
                    applyLabel: _0x1c5ef7(0x6c3),
                    cancelLabel: _0x1c5ef7(0xb6b),
                    fromLabel: "De",
                    toLabel: "Para",
                    weekLabel: "W",
                    daysOfWeek: moment[_0x1c5ef7(0x2b8)](),
                    monthNames: moment["monthsShort"](),
                },
            },
            reportRangeCallback
        )
        ["on"](_0x1c5ef7(0x273), function (_0x1ba43e, _0x1f7715) {
            var _0x34232b = _0x1c5ef7;
            (data_inicio2 = _0x1f7715[_0x34232b(0x826)][_0x34232b(0x2e4)](_0x34232b(0x4bb))),
                (data_fim2 = _0x1f7715[_0x34232b(0x9b6)]["format"]("DD/MM/YYYY"));
        }),
    $(_0x1c5ef7(0x223))
        [_0x1c5ef7(0x49b)](
            {
                singleDatePicker: !![],
                showDropdowns: !![],
                maxDate: moment(),
                ranges: {
                    Hoje: [moment()[_0x1c5ef7(0x884)]("day"), moment()["startOf"](_0x1c5ef7(0x73e))],
                    Ontem: [moment()["subtract"](0x1, "days"), moment()["subtract"](0x1, _0x1c5ef7(0x44d))],
                },
                locale: {
                    format: "DD\x20MMMM\x20YYYY",
                    applyLabel: _0x1c5ef7(0x6c3),
                    cancelLabel: _0x1c5ef7(0xb6b),
                    fromLabel: "De",
                    toLabel: _0x1c5ef7(0x71a),
                    weekLabel: "W",
                    customRangeLabel: "Personalizado",
                    daysOfWeek: moment["weekdaysMin"](),
                    monthNames: moment[_0x1c5ef7(0x86a)](),
                },
            },
            reportSingledateCallback
        )
        ["on"]("apply.daterangepicker", function (_0x57d100, _0x5bbe25) {
            var _0x215bf8 = _0x1c5ef7;
            (data_single = _0x5bbe25[_0x215bf8(0x826)]),
                (data_value = data_single["format"](_0x215bf8(0xa10))),
                data_value == moment()[_0x215bf8(0x2e4)](_0x215bf8(0xa10))
                    ? openSelecaoHorario()
                    : (closeSelecaoHorario(),
                      (nhoras = "24"),
                      $(_0x215bf8(0x2dc))
                          [_0x215bf8(0x93b)](_0x215bf8(0x415), nhoras)
                          [_0x215bf8(0x97b)](_0x215bf8(0x99b)),
                      $(_0x215bf8(0x846))[_0x215bf8(0x93b)](_0x215bf8(0x49b))[_0x215bf8(0xa8b)](0x18)),
                cultu_ !== "0" && cultu_ !== _0x215bf8(0x84f) && updateInfomenuAlertaDoenca(),
                atualizaVariavelSelecionada();
        });
function atualizaVariavelSelecionada() {
    var _0x453ca8 = _0x1c5ef7;
    if (alertSelected) $(_0x453ca8(0x58a))["click"]();
    else {
        if (meteorSelected) $(_0x453ca8(0x15f))[_0x453ca8(0x6b4)]();
        else {
            if (alertaMeteorSelected) $(".alerta-meteor-selected")["click"]();
            else alertaDiariosSelected && $(_0x453ca8(0x2c6))[_0x453ca8(0x6b4)]();
        }
    }
}
function openSelecaoHorario() {
    var _0x4ff948 = _0x1c5ef7;
    data_single[_0x4ff948(0x2e4)](_0x4ff948(0xa10)) == moment()["format"]("DD-MM-YYYY") &&
        $(_0x4ff948(0x846))["slideDown"]();
}
function closeSelecaoHorario() {
    var _0x5bb275 = _0x1c5ef7;
    $(_0x5bb275(0x846))[_0x5bb275(0x60a)]();
}
var report_singlehour = $(_0x1c5ef7(0x846))
    [_0x1c5ef7(0x49b)]({
        singleDatePicker: !![],
        timePicker: !![],
        timePicker24Hour: !![],
        autoApply: !![],
        ranges: {
            "Ãšltima\x20Hora": [0x1],
            "Ãšltimas\x203\x20Horas": [0x3],
            "Ãšltimas\x206\x20Horas": [0x6],
            "Ãšltimas\x2012\x20Horas": [0xc],
            "Ãšltimas\x2024\x20Horas": [0x18],
            "Ãšltimas\x2048\x20Horas": [0x30],
            "Ãšltimas\x2072\x20Horas": [0x48],
            "Ãšltimas\x2096\x20Horas": [0x60],
            "Ãšltimos\x207\x20Dias": [0xa9],
            "Ãšltimos\x2015\x20Dias": [0x168],
            "Ãšltimos\x2030\x20Dias": [0x2d0],
            "MÃªs\x20Atual": [0x1f],
            "MÃªs\x20Anterior": [0x1e],
        },
        locale: {
            format: _0x1c5ef7(0xa00),
            applyLabel: _0x1c5ef7(0x6c3),
            cancelLabel: "Cancelar",
            fromLabel: "De",
            toLabel: _0x1c5ef7(0x71a),
            weekLabel: "W",
            customRangeLabel: _0x1c5ef7(0x67d),
            daysOfWeek: moment[_0x1c5ef7(0x2b8)](),
            monthNames: moment[_0x1c5ef7(0x86a)](),
        },
    })
    ["on"]("apply.daterangepicker", function (_0x41d31b, _0x1299ea) {
        var _0x2afb9f = _0x1c5ef7;
        (hora_single = _0x1299ea[_0x2afb9f(0x3bd)]),
            (nhoras = _0x1299ea[_0x2afb9f(0x826)] + ""),
            $(_0x2afb9f(0x2dc))[_0x2afb9f(0x93b)](_0x2afb9f(0x415), nhoras)[_0x2afb9f(0x97b)](hora_single),
            $(_0x2afb9f(0x846))["data"]("daterangepicker")[_0x2afb9f(0xa8b)](_0x1299ea[_0x2afb9f(0x826)]);
        if (alertSelected) $("#list-alertas\x20.list-selected")[_0x2afb9f(0x6b4)]();
        else {
            if (meteorSelected) $(_0x2afb9f(0x15f))[_0x2afb9f(0x6b4)]();
            else {
                if (alertaMeteorSelected) $(_0x2afb9f(0x6e6))[_0x2afb9f(0x6b4)]();
                else alertaDiariosSelected && $(_0x2afb9f(0x2c6))[_0x2afb9f(0x6b4)]();
            }
        }
    });
$(_0x1c5ef7(0x846))[_0x1c5ef7(0x93b)](_0x1c5ef7(0x49b))[_0x1c5ef7(0xa8b)](hora_single),
    $(_0x1c5ef7(0x2dc))[_0x1c5ef7(0x97b)](hora_single)[_0x1c5ef7(0x93b)](_0x1c5ef7(0x415), 0x1);
var singlehour_container = $(_0x1c5ef7(0x846))[_0x1c5ef7(0x93b)](_0x1c5ef7(0x49b))[_0x1c5ef7(0xb28)],
    singlehour_container_list = $(singlehour_container)["find"](".ranges\x20ul");
clickReportSinglehour(_0x1c5ef7(0x90f)),
    $(singlehour_container)[_0x1c5ef7(0x83e)](".left")[_0x1c5ef7(0xb14)]("display", _0x1c5ef7(0x740)),
    $(singlehour_container)["find"](_0x1c5ef7(0x3f0))[_0x1c5ef7(0xb14)]("display", _0x1c5ef7(0x740)),
    $(singlehour_container)[_0x1c5ef7(0x275)](_0x1c5ef7(0x7ab))[_0x1c5ef7(0xb14)](_0x1c5ef7(0x9a1), _0x1c5ef7(0x740));
function reportSingledateCallback(_0x31a975, _0x192181) {
    var _0x4b2945 = _0x1c5ef7;
    data_single = _0x31a975;
    var _0xea7c59 = $(_0x4b2945(0x223))[_0x4b2945(0x93b)]("daterangepicker");
    _0xea7c59[_0x4b2945(0xa8b)](_0x31a975),
        _0xea7c59["setEndDate"](_0x31a975),
        $("#singledate-date")["html"](_0x31a975[_0x4b2945(0x2e4)](_0x4b2945(0x3d7)));
}
reportSingledateCallback(data_single);
function clickReportSinglehour(_0x138fe2) {
    var _0xeee839 = _0x1c5ef7;
    $(singlehour_container_list)
        [_0xeee839(0x275)](_0xeee839(0x3b8) + _0x138fe2 + "\x22)")
        [_0xeee839(0x6b4)]();
}
function b64_to_utf8(_0x3558d8) {
    return decodeURIComponent(escape(atob(_0x3558d8)));
}
function getDados(_0x1f0126, _0x5dc913, _0x36406b, _0x1ec867, _0x1edeb5, _0x2a5eb0, _0x18e3b1, _0x99934e) {
    var _0x5a4602 = _0x1c5ef7;
    (tipoale_ = _0x2a5eb0),
        (_0x1ec867 = _0x1ec867[_0x5a4602(0x8bd)]()),
        (nhoras = $(_0x5a4602(0x2dc))["data"](_0x5a4602(0x415)));
    if (_0x1ec867 == _0x5a4602(0x466)) {
        if (_0x5dc913 == 0x4c5 && nhoras == 0xa9) clickReportSinglehour(_0x5a4602(0xb4f));
        else {
            if (_0x5dc913 == 0x4cf && nhoras == 0x18) clickReportSinglehour(_0x5a4602(0x99b));
            else nhoras != 0x1 && clickReportSinglehour(_0x5a4602(0x90f));
        }
    }
    (cd_var = _0x5dc913),
        (cd_varia = cd_var),
        (grupo_ = _0x36406b),
        (tip_ = _0x1ec867),
        (tip_lowercase = tip_[_0x5a4602(0x8bd)]()),
        (tipo_ = tip_),
        (idvar_ = _0x1edeb5),
        (reqtim = null),
        (estado_ = _0x18e3b1),
        (tipoEstacao_ = _0x99934e);
    tip_ == _0x5a4602(0x93e) && (nmvari_ = varhora[_0x1edeb5]);
    tip_ == _0x5a4602(0x22d) && (nmvari_ = vardiarias[_0x1edeb5]);
    tip_ == _0x5a4602(0x663) && (nmvari_ = varalertadoenca[_0x1edeb5]);
    tip_ == _0x5a4602(0x466) && (nmvari_ = varmonitoramento[_0x1edeb5]);
    gtag(
        _0x5a4602(0x683),
        "Tipo_SeleÃ§Ã£o:\x20" +
            tip_[_0x5a4602(0x1e4)](0x0, 0x1)[_0x5a4602(0xbf9)]() +
            tip_["substring"](0x1) +
            _0x5a4602(0xb43) +
            nmvari_,
        {
            tipo_selecao:
                tip_[_0x5a4602(0x1e4)](0x0, 0x1)[_0x5a4602(0xbf9)]() +
                tip_[_0x5a4602(0x1e4)](0x1) +
                _0x5a4602(0xb43) +
                nmvari_ +
                "\x20-\x20" +
                data_single["format"](_0x5a4602(0xa10)),
            event_label: nmvari_,
            value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
        }
    ),
        gtag(_0x5a4602(0x683), _0x5a4602(0x5ab), {
            tipo_selecao:
                tip_[_0x5a4602(0x1e4)](0x0, 0x1)[_0x5a4602(0xbf9)]() +
                tip_["substring"](0x1) +
                _0x5a4602(0xb43) +
                nmvari_ +
                _0x5a4602(0xb43) +
                data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
            event_label: nmvari_,
            value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
        }),
        (data_value = data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10))),
        $("#dengue")["fadeOut"](),
        $(_0x5a4602(0x39d))["fadeOut"](),
        $("#grapholita")[_0x5a4602(0x9d8)](),
        $(_0x5a4602(0x1b3))["fadeOut"](),
        $(_0x5a4602(0x570))[_0x5a4602(0x9d8)](),
        $(_0x5a4602(0x262))[_0x5a4602(0x9d8)]();
    if (
        tip_ == _0x5a4602(0x466) &&
        (_0x5dc913 == 0x2707 ||
            _0x5dc913 == 0x270a ||
            _0x5dc913 == 0x270c ||
            _0x5dc913 == 0x475 ||
            _0x5dc913 == 0x47f ||
            _0x5dc913 == 0x482 ||
            _0x5dc913 == 0x480 ||
            _0x5dc913 == 0x483 ||
            _0x5dc913 == 0x489 ||
            _0x5dc913 == 0x493 ||
            _0x5dc913 == 0x49d ||
            _0x5dc913 == 0x4a7 ||
            _0x5dc913 == 0x4a8 ||
            _0x5dc913 == 0x4a9)
    ) {
        var _0x3227d5 = new Date();
        _0x5dc913 == 0x2707
            ? ($("#dengue")["fadeIn"](),
              gtag(_0x5a4602(0x683), _0x5a4602(0x3fa), {
                  PodCastDengue: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
                  value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
              }))
            : $(_0x5a4602(0xa02))[_0x5a4602(0x9d8)]();
        _0x5dc913 == 0x270a
            ? ($(_0x5a4602(0x39d))[_0x5a4602(0xa73)](),
              gtag(_0x5a4602(0x683), _0x5a4602(0x3fa), {
                  PodCastFrankliniella: data_single["format"](_0x5a4602(0xa10)),
                  value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
              }))
            : $(_0x5a4602(0x39d))[_0x5a4602(0x9d8)]();
        _0x5dc913 == 0x270c
            ? ($("#grapholita")[_0x5a4602(0xa73)](),
              gtag(_0x5a4602(0x683), "PodCast", {
                  PodCastGrapholita: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
                  value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
              }))
            : $("#grapholita")[_0x5a4602(0x9d8)]();
        _0x5dc913 == 0x4a7
            ? ($(_0x5a4602(0x570))[_0x5a4602(0xa73)](),
              $(_0x5a4602(0x627))[_0x5a4602(0x9d8)](),
              gtag(_0x5a4602(0x683), "PodCast", {
                  PodCastBananaCrescimentoFolhas: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
                  value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
              }))
            : $(_0x5a4602(0x570))[_0x5a4602(0x9d8)]();
        _0x5dc913 == 0x4a8 || _0x5dc913 == 0x4a9
            ? ($(_0x5a4602(0x262))["fadeIn"](),
              $(_0x5a4602(0x627))[_0x5a4602(0x9d8)](),
              gtag(_0x5a4602(0x683), _0x5a4602(0x3fa), {
                  PodCastBananaChilling: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
                  value: data_single[_0x5a4602(0x2e4)](_0x5a4602(0xa10)),
              }))
            : $(_0x5a4602(0x262))[_0x5a4602(0x9d8)]();
        if (_0x5dc913 == 0x489) {
            var _0x2d3f3a = isIntoDt2(data_value, _0x5a4602(0x31a), "31-03"),
                _0x4cb4ed = isIntoDt3(data_value, _0x5a4602(0xb38));
            _0x2d3f3a == 0x0 &&
                (_0x4cb4ed == 0x1
                    ? (closeLegenda(),
                      (data_value = _0x5a4602(0xc2a) + data_single["year"]()),
                      (data_ocorrencia = _0x5a4602(0xa94) + data_single[_0x5a4602(0x695)]()),
                      alert("Obs1:\x20O\x20" + nmvari_ + _0x5a4602(0x51b) + data_ocorrencia))
                    : (closeLegenda(),
                      (ano_passado = data_single[_0x5a4602(0x695)]() - 0x1),
                      (data_value = _0x5a4602(0xc2a) + ano_passado),
                      (data_ocorrencia = _0x5a4602(0xa94) + ano_passado)));
        } else {
            if (_0x5dc913 == 0x493) {
                var _0x515d51 = isIntoDt(data_value, _0x5a4602(0x7c4), _0x5a4602(0x4a4)),
                    _0x277729 = isIntoDt(data_value, _0x5a4602(0xb97), _0x5a4602(0x199));
                _0x515d51 == 0x0 &&
                    _0x277729 == 0x0 &&
                    (closeLegenda(),
                    (data_value = _0x5a4602(0x175) + data_single[_0x5a4602(0x695)]()),
                    (data_ocorrencia = _0x5a4602(0x900) + data_single[_0x5a4602(0x695)]()),
                    alert(_0x5a4602(0x178) + nmvari_ + _0x5a4602(0x7f8) + data_ocorrencia));
            }
        }
        if (_0x5dc913 == 0x49d) {
            var _0x2d3f3a = isIntoDt2(data_value, _0x5a4602(0x31a), _0x5a4602(0xb38)),
                _0x4cb4ed = isIntoDt3(data_value, _0x5a4602(0xb38));
            _0x2d3f3a == 0x0 &&
                (_0x4cb4ed == 0x1
                    ? (closeLegenda(),
                      (data_value = _0x5a4602(0xc2a) + data_single[_0x5a4602(0x695)]()),
                      (data_ocorrencia = _0x5a4602(0xa94) + data_single[_0x5a4602(0x695)]()),
                      alert(
                          _0x5a4602(0xad9) +
                              nmvari_ +
                              "\x20Ã©\x20calculado\x20entre\x2001/OUT\x20e\x2031/MAR.\x0aOs\x20dados\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20Ãºltimo\x20dia\x20de\x20cÃ¡lculo:\x20" +
                              data_ocorrencia
                      ))
                    : (closeLegenda(),
                      (ano_passado = data_single["year"]() - 0x1),
                      (data_value = _0x5a4602(0xc2a) + ano_passado),
                      (data_ocorrencia = _0x5a4602(0xa94) + ano_passado)));
        }
        if (_0x5dc913 == 0x475) {
            var _0x2d3f3a = isIntoDt2(data_value, "01-10", _0x5a4602(0xb38)),
                _0x4cb4ed = isIntoDt3(data_value, _0x5a4602(0xb38));
            _0x2d3f3a == 0x0
                ? _0x4cb4ed == 0x1
                    ? (closeLegenda(),
                      (data_value = "31-03-" + data_single[_0x5a4602(0x695)]()),
                      (data_ocorrencia = _0x5a4602(0xa94) + data_single[_0x5a4602(0x695)]()),
                      alert("Obs1:\x20O\x20" + nmvari_ + _0x5a4602(0x80b) + data_ocorrencia))
                    : (closeLegenda(),
                      (ano_passado = data_single[_0x5a4602(0x695)]() - 0x1),
                      (data_value = _0x5a4602(0xc2a) + ano_passado),
                      (data_ocorrencia = "31/03/" + ano_passado))
                : _0x4cb4ed == 0x1
                  ? (closeLegenda(),
                    (data_value = "31-03-" + data_single[_0x5a4602(0x695)]()),
                    (data_ocorrencia = _0x5a4602(0xa94) + data_single["year"]()),
                    alert(_0x5a4602(0xad9) + nmvari_ + _0x5a4602(0x80b) + data_ocorrencia))
                  : (closeLegenda(),
                    (ano_passado = data_single[_0x5a4602(0x695)]() - 0x1),
                    (data_value = _0x5a4602(0xc2a) + ano_passado),
                    (data_ocorrencia = _0x5a4602(0xa94) + ano_passado));
        }
        if (_0x5dc913 == 0x480 || _0x5dc913 == 0x483) {
            var _0x2d3f3a = isIntoDt2(data_value, "01-01", _0x5a4602(0xb38)),
                _0x4cb4ed = isIntoDt3(data_value, _0x5a4602(0xb38));
            _0x2d3f3a == 0x0
                ? _0x4cb4ed == 0x1 &&
                  (closeLegenda(),
                  (data_value = "31-03-" + data_single[_0x5a4602(0x695)]()),
                  (data_ocorrencia = _0x5a4602(0xa94) + data_single[_0x5a4602(0x695)]()),
                  alert(
                      _0x5a4602(0xad9) +
                          nmvari_ +
                          "\x20Ã©\x20calculado\x20com\x20a\x20mÃ©dia\x20das\x20mÃ­nimas\x20do\x20mÃªs\x20de\x20MarÃ§o/" +
                          data_single["year"]() +
                          ".\x0aOs\x20dados\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20Indice\x20do\x20Frio\x20Noturno\x20dessa\x20mÃ©dia"
                  ))
                : _0x4cb4ed == 0x1 &&
                  (closeLegenda(),
                  (data_value = _0x5a4602(0xc2a) + data_single[_0x5a4602(0x695)]()),
                  (data_ocorrencia = _0x5a4602(0xa94) + data_single[_0x5a4602(0x695)]()),
                  alert(
                      _0x5a4602(0xad9) + nmvari_ + _0x5a4602(0xb7a) + data_single[_0x5a4602(0x695)]() + _0x5a4602(0x775)
                  ));
        }
    }
    _0x5dc913 == 0x443 ? $("#metodologia-incendio")[_0x5a4602(0x33d)]() : $(_0x5a4602(0x40c))[_0x5a4602(0x375)]();
    _0x5dc913 == 0x439 || _0x5dc913 == 0x2a3c ? $(_0x5a4602(0xae0))["show"]() : $(_0x5a4602(0xae0))[_0x5a4602(0x375)]();
    _0x5dc913 == 0x123 || _0x5dc913 == 0x71ac
        ? $(_0x5a4602(0x325))[_0x5a4602(0x33d)]()
        : $("#metodologia-pressaonivelmar")[_0x5a4602(0x375)]();
    _0x5dc913 == 0x1ce
        ? ($("#estressebovino")[_0x5a4602(0xa73)](),
          gtag("event", _0x5a4602(0x3fa), {
              PodCastEstresseBovino: data_single[_0x5a4602(0x2e4)]("DD-MM-YYYY"),
              value: data_single["format"](_0x5a4602(0xa10)),
          }))
        : $(_0x5a4602(0x1b3))[_0x5a4602(0x9d8)]();
    try {
        removemarkers();
    } catch (_0x53c756) {
        console[_0x5a4602(0xc14)](_0x53c756[_0x5a4602(0x280)]);
    }
    var _0x430c8e = "",
        _0x2b4666 = "";
    _0x5dc913 == 0x25a9 && ((_0x2a5eb0 = -0x1), (tip_ = _0x5a4602(0x93e)), (_0x36406b = 0x3)),
        _0x5dc913 == 0x1ec && nhoras != 0x1
            ? alert(
                  "A\x20variÃ¡vel\x20DireÃ§Ã£o\x20do\x20Vento\x20MÃ©dio\x20nÃ£o\x20Ã©\x20agrupÃ¡vel\x20!!\x20Selecione\x20outra\x20variÃ¡vel."
              )
            : ((_0x430c8e =
                  _0x5a4602(0x3c5) +
                  encod(0x0, cd_estac, cultu_, _0x5dc913, _0x36406b, tip_, data_value, nhoras, estado_, tipoEstacao_)),
              tip_ == "alerta_doenca" &&
                  (_0x5dc913 == 0x5c
                      ? (_0x430c8e =
                            "busca-doenca-munic.jsp?" +
                            encod(
                                0x0,
                                cd_estac,
                                cultu_,
                                _0x5dc913,
                                0x0,
                                tip_,
                                data_value,
                                nhoras,
                                estado_,
                                tipoEstacao_
                            ))
                      : (_0x430c8e =
                            "busca.jsp?" +
                            encod(
                                0x0,
                                cd_estac,
                                cultu_,
                                _0x5dc913,
                                0x0,
                                tip_,
                                data_value,
                                nhoras,
                                estado_,
                                tipoEstacao_
                            ))),
              $[_0x5a4602(0x671)](_0x430c8e, function (_0xb2c497) {
                  var _0x16e792 = _0x5a4602;
                  (_0xb2c497 = _0xb2c497[_0x16e792(0x579)](/(\r\n|\n|\r)/gm, "")),
                      (_0xb2c497 = ack3uk(_0xb2c497, keyy)),
                      (_0x2b4666 = _0xb2c497[_0x16e792(0x579)](new RegExp("\x5cn", "g"), "")),
                      _0x2b4666 != _0x16e792(0x212)
                          ? _0x5dc913 == 0x5c
                              ? dadosReqMunic(_0xb2c497, _0x5dc913, _0x2a5eb0)
                              : dadosReq(_0xb2c497, _0x5dc913, _0x2a5eb0)
                          : alert(_0x16e792(0x74a));
              }));
}
var AlertArray = [];
function dadosReq(_0x555ca8, _0x1c3af8, _0x1f2924) {
    var _0x5da712 = _0x1c5ef7;
    (mI = 0xf4240), (mA = -0x5f5e100), (data_ = null), (data_ = []), (AlertArray = null), (AlertArray = []);
    var _0x43c783 = _0x555ca8[_0x5da712(0x2fe)](";;");
    for (var _0x3e6c15 = 0x0; _0x3e6c15 < _0x43c783[_0x5da712(0x6ee)] - 0x1; _0x3e6c15++) {
        try {
            var _0x5f325c = _0x43c783[_0x3e6c15][_0x5da712(0x579)](new RegExp("\x5cn", "g"), "")[_0x5da712(0x2fe)](",");
            try {
                (_0x5f325c[0x4] = Math["round"](0x64 * parseFloat(_0x5f325c[0x4])) / 0x64),
                    (_0x1c3af8 == 0x1eb || _0x1c3af8 == 0xe7 || _0x1c3af8 == 0x105) &&
                        tip_["toLowerCase"]() != _0x5da712(0x663) &&
                        tip_[_0x5da712(0x8bd)]() != "monitoramento" &&
                        (_0x5f325c[0x4] = Math["round"](0x64 * parseFloat(_0x5f325c[0x4]) * 3.6) / 0x64);
            } catch (_0x2f2c42) {
                console[_0x5da712(0xc14)](_0x2f2c42[_0x5da712(0x280)]);
            }
            data_[_0x3e6c15] = [
                _0x5f325c[0x0],
                _0x5f325c[0x1],
                _0x5f325c[0x2],
                _0x5f325c[0x3],
                _0x5f325c[0x4],
                _0x5f325c[0x5],
                _0x5f325c[0x6],
                _0x5f325c[0x7],
                _0x5f325c[0x8],
                _0x5f325c[0x9],
            ];
            try {
                Math[_0x5da712(0x81a)](parseFloat(_0x5f325c[0x4])) >= 0x0 &&
                    (parseFloat(_0x5f325c[0x4]) < mI && (mI = parseFloat(_0x5f325c[0x4])),
                    parseFloat(_0x5f325c[0x4]) > mA && (mA = parseFloat(_0x5f325c[0x4])));
            } catch (_0x3590af) {
                console[_0x5da712(0xc14)](_0x3590af[_0x5da712(0x280)]);
            }
        } catch (_0x88dc1e) {
            console[_0x5da712(0xc14)](_0x88dc1e[_0x5da712(0x280)]);
        }
    }
    getLabels(_0x1c3af8, _0x1f2924);
}
var AlertArray = [];
function dadosReqMunic(_0x23f806, _0x3ae26a, _0x792752) {
    var _0x2a6648 = _0x1c5ef7;
    (mI = 0xf4240),
        (mA = -0x5f5e100),
        (data_ = null),
        (data_ = []),
        (AlertArray = null),
        (AlertArray = []),
        (codEstac = cd_estac);
    var _0x2f3461 = _0x23f806[_0x2a6648(0x2fe)](";;");
    for (var _0x18c580 = 0x0; _0x18c580 < _0x2f3461["length"] - 0x1; _0x18c580++) {
        try {
            var _0x3f33c0 = _0x2f3461[_0x18c580][_0x2a6648(0x579)](new RegExp("\x5cn", "g"), "")[_0x2a6648(0x2fe)](",");
            data_[_0x18c580] = [
                _0x3f33c0[0x0],
                _0x3f33c0[0x1],
                _0x3f33c0[0x2],
                _0x3f33c0[0x3],
                _0x3f33c0[0x4],
                _0x3f33c0[0x5],
                _0x3f33c0[0x6],
                _0x3f33c0[0x7],
                _0x3f33c0[0x8],
            ];
            try {
                Math[_0x2a6648(0x81a)](parseFloat(_0x3f33c0[0x4])) >= 0x0 &&
                    (parseFloat(_0x3f33c0[0x4]) < mI && (mI = parseFloat(_0x3f33c0[0x4])),
                    parseFloat(_0x3f33c0[0x4]) > mA && (mA = parseFloat(_0x3f33c0[0x4])));
            } catch (_0x3e7686) {
                console[_0x2a6648(0xc14)](_0x3e7686[_0x2a6648(0x280)]);
            }
        } catch (_0x18faed) {
            console[_0x2a6648(0xc14)](_0x18faed[_0x2a6648(0x280)]);
        }
    }
    getLabelsMunic(_0x3ae26a, _0x792752);
}
function Qstr(_0x51a5f1) {
    var _0x4e9dc0 = _0x1c5ef7,
        _0x15e973 = _0x51a5f1[_0x4e9dc0(0x579)](new RegExp("\x5cn", "g"), "");
    return _0x15e973;
}
function getLabels(_0x3d0b07, _0xd7cfd2) {
    var _0x551780 = _0x1c5ef7,
        _0x54c0be = tip_ + ":\x20" + nmvari_;
    (lbs = null), (lbs = []);
    for (j1 = 0x0; j1 < data_[_0x551780(0x6ee)]; j1++) {
        var _0x9c7afa = [parseFloat(data_[j1][0x3]), parseFloat(data_[j1][0x2])];
        lbs[_0x551780(0x8d6)](_0x9c7afa);
    }
    var _0x4fa1cd = 0x8c,
        _0x1b050e,
        _0x361009,
        _0xf43036,
        _0x5e5729 = "null",
        _0x5dc6aa,
        _0x39e101 = "";
    for (j1 = 0x0; j1 < lbs["length"]; j1++) {
        _0x5e5729 = _0x551780(0x5be);
        try {
            Math[_0x551780(0x81a)](parseFloat(data_[j1][0x4])) >= 0x0
                ? (_0x5e5729 = data_[j1][0x4])
                : (_0x5e5729 = _0x551780(0x5be));
        } catch (_0x478029) {
            console[_0x551780(0xc14)](_0x478029[_0x551780(0x280)]), (_0x5e5729 = "null");
        }
        (_0x5dc6aa = parseInt(data_[j1][0x0])), (_0x4f8756 = parseInt(data_[j1][0x9]));
        try {
            _0x5e5729 != _0x551780(0x5be)
                ? ((tip_[_0x551780(0x8bd)]() == _0x551780(0x93e) || tip_[_0x551780(0x8bd)]() == _0x551780(0x22d)) &&
                      ((_0xf43036 = parseInt(Math["round"]((parseFloat(_0x5e5729) - mI) / ((mA - mI) / 0x6)))),
                      (_0x3d0b07 == 0x427 || _0x3d0b07 == 0x521) &&
                          (_0xf43036 = parseInt(
                              Math[_0x551780(0x418)]((parseFloat(_0x5e5729) - mI) / ((mA - mI) / 0x5))
                          )),
                      (_0x3d0b07 == 0x10f ||
                          _0x3d0b07 == 0x19b ||
                          _0x3d0b07 == 0x415 ||
                          _0x3d0b07 == 0x427 ||
                          _0x3d0b07 == 0x521 ||
                          _0x3d0b07 == 0x3f5) &&
                          (parseFloat(_0x5e5729) == 0x0
                              ? (_0xf43036 = 0x0)
                              : (_0xf43036 = parseInt(
                                    Math[_0x551780(0x418)]((parseFloat(_0x5e5729) - mI) / ((mA - mI) / 0x6))
                                ))),
                      _0xf43036 < 0x0 && (_0xf43036 = 0x0),
                      _0xf43036 > 0x5 && (_0xf43036 = 0x5),
                      _0x3d0b07 == 0x1ec || _0x3d0b07 == 0x107
                          ? ((_0xf43036 = Math[_0x551780(0x418)](_0x5e5729 / 0xf)),
                            (_0x361009 = {
                                iconUrl: _0x551780(0xb41) + _0xf43036 + _0x551780(0x9f4),
                                iconSize: [0xe, 0xe],
                                iconAnchor: [0x16, 0x16],
                                popupAnchor: [0x0, -0x32],
                                labelAnchor: [0x12, 0x0],
                            }))
                          : data_[j1][0x8] !== _0x551780(0xb73)
                            ? (_0x361009 = {
                                  iconUrl: _0x551780(0x966) + _0xf43036 + _0x551780(0x7b6),
                                  iconSize: [0xf, 0xf],
                                  iconAnchor: [0x18, 0x18],
                                  popupAnchor: [0x0, -0x32],
                                  labelAnchor: [0x12, 0x0],
                              })
                            : (_0x361009 = {
                                  iconUrl: _0x551780(0x89d) + _0xf43036 + _0x551780(0x7b6),
                                  iconSize: [0xe, 0xe],
                                  iconAnchor: [0x16, 0x16],
                                  popupAnchor: [0x0, -0x32],
                                  labelAnchor: [0x12, 0x0],
                              })),
                  (tip_["toLowerCase"]() == _0x551780(0x663) || tip_[_0x551780(0x8bd)]() == _0x551780(0x466)) &&
                      (_0x361009 = {
                          iconUrl: "./img/alert" + parseInt(data_[j1][0x4]) + _0x551780(0x7b6),
                          iconSize: [0x19, 0x21],
                          iconAnchor: [0x16, 0x16],
                          popupAnchor: [0x0, -0x32],
                          labelAnchor: [0x12, 0x0],
                      }))
                : (_0x361009 = {
                      iconUrl: "\x20./img/bbn.png",
                      iconSize: [0xe, 0xe],
                      iconAnchor: [0x16, 0x16],
                      popupAnchor: [0x0, -0x32],
                      labelAnchor: [0x12, 0x0],
                  });
            _0x1b050e = L[_0x551780(0xa01)](_0x361009);
            var _0x1d9187 = "";
            _0x5e5729 != "null" &&
                (tip_[_0x551780(0x8bd)]() == _0x551780(0x663) || tip_[_0x551780(0x8bd)]() == _0x551780(0x466)
                    ? _0x3d0b07 == _0x551780(0x1fd) ||
                      _0x3d0b07 == _0x551780(0x619) ||
                      _0x3d0b07 == _0x551780(0xad7) ||
                      _0x3d0b07 == "81" ||
                      _0x3d0b07 == "82" ||
                      _0x3d0b07 == "22"
                        ? (_0x1d9187 = data_[j1][0x7])
                        : (_0x1d9187 = "")
                    : (_0x3d0b07 == 0x10f
                          ? parseFloat(_0x5e5729) >= 0xa
                              ? (_0x1d9187 = parseInt(Math[_0x551780(0x418)](parseFloat(_0x5e5729))))
                              : (_0x1d9187 = parseFloat(_0x5e5729))
                          : (_0x1d9187 = parseInt(Math["round"](parseFloat(_0x5e5729)))),
                      mA - mI <= 0x5 && (_0x1d9187 = Math[_0x551780(0x418)](0xa * parseFloat(_0x5e5729)) / 0xa)));
            var _0x4b2547 = null;
            if (_0x1d9187 !== "") {
                try {
                    cd_var == _0x551780(0xb6c) || cd_var == _0x551780(0x906)
                        ? (_0x1d9187 = $[_0x551780(0x563)](data_[j1][0x9]))
                        : (_0x1d9187 = parseFloat(_0x1d9187)["toLocaleString"]());
                } catch (_0x1f76e0) {}
                _0x4b2547 = L[_0x551780(0x61e)](lbs[j1], { icon: _0x1b050e })
                    [_0x551780(0x316)]("" + _0x1d9187 + "", {
                        permanent: !![],
                        icon: !![],
                        direction: _0x551780(0x31d),
                        opacity: 0.9,
                        className: _0x551780(0x829),
                    })
                    [_0x551780(0x4cf)](map);
            } else
                _0x4b2547 = L[_0x551780(0x61e)](lbs[j1], { icon: _0x1b050e })
                    [_0x551780(0x316)]({ permanent: !![], direction: _0x551780(0x31d), showOnMouseOver: !![] })
                    [_0x551780(0x4cf)](map);
            var _0x2c8d4b = data_[j1][0x5],
                _0x220d7c = $[_0x551780(0x563)](data_[j1][0x0]),
                _0x510d46 = $[_0x551780(0x563)](data_[j1][0x1]),
                _0x44cd09 = null,
                _0x3a528e = null,
                _0x4f8756 = $[_0x551780(0x563)](data_[j1][0x9]);
            tip_[_0x551780(0x8bd)]() == _0x551780(0x466) || tip_[_0x551780(0x8bd)]() == _0x551780(0x663)
                ? ((_0x3a528e = $[_0x551780(0x563)](data_[j1][0x8])), (_0x44cd09 = $["trim"](data_[j1][0x9])))
                : ((_0x3a528e = $[_0x551780(0x563)](data_[j1][0x7])), (_0x44cd09 = $["trim"](data_[j1][0x8])));
            var _0x31de66 = _0x54c0be[_0x551780(0x2fe)](":")[0x1][_0x551780(0x579)](_0x551780(0x1a8), ""),
                _0x13e3dd = "",
                _0x5501cd = data_[j1][0x6],
                _0x2cfb15 = data_[j1][0x6],
                _0x5829dc = "",
                _0x25994b = data_[j1][0x7],
                _0x47bbc7 = _0x5e5729,
                _0x54fe86 = data_[j1][0x7],
                _0x1757d8 = "";
            if (TipoAle["length"] < 0x1 || parseInt(_0xd7cfd2) == -0x1)
                (nmClass = NmClassAleD), (idClass = IDClassAleD);
            else {
                var _0x4a5db5 = 0x0;
                for (var _0x1ca68e = 0x0; _0x1ca68e < TipoAle[_0x551780(0x6ee)]; _0x1ca68e++) {
                    TipoAle[_0x1ca68e] == _0xd7cfd2 && (_0x4a5db5 = _0x1ca68e);
                }
                (nmClass = NmClassAle[_0x4a5db5]), (idClass = IDClassAle[_0x4a5db5]);
            }
            if (tip_["toLowerCase"]() == _0x551780(0x663) || tip_[_0x551780(0x8bd)]() == _0x551780(0x466)) {
                var _0x4c6d25 = 0x0;
                for (var _0x439057 = 0x0; _0x439057 < idClass[_0x551780(0x6ee)]; _0x439057++) {
                    idClass[_0x439057] == _0x5e5729 && (_0x4c6d25 = _0x439057);
                }
                _0x47bbc7 = "" + nmClass[_0x4c6d25];
            }
            (_0x47bbc7 == _0x551780(0x5be) || _0x47bbc7 == null) && (_0x47bbc7 = _0x551780(0x618));
            if (tip_lowercase == _0x551780(0x466)) {
                try {
                    _0x25994b = parseFloat(_0x25994b)[_0x551780(0x6ef)]();
                } catch (_0x24d354) {}
                _0x5829dc = _0x25994b + _0x551780(0xb43) + _0x47bbc7;
                (cd_var == _0x551780(0x1e3) ||
                    cd_var == _0x551780(0x716) ||
                    cd_var == _0x551780(0x38b) ||
                    cd_var == "1181" ||
                    cd_var == _0x551780(0x264) ||
                    cd_var == _0x551780(0x689)) &&
                    ((_0x13e3dd = _0x551780(0x37a)),
                    (_0x5501cd = data_value[_0x551780(0x579)]("-", "/")),
                    (_0x5501cd = _0x5501cd[_0x551780(0x579)]("-", "/")));
                if (cd_var == _0x551780(0x626) || cd_var == "1154")
                    (_0x13e3dd = _0x551780(0x37a)), (_0x5501cd = _0x5501cd[_0x551780(0x579)]("-", "/"));
                else {
                    if (cd_var == _0x551780(0x794) || cd_var == _0x551780(0x759))
                        data_single[_0x551780(0x2e4)]("MM") == "01" || data_single["format"]("MM") == "02"
                            ? ((ano_passado = data_single[_0x551780(0x695)]() - 0x1),
                              (_0x13e3dd = "Data:\x20MarÃ§o/" + ano_passado))
                            : (_0x13e3dd = _0x551780(0x2ed) + data_single[_0x551780(0x2e4)](_0x551780(0xbf2))),
                            (_0x5501cd = "");
                    else
                        cd_var == _0x551780(0x500)
                            ? ((_0x13e3dd = _0x551780(0x37a) + data_single[_0x551780(0x2e4)]("MMM/YYYY")),
                              (_0x5501cd = ""))
                            : (_0x13e3dd = _0x551780(0x37a));
                }
            } else {
                try {
                    !isNaN(parseFloat(_0x47bbc7)) && (_0x47bbc7 = parseFloat(_0x47bbc7)[_0x551780(0x6ef)]());
                } catch (_0x388744) {
                    console[_0x551780(0x8aa)](_0x388744);
                }
                if (tip_lowercase == "alerta_doenca") {
                    try {
                        _0x25994b = parseFloat(_0x25994b)[_0x551780(0x6ef)]();
                    } catch (_0x5dfbb8) {}
                    cd_var == "431" || cd_var == _0x551780(0x8bb)
                        ? (_0x5829dc = _0x25994b + "\x20(" + _0x47bbc7 + ")")
                        : (_0x5829dc = _0x47bbc7);
                } else {
                    (cd_var == "1023" || cd_var == "1013") &&
                        ((data_fim_hf = data_[j1][0x6]),
                        (_0x5829dc = _0x47bbc7),
                        (_0x13e3dd = _0x551780(0x37a)),
                        (_0x5501cd = getDataUnidadesHorasFrio(data_fim_hf)));
                    (cd_var == "1313" || cd_var == _0x551780(0xa30)) &&
                        ((_0x5829dc = _0x47bbc7), (_0x13e3dd = "Data:\x20"), (_0x5501cd = getDataGeada()));
                    if (
                        data_single[_0x551780(0x2e4)]("DD-MM-YYYY") != moment()["format"]("DD-MM-YYYY") &&
                        cd_var != _0x551780(0x66e)
                    ) {
                        _0x5829dc = _0x47bbc7;
                        if (cd_var == _0x551780(0x498) || cd_var == "571" || cd_var == _0x551780(0x182))
                            _0x13e3dd = "Data:\x20" + getDescricaoAgrupamento(cd_var, _0x551780(0x8a9)) + ":\x20";
                        else
                            cd_var == _0x551780(0x886) ||
                            cd_var == "313" ||
                            cd_var == "261" ||
                            cd_var == _0x551780(0xb6c)
                                ? (_0x13e3dd =
                                      _0x551780(0x37a) + getDescricaoAgrupamento(cd_var, _0x551780(0x8a9)) + ":\x20")
                                : ((_0x5501cd = getDescricaoAgrupamento(cd_var, _0x551780(0x8a9))),
                                  (_0x13e3dd =
                                      _0x551780(0x37a) + "\x20" + data_single[_0x551780(0x2e4)](_0x551780(0x4bb))));
                    } else {
                        if ($(_0x551780(0x2dc))["data"]("value") != "1") {
                            if (cd_var == _0x551780(0x498) || cd_var == "571" || cd_var == _0x551780(0x182))
                                (_0x5829dc = _0x47bbc7), (_0x13e3dd = _0x551780(0x988) + hora_single + ":");
                            else
                                cd_var == _0x551780(0x886) ||
                                cd_var == _0x551780(0x685) ||
                                cd_var == _0x551780(0xb6d) ||
                                cd_var == _0x551780(0xb6c)
                                    ? ((_0x5829dc = _0x47bbc7), (_0x13e3dd = _0x551780(0xb37) + hora_single + ":"))
                                    : ((_0x5829dc = _0x47bbc7), (_0x13e3dd = _0x551780(0x37a)));
                        } else (_0x5829dc = _0x47bbc7), (_0x13e3dd = _0x551780(0x37a));
                    }
                }
            }
            cd_var == _0x551780(0x83c) && (_0x13e3dd = _0x551780(0x1e2));
            var _0x2dcc21 = null;
            if (tip_lowercase == _0x551780(0x663)) {
                if (cultu_ == "10" && cd_var == _0x551780(0x5b9))
                    _0x2dcc21 =
                        _0x551780(0x67c) +
                        _0x551780(0xb18) +
                        _0x2c8d4b +
                        _0x551780(0x548) +
                        "<div\x20id=\x22dados-estacao-overlay\x22>" +
                        _0x220d7c +
                        ":\x20" +
                        _0x510d46 +
                        "<br>" +
                        _0x31de66 +
                        _0x551780(0x257) +
                        _0x5829dc +
                        _0x551780(0xb49) +
                        _0x54fe86 +
                        _0x551780(0x7d3) +
                        _0x13e3dd +
                        _0x5501cd +
                        _0x551780(0x5ea) +
                        _0x551780(0x5ea);
                else {
                    if (cultu_ == "13" && cd_var == _0x551780(0x89c))
                        _0x2dcc21 =
                            _0x551780(0x67c) +
                            "<h6\x20id=\x22nome-estacao-overlay\x22><i\x20class=\x22fa\x20fa-flag\x22\x20style=\x22margin-right:\x204px;\x22></i>" +
                            _0x2c8d4b +
                            _0x551780(0x548) +
                            _0x551780(0xb19) +
                            _0x220d7c +
                            ":\x20" +
                            _0x510d46 +
                            _0x551780(0xc26) +
                            _0x31de66 +
                            "\x20(<i>Botrytis\x20squamosa</i>)\x20=\x20" +
                            _0x5829dc +
                            _0x551780(0xaad) +
                            _0x13e3dd +
                            _0x5501cd +
                            _0x551780(0x5ea) +
                            _0x551780(0x5ea);
                    else {
                        if ((cultu_ == "43" || cultu_ == "46") && cd_var != _0x551780(0xb1d))
                            (_0x13e3dd = ""),
                                data_single[_0x551780(0x2e4)]("DD-MM-YYYY") !=
                                    moment()[_0x551780(0x2e4)](_0x551780(0xa10)) && (desc_extra = _0x551780(0x7f4)),
                                (_0x2dcc21 =
                                    _0x551780(0x67c) +
                                    _0x551780(0xb18) +
                                    _0x2c8d4b +
                                    _0x551780(0x548) +
                                    _0x551780(0xb19) +
                                    _0x220d7c +
                                    ":\x20" +
                                    _0x510d46 +
                                    _0x551780(0xc26) +
                                    _0x31de66 +
                                    _0x551780(0x257) +
                                    _0x5829dc +
                                    "<br>Data:\x20" +
                                    _0x5501cd +
                                    desc_extra),
                                _0x551780(0x5ea) + _0x551780(0x5ea);
                        else
                            cd_var == "81" || cd_var == "82" || cd_var == "22"
                                ? ((_0x2dcc21 =
                                      _0x551780(0x67c) +
                                      _0x551780(0xb18) +
                                      _0x2c8d4b +
                                      "</h6>" +
                                      _0x551780(0xb19) +
                                      _0x220d7c +
                                      ":\x20" +
                                      _0x510d46 +
                                      "<br>\x20NÃºmero\x20de\x20GeraÃ§Ãµes\x20=\x20" +
                                      _0x25994b +
                                      _0x551780(0x59a) +
                                      _0x5501cd[_0x551780(0x1e4)](0x0, 0xa) +
                                      desc_extra),
                                  _0x551780(0x5ea) + _0x551780(0x5ea))
                                : (_0x2dcc21 =
                                      _0x551780(0x67c) +
                                      _0x551780(0xb18) +
                                      _0x2c8d4b +
                                      _0x551780(0x548) +
                                      _0x551780(0xb19) +
                                      _0x220d7c +
                                      ":\x20" +
                                      _0x510d46 +
                                      "<br>" +
                                      _0x31de66 +
                                      "\x20=\x20" +
                                      _0x5829dc +
                                      "<br>Data:\x20" +
                                      _0x13e3dd +
                                      _0x5501cd +
                                      "</div>" +
                                      "</div>");
                    }
                }
            } else {
                if (cd_var == _0x551780(0x83c))
                    _0x25994b == 0x0
                        ? (_0x5829dc = _0x551780(0xa6c))
                        : (_0x5829dc = _0x551780(0x785) + _0x25994b + _0x551780(0x7c9) + _0x47bbc7),
                        (_0x2dcc21 =
                            _0x551780(0x67c) +
                            _0x551780(0xb18) +
                            _0x2c8d4b +
                            _0x551780(0x548) +
                            "<div\x20id=\x22dados-estacao-overlay\x22>" +
                            _0x220d7c +
                            ":\x20" +
                            _0x510d46 +
                            _0x5829dc +
                            _0x551780(0xc26) +
                            _0x13e3dd +
                            _0x551780(0x5ea) +
                            _0x551780(0x5ea));
                else {
                    if (cd_var == _0x551780(0x1fd) || cd_var == _0x551780(0x619) || cd_var == "9996")
                        (_0x2dcc21 =
                            _0x551780(0x67c) +
                            "<h6\x20id=\x22nome-estacao-overlay\x22><i\x20class=\x22fa\x20fa-flag\x22\x20style=\x22margin-right:\x204px;\x22></i>" +
                            _0x2c8d4b +
                            _0x551780(0x548) +
                            _0x551780(0xb19) +
                            _0x220d7c +
                            ":\x20" +
                            _0x510d46 +
                            _0x551780(0x710) +
                            _0x25994b +
                            _0x551780(0x59a) +
                            _0x5501cd[_0x551780(0x1e4)](0x0, 0xa) +
                            desc_extra),
                            "</div>" + _0x551780(0x5ea);
                    else
                        cd_var == _0x551780(0xb6d) ||
                        cd_var == "263" ||
                        cd_var == _0x551780(0x906) ||
                        cd_var == _0x551780(0x934)
                            ? ($(_0x551780(0x2dc))["data"]("value") != "1" && cd_var == "491"
                                  ? (_0x4f8756 = _0x4f8756)
                                  : _0x4f8756 == _0x551780(0x571) || _0x4f8756 == null
                                    ? (_0x4f8756 = "")
                                    : (_0x4f8756 = _0x551780(0x6b5) + _0x4f8756),
                              (_0x2dcc21 =
                                  _0x551780(0x67c) +
                                  _0x551780(0xb18) +
                                  _0x2c8d4b +
                                  "</h6>" +
                                  _0x551780(0xb19) +
                                  _0x220d7c +
                                  ":\x20" +
                                  _0x510d46 +
                                  _0x551780(0xc26) +
                                  _0x31de66 +
                                  _0x551780(0x257) +
                                  _0x5829dc +
                                  _0x4f8756 +
                                  _0x551780(0xc26) +
                                  _0x13e3dd +
                                  _0x5501cd +
                                  "</div>" +
                                  _0x551780(0x5ea)))
                            : (_0x2dcc21 =
                                  _0x551780(0x67c) +
                                  _0x551780(0xb18) +
                                  _0x2c8d4b +
                                  _0x551780(0x548) +
                                  _0x551780(0xb19) +
                                  _0x220d7c +
                                  ":\x20" +
                                  _0x510d46 +
                                  _0x551780(0xc26) +
                                  _0x31de66 +
                                  _0x551780(0x257) +
                                  _0x5829dc +
                                  "<br>" +
                                  _0x13e3dd +
                                  _0x5501cd +
                                  _0x551780(0x5ea) +
                                  _0x551780(0x5ea));
                }
            }
            (marker = L[_0x551780(0x61e)](lbs[j1], { icon: _0x1b050e })
                [_0x551780(0x4cf)](map)
                [_0x551780(0x42d)](_0x2dcc21, { autoPan: ![] })
                ["on"](_0x551780(0x6b4), groupClick)),
                marker["on"](_0x551780(0x4ca), function (_0x1fe51c) {
                    this["openPopup"]();
                }),
                marker["on"](_0x551780(0x2b5), function (_0x5d6ba3) {
                    var _0x47fe64 = _0x551780;
                    this[_0x47fe64(0x18b)]();
                }),
                (marker["marcador"] = data_[j1]),
                marker_[_0x551780(0x8d6)](_0x4b2547),
                marker_[_0x551780(0x8d6)](marker);
            var _0x139db6 = {
                iconUrl: "\x20./img/marker_green.png",
                iconSize: [0x18, 0x22],
                iconAnchor: [0x16, 0x16],
                popupAnchor: [0x0, -0x32],
                labelAnchor: [0x12, 0x0],
            };
            (greenIcon = L[_0x551780(0xa01)](_0x139db6)),
                marker["on"](_0x551780(0x6b4), function (_0x4d1ef6) {
                    var _0x420a0b = _0x551780;
                    marker &&
                        (map[_0x420a0b(0x5ef)](marker_2),
                        (marker_2 = new L[_0x420a0b(0x4d3)](
                            _0x4d1ef6[_0x420a0b(0x72a)],
                            { icon: greenIcon },
                            { autoPan: ![] }
                        )[_0x420a0b(0x4cf)](map)),
                        marker_[_0x420a0b(0x8d6)](marker_2));
                    if (
                        tip_lowercase == _0x420a0b(0x663) ||
                        tip_lowercase == "horario" ||
                        tip_lowercase == _0x420a0b(0x22d) ||
                        tip_lowercase == _0x420a0b(0x466)
                    ) {
                        if (cd_var == _0x420a0b(0x4a9) || cd_var == "1013") {
                        } else ano = "";
                        (ano = _0x2cfb15[_0x420a0b(0xb9c)](0x6, 0x4)), showButtonGrafico(ano);
                    } else hideButtonGrafico();
                }),
                $(_0x551780(0x82e))["is"](_0x551780(0x486)) && updateChart(),
                _0x1757d8 != undefined &&
                    ((_0x1757d8 = _0x5501cd["substring"](0xb)),
                    legenda(_0x551780(0x7e2), _0x54c0be, _0x3d0b07, _0xd7cfd2, _0x1757d8));
        } catch (_0x1c12ad) {
            console["error"](_0x1c12ad["toString"]());
        }
    }
}
function getLabelsMunic(_0x17b42c, _0x138bca) {
    var _0x1dbe9e = _0x1c5ef7,
        _0x1741a9 = tip_ + ":\x20" + nmvari_;
    (lbs = null), (lbs = []);
    for (j1 = 0x0; j1 < data_[_0x1dbe9e(0x6ee)]; j1++) {
        var _0x52bc28 = [parseFloat(data_[j1][0x3]), parseFloat(data_[j1][0x2])];
        lbs[_0x1dbe9e(0x8d6)](_0x52bc28);
    }
    var _0x1fe608 = 0x8c,
        _0x61323e,
        _0x56ae5d,
        _0x514d13,
        _0x11c92e = _0x1dbe9e(0x5be);
    for (j1 = 0x0; j1 < lbs["length"]; j1++) {
        _0x11c92e = _0x1dbe9e(0x5be);
        try {
            Math["abs"](parseFloat(data_[j1][0x4])) >= 0x0
                ? (_0x11c92e = data_[j1][0x4])
                : (_0x11c92e = _0x1dbe9e(0x5be));
        } catch (_0x43efcd) {
            console[_0x1dbe9e(0xc14)](_0x43efcd["message"]), (_0x11c92e = _0x1dbe9e(0x5be));
        }
        try {
            _0x11c92e != _0x1dbe9e(0x5be) &&
                tip_[_0x1dbe9e(0x8bd)]() == "alerta_doenca" &&
                (_0x56ae5d = {
                    iconUrl: _0x1dbe9e(0x64b) + parseInt(data_[j1][0x4]) + _0x1dbe9e(0x7b6),
                    iconSize: [0x19, 0x21],
                    iconAnchor: [0x16, 0x16],
                    popupAnchor: [0x0, -0x32],
                    labelAnchor: [0x12, 0x0],
                });
            _0x61323e = L[_0x1dbe9e(0xa01)](_0x56ae5d);
            var _0xdc29a7 = "",
                _0x46601e = null;
            _0x46601e = L[_0x1dbe9e(0x61e)](lbs[j1], { icon: _0x61323e })
                ["bindTooltip"]({ permanent: !![], direction: _0x1dbe9e(0x31d), showOnMouseOver: !![] })
                [_0x1dbe9e(0x4cf)](map);
            var _0x4cba34 = data_[j1][0x5],
                _0x28d313 = $[_0x1dbe9e(0x563)](data_[j1][0x0]),
                _0x5b9abe = $["trim"](data_[j1][0x1]),
                _0x3b36e2 = _0x1741a9[_0x1dbe9e(0x2fe)](":")[0x1],
                _0x51f511 = data_[j1][0x6],
                _0x58d57c = _0x11c92e,
                _0x448de3 = "";
            if (TipoAle["length"] < 0x1 || parseInt(_0x138bca) == -0x1)
                (nmClass = NmClassAleD), (idClass = IDClassAleD);
            else {
                var _0x57d35e = 0x0;
                for (var _0x3a966b = 0x0; _0x3a966b < TipoAle[_0x1dbe9e(0x6ee)]; _0x3a966b++) {
                    TipoAle[_0x3a966b] == _0x138bca && (_0x57d35e = _0x3a966b);
                }
                (nmClass = NmClassAle[_0x57d35e]), (idClass = IDClassAle[_0x57d35e]);
            }
            var _0x10cea5 = 0x0;
            for (var _0x1fa3c2 = 0x0; _0x1fa3c2 < idClass[_0x1dbe9e(0x6ee)]; _0x1fa3c2++) {
                idClass[_0x1fa3c2] == _0x11c92e && (_0x10cea5 = _0x1fa3c2);
            }
            _0x58d57c = "" + nmClass[_0x10cea5];
            (_0x58d57c == _0x1dbe9e(0x5be) || _0x58d57c == null) && (_0x58d57c = _0x1dbe9e(0x618));
            try {
                !isNaN(parseFloat(_0x58d57c)) && (_0x58d57c = parseFloat(_0x58d57c)[_0x1dbe9e(0x6ef)]());
            } catch (_0x5252a5) {
                console[_0x1dbe9e(0x8aa)](_0x5252a5);
            }
            try {
                valor = parseFloat(valor)[_0x1dbe9e(0x6ef)]();
            } catch (_0x3c7c42) {}
            data_desc = _0x51f511;
            var _0x243698 = null;
            tip_lowercase == _0x1dbe9e(0x663) &&
                (_0x243698 =
                    _0x1dbe9e(0x67c) +
                    _0x1dbe9e(0xb18) +
                    _0x4cba34 +
                    "</h6>" +
                    _0x1dbe9e(0xb19) +
                    _0x1dbe9e(0x93d) +
                    _0x5b9abe +
                    _0x1dbe9e(0xc26) +
                    _0x3b36e2 +
                    _0x1dbe9e(0x257) +
                    _0x58d57c +
                    "<br>Data:\x20" +
                    data_desc +
                    _0x1dbe9e(0x5ea) +
                    _0x1dbe9e(0x5ea));
            (marker = L[_0x1dbe9e(0x61e)](lbs[j1], { icon: _0x61323e })
                [_0x1dbe9e(0x4cf)](map)
                [_0x1dbe9e(0x42d)](_0x243698, { autoPan: ![] })
                ["on"](_0x1dbe9e(0x6b4), groupClick)),
                marker["on"]("mouseover", function (_0x281333) {
                    var _0x56af96 = _0x1dbe9e;
                    this[_0x56af96(0x9bb)]();
                }),
                marker["on"](_0x1dbe9e(0x2b5), function (_0x3005d4) {
                    this["closePopup"]();
                }),
                (marker[_0x1dbe9e(0x26a)] = data_[j1]),
                marker_[_0x1dbe9e(0x8d6)](_0x46601e),
                marker_[_0x1dbe9e(0x8d6)](marker);
            var _0x5aa5de = {
                iconUrl: _0x1dbe9e(0x5cf),
                iconSize: [0x18, 0x22],
                iconAnchor: [0x16, 0x16],
                popupAnchor: [0x0, -0x32],
                labelAnchor: [0x12, 0x0],
            };
            (greenIcon = L[_0x1dbe9e(0xa01)](_0x5aa5de)),
                marker["on"](_0x1dbe9e(0x6b4), function (_0x4afc30) {
                    var _0x5b023b = _0x1dbe9e;
                    marker &&
                        (map[_0x5b023b(0x5ef)](marker_2),
                        (marker_2 = new L[_0x5b023b(0x4d3)](
                            _0x4afc30[_0x5b023b(0x72a)],
                            { icon: greenIcon },
                            { autoPan: ![] }
                        )[_0x5b023b(0x4cf)](map)),
                        marker_[_0x5b023b(0x8d6)](marker_2)),
                        showButtonGrafico();
                }),
                $(_0x1dbe9e(0x82e))["is"](_0x1dbe9e(0x486)) && updateChart(),
                _0x448de3 != undefined &&
                    ((_0x448de3 = _0x51f511[_0x1dbe9e(0x1e4)](0xb)),
                    legenda(_0x1dbe9e(0x7e2), _0x1741a9, _0x17b42c, _0x138bca, _0x448de3));
        } catch (_0xbb756d) {
            console[_0x1dbe9e(0xc14)](_0xbb756d[_0x1dbe9e(0xb31)]());
        }
    }
}
function removemarkers() {
    var _0x2cd3eb = _0x1c5ef7;
    marker_[_0x2cd3eb(0xa37)]((_0x3a3eef) => _0x3a3eef["remove"]()), (marker_ = []);
}
function criaInfoboxEstac(_0x4968ba) {
    var _0x3c896e = _0x1c5ef7;
    (code_estacao = $[_0x3c896e(0x563)](_0x4968ba[0x0])),
        (nome_estacao = $[_0x3c896e(0x563)](_0x4968ba[0x1])),
        (nmMunic = $[_0x3c896e(0x563)](_0x4968ba[0x5])),
        (data_desc = ""),
        (data = _0x4968ba[0x6]),
        (alerta_desc = nmvari_),
        (valor = _0x4968ba[0x7]),
        (d_ = _0x4968ba[0x4]);
    var _0x1ef140 = d_,
        _0x1ccdb7 = $["trim"](_0x4968ba[0x9]);
    tip_[_0x3c896e(0x8bd)]() == _0x3c896e(0x466) || tip_[_0x3c896e(0x8bd)]() == "alerta_doenca"
        ? ((altitude_estacao = $[_0x3c896e(0x563)](_0x4968ba[0x8])),
          (proprietario = $[_0x3c896e(0x563)](_0x4968ba[0x9])))
        : ((altitude_estacao = $[_0x3c896e(0x563)](_0x4968ba[0x7])),
          (proprietario = $[_0x3c896e(0x563)](_0x4968ba[0x8])));
    if (TipoAle[_0x3c896e(0x6ee)] < 0x1 || parseInt(tipoale_) == -0x1) (nmClass = NmClassAleD), (idClass = IDClassAleD);
    else {
        var _0x3acb2e = 0x0;
        for (var _0x57abea = 0x0; _0x57abea < TipoAle["length"]; _0x57abea++) {
            TipoAle[_0x57abea] == tipoale_ && (_0x3acb2e = _0x57abea);
        }
        (nmClass = NmClassAle[_0x3acb2e]), (idClass = IDClassAle[_0x3acb2e]);
    }
    if (tip_[_0x3c896e(0x8bd)]() == "alerta_doenca" || tip_[_0x3c896e(0x8bd)]() == _0x3c896e(0x466)) {
        var _0x246abc = 0x0;
        for (var _0x5c5982 = 0x0; _0x5c5982 < idClass["length"]; _0x5c5982++) {
            idClass[_0x5c5982] == d_ && (_0x246abc = _0x5c5982);
        }
        _0x1ef140 = "" + nmClass[_0x246abc];
    }
    (_0x1ef140 == "null" || _0x1ef140 == null) && (_0x1ef140 = _0x3c896e(0x618));
    if (tip_lowercase == _0x3c896e(0x466)) {
        try {
            valor = parseFloat(valor)[_0x3c896e(0x6ef)]();
        } catch (_0x542b25) {}
        extra_content = valor + _0x3c896e(0xb43) + _0x1ef140;
        (cd_var == "1141" ||
            cd_var == _0x3c896e(0x716) ||
            cd_var == "1171" ||
            cd_var == _0x3c896e(0x3e0) ||
            cd_var == _0x3c896e(0x264) ||
            cd_var == _0x3c896e(0x689)) &&
            ((data_desc = _0x3c896e(0x37a)),
            (data = data_value["replace"]("-", "/")),
            (data = data["replace"]("-", "/")));
        if (cd_var == _0x3c896e(0x626) || cd_var == _0x3c896e(0x37f))
            (data_desc = _0x3c896e(0x37a)), (data = data[_0x3c896e(0x579)]("-", "/"));
        else {
            if (cd_var == _0x3c896e(0x794) || cd_var == _0x3c896e(0x759))
                (data_desc = _0x3c896e(0x2ed) + data_single[_0x3c896e(0x2e4)](_0x3c896e(0xbf2))), (data = "");
            else {
                if (cd_var == "1153")
                    (data_desc = _0x3c896e(0x37a) + data_single[_0x3c896e(0x2e4)](_0x3c896e(0x463))), (data = "");
                else {
                    if (cd_var == _0x3c896e(0x83c))
                        (alerta_desc = alerta_desc + "<br>\x20Total\x20de\x20Horas\x20com\x20Risco\x20"),
                            (data = _0x3c896e(0x1aa)),
                            (extra_content = valor);
                    else
                        cd_var == _0x3c896e(0x1fd) || cd_var == _0x3c896e(0x619) || cd_var == _0x3c896e(0xad7)
                            ? ((extra_content = valor),
                              (alerta_desc = _0x3c896e(0x930)),
                              (data_desc = _0x3c896e(0xac5)))
                            : (data_desc = _0x3c896e(0x37a));
                }
            }
        }
    } else {
        try {
            !isNaN(parseFloat(_0x1ef140)) && (_0x1ef140 = parseFloat(_0x1ef140)[_0x3c896e(0x6ef)]());
        } catch (_0x3aebf2) {
            console["log"](_0x3aebf2);
        }
        if (tip_lowercase == _0x3c896e(0x663)) {
            (extra_content = _0x1ef140), (desc_extra = "");
            if (
                data_single[_0x3c896e(0x2e4)](_0x3c896e(0xa10)) != moment()[_0x3c896e(0x2e4)]("DD-MM-YYYY") &&
                (cultu_ == "43" || cultu_ == "46") &&
                cd_var != _0x3c896e(0xb1d)
            )
                (extra_content = valor + "<br>" + _0x1ef140), (desc_extra = "\x20-\x20MÃ¡ximo\x20do\x20dia");
            else {
                if (cd_var == "81" || cd_var == "82" || cd_var == "22")
                    (extra_content = valor), (alerta_desc = _0x3c896e(0x930)), (data_desc = _0x3c896e(0xac5));
                else cd_var == "92" && (data = _0x4968ba[0x6]);
            }
        } else {
            (cd_var == "1023" || cd_var == _0x3c896e(0x233)) &&
                ((ano_hf = _0x4968ba[0x6][_0x3c896e(0xb9c)](0x6, 0x4)),
                (data_fim_hf = _0x4968ba[0x6]),
                (extra_content = _0x1ef140),
                (data_desc = _0x3c896e(0x37a)),
                (data = getDataUnidadesHorasFrio(data_fim_hf)));
            (cd_var == _0x3c896e(0x592) || cd_var == "1063") &&
                ((extra_content = _0x1ef140), (data_desc = "Data:\x20"), (data = getDataGeada()));
            if (
                data_single["format"](_0x3c896e(0xa10)) != moment()[_0x3c896e(0x2e4)](_0x3c896e(0xa10)) &&
                cd_var != _0x3c896e(0x66e)
            ) {
                (extra_content = _0x1ef140), (qualidade = "");
                if (cd_var == _0x3c896e(0x498) || cd_var == _0x3c896e(0x2a3) || cd_var == _0x3c896e(0x182))
                    data_desc = getDescricaoAgrupamento(cd_var, _0x3c896e(0x8a9)) + ":\x20";
                else {
                    if (cd_var == _0x3c896e(0x886) || cd_var == _0x3c896e(0x685))
                        data_desc = getDescricaoAgrupamento(cd_var, _0x3c896e(0x8a9)) + ":\x20";
                    else {
                        if (cd_var == _0x3c896e(0xb6d))
                            _0x1ccdb7 == _0x3c896e(0x571) || _0x1ccdb7 == null
                                ? ((extra_content = _0x1ef140), (data_desc = _0x3c896e(0x7bf) + hora_single + ":\x20"))
                                : ((extra_content = _0x1ef140 + "<br>" + _0x3c896e(0x65d) + _0x1ccdb7),
                                  (data_desc = _0x3c896e(0x7bf) + hora_single + ":\x20"));
                        else
                            cd_var == _0x3c896e(0xb6c) || cd_var == "492"
                                ? ((extra_content = _0x1ef140 + "<br>" + _0x3c896e(0x65d) + _0x1ccdb7),
                                  (data_desc = _0x3c896e(0x37a)))
                                : ((data = getDescricaoAgrupamento(cd_var, _0x3c896e(0x8a9))),
                                  (data_desc = "Data:\x20" + "\x20" + data_single[_0x3c896e(0x2e4)](_0x3c896e(0x4bb))));
                    }
                }
            } else {
                if ($(_0x3c896e(0x2dc))[_0x3c896e(0x93b)](_0x3c896e(0x415)) != "1") {
                    if (cd_var == "201" || cd_var == _0x3c896e(0x2a3) || cd_var == "311")
                        (extra_content = _0x1ef140), (data_desc = _0x3c896e(0xa98) + hora_single + ":\x20");
                    else {
                        if (cd_var == "203" || cd_var == _0x3c896e(0x685))
                            (extra_content = _0x1ef140), (data_desc = _0x3c896e(0x892) + hora_single + ":\x20");
                        else {
                            if (cd_var == _0x3c896e(0xb6d))
                                _0x1ccdb7 == "NULL" || _0x1ccdb7 == null
                                    ? ((extra_content = _0x1ef140),
                                      (data_desc = _0x3c896e(0x7bf) + hora_single + ":\x20"))
                                    : ((extra_content = _0x1ef140 + _0x3c896e(0xc26) + _0x3c896e(0x65d) + _0x1ccdb7),
                                      (data_desc = "\x20Data\x20da\x20MÃ¡xima\x20" + hora_single + ":\x20"));
                            else
                                cd_var == "263" || cd_var == "492"
                                    ? ((extra_content = _0x1ef140 + _0x3c896e(0xc26) + _0x3c896e(0x65d) + _0x1ccdb7),
                                      (data_desc = _0x3c896e(0x7bf) + hora_single + ":\x20"))
                                    : ((qualidade = ""), (extra_content = _0x1ef140), (data_desc = "Data:\x20"));
                        }
                    }
                } else
                    $(_0x3c896e(0x2dc))[_0x3c896e(0x93b)](_0x3c896e(0x415)) == "0"
                        ? ((qualidade = ""),
                          (data = ""),
                          (extra_content = _0x1ef140),
                          (data_desc =
                              getDescricaoAgrupamento(cd_var, _0x3c896e(0x6c4)) +
                              "\x20no\x20perÃ­odo\x20-\x20" +
                              data_inicio2 +
                              _0x3c896e(0x2b6) +
                              data_fim2))
                        : ((qualidade = ""),
                          (extra_content = _0x1ef140),
                          (data_desc = _0x3c896e(0x37a)),
                          (cd_var == _0x3c896e(0xb6d) ||
                              cd_var == "263" ||
                              cd_var == _0x3c896e(0x906) ||
                              cd_var == _0x3c896e(0x934)) &&
                              (_0x1ccdb7 == _0x3c896e(0x571) || _0x1ccdb7 == null
                                  ? ((_0x1ccdb7 = ""), (extra_content = _0x1ef140 + _0x3c896e(0xc26) + _0x1ccdb7))
                                  : ((_0x1ccdb7 = _0x3c896e(0xac2) + _0x1ccdb7),
                                    (extra_content = _0x1ef140 + "<br>" + _0x1ccdb7))));
            }
        }
    }
    (cd_var == _0x3c896e(0x1fd) ||
        cd_var == _0x3c896e(0x619) ||
        cd_var == _0x3c896e(0xad7) ||
        cd_var == "81" ||
        cd_var == "82" ||
        cd_var == "22") &&
        (data = data[_0x3c896e(0x1e4)](0x0, 0xa));
    $(_0x3c896e(0x3d3))[_0x3c896e(0x97b)](_0x3c896e(0x5e6) + nmMunic),
        $(_0x3c896e(0x3d2))["html"](code_estacao),
        $(_0x3c896e(0xa2f))["html"](nome_estacao),
        $(_0x3c896e(0xb32))[_0x3c896e(0x97b)](altitude_estacao),
        $(_0x3c896e(0x44e))[_0x3c896e(0x97b)](proprietario),
        $(_0x3c896e(0x9ae))[_0x3c896e(0x97b)](data_desc + "\x20" + data + desc_extra);
    var _0x269faf = _0x3c896e(0x1f7);
    if (tip_lowercase == _0x3c896e(0x663)) _0x269faf = "ALERTA\x20FITOSSANITÃRIO";
    else tip_lowercase == "horario" && (_0x269faf = _0x3c896e(0x477));
    $(_0x3c896e(0x3ae))[_0x3c896e(0x97b)](_0x269faf),
        $(_0x3c896e(0x5f9))[_0x3c896e(0x97b)](alerta_desc + _0x3c896e(0x257) + extra_content),
        openDadosEstacao(),
        (nmestaclick = nome_estacao),
        (cd_estac = code_estacao),
        gtag(_0x3c896e(0x683), _0x3c896e(0x779) + code_estacao + ":\x20" + nome_estacao, {
            "EstaÃ§Ã£o":
                code_estacao + ":\x20" + nome_estacao + "\x20-\x20" + data_single[_0x3c896e(0x2e4)]("DD-MM-YYYY"),
            value: data_single[_0x3c896e(0x2e4)]("DD-MM-YYYY"),
        }),
        gtag(_0x3c896e(0x683), _0x3c896e(0x532), {
            "EstaÃ§Ã£o":
                code_estacao + ":\x20" + nome_estacao + _0x3c896e(0xb43) + data_single[_0x3c896e(0x2e4)]("DD-MM-YYYY"),
            value: data_single[_0x3c896e(0x2e4)](_0x3c896e(0xa10)),
        });
}
function groupClick(_0x9d469b) {
    var _0x416e72 = _0x1c5ef7;
    (marcadorAtual = _0x9d469b[_0x416e72(0x55f)]["marcador"]), criaInfoboxEstac(marcadorAtual);
}
function setMapOnAll() {
    var _0x51c587 = _0x1c5ef7;
    marker_[_0x51c587(0xa37)]((_0x4914ad) => _0x4914ad[_0x51c587(0x4ae)]());
}
function legenda(_0x59a3f4, _0x131144, _0x5ece53, _0x35229d, _0xc6f9e1) {
    var _0x46f4ef = _0x1c5ef7,
        _0x334732 = [],
        _0x8d005a = [],
        _0x312af9 = tip_[_0x46f4ef(0x8bd)]();
    if (_0x5ece53 == "263" || _0x5ece53 == _0x46f4ef(0x906)) {
        $(_0x46f4ef(0xac6))[_0x46f4ef(0x97b)]("");
        var _0x1b6e44 = "",
            _0x346c11 = "",
            _0x59f6d9 = _0x131144[_0x46f4ef(0x2fe)](":"),
            _0xcf38bd = _0x59f6d9[0x1][_0x46f4ef(0x579)](_0x46f4ef(0x653), ""),
            _0x339e75 = "",
            _0x346c11 = "",
            _0x4bc432 = _0x46f4ef(0x90b),
            _0x55f920 = "color:\x20#000000;";
        $("#legenda-alerta")[_0x46f4ef(0x53e)](_0xcf38bd);
        var _0x482d12 = data_single[_0x46f4ef(0x2e4)]("DD\x20\x20MMMM\x20\x20YYYY");
        (_0x1b6e44 += _0x46f4ef(0x8f0)),
            (_0x1b6e44 += _0x46f4ef(0x251)),
            (_0x1b6e44 += _0x46f4ef(0x684)),
            (_0x1b6e44 += _0x46f4ef(0x4db)),
            (_0x1b6e44 += _0x46f4ef(0xa28)),
            (_0x1b6e44 += _0x46f4ef(0x2a8)),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven8.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>SE\x20-\x20Sudeste</span></li>"),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven11.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>SSE\x20-\x20Sul-Sudeste</span></li>"),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven12.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>S\x20-\x20Sul</span></li>"),
            (_0x1b6e44 += _0x46f4ef(0x8e1)),
            (_0x1b6e44 += _0x46f4ef(0x537)),
            (_0x1b6e44 += _0x46f4ef(0x518)),
            (_0x1b6e44 += _0x46f4ef(0x8b8)),
            (_0x1b6e44 += _0x46f4ef(0xbb7)),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven21.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>NW\x20-\x20Noroeste</span></li>"),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven23.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>NNW\x20-\x20Norte-Noroeste</span></li>"),
            (_0x1b6e44 +=
                "<li><img\x20src=\x27./img/vento2/ven24.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>N\x20-\x20Norte</span></li>"),
            hora_single == "Ãšltima\x20Hora"
                ? (_0x482d12 += _0x46f4ef(0xb43) + hora_single)
                : (_0x482d12 += "\x20" + getDescricaoAgrupamento(_0x5ece53, _0x46f4ef(0x6c4)) + "\x20" + hora_single),
            $(_0x46f4ef(0x904))["html"](
                "<br><i\x20class=\x22fa\x20fa-calendar\x22\x20style=\x22margin-right:\x204px;font-size:\x2014px;\x22></i>" +
                    _0x482d12
            ),
            $("#legenda-itens")[_0x46f4ef(0x97b)](_0x1b6e44),
            openLegenda();
    } else {
        if (_0x312af9 == _0x46f4ef(0x663) || _0x312af9 == _0x46f4ef(0x466)) {
            if (parseInt(_0x35229d) == -0x1) (_0x334732 = ColoClassAleD), (_0x8d005a = NmClassAleD);
            else {
                var _0x17a795 = 0x0;
                if (_0x312af9 == _0x46f4ef(0x663)) {
                    for (var _0xbc731 = 0x0; _0xbc731 < TipoAle[_0x46f4ef(0x6ee)]; _0xbc731++) {
                        TipoAle[_0xbc731] == _0x35229d && (_0x17a795 = _0xbc731);
                    }
                    (_0x334732 = ColoClassAle[_0x17a795]), (_0x8d005a = NmClassAle[_0x17a795]);
                } else {
                    for (var _0xbc731 = 0x0; _0xbc731 < TipoAleCli["length"]; _0xbc731++) {
                        TipoAleCli[_0xbc731] == _0x35229d && (_0x17a795 = _0xbc731);
                    }
                    (_0x334732 = ColoClassAleCli[_0x17a795]), (_0x8d005a = NmClassAleCli[_0x17a795]);
                }
            }
        } else _0x334732 = ColoClassD;
        var _0x296fee = _0x334732["length"],
            _0x43c49d = parseInt(0xdc / (_0x334732[_0x46f4ef(0x6ee)] - 0x1)) - 0xa;
        $(_0x46f4ef(0xac6))[_0x46f4ef(0x97b)]("");
        var _0x1b6e44 = "",
            _0x346c11 = "",
            _0x59f6d9 = _0x131144["split"](":"),
            _0xcf38bd = _0x59f6d9[0x1][_0x46f4ef(0x579)](_0x46f4ef(0x1a8), ""),
            _0x339e75 = "",
            _0x346c11 = "";
        if (_0x312af9 == _0x46f4ef(0x93e))
            try {
                var _0x59d398 = /\((.*)\)/g,
                    _0x39a2e1 = _0x59d398[_0x46f4ef(0x32b)](_0xcf38bd);
                _0x339e75 = _0x39a2e1[0x1];
            } catch (_0x103bfc) {}
        if (mI != 0xf4240 && mA != -0x5f5e100) {
            var _0x35d80d = "";
            for (ii = 0x0; ii < _0x296fee; ii++) {
                var _0x12f78d = (mA - mI) / (_0x334732[_0x46f4ef(0x6ee)] - 0x1),
                    _0xb3c595 = Math[_0x46f4ef(0x418)](0xa * (mI + ii * _0x12f78d)) / 0xa;
                if (_0x5ece53 == 0x427 || _0x5ece53 == 0x521 || _0x5ece53 == 0x415)
                    var _0x12f78d = Math[_0x46f4ef(0x418)]((mA - mI) / (_0x334732[_0x46f4ef(0x6ee)] - 0x1)),
                        _0xb3c595 = Math["round"](0xa * (mI + ii * _0x12f78d)) / 0xa;
                (_0x312af9 == "alerta_doenca" || _0x312af9 == _0x46f4ef(0x466)) && (_0xb3c595 = _0x8d005a[ii]);
                try {
                    !isNaN(_0xb3c595) && (_0xb3c595 = parseFloat(_0xb3c595)[_0x46f4ef(0x6ef)]());
                } catch (_0x152e2e) {
                    console[_0x46f4ef(0xc14)](_0x152e2e);
                }
                ((_0x312af9 == "horario" && _0x339e75) || _0x312af9 == "diarios") &&
                    ((_0xb3c595 += "\x20" + _0x339e75), (_0x346c11 = _0x46f4ef(0xaeb)));
                var _0x4bc432 = "fa-circle",
                    _0x36fc62 = _0x334732[ii],
                    _0x55f920 = _0x46f4ef(0xb10) + _0x36fc62 + ";";
                switch (_0x36fc62) {
                    case _0x46f4ef(0x42c):
                        _0x35d80d =
                            "<li><i\x20class=\x27fa\x20" +
                            _0x4bc432 +
                            _0x46f4ef(0x1cc) +
                            _0x55f920 +
                            _0x46f4ef(0xa29) +
                            _0xb3c595 +
                            _0x46f4ef(0x634);
                        continue;
                        break;
                    case _0x46f4ef(0x62c):
                        break;
                    case _0x46f4ef(0x186):
                        _0x55f920 += _0x46f4ef(0xa2a);
                        break;
                    case _0x46f4ef(0xafe):
                        break;
                    case "FFFF00":
                        _0x55f920 = _0x46f4ef(0x705);
                        break;
                }
                tip_ == _0x46f4ef(0x93e) && (_0x4bc432 = _0x46f4ef(0x90b)),
                    (_0x1b6e44 +=
                        "<li><i\x20class=\x27fa\x20" +
                        _0x4bc432 +
                        _0x46f4ef(0x1cc) +
                        _0x55f920 +
                        "\x27></i><span>" +
                        _0xb3c595 +
                        _0x46f4ef(0x634));
            }
            (_0x1b6e44 += _0x346c11), _0x35d80d != "" && (_0x1b6e44 += _0x35d80d);
        } else _0x1b6e44 = "NÃ£o\x20hÃ¡\x20dados\x20para\x20esta\x20variÃ¡vel\x20e\x20perÃ­odo\x20selecionado";
        $(_0x46f4ef(0x702))["text"](_0xcf38bd);
        var _0x482d12 = data_single[_0x46f4ef(0x2e4)](_0x46f4ef(0x9f6));
        if (_0x5ece53 == _0x46f4ef(0x4a9) || _0x5ece53 == "1013")
            (data_fim_hf = data_[j1][0x6]), (_0x482d12 = getDataUnidadesHorasFrio(data_fim_hf));
        else {
            if (_0x5ece53 == _0x46f4ef(0xa30) || _0x5ece53 == "1313") _0x482d12 = getDataGeada();
            else {
                if (
                    _0x5ece53 == _0x46f4ef(0x1e3) ||
                    _0x5ece53 == _0x46f4ef(0x626) ||
                    _0x5ece53 == _0x46f4ef(0x37f) ||
                    _0x5ece53 == _0x46f4ef(0x716) ||
                    _0x5ece53 == _0x46f4ef(0x38b) ||
                    _0x5ece53 == _0x46f4ef(0x3e0) ||
                    cd_var == _0x46f4ef(0x264) ||
                    cd_var == _0x46f4ef(0x689)
                )
                    _0x482d12 = data_value;
                else {
                    if (_0x5ece53 == _0x46f4ef(0x794) || _0x5ece53 == _0x46f4ef(0x759))
                        _0x482d12 = _0x46f4ef(0xade) + data_single[_0x46f4ef(0x2e4)](_0x46f4ef(0xbf2));
                    else {
                        if (_0x5ece53 == _0x46f4ef(0x500)) _0x482d12 = data_single[_0x46f4ef(0x2e4)](_0x46f4ef(0x463));
                        else {
                            if (data_single["format"]("DD-MM-YYYY") != moment()[_0x46f4ef(0x2e4)](_0x46f4ef(0xa10)))
                                _0x5ece53 == "431" || _0x5ece53 == "462"
                                    ? (_0x482d12 += _0x46f4ef(0x7f4))
                                    : (_0x482d12 += "\x20" + getDescricaoAgrupamento(_0x5ece53, "Dia"));
                            else {
                                if (_0x5ece53 == "1091") _0x482d12 += _0x46f4ef(0xb43) + _0xc6f9e1;
                                else {
                                    if (_0x5ece53 == _0x46f4ef(0x899)) _0x482d12 += _0x46f4ef(0xc28);
                                    else {
                                        if (_0x5ece53 == _0x46f4ef(0x83c)) _0x482d12 += _0x46f4ef(0x65a);
                                        else {
                                            if (_0x5ece53 == _0x46f4ef(0x1fd) || _0x5ece53 == _0x46f4ef(0x619)) {
                                                var _0x474bb3 = moment()["format"]("M"),
                                                    _0x4ec95b = null,
                                                    _0xe94ed0 = null;
                                                _0x474bb3 >= 0x7 && _0x474bb3 <= 0xc
                                                    ? ((_0x4ec95b = data_single[_0x46f4ef(0x695)]()),
                                                      (_0xe94ed0 = data_single[_0x46f4ef(0x695)]() + 0x1))
                                                    : ((_0x4ec95b = data_single[_0x46f4ef(0x695)]() - 0x1),
                                                      (_0xe94ed0 = data_single[_0x46f4ef(0x695)]())),
                                                    (dataInicio = _0x46f4ef(0x37d) + _0x4ec95b + "\x2000:00:00"),
                                                    (dataFim = _0x46f4ef(0x7a5) + _0xe94ed0 + "\x2023:00:00"),
                                                    (_0x482d12 = "Ciclo:\x20" + _0x4ec95b + "/" + _0xe94ed0);
                                            } else {
                                                if (_0x5ece53 == _0x46f4ef(0xad7)) {
                                                    var _0x474bb3 = moment()[_0x46f4ef(0x2e4)]("M"),
                                                        _0x4ec95b = null,
                                                        _0xe94ed0 = null;
                                                    _0x474bb3 >= 0x8 && _0x474bb3 <= 0xc
                                                        ? ((_0x4ec95b = data_single["year"]()),
                                                          (_0xe94ed0 = data_single[_0x46f4ef(0x695)]() + 0x1))
                                                        : ((_0x4ec95b = data_single["year"]() - 0x1),
                                                          (_0xe94ed0 = data_single[_0x46f4ef(0x695)]())),
                                                        (dataInicio = "21/08/" + _0x4ec95b + _0x46f4ef(0xbd4)),
                                                        (dataFim = _0x46f4ef(0x403) + _0xe94ed0 + _0x46f4ef(0x409)),
                                                        (_0x482d12 = _0x46f4ef(0x774) + _0x4ec95b + "/" + _0xe94ed0);
                                                } else {
                                                    if (_0x5ece53 == "81" || _0x5ece53 == "82" || _0x5ece53 == "22") {
                                                        var _0x474bb3 = moment()["format"]("M"),
                                                            _0x4ec95b = null,
                                                            _0xe94ed0 = null;
                                                        _0x474bb3 >= 0x7 && _0x474bb3 <= 0xc
                                                            ? ((_0x4ec95b = data_single[_0x46f4ef(0x695)]()),
                                                              (_0xe94ed0 = data_single["year"]() + 0x1))
                                                            : ((_0x4ec95b = data_single[_0x46f4ef(0x695)]() - 0x1),
                                                              (_0xe94ed0 = data_single[_0x46f4ef(0x695)]())),
                                                            (dataInicio =
                                                                _0x46f4ef(0x7ba) + _0x4ec95b + _0x46f4ef(0xbd4)),
                                                            (dataFim = _0x46f4ef(0x1bd) + _0xe94ed0 + _0x46f4ef(0x409)),
                                                            (_0x482d12 = "Ciclo:\x20" + _0x4ec95b + "/" + _0xe94ed0);
                                                    } else {
                                                        if (_0x312af9 == "monitoramento" || _0x312af9 == "horario")
                                                            hora_single == _0x46f4ef(0x90f)
                                                                ? (_0x482d12 += _0x46f4ef(0xb43) + hora_single)
                                                                : (_0x482d12 +=
                                                                      "\x20" +
                                                                      getDescricaoAgrupamento(
                                                                          _0x5ece53,
                                                                          _0x46f4ef(0x6c4)
                                                                      ) +
                                                                      "\x20" +
                                                                      hora_single);
                                                        else _0x312af9 == _0x46f4ef(0x22d) && (_0x482d12 += "");
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        $(_0x46f4ef(0x904))["html"](_0x46f4ef(0xbb3) + _0x482d12),
            $(_0x46f4ef(0xac6))["html"](_0x1b6e44),
            openLegenda();
    }
}
function getDataUnidadesHorasFrio(_0x2aaba5) {
    var _0x2d1cb4 = _0x1c5ef7,
        _0x1ac899 = moment()[_0x2d1cb4(0x695)](),
        _0x51cb2d = data_single["year"](),
        _0x11017f = moment(_0x51cb2d + "-04-01"),
        _0x5cf964 = moment(_0x51cb2d + _0x2d1cb4(0xbff)),
        _0x3f779a = moment(),
        _0x49de28 = _0x2d1cb4(0x5d5) + _0x2aaba5;
    return _0x49de28;
}
function getDataGeada() {
    var _0x521863 = _0x1c5ef7,
        _0x2f95eb = moment(),
        _0x2647b8 = _0x521863(0xabc) + data_single[_0x521863(0x2e4)](_0x521863(0x4bb));
    return _0x2647b8;
}
function getDataIndiceAlerta() {
    var _0xf71054 = _0x1c5ef7,
        _0x2da774 = moment()["year"](),
        _0xfd053c = "",
        _0x555156 = data_single[_0xf71054(0x695)](),
        _0x582a8f = "",
        _0x3ef1dd = "",
        _0xc0fc45 = "",
        _0x335c61 = data_single["month"](),
        _0x30c576 = "\x20";
    _0x2da774 == _0x555156 &&
        ((_0xfd053c = data_single[_0xf71054(0x695)]() - 0x1), (_0x582a8f = data_single[_0xf71054(0x695)]()));
    if (cd_var == _0xf71054(0x716) || cd_var == _0xf71054(0x3e0) || cd_var == _0xf71054(0x1e3)) {
        if (_0x2da774 != _0x555156) {
            if (_0x335c61 >= 0xa)
                (_0xfd053c = data_single[_0xf71054(0x695)]()), (_0x582a8f = data_single[_0xf71054(0x695)]() + 0x1);
            else
                _0x335c61 <= 0x3 &&
                    ((_0xfd053c = data_single[_0xf71054(0x695)]() - 0x1),
                    (_0x582a8f = data_single[_0xf71054(0x695)]()));
        } else (_0xfd053c = data_single[_0xf71054(0x695)]()), (_0x582a8f = data_single[_0xf71054(0x695)]() + 0x1);
        (_0x3ef1dd = moment(_0xfd053c + _0xf71054(0xad1))), (_0xc0fc45 = moment(_0x582a8f + _0xf71054(0x667)));
    }
    return (
        data_single >= _0x3ef1dd && data_single <= _0xc0fc45
            ? (_0x30c576 += data_single[_0xf71054(0x2e4)]("DD/MM/YYYY"))
            : _0x2da774 != _0x555156
              ? ((_0x582a8f = data_single["year"]()),
                cd_var == "1171"
                    ? (_0xc0fc45 = moment(_0x582a8f + _0xf71054(0x184)))
                    : (_0xc0fc45 = moment(_0x582a8f + _0xf71054(0x667))),
                (_0x30c576 += _0xc0fc45[_0xf71054(0x2e4)](_0xf71054(0x4bb))))
              : ((cd_var == _0xf71054(0x716) || cd_var == "1181") && (_0xc0fc45 = moment(_0xfd053c + _0xf71054(0x667))),
                (_0x30c576 += _0xc0fc45[_0xf71054(0x2e4)](_0xf71054(0x4bb)))),
        _0x30c576
    );
}
function getDescricaoAgrupamento(_0x66be35, _0x2f1dda) {
    var _0x46969d = _0x1c5ef7,
        _0x4e5a43 = "";
    if (_0x2f1dda == "Dia") {
        if (
            _0x66be35 == _0x46969d(0x9af) ||
            _0x66be35 == _0x46969d(0xb00) ||
            _0x66be35 == _0x46969d(0x1f1) ||
            _0x66be35 == _0x46969d(0x704) ||
            _0x66be35 == _0x46969d(0x912) ||
            _0x66be35 == "491" ||
            _0x66be35 == _0x46969d(0x7fe) ||
            _0x66be35 == _0x46969d(0xb1d)
        )
            _0x4e5a43 = _0x46969d(0x3be);
        else {
            if (_0x66be35 == _0x46969d(0x498) || _0x66be35 == _0x46969d(0x2a3) || _0x66be35 == _0x46969d(0x182))
                _0x4e5a43 = "\x20MÃ­nima\x20do\x20dia";
            else {
                if (
                    _0x66be35 == _0x46969d(0x886) ||
                    _0x66be35 == _0x46969d(0xb6d) ||
                    _0x66be35 == "263" ||
                    _0x66be35 == "313"
                )
                    _0x4e5a43 = _0x46969d(0xbd5);
                else
                    (_0x66be35 == _0x46969d(0x9a7) || _0x66be35 == "271" || _0x66be35 == _0x46969d(0x368)) &&
                        (_0x4e5a43 = _0x46969d(0x53b));
            }
        }
    } else {
        if (_0x2f1dda == "Hora") {
            if (
                _0x66be35 == _0x46969d(0x9af) ||
                _0x66be35 == _0x46969d(0xb00) ||
                _0x66be35 == _0x46969d(0x1f1) ||
                _0x66be35 == _0x46969d(0x704) ||
                _0x66be35 == _0x46969d(0x912) ||
                _0x66be35 == _0x46969d(0x934) ||
                _0x66be35 == _0x46969d(0x7fe)
            )
                _0x4e5a43 = _0x46969d(0x2d2);
            else {
                if (_0x66be35 == _0x46969d(0x498) || _0x66be35 == _0x46969d(0x2a3) || _0x66be35 == "311")
                    _0x4e5a43 = _0x46969d(0x4f7);
                else {
                    if (_0x66be35 == "203" || _0x66be35 == "261" || _0x66be35 == _0x46969d(0x685))
                        _0x4e5a43 = "\x20-\x20MÃ¡xima\x20";
                    else
                        (_0x66be35 == _0x46969d(0x9a7) ||
                            _0x66be35 == _0x46969d(0x41b) ||
                            _0x66be35 == _0x46969d(0x368)) &&
                            (_0x4e5a43 = "\x20-\x20Soma\x20");
                }
            }
        }
    }
    return _0x4e5a43;
}
$["get"](_0x1c5ef7(0x15b), { cd_cultura: 0x0 }, function (_0x18395b) {
    var _0x3ab97f = _0x1c5ef7;
    $(_0x3ab97f(0x594))[_0x3ab97f(0x6b4)]();
    var _0x78f1e9 = $[_0x3ab97f(0x563)](_0x18395b)[_0x3ab97f(0x2fe)](";;");
    for (var _0x12377e = 0x0; _0x12377e < _0x78f1e9[_0x3ab97f(0x6ee)]; _0x12377e++) {
        var _0x5eed55 = _0x78f1e9[_0x12377e][_0x3ab97f(0x2fe)]("::"),
            _0x1cb858 = _0x5eed55[0x0],
            _0x48a600 = eval(_0x5eed55[0x1]);
        window[_0x1cb858] = _0x48a600;
    }
});
function showLegendaLoading() {
    var _0x28e0b1 = _0x1c5ef7;
    $(_0x28e0b1(0x986))[_0x28e0b1(0x53e)](""), $(_0x28e0b1(0xac6))["html"](_0x28e0b1(0x5da));
}
function janelaArrastavel() {
    $(function () {
        var _0x3eb0bb = _0x1c86;
        ($["globalVars"] = { originalTop: 0x92 }),
            $(_0x3eb0bb(0x387))[_0x3eb0bb(0x1b9)]({
                handle: "div.nameidClimo",
                drag: function (_0x2ed5b9, _0x7f7f6d) {
                    var _0x3bcffd = _0x3eb0bb,
                        _0x1066cf = _0x7f7f6d[_0x3bcffd(0x5c8)][_0x3bcffd(0x56b)];
                    _0x7f7f6d[_0x3bcffd(0x5c8)][_0x3bcffd(0x56b)] < 0x0 && (_0x1066cf = 0x0),
                        (_0x7f7f6d[_0x3bcffd(0x5c8)][_0x3bcffd(0x56b)] = _0x1066cf);
                },
            });
    });
}
$(_0x1c5ef7(0x897))[_0x1c5ef7(0x6b4)](function () {
    var _0x431f55 = _0x1c5ef7,
        _0x3a0021 = $(this)[_0x431f55(0x93b)]("value"),
        _0xa120a6 = $(_0x431f55(0x3d2))["text"]();
    closeLegenda(),
        toggleProdutoSelected($(this)),
        (_produto_selected = $(this)[_0x431f55(0x312)](_0x431f55(0x5c0))),
        hideGrafico();
    if (_0x3a0021 == _0x431f55(0x8c6)) getDadHistorico(_0xa120a6);
    else {
        if (_0x3a0021 == _0x431f55(0x969)) pho(code_estacao, nmeta);
        else {
            if (_0x3a0021 == _0x431f55(0xa88)) Metprevi(nmMunic);
            else {
                if (_0x3a0021 == "fases_lua") initGraficoLua();
                else _0x3a0021 == _0x431f55(0x466) ? getProduto(0x0, _0x3a0021) : getProduto(_0xa120a6, _0x3a0021);
            }
        }
    }
    janelaArrastavel(),
        gtag("event", "Produto\x20Clicado:\x20" + _0x3a0021 + "\x20-\x20" + nmvari_, {
            produto:
                _0x3a0021 + _0x431f55(0xb43) + nmvari_ + "\x20-\x20" + data_single[_0x431f55(0x2e4)](_0x431f55(0xa10)),
            value: data_single["format"](_0x431f55(0xa10)),
        }),
        gtag("event", _0x431f55(0xab5), {
            produto: _0x3a0021 + "\x20-\x20" + nmvari_ + "\x20-\x20" + data_single["format"](_0x431f55(0xa10)),
            value: data_single[_0x431f55(0x2e4)]("DD-MM-YYYY"),
        });
}),
    $("#patrocinadores")["click"](function () {
        getParceiros(), janelaArrastavel();
    });
function isIntoDt(_0x3e0b8d, _0x4b4269, _0x22f5fb) {
    var _0x1521c6 = _0x1c5ef7,
        _0x5b1ec1 = _0x3e0b8d["split"]("-"),
        _0x81d270 = _0x4b4269[_0x1521c6(0x2fe)]("-"),
        _0x438e24 = _0x22f5fb[_0x1521c6(0x2fe)]("-"),
        _0x26f3c7 = new Date(
            parseInt(_0x5b1ec1[0x2]),
            parseInt(_0x5b1ec1[0x1]) - 0x1,
            parseInt(_0x5b1ec1[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x341781 = new Date(
            parseInt(_0x5b1ec1[0x2]),
            parseInt(_0x81d270[0x1]) - 0x1,
            parseInt(_0x81d270[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x1c8091 = new Date(
            parseInt(_0x5b1ec1[0x2]),
            parseInt(_0x438e24[0x1]) - 0x1,
            parseInt(_0x438e24[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x20ea70 = _0x26f3c7[_0x1521c6(0x452)](),
        _0x36be2e = _0x341781[_0x1521c6(0x452)](),
        _0x152339 = _0x1c8091[_0x1521c6(0x452)](),
        _0x386f00 = 0x0;
    return _0x20ea70 >= _0x36be2e && _0x20ea70 <= _0x152339 && (_0x386f00 = 0x1), _0x386f00;
}
function isIntoDt2(_0x39f6cf, _0x59d5ff, _0x2398b8) {
    var _0x4dc678 = _0x1c5ef7,
        _0xdd873e = _0x39f6cf[_0x4dc678(0x2fe)]("-"),
        _0x1ec4ed = _0x59d5ff[_0x4dc678(0x2fe)]("-"),
        _0x4b05f3 = _0x2398b8[_0x4dc678(0x2fe)]("-"),
        _0x34ef26 = new Date(
            parseInt(_0xdd873e[0x2]),
            parseInt(_0xdd873e[0x1]) - 0x1,
            parseInt(_0xdd873e[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x4ffc7c = new Date(
            parseInt(_0xdd873e[0x2]),
            parseInt(_0x1ec4ed[0x1]) - 0x1,
            parseInt(_0x1ec4ed[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x460657 = new Date(
            parseInt(_0xdd873e[0x2]),
            parseInt(_0x4b05f3[0x1]) - 0x1,
            parseInt(_0x4b05f3[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0xcda9bc = _0x34ef26["getDAY_YEAR"](parseInt(_0xdd873e[0x2])),
        _0x12a9bb = _0x4ffc7c["getDAY_YEAR"](parseInt(_0xdd873e[0x2])),
        _0x33975f = _0x460657[_0x4dc678(0x72c)](parseInt(_0xdd873e[0x2])),
        _0x688689 = 0x0;
    return (_0xcda9bc >= _0x12a9bb || _0xcda9bc <= _0x33975f) && (_0x688689 = 0x1), _0x688689;
}
function isIntoDt3(_0x2aabd6, _0x4c475b) {
    var _0x1bd8a2 = _0x1c5ef7,
        _0x4f4469 = _0x2aabd6[_0x1bd8a2(0x2fe)]("-"),
        _0x279ba0 = _0x4c475b[_0x1bd8a2(0x2fe)]("-"),
        _0x413c05 = new Date(
            parseInt(_0x4f4469[0x2]),
            parseInt(_0x4f4469[0x1]) - 0x1,
            parseInt(_0x4f4469[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x53e8be = new Date(
            parseInt(_0x4f4469[0x2]),
            parseInt(_0x279ba0[0x1]) - 0x1,
            parseInt(_0x279ba0[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x5da85e = _0x413c05[_0x1bd8a2(0x72c)](parseInt(_0x4f4469[0x2])),
        _0x50aa1c = _0x53e8be[_0x1bd8a2(0x72c)](parseInt(_0x4f4469[0x2])),
        _0x2bc8cf = 0x0;
    return _0x5da85e >= _0x50aa1c && (_0x2bc8cf = 0x1), _0x2bc8cf;
}
Date["prototype"][_0x1c5ef7(0x72c)] = function (_0x58a895) {
    var _0x33fa00 = _0x1c5ef7,
        _0x41c916 = new Date(_0x58a895, 0x0, 0x1);
    return Math[_0x33fa00(0x1e7)]((this - _0x41c916) / 0x5265c00);
};
var sizeX = parseInt(0.7 * w),
    sizeY = parseInt(0.8 * h);
w > 0x514 && ((sizeX = parseInt(0x320)), (sizeX = sizeX + 0xb4));
var le_ = _0x1c5ef7(0xae4),
    to_ = "150px";
function _0x1c86(_0x4cca73, _0x9e99b3) {
    var _0x1a692e = _0x1a69();
    return (
        (_0x1c86 = function (_0x1c861c, _0x2e1ac1) {
            _0x1c861c = _0x1c861c - 0x15b;
            var _0x4155c4 = _0x1a692e[_0x1c861c];
            return _0x4155c4;
        }),
        _0x1c86(_0x4cca73, _0x9e99b3)
    );
}
function getProduto(_0x169025, _0x308231) {
    var _0x12e7fe = _0x1c5ef7;
    try {
        document[_0x12e7fe(0xaaa)](_0x12e7fe(0xad4))["style"][_0x12e7fe(0x9a1)] = "none";
    } catch (_0x153b4c) {}
    try {
        document["getElementById"](_0x12e7fe(0xbcc))[_0x12e7fe(0x763)][_0x12e7fe(0x9a1)] = _0x12e7fe(0x740);
    } catch (_0x1b0109) {}
    if (_0x308231 == "dados_alerta_doenca" || _0x308231 == _0x12e7fe(0x3ea)) {
        if (tip_["toLowerCase"]() != "alerta_doenca") return alert(_0x12e7fe(0x341)), toggleProdutoSelected(null), ![];
    }
    if (_0x308231 == _0x12e7fe(0x867)) {
        if (
            cd_varia != 0x475 &&
            cd_varia != 0x47f &&
            cd_varia != 0x480 &&
            cd_varia != 0x481 &&
            cd_varia != 0x482 &&
            cd_varia != 0x489 &&
            cd_varia != 0x49d
        ) {
            var _0x1e0bd9 = validDate(data_value, "-", 0x5a);
            if (_0x1e0bd9 == 0x0) return alert(_0x12e7fe(0x4b2)), toggleProdutoSelected(null), ![];
        }
    }
    if (_0x308231 == "monitoramento-uredosporos") {
        divMeteo("idClimo", _0x308231), (document[_0x12e7fe(0xaaa)](_0x12e7fe(0x7a7))["innerHTML"] = "");
        var _0x250a9d = document[_0x12e7fe(0x4ac)]("DIV");
        (_0x250a9d[_0x12e7fe(0xb99)] = _0x12e7fe(0x2f7)),
            document[_0x12e7fe(0xaaa)](_0x12e7fe(0x7a7))[_0x12e7fe(0x5f4)](_0x250a9d),
            (_0x3e122c = "monitoramento-uredosporos.jsp");
    } else {
        divMeteo(_0x12e7fe(0x9d1), _0x308231),
            (nameDIV = _0x308231),
            (document["getElementById"](_0x12e7fe(0x7a7))[_0x12e7fe(0xb99)] = "");
        var _0x596a83 = document[_0x12e7fe(0x4ac)]("DIV");
        _0x596a83[_0x12e7fe(0xa3a)]("id", "_NMDIV");
        if (_0x308231 == _0x12e7fe(0x5af) || _0x308231 == _0x12e7fe(0x867))
            var _0x2b8eaf = _0x12e7fe(0x5e6) + nmestaclick + "\x20:\x20" + _0x169025;
        else {
            if ((cd_varia = "92"))
                var _0x2b8eaf =
                    _0x12e7fe(0x5e6) + nmMunic + _0x12e7fe(0xbb4) + data_single[_0x12e7fe(0x2e4)](_0x12e7fe(0xaf9));
            else
                var _0x2b8eaf =
                    _0x12e7fe(0x5e6) +
                    nmestaclick +
                    "\x20:\x20" +
                    _0x169025 +
                    _0x12e7fe(0xbb4) +
                    data_single[_0x12e7fe(0x2e4)](_0x12e7fe(0xaf9));
        }
        _0x308231 == _0x12e7fe(0xab7) ? (_0x2b8eaf = "") : (_0x596a83[_0x12e7fe(0x913)] += "\x20nmdiv");
        (_0x596a83[_0x12e7fe(0xb99)] = _0x2b8eaf),
            document["getElementById"](_0x12e7fe(0x9d1))[_0x12e7fe(0x5f4)](_0x596a83),
            (titidDiv = _0x2b8eaf);
        var _0x250a9d = document[_0x12e7fe(0x4ac)](_0x12e7fe(0xa35));
        (_0x250a9d[_0x12e7fe(0xb99)] = _0x12e7fe(0x2f7)),
            document[_0x12e7fe(0xaaa)](_0x12e7fe(0x7a7))[_0x12e7fe(0x5f4)](_0x250a9d);
        if (_0x308231 == _0x12e7fe(0x2c3) || _0x308231 == _0x12e7fe(0x8e0)) cd_varia = 0x41b;
        else {
            if (_0x308231 == _0x12e7fe(0x1cf)) cd_varia = 0x41c;
            else
                _0x308231 == _0x12e7fe(0x2f3)
                    ? (cd_varia = 0x41d)
                    : _0x308231 == _0x12e7fe(0x8ea) || _0x308231 == _0x12e7fe(0xb33)
                      ? (cd_varia = 0x3fe)
                      : (cd_varia = cd_var);
        }
        var _0x3e122c = "";
        (tipo_ = _0x308231["toLowerCase"]()),
            (_0x3e122c =
                "busca-outros-produtos.jsp?" +
                encod(
                    0x1,
                    _0x169025,
                    cultu_,
                    cd_varia,
                    0x0,
                    _0x308231[_0x12e7fe(0x8bd)](),
                    data_single[_0x12e7fe(0x2e4)]("DD-MM-YYYY"),
                    $(_0x12e7fe(0x2dc))[_0x12e7fe(0x93b)]("value")
                )),
            _0x308231 == "meteograma" &&
                (_0x3e122c = _0x12e7fe(0x793) + _0x169025 + _0x12e7fe(0x434) + new Date()[_0x12e7fe(0x452)]());
    }
    $[_0x12e7fe(0x671)](_0x3e122c, function (_0x3ebc90) {
        var _0x556a57 = _0x12e7fe,
            _0x347ae7 = _0x3ebc90[_0x556a57(0x579)](new RegExp("\x5cn", "g"), "");
        if (_0x3ebc90[_0x556a57(0x563)]() != "") {
            if (_0x347ae7 != _0x556a57(0x212)) {
                if (_0x308231 == _0x556a57(0x43e)) {
                    document[_0x556a57(0xaaa)](_0x556a57(0x7a7))[_0x556a57(0x638)](_0x250a9d),
                        (_0x250a9d = document["createElement"](_0x556a57(0xa35))),
                        (_0x250a9d[_0x556a57(0x913)] += _0x556a57(0xa04));
                    var _0x43fad2 = 0x20 + 0x28 + 0x2;
                    (_0x250a9d[_0x556a57(0x763)][_0x556a57(0x8ca)] = _0x556a57(0x91f)),
                        (_0x250a9d[_0x556a57(0xb99)] = _0x3ebc90),
                        document[_0x556a57(0xaaa)](_0x556a57(0x9d1))[_0x556a57(0x5f4)](_0x250a9d);
                } else {
                    document["getElementById"](_0x556a57(0x7a7))[_0x556a57(0x638)](_0x250a9d),
                        (_0x250a9d = document[_0x556a57(0x4ac)](_0x556a57(0xa35))),
                        (_0x250a9d["className"] += "\x20includeData");
                    if (
                        _0x308231 == _0x556a57(0x5af) ||
                        _0x308231 == _0x556a57(0x4ad) ||
                        _0x308231 == "dados_doenca" ||
                        _0x308231 == "resumos_diarios" ||
                        _0x308231 == _0x556a57(0x2c3) ||
                        _0x308231 == _0x556a57(0x1cf) ||
                        _0x308231 == _0x556a57(0x2f3) ||
                        _0x308231 == _0x556a57(0x8e0) ||
                        _0x308231 == _0x556a57(0xb33) ||
                        _0x308231 == _0x556a57(0x8ea)
                    ) {
                        var _0x43fad2 = 0x20 + 0x28 + 0x2;
                        _0x250a9d[_0x556a57(0x763)][_0x556a57(0x8ca)] = _0x556a57(0x647) + (sizeY - _0x43fad2) + "px;";
                    }
                    if (_0x308231 == _0x556a57(0xab7)) {
                        var _0x43fad2 = 0x20 + 0x2;
                        (_0x250a9d[_0x556a57(0x763)][_0x556a57(0x8ca)] =
                            _0x556a57(0x647) + (sizeY - _0x43fad2) + _0x556a57(0x3fb)),
                            (_0x3ebc90 = _0x556a57(0x531) + _0x3ebc90);
                    }
                    (_0x250a9d["innerHTML"] = _0x3ebc90),
                        document[_0x556a57(0xaaa)](_0x556a57(0x9d1))[_0x556a57(0x5f4)](_0x250a9d);
                    _0x308231 == _0x556a57(0x867) &&
                        (document[_0x556a57(0xaaa)](_0x556a57(0x635))[_0x556a57(0x763)][_0x556a57(0x3da)] =
                            parseInt(sizeX + 0x4b) + "px");
                    try {
                        document[_0x556a57(0xaaa)]("tabelaprod")[_0x556a57(0x763)][_0x556a57(0x3da)] =
                            parseInt(sizeX - 0x1e) + "px";
                    } catch (_0x14f765) {}
                    try {
                        document[_0x556a57(0xaaa)]("tabelaprod2")[_0x556a57(0x763)][_0x556a57(0x3da)] =
                            parseInt(sizeX - 0x1e) + "px";
                    } catch (_0x48f85d) {}
                }
            } else
                document[_0x556a57(0xaaa)]("lidClimo")[_0x556a57(0xb99)] =
                    "<br><div\x20class=\x22semDadosProduto\x22>Tente\x20novamente</div>";
        } else
            document[_0x556a57(0xaaa)](_0x556a57(0x7a7))[_0x556a57(0x638)](_0x250a9d),
                (_0x250a9d = document["createElement"](_0x556a57(0xa35))),
                (_0x250a9d["innerHTML"] = _0x556a57(0x82c)),
                document["getElementById"]("idClimo")[_0x556a57(0x5f4)](_0x250a9d);
    });
}
function printdiv(_0x31cbc9) {
    var _0x204b65 = _0x1c5ef7,
        _0x1e6977 = _0x204b65(0xa5e),
        _0x32a25f = "</body>",
        _0x435294 = document[_0x204b65(0x6f4)][_0x204b65(0xbaa)](_0x31cbc9)[_0x204b65(0xb99)],
        _0x3557ab = document[_0x204b65(0xa0a)][_0x204b65(0xb99)];
    return (
        (document[_0x204b65(0xa0a)]["innerHTML"] = _0x1e6977 + _0x435294 + _0x32a25f),
        window[_0x204b65(0x3a9)](),
        (document[_0x204b65(0xa0a)][_0x204b65(0xb99)] = _0x3557ab),
        ![]
    );
}
$(_0x1c5ef7(0x317))[_0x1c5ef7(0x32c)](function () {
    var _0x2d26e8 = _0x1c5ef7;
    $(this)[_0x2d26e8(0x67b)]("id") == "historico-dados-horarios"
        ? $(_0x2d26e8(0x8c0))[_0x2d26e8(0x375)]()
        : $("#tipoagrupamento")[_0x2d26e8(0x33d)]();
});
function getDadHistorico(_0x8a9a81) {
    var _0x10a6ad = _0x1c5ef7;
    try {
        document["body"][_0x10a6ad(0x638)](document[_0x10a6ad(0xaaa)]("idClimo"));
    } catch (_0x2da8e7) {}
    try {
        document[_0x10a6ad(0xaaa)](_0x10a6ad(0xbcc))["style"][_0x10a6ad(0x9a1)] = _0x10a6ad(0x740);
    } catch (_0xa6be4f) {}
    nhoras = $("#nhoras")[_0x10a6ad(0x93b)](_0x10a6ad(0x415));
    var _0xfdeaf9 = parseInt(nhoras / 0x18);
    setDataHist(_0xfdeaf9);
    var _0x3ebfd1 = ("" + cd_var)[_0x10a6ad(0x1e4)](0x0, 0x2),
        _0x46f017 = ("" + cd_var)[_0x10a6ad(0x1e4)](0x2, 0x3),
        _0x5b5c17 = 0x20 + 0x8c + 0x2;
    (document[_0x10a6ad(0xaaa)](_0x10a6ad(0xa93))[_0x10a6ad(0xb99)] = ""),
        (document[_0x10a6ad(0xaaa)](_0x10a6ad(0x8b0))[_0x10a6ad(0x8af)] = ""),
        (document[_0x10a6ad(0xaaa)](_0x10a6ad(0xad4))[_0x10a6ad(0x763)][_0x10a6ad(0x8ca)] =
            _0x10a6ad(0x4e2) + sizeX + "px;\x20height:" + sizeY + _0x10a6ad(0x3fb)),
        (document[_0x10a6ad(0xaaa)]("histo")[_0x10a6ad(0x763)][_0x10a6ad(0x8ca)] =
            _0x10a6ad(0x647) + (sizeY - _0x5b5c17) + _0x10a6ad(0x3fb)),
        (document[_0x10a6ad(0xaaa)]("graH")[_0x10a6ad(0x763)][_0x10a6ad(0x8ca)] =
            _0x10a6ad(0x4e2) + (sizeX - 0x2) + _0x10a6ad(0xa4e)),
        (document[_0x10a6ad(0xaaa)](_0x10a6ad(0x220))["style"][_0x10a6ad(0x8ca)] =
            _0x10a6ad(0x4e2) + (parseInt(sizeX) - 0x2) + _0x10a6ad(0x3fb)),
        (document[_0x10a6ad(0xaaa)](_0x10a6ad(0x8c3))[_0x10a6ad(0x415)] = _0x8a9a81),
        (tipo_ = _0x10a6ad(0x8c6)),
        (cd_varia = cd_var);
    var _0x240c5d = "";
    (_0x240c5d =
        _0x10a6ad(0x3c5) +
        encod(0x1, _0x8a9a81, cultu_, cd_varia, 0x0, tipo_, data_single[_0x10a6ad(0x2e4)](_0x10a6ad(0xa10)), nhoras)),
        $["post"](_0x240c5d, function (_0x2e9685) {
            var _0x2dc8dc = _0x10a6ad;
            (document["getElementById"](_0x2dc8dc(0xa93))[_0x2dc8dc(0xb99)] = _0x2e9685),
                (document[_0x2dc8dc(0x599)](_0x2dc8dc(0x8e4))[0x0][_0x2dc8dc(0x415)] = "" + cd_varia + ""),
                setTimeout(submHis(), 0xc8);
        });
}
function setDataHist(_0x31bc2d) {
    var _0xfa35c6 = _0x1c5ef7,
        _0x351ac7 = data_value[_0xfa35c6(0x2fe)]("-"),
        _0x21d4b3 = new Date(
            parseInt(_0x351ac7[0x2]),
            parseInt(_0x351ac7[0x1]) - 0x1,
            parseInt(_0x351ac7[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        ),
        _0x374b16 = new Date(
            _0x21d4b3[_0xfa35c6(0x4ce)](),
            _0x21d4b3["getMonth"](),
            _0x21d4b3[_0xfa35c6(0x2ea)]() - _0x31bc2d,
            0x0,
            0x0,
            0x0,
            0x0
        );
}
function submHis() {
    var _0x4a74c7 = _0x1c5ef7,
        _0x5ab0dc = data_inicio2["split"]("/"),
        _0x40d11 = data_fim2[_0x4a74c7(0x2fe)]("/");
    (document[_0x4a74c7(0xaaa)](_0x4a74c7(0x397))[_0x4a74c7(0x415)] = parseInt(_0x5ab0dc[0x0])),
        (document["getElementById"](_0x4a74c7(0x582))["value"] = parseInt(_0x5ab0dc[0x1])),
        (document[_0x4a74c7(0xaaa)](_0x4a74c7(0x864))[_0x4a74c7(0x415)] = parseInt(_0x5ab0dc[0x2])),
        (document["getElementById"](_0x4a74c7(0xa86))[_0x4a74c7(0x415)] = parseInt(_0x40d11[0x0])),
        (document[_0x4a74c7(0xaaa)](_0x4a74c7(0x657))[_0x4a74c7(0x415)] = parseInt(_0x40d11[0x1])),
        (document["getElementById"](_0x4a74c7(0x86f))[_0x4a74c7(0x415)] = parseInt(_0x40d11[0x2]));
    if (document["getElementsByName"]("agrupamento")[0x1][_0x4a74c7(0x7fd)]) {
        if (document["getElementsByName"](_0x4a74c7(0x5e1))[0x0][_0x4a74c7(0x415)] == -0x1)
            return (
                alert("ObservaÃ§Ã£o:\x20Selecione\x20uma\x20opÃ§Ã£o\x20de\x20agrupamento\x20para\x20dados\x20diÃ¡rios"),
                ![]
            );
    } else document[_0x4a74c7(0x599)](_0x4a74c7(0x5e1))[0x0][_0x4a74c7(0x415)] = -0x1;
    if (document[_0x4a74c7(0x599)](_0x4a74c7(0x24f))[0x0][_0x4a74c7(0x7fd)]) {
        var _0x851845 = new Date(),
            _0x193788 = validDate2(
                document["getElementById"](_0x4a74c7(0x397))[_0x4a74c7(0x415)] +
                    "-" +
                    document[_0x4a74c7(0xaaa)]("Mes1")[_0x4a74c7(0x415)] +
                    "-" +
                    document[_0x4a74c7(0xaaa)](_0x4a74c7(0x864))[_0x4a74c7(0x415)],
                "-",
                _0x851845[_0x4a74c7(0x2ea)]() +
                    "-" +
                    (_0x851845["getMonth"]() + 0x1) +
                    "-" +
                    _0x851845["getFullYear"](),
                0x5a
            );
        if (_0x193788 == 0x0) return alert(_0x4a74c7(0x662)), ![];
    }
    if (document[_0x4a74c7(0x599)](_0x4a74c7(0x24f))[0x1]["checked"]) {
        var _0x851845 = new Date(),
            _0x193788 = validDate2(
                document[_0x4a74c7(0xaaa)]("Dia1")[_0x4a74c7(0x415)] +
                    "-" +
                    document["getElementById"]("Mes1")[_0x4a74c7(0x415)] +
                    "-" +
                    document[_0x4a74c7(0xaaa)](_0x4a74c7(0x864))[_0x4a74c7(0x415)],
                "-",
                _0x851845[_0x4a74c7(0x2ea)]() +
                    "-" +
                    (_0x851845[_0x4a74c7(0xb42)]() + 0x1) +
                    "-" +
                    _0x851845[_0x4a74c7(0x4ce)](),
                0x5a
            );
        if (_0x193788 == 0x0)
            return (
                alert(
                    "ObservaÃ§Ã£o:\x20O\x20perÃ­odo\x20para\x20o\x20acesso\x20aos\x20dados\x20diÃ¡rios\x20Ã©\x20dos\x20Ãºltimos\x2090\x20dias"
                ),
                ![]
            );
    }
    return document[_0x4a74c7(0xaec)][_0x4a74c7(0x939)](), !![];
}
function divMeteo(_0xd89593, _0x1a3b03) {
    var _0x4e18e4 = _0x1c5ef7;
    try {
        document[_0x4e18e4(0xa0a)]["removeChild"](document[_0x4e18e4(0xaaa)](_0xd89593));
    } catch (_0x5c054c) {}
    if (_0x1a3b03 == _0x4e18e4(0x43e)) {
        (sizeX = _0x4e18e4(0x786)), (sizeY = _0x4e18e4(0x46e));
        var _0x161da6 = document["createElement"](_0x4e18e4(0xa35));
        _0x161da6["setAttribute"]("id", _0xd89593),
            (_0x161da6[_0x4e18e4(0x913)] += _0x4e18e4(0x688) + _0x1a3b03),
            (_0x161da6[_0x4e18e4(0x763)][_0x4e18e4(0x8ca)] =
                _0x4e18e4(0x4e2) + sizeX + "px;\x20height:" + sizeY + _0x4e18e4(0x3fb)),
            _0x161da6[_0x4e18e4(0x5f4)](winDiv(_0x4e18e4(0x220), _0xd89593, _0x1a3b03)),
            document[_0x4e18e4(0xa0a)][_0x4e18e4(0x5f4)](_0x161da6);
        var _0x33e6e4 = document[_0x4e18e4(0x4ac)](_0x4e18e4(0xa35));
        _0x33e6e4[_0x4e18e4(0xa3a)]("id", "l" + _0xd89593),
            (_0x33e6e4[_0x4e18e4(0x913)] += _0x4e18e4(0x191)),
            InsertContent(_0x33e6e4, _0x4e18e4(0x86b)),
            document["getElementById"](_0xd89593)[_0x4e18e4(0x5f4)](_0x33e6e4);
    } else {
        var _0x161da6 = document[_0x4e18e4(0x4ac)](_0x4e18e4(0xa35));
        _0x161da6[_0x4e18e4(0xa3a)]("id", _0xd89593),
            (_0x161da6[_0x4e18e4(0x913)] += _0x4e18e4(0x688) + _0x1a3b03),
            (_0x161da6[_0x4e18e4(0x763)]["cssText"] =
                _0x4e18e4(0x4e2) + sizeX + "px;\x20height:" + sizeY + _0x4e18e4(0x3fb)),
            _0x161da6["appendChild"](winDiv(_0x4e18e4(0x220), _0xd89593, _0x1a3b03)),
            document["body"]["appendChild"](_0x161da6);
        var _0x33e6e4 = document[_0x4e18e4(0x4ac)](_0x4e18e4(0xa35));
        _0x33e6e4["setAttribute"]("id", "l" + _0xd89593),
            (_0x33e6e4["className"] += _0x4e18e4(0x191)),
            InsertContent(_0x33e6e4, _0x4e18e4(0x86b)),
            document[_0x4e18e4(0xaaa)](_0xd89593)[_0x4e18e4(0x5f4)](_0x33e6e4);
    }
}
function Metprevi(_0x158084) {
    var _0x50e574 = _0x1c5ef7;
    try {
        document[_0x50e574(0xa0a)][_0x50e574(0x638)](document[_0x50e574(0xaaa)]("idClimo"));
    } catch (_0x4c5386) {}
    (sizeX = 0x3b6), (sizeY = 0x32a);
    var _0x168726 = document[_0x50e574(0x4ac)]("div");
    _0x168726[_0x50e574(0xa3a)]("id", _0x50e574(0x9d1)),
        (_0x168726[_0x50e574(0x913)] += "\x20idClimo\x20overlayPosition"),
        (_0x168726[_0x50e574(0x763)][_0x50e574(0x8ca)] = _0x50e574(0x4e2) + sizeX + _0x50e574(0x8a4) + sizeY + "px;");
    le_ == -0x1 && (to_ = -0x1) && ((to_ = _0x50e574(0x497)), (le_ = _0x50e574(0xae4)));
    var _0x266dfd = null,
        _0x109e1d = null;
    switch (_0x158084) {
        case _0x50e574(0x1ce):
            (_0x266dfd = _0x50e574(0x944)), (_0x109e1d = _0x50e574(0x203));
            break;
        case _0x50e574(0x43d):
            (_0x266dfd = "6323044"), (_0x109e1d = _0x50e574(0x87b));
            break;
        case _0x50e574(0x336):
            (_0x266dfd = _0x50e574(0x95d)), (_0x109e1d = _0x50e574(0x36b));
            break;
        case _0x50e574(0xaab):
            (_0x266dfd = _0x50e574(0x180)), (_0x109e1d = _0x50e574(0x7a4));
            break;
        case _0x50e574(0x3c9):
            (_0x266dfd = _0x50e574(0x941)), (_0x109e1d = _0x50e574(0x46b));
            break;
        case "Abelardo\x20Luz":
            (_0x266dfd = _0x50e574(0x616)), (_0x109e1d = _0x50e574(0x38e));
            break;
        case _0x50e574(0x849):
            (_0x266dfd = _0x50e574(0x990)), (_0x109e1d = _0x50e574(0x328));
            break;
        case "AgronÃ´mica":
            (_0x266dfd = _0x50e574(0x5ae)), (_0x109e1d = _0x50e574(0x7ed));
            break;
        case _0x50e574(0x818):
            (_0x266dfd = "6323047"), (_0x109e1d = "4200705");
            break;
        case _0x50e574(0xbc5):
            (_0x266dfd = _0x50e574(0x609)), (_0x109e1d = "4200754");
            break;
        case "Anchieta":
            (_0x266dfd = _0x50e574(0xc16)), (_0x109e1d = _0x50e574(0x628));
            break;
        case _0x50e574(0xb9e):
            (_0x266dfd = _0x50e574(0x815)), (_0x109e1d = _0x50e574(0x6fd));
            break;
        case "Anita\x20Garibaldi":
            (_0x266dfd = _0x50e574(0x4b1)), (_0x109e1d = _0x50e574(0x315));
            break;
        case _0x50e574(0x60b):
            (_0x266dfd = _0x50e574(0x891)), (_0x109e1d = _0x50e574(0x9ba));
            break;
        case _0x50e574(0x2e6):
            (_0x266dfd = _0x50e574(0x617)), (_0x109e1d = _0x50e574(0x9a2));
            break;
        case _0x50e574(0x354):
            (_0x266dfd = _0x50e574(0x1e1)), (_0x109e1d = _0x50e574(0x40a));
            break;
        case "ArabutÃ£":
            (_0x266dfd = "6323055"), (_0x109e1d = "4201273");
            break;
        case "Araquari":
            (_0x266dfd = _0x50e574(0x310)), (_0x109e1d = _0x50e574(0xb3d));
            break;
        case _0x50e574(0x3e2):
            (_0x266dfd = _0x50e574(0x371)), (_0x109e1d = _0x50e574(0x95c));
            break;
        case "ArmazÃ©m":
            (_0x266dfd = _0x50e574(0x366)), (_0x109e1d = _0x50e574(0x1ea));
            break;
        case "Arroio\x20Trinta":
            (_0x266dfd = "6323059"), (_0x109e1d = _0x50e574(0xb5e));
            break;
        case "Arvoredo":
            (_0x266dfd = _0x50e574(0x727)), (_0x109e1d = _0x50e574(0x1a7));
            break;
        case _0x50e574(0x7f3):
            (_0x266dfd = _0x50e574(0x50c)), (_0x109e1d = "4201703");
            break;
        case "Atalanta":
            (_0x266dfd = _0x50e574(0x7a0)), (_0x109e1d = _0x50e574(0x385));
            break;
        case "Aurora":
            (_0x266dfd = "6324261"), (_0x109e1d = _0x50e574(0x71f));
            break;
        case _0x50e574(0x238):
            (_0x266dfd = "6323063"), (_0x109e1d = _0x50e574(0x5dd));
            break;
        case "BalneÃ¡rio\x20Barra\x20do\x20Sul":
            (_0x266dfd = _0x50e574(0x70e)), (_0x109e1d = _0x50e574(0x20f));
            break;
        case _0x50e574(0x926):
            (_0x266dfd = _0x50e574(0x1fb)), (_0x109e1d = "4202008");
            break;
        case _0x50e574(0xa9e):
            (_0x266dfd = "6323066"), (_0x109e1d = _0x50e574(0x86c));
            break;
        case _0x50e574(0xa56):
            (_0x266dfd = _0x50e574(0xb75)), (_0x109e1d = _0x50e574(0x6e1));
            break;
        case _0x50e574(0x7b4):
            (_0x266dfd = _0x50e574(0x17a)), (_0x109e1d = "4220000");
            break;
        case _0x50e574(0xc0e):
            (_0x266dfd = _0x50e574(0x9b4)), (_0x109e1d = _0x50e574(0x2d0));
            break;
        case _0x50e574(0x3a3):
            (_0x266dfd = _0x50e574(0x485)), (_0x109e1d = _0x50e574(0xbfd));
            break;
        case _0x50e574(0xb84):
            (_0x266dfd = "6323069"), (_0x109e1d = "4202107");
            break;
        case _0x50e574(0x652):
            (_0x266dfd = "6323070"), (_0x109e1d = _0x50e574(0x5d3));
            break;
        case _0x50e574(0x7e1):
            (_0x266dfd = _0x50e574(0xacf)), (_0x109e1d = _0x50e574(0x5c3));
            break;
        case _0x50e574(0xb9a):
            (_0x266dfd = "6323072"), (_0x109e1d = _0x50e574(0x6ff));
            break;
        case _0x50e574(0xb3e):
            (_0x266dfd = "6323073"), (_0x109e1d = "4202305");
            break;
        case _0x50e574(0x782):
            (_0x266dfd = "6323074"), (_0x109e1d = "4202404");
            break;
        case "Bocaina\x20do\x20Sul":
            (_0x266dfd = "6323075"), (_0x109e1d = _0x50e574(0x528));
            break;
        case _0x50e574(0x451):
            (_0x266dfd = _0x50e574(0x6f5)), (_0x109e1d = "4202503");
            break;
        case _0x50e574(0x7b3):
            (_0x266dfd = _0x50e574(0x9cd)), (_0x109e1d = _0x50e574(0x4a5));
            break;
        case "Bom\x20Jesus\x20do\x20Oeste":
            (_0x266dfd = "6323079"), (_0x109e1d = _0x50e574(0x249));
            break;
        case _0x50e574(0x9a3):
            (_0x266dfd = _0x50e574(0xb09)), (_0x109e1d = _0x50e574(0x585));
            break;
        case "Bombinhas":
            (_0x266dfd = _0x50e574(0x352)), (_0x109e1d = _0x50e574(0x47c));
            break;
        case _0x50e574(0x98b):
            (_0x266dfd = _0x50e574(0x269)), (_0x109e1d = _0x50e574(0x446));
            break;
        case _0x50e574(0x732):
            (_0x266dfd = _0x50e574(0xb11)), (_0x109e1d = _0x50e574(0xb7e));
            break;
        case "BraÃ§o\x20do\x20Trombudo":
            (_0x266dfd = "6323083"), (_0x109e1d = _0x50e574(0x420));
            break;
        case "BrunÃ³polis":
            (_0x266dfd = _0x50e574(0x6be)), (_0x109e1d = _0x50e574(0x992));
            break;
        case _0x50e574(0xa40):
            (_0x266dfd = _0x50e574(0x489)), (_0x109e1d = "4202909");
            break;
        case "CaÃ§ador":
            (_0x266dfd = _0x50e574(0xbbc)), (_0x109e1d = _0x50e574(0x61b));
            break;
        case _0x50e574(0xbb0):
            (_0x266dfd = "6323087"), (_0x109e1d = _0x50e574(0x7d4));
            break;
        case _0x50e574(0x7ea):
            (_0x266dfd = _0x50e574(0x320)), (_0x109e1d = _0x50e574(0x3f1));
            break;
        case "CamboriÃº":
            (_0x266dfd = _0x50e574(0xb44)), (_0x109e1d = _0x50e574(0x9e5));
            break;
        case _0x50e574(0xb3f):
            (_0x266dfd = "6323091"), (_0x109e1d = _0x50e574(0xa09));
            break;
        case _0x50e574(0x6db):
            (_0x266dfd = _0x50e574(0xacb)), (_0x109e1d = _0x50e574(0x79b));
            break;
        case _0x50e574(0xbc9):
            (_0x266dfd = _0x50e574(0x2ad)), (_0x109e1d = _0x50e574(0x33f));
            break;
        case _0x50e574(0x8f2):
            (_0x266dfd = _0x50e574(0x42b)), (_0x109e1d = _0x50e574(0x769));
            break;
        case _0x50e574(0xc11):
            (_0x266dfd = "6323094"), (_0x109e1d = _0x50e574(0x4f6));
            break;
        case _0x50e574(0x4be):
            (_0x266dfd = _0x50e574(0x800)), (_0x109e1d = _0x50e574(0x16a));
            break;
        case _0x50e574(0x5a1):
            (_0x266dfd = _0x50e574(0x379)), (_0x109e1d = _0x50e574(0x378));
            break;
        case _0x50e574(0x50e):
            (_0x266dfd = _0x50e574(0x520)), (_0x109e1d = _0x50e574(0xa08));
            break;
        case "Capivari\x20de\x20Baixo":
            (_0x266dfd = _0x50e574(0x804)), (_0x109e1d = _0x50e574(0x703));
            break;
        case _0x50e574(0x33c):
            (_0x266dfd = _0x50e574(0x659)), (_0x109e1d = _0x50e574(0x1bb));
            break;
        case _0x50e574(0x246):
            (_0x266dfd = _0x50e574(0x6b1)), (_0x109e1d = "4204103");
            break;
        case _0x50e574(0xa99):
            (_0x266dfd = _0x50e574(0x4b3)), (_0x109e1d = _0x50e574(0x943));
            break;
        case _0x50e574(0x6f3):
            (_0x266dfd = _0x50e574(0x3eb)), (_0x109e1d = "4204178");
            break;
        case _0x50e574(0x406):
            (_0x266dfd = _0x50e574(0x8db)), (_0x109e1d = _0x50e574(0xc2d));
            break;
        case _0x50e574(0x5fa):
            (_0x266dfd = "6323103"), (_0x109e1d = _0x50e574(0x9b9));
            break;
        case _0x50e574(0x4a1):
            (_0x266dfd = _0x50e574(0x5bf)), (_0x109e1d = _0x50e574(0x365));
            break;
        case _0x50e574(0x4e9):
            (_0x266dfd = _0x50e574(0x84b)), (_0x109e1d = _0x50e574(0xa90));
            break;
        case _0x50e574(0xaaf):
            (_0x266dfd = _0x50e574(0xa51)), (_0x109e1d = _0x50e574(0x7a2));
            break;
        case _0x50e574(0x307):
            (_0x266dfd = _0x50e574(0x53d)), (_0x109e1d = _0x50e574(0x326));
            break;
        case _0x50e574(0xb26):
            (_0x266dfd = _0x50e574(0x36e)), (_0x109e1d = "4204459");
            break;
        case "Correia\x20Pinto":
            (_0x266dfd = _0x50e574(0x4c3)), (_0x109e1d = _0x50e574(0x7ca));
            break;
        case _0x50e574(0xa03):
            (_0x266dfd = _0x50e574(0x720)), (_0x109e1d = _0x50e574(0x958));
            break;
        case _0x50e574(0x4c4):
            (_0x266dfd = "6319130"), (_0x109e1d = _0x50e574(0x819));
            break;
        case _0x50e574(0x725):
            (_0x266dfd = _0x50e574(0x1ef)), (_0x109e1d = _0x50e574(0x9fb));
            break;
        case "CunhataÃ­":
            (_0x266dfd = _0x50e574(0x542)), (_0x109e1d = _0x50e574(0xb39));
            break;
        case _0x50e574(0xa48):
            (_0x266dfd = "6323111"), (_0x109e1d = _0x50e574(0x17c));
            break;
        case _0x50e574(0x29d):
            (_0x266dfd = _0x50e574(0xa85)), (_0x109e1d = _0x50e574(0xa55));
            break;
        case _0x50e574(0x566):
            (_0x266dfd = _0x50e574(0xb70)), (_0x109e1d = _0x50e574(0x24b));
            break;
        case _0x50e574(0x62e):
            (_0x266dfd = _0x50e574(0x66f)), (_0x109e1d = "4205100");
            break;
        case _0x50e574(0x907):
            (_0x266dfd = _0x50e574(0xb01)), (_0x109e1d = _0x50e574(0xb4a));
            break;
        case _0x50e574(0x348):
            (_0x266dfd = _0x50e574(0x54c)), (_0x109e1d = _0x50e574(0x8d5));
            break;
        case _0x50e574(0x3c2):
            (_0x266dfd = _0x50e574(0x742)), (_0x109e1d = "4205191");
            break;
        case "Erval\x20Velho":
            (_0x266dfd = _0x50e574(0x7ec)), (_0x109e1d = _0x50e574(0x5dc));
            break;
        case _0x50e574(0x2c4):
            (_0x266dfd = _0x50e574(0x376)), (_0x109e1d = _0x50e574(0xb90));
            break;
        case _0x50e574(0x495):
            (_0x266dfd = _0x50e574(0x7ac)), (_0x109e1d = "4205357");
            break;
        case _0x50e574(0x5e3):
            (_0x266dfd = _0x50e574(0x3b5)), (_0x109e1d = "4205407");
            break;
        case _0x50e574(0x2ca):
            (_0x266dfd = _0x50e574(0x58e)), (_0x109e1d = _0x50e574(0x752));
            break;
        case _0x50e574(0x9b8):
            (_0x266dfd = _0x50e574(0x918)), (_0x109e1d = "4205456");
            break;
        case _0x50e574(0x1b5):
            (_0x266dfd = "6323124"), (_0x109e1d = "4205506");
            break;
        case _0x50e574(0x6c0):
            (_0x266dfd = _0x50e574(0x6ce)), (_0x109e1d = "4205555");
            break;
        case "GalvÃ£o":
            (_0x266dfd = _0x50e574(0x6bc)), (_0x109e1d = _0x50e574(0x9e2));
            break;
        case _0x50e574(0x92f):
            (_0x266dfd = _0x50e574(0x7d2)), (_0x109e1d = _0x50e574(0x73d));
            break;
        case _0x50e574(0x393):
            (_0x266dfd = _0x50e574(0xa5c)), (_0x109e1d = "4205803");
            break;
        case _0x50e574(0x529):
            (_0x266dfd = _0x50e574(0x6d2)), (_0x109e1d = "4205902");
            break;
        case _0x50e574(0x19f):
            (_0x266dfd = _0x50e574(0x34e)), (_0x109e1d = _0x50e574(0x8f3));
            break;
        case _0x50e574(0xba0):
            (_0x266dfd = "6323131"), (_0x109e1d = "4206108");
            break;
        case _0x50e574(0xbee):
            (_0x266dfd = _0x50e574(0x2e0)), (_0x109e1d = _0x50e574(0x516));
            break;
        case _0x50e574(0xba5):
            (_0x266dfd = _0x50e574(0x788)), (_0x109e1d = _0x50e574(0x229));
            break;
        case _0x50e574(0xbc8):
            (_0x266dfd = _0x50e574(0x319)), (_0x109e1d = _0x50e574(0x210));
            break;
        case _0x50e574(0x6f9):
            (_0x266dfd = _0x50e574(0x925)), (_0x109e1d = _0x50e574(0x824));
            break;
        case _0x50e574(0x5d8):
            (_0x266dfd = "6323136"), (_0x109e1d = _0x50e574(0x442));
            break;
        case _0x50e574(0x821):
            (_0x266dfd = "6323137"), (_0x109e1d = _0x50e574(0x49f));
            break;
        case _0x50e574(0x9c0):
            (_0x266dfd = _0x50e574(0xa47)), (_0x109e1d = _0x50e574(0x2dd));
            break;
        case "IÃ§ara":
            (_0x266dfd = _0x50e574(0x546)), (_0x109e1d = _0x50e574(0x2d1));
            break;
        case _0x50e574(0x213):
            (_0x266dfd = _0x50e574(0x79c)), (_0x109e1d = "4206751");
            break;
        case "IbicarÃ©":
            (_0x266dfd = _0x50e574(0x4b6)), (_0x109e1d = "4206801");
            break;
        case _0x50e574(0xac4):
            (_0x266dfd = "6323141"), (_0x109e1d = _0x50e574(0x42a));
            break;
        case "Ilhota":
            (_0x266dfd = "6323143"), (_0x109e1d = _0x50e574(0x185));
            break;
        case "ImaruÃ­":
            (_0x266dfd = _0x50e574(0x534)), (_0x109e1d = _0x50e574(0x66b));
            break;
        case _0x50e574(0x381):
            (_0x266dfd = _0x50e574(0x278)), (_0x109e1d = "4207304");
            break;
        case _0x50e574(0xaa6):
            (_0x266dfd = "6323146"), (_0x109e1d = "4207403");
            break;
        case _0x50e574(0x2e9):
            (_0x266dfd = _0x50e574(0x19e)), (_0x109e1d = _0x50e574(0x4c5));
            break;
        case _0x50e574(0xac9):
            (_0x266dfd = _0x50e574(0x71b)), (_0x109e1d = "4207577");
            break;
        case _0x50e574(0x22a):
            (_0x266dfd = _0x50e574(0xbd9)), (_0x109e1d = _0x50e574(0x8ce));
            break;
        case _0x50e574(0x9d5):
            (_0x266dfd = _0x50e574(0x6d9)), (_0x109e1d = _0x50e574(0x7cc));
            break;
        case "IpuaÃ§u":
            (_0x266dfd = _0x50e574(0xb2d)), (_0x109e1d = _0x50e574(0x4e3));
            break;
        case _0x50e574(0x8a2):
            (_0x266dfd = _0x50e574(0xb63)), (_0x109e1d = _0x50e574(0x281));
            break;
        case _0x50e574(0xb76):
            (_0x266dfd = "6323153"), (_0x109e1d = _0x50e574(0x587));
            break;
        case _0x50e574(0x190):
            (_0x266dfd = "6323154"), (_0x109e1d = _0x50e574(0x1ee));
            break;
        case _0x50e574(0x7a8):
            (_0x266dfd = _0x50e574(0xa75)), (_0x109e1d = _0x50e574(0x284));
            break;
        case _0x50e574(0x2eb):
            (_0x266dfd = _0x50e574(0xc2c)), (_0x109e1d = _0x50e574(0x2f9));
            break;
        case "ItÃ¡":
            (_0x266dfd = _0x50e574(0x4d8)), (_0x109e1d = "4208005");
            break;
        case _0x50e574(0x209):
            (_0x266dfd = _0x50e574(0x1cb)), (_0x109e1d = _0x50e574(0xa24));
            break;
        case _0x50e574(0x53a):
            (_0x266dfd = "6323159"), (_0x109e1d = _0x50e574(0x603));
            break;
        case _0x50e574(0x814):
            (_0x266dfd = _0x50e574(0x562)), (_0x109e1d = _0x50e574(0x6b9));
            break;
        case _0x50e574(0x9ff):
            (_0x266dfd = _0x50e574(0x5f3)), (_0x109e1d = _0x50e574(0xb30));
            break;
        case _0x50e574(0x2b7):
            (_0x266dfd = _0x50e574(0x6aa)), (_0x109e1d = _0x50e574(0x914));
            break;
        case _0x50e574(0xa07):
            (_0x266dfd = "6323162"), (_0x109e1d = _0x50e574(0xa0c));
            break;
        case _0x50e574(0x701):
            (_0x266dfd = _0x50e574(0x48e)), (_0x109e1d = "4208609");
            break;
        case "Jacinto\x20Machado":
            (_0x266dfd = _0x50e574(0x9b2)), (_0x109e1d = _0x50e574(0x63f));
            break;
        case _0x50e574(0x228):
            (_0x266dfd = _0x50e574(0xb2c)), (_0x109e1d = _0x50e574(0x885));
            break;
        case "JaraguÃ¡\x20do\x20Sul":
            (_0x266dfd = _0x50e574(0x61a)), (_0x109e1d = _0x50e574(0x425));
            break;
        case _0x50e574(0x4f9):
            (_0x266dfd = _0x50e574(0x202)), (_0x109e1d = _0x50e574(0x287));
            break;
        case _0x50e574(0xab1):
            (_0x266dfd = _0x50e574(0xac7)), (_0x109e1d = _0x50e574(0xa46));
            break;
        case _0x50e574(0x4e1):
            (_0x266dfd = _0x50e574(0xadb)), (_0x109e1d = _0x50e574(0x4e4));
            break;
        case _0x50e574(0x991):
            (_0x266dfd = _0x50e574(0x57f)), (_0x109e1d = _0x50e574(0xb9b));
            break;
        case "JupiÃ¡":
            (_0x266dfd = _0x50e574(0xbfb)), (_0x109e1d = _0x50e574(0x370));
            break;
        case _0x50e574(0x2ec):
            (_0x266dfd = "6323172"), (_0x109e1d = "4209201");
            break;
        case _0x50e574(0x15e):
            (_0x266dfd = _0x50e574(0xbbb)), (_0x109e1d = "4209300");
            break;
        case _0x50e574(0x5df):
            (_0x266dfd = _0x50e574(0x9f2)), (_0x109e1d = _0x50e574(0x658));
            break;
        case _0x50e574(0xa8d):
            (_0x266dfd = _0x50e574(0x3bc)), (_0x109e1d = _0x50e574(0x88d));
            break;
        case _0x50e574(0x86d):
            (_0x266dfd = _0x50e574(0x629)), (_0x109e1d = _0x50e574(0x32e));
            break;
        case _0x50e574(0xadf):
            (_0x266dfd = _0x50e574(0x5b6)), (_0x109e1d = _0x50e574(0x597));
            break;
        case _0x50e574(0x30b):
            (_0x266dfd = _0x50e574(0x66c)), (_0x109e1d = _0x50e574(0x440));
            break;
        case _0x50e574(0x1a4):
            (_0x266dfd = _0x50e574(0x2e8)), (_0x109e1d = "4209805");
            break;
        case "LindÃ³ia\x20do\x20Sul":
            (_0x266dfd = "6323180"), (_0x109e1d = _0x50e574(0x413));
            break;
        case "Lontras":
            (_0x266dfd = _0x50e574(0x8dd)), (_0x109e1d = _0x50e574(0x878));
            break;
        case _0x50e574(0x64a):
            (_0x266dfd = _0x50e574(0x372)), (_0x109e1d = _0x50e574(0x736));
            break;
        case _0x50e574(0x2ab):
            (_0x266dfd = _0x50e574(0x76f)), (_0x109e1d = "4210035");
            break;
        case _0x50e574(0x450):
            (_0x266dfd = "6323184"), (_0x109e1d = _0x50e574(0x812));
            break;
        case _0x50e574(0x98e):
            (_0x266dfd = "6323185"), (_0x109e1d = _0x50e574(0x3f4));
            break;
        case "Major\x20Gercino":
            (_0x266dfd = _0x50e574(0x757)), (_0x109e1d = _0x50e574(0xc12));
            break;
        case _0x50e574(0x65f):
            (_0x266dfd = _0x50e574(0x3e4)), (_0x109e1d = _0x50e574(0x75d));
            break;
        case "MaracajÃ¡":
            (_0x266dfd = _0x50e574(0x5fd)), (_0x109e1d = _0x50e574(0x2bf));
            break;
        case "Maravilha":
            (_0x266dfd = "6323189"), (_0x109e1d = _0x50e574(0x2aa));
            break;
        case _0x50e574(0x3fe):
            (_0x266dfd = _0x50e574(0x48f)), (_0x109e1d = _0x50e574(0x852));
            break;
        case "Massaranduba":
            (_0x266dfd = _0x50e574(0x569)), (_0x109e1d = _0x50e574(0x6d6));
            break;
        case "Matos\x20Costa":
            (_0x266dfd = _0x50e574(0x274)), (_0x109e1d = _0x50e574(0x8ec));
            break;
        case _0x50e574(0x970):
            (_0x266dfd = _0x50e574(0xbf5)), (_0x109e1d = _0x50e574(0xb23));
            break;
        case _0x50e574(0x1d0):
            (_0x266dfd = _0x50e574(0x31f)), (_0x109e1d = _0x50e574(0xbc4));
            break;
        case _0x50e574(0x4bf):
            (_0x266dfd = _0x50e574(0xae1)), (_0x109e1d = "4210902");
            break;
        case _0x50e574(0x730):
            (_0x266dfd = _0x50e574(0x17f)), (_0x109e1d = _0x50e574(0x98c));
            break;
        case _0x50e574(0x8c5):
            (_0x266dfd = _0x50e574(0x649)), (_0x109e1d = _0x50e574(0x3dc));
            break;
        case _0x50e574(0x4af):
            (_0x266dfd = _0x50e574(0x917)), (_0x109e1d = _0x50e574(0x2d3));
            break;
        case _0x50e574(0x2e5):
            (_0x266dfd = _0x50e574(0xbba)), (_0x109e1d = "4211207");
            break;
        case _0x50e574(0x4e6):
            (_0x266dfd = "6323200"), (_0x109e1d = _0x50e574(0x85e));
            break;
        case "Navegantes":
            (_0x266dfd = _0x50e574(0xb80)), (_0x109e1d = _0x50e574(0xb20));
            break;
        case _0x50e574(0xae5):
            (_0x266dfd = _0x50e574(0x963)), (_0x109e1d = _0x50e574(0x547));
            break;
        case "Nova\x20Itaberaba":
            (_0x266dfd = _0x50e574(0x18f)), (_0x109e1d = _0x50e574(0xb5b));
            break;
        case _0x50e574(0x7de):
            (_0x266dfd = "6323204"), (_0x109e1d = _0x50e574(0x61d));
            break;
        case "Nova\x20Veneza":
            (_0x266dfd = "6323205"), (_0x109e1d = _0x50e574(0x921));
            break;
        case _0x50e574(0x1d9):
            (_0x266dfd = _0x50e574(0x61f)), (_0x109e1d = "4211652");
            break;
        case "Orleans":
            (_0x266dfd = _0x50e574(0x920)), (_0x109e1d = _0x50e574(0xaac));
            break;
        case _0x50e574(0xc08):
            (_0x266dfd = _0x50e574(0x1ca)), (_0x109e1d = _0x50e574(0x942));
            break;
        case _0x50e574(0x1f6):
            (_0x266dfd = "6323209"), (_0x109e1d = _0x50e574(0xa39));
            break;
        case _0x50e574(0x9c9):
            (_0x266dfd = _0x50e574(0x74f)), (_0x109e1d = "4211850");
            break;
        case "Paial":
            (_0x266dfd = "6323211"), (_0x109e1d = _0x50e574(0x8b4));
            break;
        case _0x50e574(0x321):
            (_0x266dfd = "6323212"), (_0x109e1d = _0x50e574(0x334));
            break;
        case _0x50e574(0x96d):
            (_0x266dfd = "6323213"), (_0x109e1d = _0x50e574(0x3ef));
            break;
        case _0x50e574(0x7b0):
            (_0x266dfd = _0x50e574(0x4d7)), (_0x109e1d = _0x50e574(0xc29));
            break;
        case "Palmeira":
            (_0x266dfd = _0x50e574(0x7ff)), (_0x109e1d = _0x50e574(0x9fa));
            break;
        case _0x50e574(0x847):
            (_0x266dfd = _0x50e574(0x34c)), (_0x109e1d = "4212106");
            break;
        case "Papanduva":
            (_0x266dfd = "6323217"), (_0x109e1d = _0x50e574(0x25e));
            break;
        case _0x50e574(0xa54):
            (_0x266dfd = _0x50e574(0x62a)), (_0x109e1d = _0x50e574(0x956));
            break;
        case _0x50e574(0x5c9):
            (_0x266dfd = "6323218"), (_0x109e1d = _0x50e574(0x8d1));
            break;
        case _0x50e574(0x693):
            (_0x266dfd = _0x50e574(0x52f)), (_0x109e1d = "4212270");
            break;
        case _0x50e574(0x164):
            (_0x266dfd = "6323219"), (_0x109e1d = _0x50e574(0xbc3));
            break;
        case _0x50e574(0x215):
            (_0x266dfd = _0x50e574(0xa95)), (_0x109e1d = _0x50e574(0x70f));
            break;
        case _0x50e574(0x219):
            (_0x266dfd = _0x50e574(0x5b1)), (_0x109e1d = _0x50e574(0x4a6));
            break;
        case "Peritiba":
            (_0x266dfd = _0x50e574(0x5ce)), (_0x109e1d = "4212601");
            break;
        case _0x50e574(0x188):
            (_0x266dfd = "8581576"), (_0x109e1d = _0x50e574(0x38c));
            break;
        case _0x50e574(0x412):
            (_0x266dfd = "6323223"), (_0x109e1d = _0x50e574(0x332));
            break;
        case "Pinhalzinho":
            (_0x266dfd = _0x50e574(0x677)), (_0x109e1d = _0x50e574(0x5f8));
            break;
        case "Pinheiro\x20Preto":
            (_0x266dfd = _0x50e574(0x52d)), (_0x109e1d = _0x50e574(0x978));
            break;
        case _0x50e574(0xb5f):
            (_0x266dfd = _0x50e574(0xc2b)), (_0x109e1d = _0x50e574(0xa52));
            break;
        case _0x50e574(0x95b):
            (_0x266dfd = _0x50e574(0xbdb)), (_0x109e1d = _0x50e574(0x2f8));
            break;
        case _0x50e574(0x856):
            (_0x266dfd = _0x50e574(0x6bf)), (_0x109e1d = _0x50e574(0x8fa));
            break;
        case _0x50e574(0x40b):
            (_0x266dfd = _0x50e574(0x36d)), (_0x109e1d = _0x50e574(0x258));
            break;
        case _0x50e574(0x268):
            (_0x266dfd = _0x50e574(0x5e9)), (_0x109e1d = _0x50e574(0x22f));
            break;
        case _0x50e574(0x252):
            (_0x266dfd = _0x50e574(0xab3)), (_0x109e1d = _0x50e574(0x4a2));
            break;
        case _0x50e574(0x881):
            (_0x266dfd = _0x50e574(0xae6)), (_0x109e1d = _0x50e574(0x48d));
            break;
        case _0x50e574(0x622):
            (_0x266dfd = "6323234"), (_0x109e1d = _0x50e574(0x78a));
            break;
        case "Pouso\x20Redondo":
            (_0x266dfd = _0x50e574(0x1c6)), (_0x109e1d = "4213708");
            break;
        case _0x50e574(0xbda):
            (_0x266dfd = _0x50e574(0x6bd)), (_0x109e1d = _0x50e574(0x70b));
            break;
        case _0x50e574(0x9e8):
            (_0x266dfd = _0x50e574(0x92a)), (_0x109e1d = "4213906");
            break;
        case _0x50e574(0x3b0):
            (_0x266dfd = "6323238"), (_0x109e1d = _0x50e574(0xa7c));
            break;
        case _0x50e574(0x509):
            (_0x266dfd = _0x50e574(0x54a)), (_0x109e1d = "4214102");
            break;
        case _0x50e574(0xb56):
            (_0x266dfd = _0x50e574(0x6ec)), (_0x109e1d = _0x50e574(0x2e2));
            break;
        case _0x50e574(0x6e7):
            (_0x266dfd = _0x50e574(0x561)), (_0x109e1d = "4214201");
            break;
        case "Rancho\x20Queimado":
            (_0x266dfd = _0x50e574(0x9fd)), (_0x109e1d = _0x50e574(0x791));
            break;
        case _0x50e574(0x3c6):
            (_0x266dfd = _0x50e574(0x760)), (_0x109e1d = _0x50e574(0x45a));
            break;
        case _0x50e574(0x417):
            (_0x266dfd = "6324211"), (_0x109e1d = _0x50e574(0x432));
            break;
        case _0x50e574(0x69e):
            (_0x266dfd = _0x50e574(0x8d8)), (_0x109e1d = _0x50e574(0x776));
            break;
        case _0x50e574(0xbc2):
            (_0x266dfd = _0x50e574(0x898)), (_0x109e1d = _0x50e574(0x508));
            break;
        case _0x50e574(0x7fa):
            (_0x266dfd = "6323245"), (_0x109e1d = "4214706");
            break;
        case _0x50e574(0xba2):
            (_0x266dfd = _0x50e574(0x6c7)), (_0x109e1d = _0x50e574(0x45c));
            break;
        case _0x50e574(0x813):
            (_0x266dfd = "6323248"), (_0x109e1d = _0x50e574(0x22b));
            break;
        case "Rio\x20Rufino":
            (_0x266dfd = _0x50e574(0x1fc)), (_0x109e1d = "4215059");
            break;
        case _0x50e574(0x58b):
            (_0x266dfd = _0x50e574(0x267)), (_0x109e1d = _0x50e574(0x1b8));
            break;
        case "Rodeio":
            (_0x266dfd = _0x50e574(0x654)), (_0x109e1d = _0x50e574(0x6ab));
            break;
        case _0x50e574(0xb8c):
            (_0x266dfd = "6323252"), (_0x109e1d = "4215208");
            break;
        case _0x50e574(0xbac):
            (_0x266dfd = "6323265"), (_0x109e1d = _0x50e574(0x294));
            break;
        case _0x50e574(0x1da):
            (_0x266dfd = _0x50e574(0x79d)), (_0x109e1d = _0x50e574(0x9b0));
            break;
        case _0x50e574(0x766):
            (_0x266dfd = _0x50e574(0x5ca)), (_0x109e1d = _0x50e574(0x8b5));
            break;
        case _0x50e574(0x1fa):
            (_0x266dfd = _0x50e574(0x19c)), (_0x109e1d = _0x50e574(0xaf2));
            break;
        case _0x50e574(0x91c):
            (_0x266dfd = _0x50e574(0x1de)), (_0x109e1d = _0x50e574(0xa8e));
            break;
        case _0x50e574(0x938):
            (_0x266dfd = "6323269"), (_0x109e1d = _0x50e574(0x166));
            break;
        case _0x50e574(0x57d):
            (_0x266dfd = _0x50e574(0x748)), (_0x109e1d = _0x50e574(0x89b));
            break;
        case _0x50e574(0x435):
            (_0x266dfd = "6323272"), (_0x109e1d = _0x50e574(0x2a9));
            break;
        case _0x50e574(0x6da):
            (_0x266dfd = _0x50e574(0xb29)), (_0x109e1d = _0x50e574(0x60e));
            break;
        case _0x50e574(0x5fe):
            (_0x266dfd = _0x50e574(0x560)), (_0x109e1d = _0x50e574(0x1ed));
            break;
        case _0x50e574(0x6af):
            (_0x266dfd = "6323274"), (_0x109e1d = _0x50e574(0xa9f));
            break;
        case _0x50e574(0xa16):
            (_0x266dfd = _0x50e574(0xa33)), (_0x109e1d = _0x50e574(0x726));
            break;
        case _0x50e574(0x2ff):
            (_0x266dfd = _0x50e574(0x8d7)), (_0x109e1d = _0x50e574(0x3e6));
            break;
        case _0x50e574(0x60d):
            (_0x266dfd = _0x50e574(0x448)), (_0x109e1d = _0x50e574(0xbb9));
            break;
        case _0x50e574(0x3cd):
            (_0x266dfd = _0x50e574(0x81d)), (_0x109e1d = _0x50e574(0x5b5));
            break;
        case _0x50e574(0x664):
            (_0x266dfd = "6319133"), (_0x109e1d = _0x50e574(0x510));
            break;
        case "SÃ£o\x20Ludgero":
            (_0x266dfd = _0x50e574(0x4a8)), (_0x109e1d = _0x50e574(0x7b1));
            break;
        case "SÃ£o\x20Martinho":
            (_0x266dfd = _0x50e574(0x6e8)), (_0x109e1d = _0x50e574(0x52a));
            break;
        case "SÃ£o\x20Miguel\x20da\x20Boa\x20Vista":
            (_0x266dfd = _0x50e574(0xaa9)), (_0x109e1d = "4217154");
            break;
        case _0x50e574(0xb92):
            (_0x266dfd = _0x50e574(0xb7d)), (_0x109e1d = _0x50e574(0x4dc));
            break;
        case _0x50e574(0x586):
            (_0x266dfd = _0x50e574(0xa78)), (_0x109e1d = _0x50e574(0x686));
            break;
        case _0x50e574(0x26f):
            (_0x266dfd = _0x50e574(0x8cf)), (_0x109e1d = "4215307");
            break;
        case "Saltinho":
            (_0x266dfd = "6323253"), (_0x109e1d = _0x50e574(0x5e2));
            break;
        case _0x50e574(0x580):
            (_0x266dfd = _0x50e574(0x7db)), (_0x109e1d = _0x50e574(0x24e));
            break;
        case _0x50e574(0x170):
            (_0x266dfd = _0x50e574(0x746)), (_0x109e1d = "4215455");
            break;
        case _0x50e574(0x4e5):
            (_0x266dfd = "6323256"), (_0x109e1d = "4215505");
            break;
        case _0x50e574(0x407):
            (_0x266dfd = "6323257"), (_0x109e1d = "4215554");
            break;
        case "Santa\x20Rosa\x20de\x20Lima":
            (_0x266dfd = _0x50e574(0x3d6)), (_0x109e1d = "4215604");
            break;
        case _0x50e574(0x9a0):
            (_0x266dfd = "6323259"), (_0x109e1d = "4215653");
            break;
        case _0x50e574(0xbad):
            (_0x266dfd = _0x50e574(0x6cc)), (_0x109e1d = _0x50e574(0x49a));
            break;
        case _0x50e574(0x539):
            (_0x266dfd = "6323261"), (_0x109e1d = _0x50e574(0x7c6));
            break;
        case _0x50e574(0x526):
            (_0x266dfd = _0x50e574(0xaae)), (_0x109e1d = _0x50e574(0x227));
            break;
        case _0x50e574(0xad2):
            (_0x266dfd = _0x50e574(0x198)), (_0x109e1d = _0x50e574(0x2cb));
            break;
        case _0x50e574(0x3df):
            (_0x266dfd = "6323284"), (_0x109e1d = "4217303");
            break;
        case _0x50e574(0x3d4):
            (_0x266dfd = _0x50e574(0x981)), (_0x109e1d = _0x50e574(0x176));
            break;
        case _0x50e574(0xac0):
            (_0x266dfd = "6323286"), (_0x109e1d = _0x50e574(0x16c));
            break;
        case _0x50e574(0x76c):
            (_0x266dfd = "6323287"), (_0x109e1d = _0x50e574(0x9d0));
            break;
        case _0x50e574(0xbfa):
            (_0x266dfd = _0x50e574(0x8b2)), (_0x109e1d = _0x50e574(0x9d4));
            break;
        case _0x50e574(0x374):
            (_0x266dfd = _0x50e574(0x3af)), (_0x109e1d = _0x50e574(0xbbf));
            break;
        case _0x50e574(0x8fb):
            (_0x266dfd = _0x50e574(0xc1e)), (_0x109e1d = _0x50e574(0x909));
            break;
        case _0x50e574(0xa12):
            (_0x266dfd = "6324213"), (_0x109e1d = _0x50e574(0xa70));
            break;
        case _0x50e574(0x549):
            (_0x266dfd = _0x50e574(0x80e)), (_0x109e1d = "4217907");
            break;
        case _0x50e574(0x589):
            (_0x266dfd = _0x50e574(0x719)), (_0x109e1d = _0x50e574(0x3db));
            break;
        case _0x50e574(0x265):
            (_0x266dfd = _0x50e574(0x4fb)), (_0x109e1d = _0x50e574(0x633));
            break;
        case "TimbÃ©\x20do\x20Sul":
            (_0x266dfd = _0x50e574(0x816)), (_0x109e1d = _0x50e574(0x449));
            break;
        case _0x50e574(0x39b):
            (_0x266dfd = "6323294"), (_0x109e1d = _0x50e574(0x192));
            break;
        case _0x50e574(0x6c5):
            (_0x266dfd = _0x50e574(0x362)), (_0x109e1d = _0x50e574(0x623));
            break;
        case _0x50e574(0x3f7):
            (_0x266dfd = _0x50e574(0xa1a)), (_0x109e1d = "4218301");
            break;
        case _0x50e574(0xbb2):
            (_0x266dfd = _0x50e574(0x5c5)), (_0x109e1d = _0x50e574(0x427));
            break;
        case _0x50e574(0x25d):
            (_0x266dfd = _0x50e574(0x749)), (_0x109e1d = _0x50e574(0x303));
            break;
        case _0x50e574(0x6c1):
            (_0x266dfd = _0x50e574(0x7d8)), (_0x109e1d = _0x50e574(0x737));
            break;
        case "Trombudo\x20Central":
            (_0x266dfd = _0x50e574(0x6df)), (_0x109e1d = "4218608");
            break;
        case _0x50e574(0x770):
            (_0x266dfd = _0x50e574(0xa34)), (_0x109e1d = _0x50e574(0x872));
            break;
        case "TunÃ¡polis":
            (_0x266dfd = "6323302"), (_0x109e1d = _0x50e574(0x90d));
            break;
        case _0x50e574(0x7c5):
            (_0x266dfd = _0x50e574(0x323)), (_0x109e1d = _0x50e574(0x41f));
            break;
        case _0x50e574(0x584):
            (_0x266dfd = _0x50e574(0x96e)), (_0x109e1d = _0x50e574(0x17b));
            break;
        case _0x50e574(0x3ce):
            (_0x266dfd = _0x50e574(0x1e8)), (_0x109e1d = _0x50e574(0xaca));
            break;
        case _0x50e574(0x89f):
            (_0x266dfd = "6323306"), (_0x109e1d = "4218954");
            break;
        case _0x50e574(0x30d):
            (_0x266dfd = _0x50e574(0xa1c)), (_0x109e1d = _0x50e574(0x709));
            break;
        case _0x50e574(0x577):
            (_0x266dfd = "6323308"), (_0x109e1d = _0x50e574(0x3a0));
            break;
        case _0x50e574(0x7c3):
            (_0x266dfd = "6323309"), (_0x109e1d = "4219150");
            break;
        case "Vargem\x20Bonita":
            (_0x266dfd = _0x50e574(0x6a3)), (_0x109e1d = "4219176");
            break;
        case _0x50e574(0x995):
            (_0x266dfd = _0x50e574(0x384)), (_0x109e1d = _0x50e574(0x7aa));
            break;
        case _0x50e574(0x961):
            (_0x266dfd = _0x50e574(0x244)), (_0x109e1d = _0x50e574(0xb8f));
            break;
        case "Vitor\x20Meireles":
            (_0x266dfd = "6323313"), (_0x109e1d = _0x50e574(0x9e9));
            break;
        case _0x50e574(0x35d):
            (_0x266dfd = _0x50e574(0x4e7)), (_0x109e1d = _0x50e574(0x15c));
            break;
        case _0x50e574(0x70d):
            (_0x266dfd = "6323315"), (_0x109e1d = "4219507");
            break;
        case _0x50e574(0xc0c):
            (_0x266dfd = _0x50e574(0x33e)), (_0x109e1d = _0x50e574(0x3d8));
            break;
        case "Xaxim":
            (_0x266dfd = "6323317"), (_0x109e1d = _0x50e574(0x241));
            break;
        case _0x50e574(0x65e):
            (_0x266dfd = _0x50e574(0x6f0)), (_0x109e1d = _0x50e574(0x503));
            break;
        case _0x50e574(0x9ad):
            _0x266dfd = _0x50e574(0x1b7);
            break;
        case "Ãgua\x20Santa":
            _0x266dfd = _0x50e574(0xb16);
            break;
        case _0x50e574(0x96f):
            _0x266dfd = "6323319";
            break;
        case "Ajuricaba":
            _0x266dfd = _0x50e574(0x610);
            break;
        case _0x50e574(0x973):
            _0x266dfd = _0x50e574(0x9e0);
            break;
        case "Alegrete":
            _0x266dfd = "6323322";
            break;
        case _0x50e574(0x55c):
            _0x266dfd = _0x50e574(0x641);
            break;
        case _0x50e574(0x187):
            _0x266dfd = "6324369";
            break;
        case _0x50e574(0x207):
            _0x266dfd = _0x50e574(0x517);
            break;
        case _0x50e574(0x88a):
            _0x266dfd = _0x50e574(0x2ae);
            break;
        case _0x50e574(0x42e):
            _0x266dfd = "6323325";
            break;
        case "Alvorada":
            _0x266dfd = _0x50e574(0x7e9);
            break;
        case _0x50e574(0x8ba):
            _0x266dfd = _0x50e574(0xa97);
            break;
        case _0x50e574(0x798):
            _0x266dfd = _0x50e574(0x666);
            break;
        case "AndrÃ©\x20da\x20Rocha":
            _0x266dfd = _0x50e574(0x8fc);
            break;
        case "Anta\x20Gorda":
            _0x266dfd = "6323330";
            break;
        case _0x50e574(0x96a):
            _0x266dfd = "3471980";
            break;
        case "ArambarÃ©":
            _0x266dfd = _0x50e574(0xa59);
            break;
        case _0x50e574(0x299):
            _0x266dfd = _0x50e574(0xb77);
            break;
        case _0x50e574(0xbc6):
            _0x266dfd = _0x50e574(0x7a3);
            break;
        case _0x50e574(0x37b):
            _0x266dfd = _0x50e574(0x543);
            break;
        case _0x50e574(0x835):
            _0x266dfd = _0x50e574(0x21e);
            break;
        case _0x50e574(0x717):
            _0x266dfd = "6324117";
            break;
        case _0x50e574(0x28a):
            _0x266dfd = _0x50e574(0x17d);
            break;
        case "Arroio\x20do\x20Tigre":
            _0x266dfd = _0x50e574(0x3c7);
            break;
        case _0x50e574(0x955):
            _0x266dfd = _0x50e574(0x6e4);
            break;
        case _0x50e574(0x34a):
            _0x266dfd = "6323338";
            break;
        case _0x50e574(0x77a):
            _0x266dfd = "6324121";
            break;
        case "Ãurea":
            _0x266dfd = _0x50e574(0x21f);
            break;
        case "BagÃ©":
            _0x266dfd = _0x50e574(0x234);
            break;
        case _0x50e574(0x696):
            _0x266dfd = "6323340";
            break;
        case _0x50e574(0x5a4):
            _0x266dfd = _0x50e574(0x467);
            break;
        case "BarÃ£o\x20de\x20Cotegipe":
            _0x266dfd = _0x50e574(0x960);
            break;
        case _0x50e574(0x35a):
            _0x266dfd = _0x50e574(0x73a);
            break;
        case "BarracÃ£o":
            _0x266dfd = _0x50e574(0x957);
            break;
        case _0x50e574(0xa36):
            _0x266dfd = _0x50e574(0x462);
            break;
        case _0x50e574(0x773):
            _0x266dfd = "6323345";
            break;
        case "Barra\x20do\x20Ribeiro":
            _0x266dfd = _0x50e574(0x298);
            break;
        case _0x50e574(0x88b):
            _0x266dfd = _0x50e574(0x795);
            break;
        case _0x50e574(0xb52):
            _0x266dfd = "6323348";
            break;
        case _0x50e574(0x8c2):
            _0x266dfd = _0x50e574(0x7ef);
            break;
        case _0x50e574(0x836):
            _0x266dfd = _0x50e574(0x259);
            break;
        case _0x50e574(0x855):
            _0x266dfd = "6319219";
            break;
        case "Boa\x20Vista\x20das\x20MissÃµes":
            _0x266dfd = _0x50e574(0xa21);
            break;
        case _0x50e574(0x7cb):
            _0x266dfd = _0x50e574(0xc06);
            break;
        case "Boa\x20Vista\x20do\x20Cadeado":
            _0x266dfd = _0x50e574(0x36c);
            break;
        case _0x50e574(0x98a):
            _0x266dfd = _0x50e574(0x47f);
            break;
        case _0x50e574(0x226):
            _0x266dfd = "6323352";
            break;
        case "Bom\x20Jesus":
            _0x266dfd = _0x50e574(0x753);
            break;
        case _0x50e574(0x1d3):
            _0x266dfd = _0x50e574(0x728);
            break;
        case _0x50e574(0x679):
            _0x266dfd = _0x50e574(0x7e0);
            break;
        case _0x50e574(0x6f2):
            _0x266dfd = _0x50e574(0x501);
            break;
        case _0x50e574(0x47d):
            _0x266dfd = _0x50e574(0x5bb);
            break;
        case "Bossoroca":
            _0x266dfd = _0x50e574(0xacc);
            break;
        case _0x50e574(0xc00):
            _0x266dfd = _0x50e574(0xbd6);
            break;
        case _0x50e574(0x1e0):
            _0x266dfd = _0x50e574(0x2d5);
            break;
        case "Brochier":
            _0x266dfd = _0x50e574(0x414);
            break;
        case _0x50e574(0x7fc):
            _0x266dfd = _0x50e574(0x4f8);
            break;
        case _0x50e574(0x1b1):
            _0x266dfd = _0x50e574(0xa8a);
            break;
        case _0x50e574(0x5f0):
            _0x266dfd = "6323362";
            break;
        case _0x50e574(0x674):
            _0x266dfd = "6323363";
            break;
        case "Cachoeirinha":
            _0x266dfd = _0x50e574(0x865);
            break;
        case _0x50e574(0x1a9):
            _0x266dfd = _0x50e574(0x8ee);
            break;
        case _0x50e574(0x70c):
            _0x266dfd = _0x50e574(0x74b);
            break;
        case _0x50e574(0x311):
            _0x266dfd = "6323366";
            break;
        case _0x50e574(0x910):
            _0x266dfd = "6323367";
            break;
        case "Camargo":
            _0x266dfd = _0x50e574(0x625);
            break;
        case _0x50e574(0x876):
            _0x266dfd = _0x50e574(0x6fc);
            break;
        case _0x50e574(0x838):
            _0x266dfd = _0x50e574(0x208);
            break;
        case _0x50e574(0x853):
            _0x266dfd = "6323371";
            break;
        case _0x50e574(0xb34):
            _0x266dfd = _0x50e574(0x95a);
            break;
        case _0x50e574(0xabd):
            _0x266dfd = _0x50e574(0x60c);
            break;
        case "Campo\x20Novo":
            _0x266dfd = _0x50e574(0x499);
            break;
        case _0x50e574(0x85d):
            _0x266dfd = _0x50e574(0x395);
            break;
        case _0x50e574(0x875):
            _0x266dfd = _0x50e574(0x3ab);
            break;
        case _0x50e574(0x6d3):
            _0x266dfd = _0x50e574(0x411);
            break;
        case _0x50e574(0x388):
            _0x266dfd = _0x50e574(0x1f4);
            break;
        case _0x50e574(0x7c1):
            _0x266dfd = "6323377";
            break;
        case "CanguÃ§u":
            _0x266dfd = "6324363";
            break;
        case _0x50e574(0x574):
            _0x266dfd = _0x50e574(0xa22);
            break;
        case _0x50e574(0x25f):
            _0x266dfd = "6319216";
            break;
        case _0x50e574(0x2a0):
            _0x266dfd = _0x50e574(0x2cd);
            break;
        case _0x50e574(0xa49):
            _0x266dfd = _0x50e574(0xa91);
            break;
        case _0x50e574(0xb1a):
            _0x266dfd = "6318996";
            break;
        case _0x50e574(0x889):
            _0x266dfd = _0x50e574(0x982);
            break;
        case "Capivari\x20do\x20Sul":
            _0x266dfd = _0x50e574(0xaa8);
            break;
        case _0x50e574(0x2a4):
            _0x266dfd = _0x50e574(0x8c9);
            break;
        case _0x50e574(0x2bc):
            _0x266dfd = _0x50e574(0x16f);
            break;
        case _0x50e574(0x64e):
            _0x266dfd = "3466976";
            break;
        case "CaraÃ¡":
            _0x266dfd = _0x50e574(0x69c);
            break;
        case _0x50e574(0x5cc):
            _0x266dfd = "6324364";
            break;
        case "Carlos\x20Gomes":
            _0x266dfd = _0x50e574(0x28d);
            break;
        case "Casca":
            _0x266dfd = _0x50e574(0x8a8);
            break;
        case _0x50e574(0x777):
            _0x266dfd = _0x50e574(0x441);
            break;
        case _0x50e574(0x4c9):
            _0x266dfd = _0x50e574(0x5a2);
            break;
        case _0x50e574(0x6f8):
            _0x266dfd = "6323388";
            break;
        case _0x50e574(0x6a0):
            _0x266dfd = _0x50e574(0x430);
            break;
        case "Cerrito":
            _0x266dfd = "6323390";
            break;
        case _0x50e574(0x291):
            _0x266dfd = _0x50e574(0x9b5);
            break;
        case _0x50e574(0x4d0):
            _0x266dfd = "6319136";
            break;
        case "Cerro\x20Grande\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x89e);
            break;
        case "Cerro\x20Largo":
            _0x266dfd = "6323393";
            break;
        case "Chapada":
            _0x266dfd = _0x50e574(0x51d);
            break;
        case _0x50e574(0x235):
            _0x266dfd = _0x50e574(0x6a5);
            break;
        case _0x50e574(0x97d):
            _0x266dfd = _0x50e574(0x367);
            break;
        case _0x50e574(0x7a9):
            _0x266dfd = _0x50e574(0x9c8);
            break;
        case _0x50e574(0x959):
            _0x266dfd = _0x50e574(0x74d);
            break;
        case _0x50e574(0x211):
            _0x266dfd = _0x50e574(0x4ba);
            break;
        case _0x50e574(0x1a5):
            _0x266dfd = _0x50e574(0xb93);
            break;
        case _0x50e574(0x373):
            _0x266dfd = _0x50e574(0xa64);
            break;
        case _0x50e574(0x877):
            _0x266dfd = _0x50e574(0xbef);
            break;
        case _0x50e574(0x6b0):
            _0x266dfd = _0x50e574(0x6b7);
            break;
        case _0x50e574(0x3a7):
            _0x266dfd = _0x50e574(0x2bd);
            break;
        case _0x50e574(0x3f5):
            _0x266dfd = _0x50e574(0x700);
            break;
        case "Coqueiro\x20Baixo":
            _0x266dfd = _0x50e574(0x24c);
            break;
        case _0x50e574(0x4d1):
            _0x266dfd = _0x50e574(0x426);
            break;
        case _0x50e574(0x49d):
            _0x266dfd = _0x50e574(0x7b5);
            break;
        case _0x50e574(0x480):
            _0x266dfd = _0x50e574(0x583);
            break;
        case _0x50e574(0xa17):
            _0x266dfd = _0x50e574(0x9e4);
            break;
        case "CotiporÃ£":
            _0x266dfd = "6323408";
            break;
        case _0x50e574(0x999):
            _0x266dfd = "6323409";
            break;
        case _0x50e574(0x286):
            _0x266dfd = _0x50e574(0xa50);
            break;
        case "Cristal":
            _0x266dfd = "6323411";
            break;
        case _0x50e574(0x9fe):
            _0x266dfd = _0x50e574(0x643);
            break;
        case "Cruz\x20Alta":
            _0x266dfd = "6324125";
            break;
        case _0x50e574(0xba4):
            _0x266dfd = "6319212";
            break;
        case _0x50e574(0x492):
            _0x266dfd = _0x50e574(0x424);
            break;
        case _0x50e574(0x6d8):
            _0x266dfd = "6319137";
            break;
        case _0x50e574(0x1db):
            _0x266dfd = _0x50e574(0x803);
            break;
        case _0x50e574(0x842):
            _0x266dfd = _0x50e574(0xa7d);
            break;
        case _0x50e574(0xaa2):
            _0x266dfd = _0x50e574(0x8ab);
            break;
        case _0x50e574(0x7d7):
            _0x266dfd = "6323416";
            break;
        case _0x50e574(0x239):
            _0x266dfd = _0x50e574(0x1a1);
            break;
        case _0x50e574(0x2d4):
            _0x266dfd = "6323418";
            break;
        case "Dom\x20Feliciano":
            _0x266dfd = _0x50e574(0x443);
            break;
        case _0x50e574(0x25c):
            _0x266dfd = "6323420";
            break;
        case _0x50e574(0x9a8):
            _0x266dfd = _0x50e574(0x266);
            break;
        case _0x50e574(0x5c7):
            _0x266dfd = _0x50e574(0x3fc);
            break;
        case _0x50e574(0x9de):
            _0x266dfd = _0x50e574(0x993);
            break;
        case _0x50e574(0x754):
            _0x266dfd = _0x50e574(0xa06);
            break;
        case "Eldorado\x20do\x20Sul":
            _0x266dfd = _0x50e574(0xbea);
            break;
        case _0x50e574(0xb15):
            _0x266dfd = _0x50e574(0xb03);
            break;
        case "Encruzilhada\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x936);
            break;
        case _0x50e574(0x595):
            _0x266dfd = _0x50e574(0xc10);
            break;
        case "Entre-IjuÃ­s":
            _0x266dfd = _0x50e574(0x51a);
            break;
        case _0x50e574(0x739):
            _0x266dfd = _0x50e574(0x4d5);
            break;
        case _0x50e574(0x9be):
            _0x266dfd = _0x50e574(0x99c);
            break;
        case _0x50e574(0xa45):
            _0x266dfd = "6319211";
            break;
        case _0x50e574(0x6f6):
            _0x266dfd = _0x50e574(0xbce);
            break;
        case _0x50e574(0x8e3):
            _0x266dfd = _0x50e574(0x93c);
            break;
        case "Erval\x20Grande":
            _0x266dfd = _0x50e574(0x646);
            break;
        case "Erval\x20Seco":
            _0x266dfd = _0x50e574(0xad5);
            break;
        case "Esmeralda":
            _0x266dfd = _0x50e574(0xc0b);
            break;
        case _0x50e574(0x5cd):
            _0x266dfd = _0x50e574(0x282);
            break;
        case _0x50e574(0x7d0):
            _0x266dfd = _0x50e574(0x96b);
            break;
        case _0x50e574(0x5d1):
            _0x266dfd = "6323435";
            break;
        case _0x50e574(0x1a3):
            _0x266dfd = _0x50e574(0x525);
            break;
        case _0x50e574(0x4bd):
            _0x266dfd = _0x50e574(0xc1b);
            break;
        case "Estrela":
            _0x266dfd = _0x50e574(0x95f);
            break;
        case _0x50e574(0x23b):
            _0x266dfd = _0x50e574(0x58d);
            break;
        case _0x50e574(0x5f2):
            _0x266dfd = _0x50e574(0x6bb);
            break;
        case _0x50e574(0x694):
            _0x266dfd = _0x50e574(0xa7f);
            break;
        case _0x50e574(0xa23):
            _0x266dfd = "6323442";
            break;
        case _0x50e574(0xab8):
            _0x266dfd = _0x50e574(0x4b5);
            break;
        case _0x50e574(0x67f):
            _0x266dfd = _0x50e574(0x369);
            break;
        case "Fazenda\x20Vilanova":
            _0x266dfd = _0x50e574(0x34f);
            break;
        case _0x50e574(0x972):
            _0x266dfd = "6323446";
            break;
        case _0x50e574(0x3ed):
            _0x266dfd = "6323447";
            break;
        case _0x50e574(0x7c2):
            _0x266dfd = _0x50e574(0x40f);
            break;
        case "Fontoura\x20Xavier":
            _0x266dfd = _0x50e574(0xb22);
            break;
        case _0x50e574(0x4f5):
            _0x266dfd = _0x50e574(0x481);
            break;
        case "Forquetinha":
            _0x266dfd = _0x50e574(0x165);
            break;
        case _0x50e574(0x567):
            _0x266dfd = "6324126";
            break;
        case _0x50e574(0xc1c):
            _0x266dfd = _0x50e574(0x8df);
            break;
        case _0x50e574(0x181):
            _0x266dfd = _0x50e574(0x357);
            break;
        case _0x50e574(0x45e):
            _0x266dfd = _0x50e574(0x8f8);
            break;
        case _0x50e574(0x363):
            _0x266dfd = _0x50e574(0x33b);
            break;
        case "General\x20CÃ¢mara":
            _0x266dfd = _0x50e574(0xa96);
            break;
        case "Gentil":
            _0x266dfd = _0x50e574(0x289);
            break;
        case "GetÃºlio\x20Vargas":
            _0x266dfd = "6323456";
            break;
        case "GiruÃ¡":
            _0x266dfd = _0x50e574(0x23c);
            break;
        case _0x50e574(0x4fe):
            _0x266dfd = _0x50e574(0xab9);
            break;
        case "Gramado":
            _0x266dfd = "6323459";
            break;
        case _0x50e574(0x44b):
            _0x266dfd = "6323460";
            break;
        case "Gramado\x20Xavier":
            _0x266dfd = "6323461";
            break;
        case _0x50e574(0x6fa):
            _0x266dfd = _0x50e574(0x304);
            break;
        case "Guabiju":
            _0x266dfd = _0x50e574(0x28e);
            break;
        case "GuaÃ­ba":
            _0x266dfd = "6323464";
            break;
        case _0x50e574(0x1be):
            _0x266dfd = _0x50e574(0x1a0);
            break;
        case "Guarani\x20das\x20MissÃµes":
            _0x266dfd = _0x50e574(0x46d);
            break;
        case "Harmonia":
            _0x266dfd = "6323467";
            break;
        case _0x50e574(0x439):
            _0x266dfd = _0x50e574(0x491);
            break;
        case _0x50e574(0xc22):
            _0x266dfd = _0x50e574(0x9ea);
            break;
        case "Hulha\x20Negra":
            _0x266dfd = "6323470";
            break;
        case "HumaitÃ¡":
            _0x266dfd = _0x50e574(0xc1a);
            break;
        case _0x50e574(0x23a):
            _0x266dfd = "6323472";
            break;
        case _0x50e574(0x35b):
            _0x266dfd = _0x50e574(0x245);
            break;
        case "Ibiraiaras":
            _0x266dfd = "6323473";
            break;
        case _0x50e574(0x338):
            _0x266dfd = _0x50e574(0x796);
            break;
        case _0x50e574(0x9cf):
            _0x266dfd = _0x50e574(0x721);
            break;
        case _0x50e574(0xa83):
            _0x266dfd = _0x50e574(0xaf4);
            break;
        case _0x50e574(0x6a8):
            _0x266dfd = _0x50e574(0x968);
            break;
        case "IlÃ³polis":
            _0x266dfd = _0x50e574(0x72e);
            break;
        case "ImbÃ©":
            _0x266dfd = "6323477";
            break;
        case _0x50e574(0x53f):
            _0x266dfd = _0x50e574(0x5c6);
            break;
        case _0x50e574(0x6dc):
            _0x266dfd = _0x50e574(0x744);
            break;
        case _0x50e574(0x243):
            _0x266dfd = "6323478";
            break;
        case _0x50e574(0x527):
            _0x266dfd = _0x50e574(0xb9d);
            break;
        case _0x50e574(0x9ed):
            _0x266dfd = _0x50e574(0x57a);
            break;
        case "IraÃ­":
            _0x266dfd = _0x50e574(0x9c5);
            break;
        case _0x50e574(0x454):
            _0x266dfd = _0x50e574(0x83f);
            break;
        case _0x50e574(0xae2):
            _0x266dfd = _0x50e574(0xb0b);
            break;
        case _0x50e574(0x8e8):
            _0x266dfd = _0x50e574(0x1df);
            break;
        case _0x50e574(0x937):
            _0x266dfd = "6323485";
            break;
        case _0x50e574(0x1ff):
            _0x266dfd = _0x50e574(0x4ec);
            break;
        case _0x50e574(0x277):
            _0x266dfd = _0x50e574(0xa92);
            break;
        case _0x50e574(0x607):
            _0x266dfd = _0x50e574(0x980);
            break;
        case _0x50e574(0xa1b):
            _0x266dfd = _0x50e574(0x342);
            break;
        case _0x50e574(0x25b):
            _0x266dfd = _0x50e574(0x8fd);
            break;
        case _0x50e574(0x9c7):
            _0x266dfd = _0x50e574(0x7fb);
            break;
        case "Jacutinga":
            _0x266dfd = _0x50e574(0xc17);
            break;
        case "JaguarÃ£o":
            _0x266dfd = "6323490";
            break;
        case _0x50e574(0xa89):
            _0x266dfd = "6319139";
            break;
        case _0x50e574(0x4f2):
            _0x266dfd = _0x50e574(0x73f);
            break;
        case "Jari":
            _0x266dfd = _0x50e574(0x3ec);
            break;
        case _0x50e574(0x48b):
            _0x266dfd = _0x50e574(0x4ef);
            break;
        case "JÃºlio\x20de\x20Castilhos":
            _0x266dfd = _0x50e574(0xada);
            break;
        case "Lagoa\x20Bonita\x20do\x20Sul":
            _0x266dfd = "6319204";
            break;
        case "LagoÃ£o":
            _0x266dfd = _0x50e574(0x2d8);
            break;
        case _0x50e574(0x24d):
            _0x266dfd = "6323496";
            break;
        case "Lagoa\x20Vermelha":
            _0x266dfd = "3459125";
            break;
        case _0x50e574(0x79f):
            _0x266dfd = _0x50e574(0x72f);
            break;
        case _0x50e574(0xbe4):
            _0x266dfd = _0x50e574(0x45f);
            break;
        case "Lavras\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x32a);
            break;
        case _0x50e574(0x5ba):
            _0x266dfd = _0x50e574(0x7f9);
            break;
        case "Lindolfo\x20Collor":
            _0x266dfd = _0x50e574(0x5d7);
            break;
        case _0x50e574(0x444):
            _0x266dfd = "6323501";
            break;
        case _0x50e574(0x7bb):
            _0x266dfd = "6323502";
            break;
        case _0x50e574(0x337):
            _0x266dfd = _0x50e574(0xa84);
            break;
        case "Mampituba":
            _0x266dfd = _0x50e574(0x436);
            break;
        case _0x50e574(0x522):
            _0x266dfd = _0x50e574(0x9f1);
            break;
        case _0x50e574(0x4dd):
            _0x266dfd = _0x50e574(0xa05);
            break;
        case "MaratÃ¡":
            _0x266dfd = "6319202";
            break;
        case "Marau":
            _0x266dfd = "6323507";
            break;
        case _0x50e574(0xad0):
            _0x266dfd = _0x50e574(0x47a);
            break;
        case _0x50e574(0x2f5):
            _0x266dfd = "6323509";
            break;
        case _0x50e574(0x1d7):
            _0x266dfd = _0x50e574(0x928);
            break;
        case _0x50e574(0x840):
            _0x266dfd = _0x50e574(0x808);
            break;
        case _0x50e574(0xa66):
            _0x266dfd = "6323511";
            break;
        case _0x50e574(0x301):
            _0x266dfd = _0x50e574(0x8c1);
            break;
        case _0x50e574(0x343):
            _0x266dfd = "6323513";
            break;
        case "Mato\x20Queimado":
            _0x266dfd = _0x50e574(0xa14);
            break;
        case _0x50e574(0x4b0):
            _0x266dfd = _0x50e574(0x4e0);
            break;
        case _0x50e574(0x83d):
            _0x266dfd = _0x50e574(0x57b);
            break;
        case _0x50e574(0x2fb):
            _0x266dfd = _0x50e574(0xbcb);
            break;
        case _0x50e574(0x167):
            _0x266dfd = _0x50e574(0x755);
            break;
        case _0x50e574(0x687):
            _0x266dfd = _0x50e574(0xa63);
            break;
        case _0x50e574(0x3c1):
            _0x266dfd = _0x50e574(0x3e9);
            break;
        case _0x50e574(0xa32):
            _0x266dfd = _0x50e574(0x707);
            break;
        case "MormaÃ§o":
            _0x266dfd = _0x50e574(0x63e);
            break;
        case _0x50e574(0x2be):
            _0x266dfd = "6323519";
            break;
        case _0x50e574(0xb83):
            _0x266dfd = "6323520";
            break;
        case _0x50e574(0x38d):
            _0x266dfd = "6323521";
            break;
        case _0x50e574(0x473):
            _0x266dfd = _0x50e574(0x5d0);
            break;
        case _0x50e574(0x77d):
            _0x266dfd = _0x50e574(0x194);
            break;
        case _0x50e574(0x490):
            _0x266dfd = _0x50e574(0x19b);
            break;
        case _0x50e574(0xa38):
            _0x266dfd = _0x50e574(0x4f3);
            break;
        case "NÃ£o-Me-Toque":
            _0x266dfd = _0x50e574(0x283);
            break;
        case _0x50e574(0xafc):
            _0x266dfd = _0x50e574(0x84a);
            break;
        case "Nonoai":
            _0x266dfd = "6323528";
            break;
        case "Nova\x20Alvorada":
            _0x266dfd = _0x50e574(0x4aa);
            break;
        case _0x50e574(0xb9f):
            _0x266dfd = _0x50e574(0x51c);
            break;
        case _0x50e574(0x313):
            _0x266dfd = _0x50e574(0x3b4);
            break;
        case "Nova\x20Boa\x20Vista":
            _0x266dfd = _0x50e574(0x2fa);
            break;
        case _0x50e574(0x456):
            _0x266dfd = _0x50e574(0x6cd);
            break;
        case _0x50e574(0x24a):
            _0x266dfd = "6319144";
            break;
        case "Nova\x20EsperanÃ§a\x20do\x20Sul":
            _0x266dfd = "6323532";
            break;
        case "Nova\x20Hartz":
            _0x266dfd = _0x50e574(0x90c);
            break;
        case _0x50e574(0xa2c):
            _0x266dfd = _0x50e574(0x240);
            break;
        case _0x50e574(0x4b4):
            _0x266dfd = _0x50e574(0xa2e);
            break;
        case _0x50e574(0x179):
            _0x266dfd = _0x50e574(0x9ee);
            break;
        case _0x50e574(0x2b9):
            _0x266dfd = _0x50e574(0xa1d);
            break;
        case "Nova\x20Ramada":
            _0x266dfd = "6323538";
            break;
        case "Nova\x20Roma\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x59f);
            break;
        case _0x50e574(0x4c1):
            _0x266dfd = _0x50e574(0x507);
            break;
        case "Novo\x20Cabrais":
            _0x266dfd = _0x50e574(0x308);
            break;
        case _0x50e574(0xbc0):
            _0x266dfd = "6324365";
            break;
        case _0x50e574(0x7ce):
            _0x266dfd = _0x50e574(0x18c);
            break;
        case _0x50e574(0x9c6):
            _0x266dfd = "6323543";
            break;
        case _0x50e574(0x3e3):
            _0x266dfd = _0x50e574(0xa19);
            break;
        case "Novo\x20Barreiro":
            _0x266dfd = _0x50e574(0x35f);
            break;
        case _0x50e574(0x9e6):
            _0x266dfd = _0x50e574(0x380);
            break;
        case _0x50e574(0x3d1):
            _0x266dfd = "6323546";
            break;
        case _0x50e574(0x9aa):
            _0x266dfd = "6323547";
            break;
        case _0x50e574(0xbe6):
            _0x266dfd = _0x50e574(0x69a);
            break;
        case _0x50e574(0x916):
            _0x266dfd = "6323548";
            break;
        case _0x50e574(0x512):
            _0x266dfd = _0x50e574(0x31e);
            break;
        case _0x50e574(0xb1b):
            _0x266dfd = _0x50e574(0x7e5);
            break;
        case "ParaÃ­":
            _0x266dfd = "6323551";
            break;
        case _0x50e574(0x4c0):
            _0x266dfd = _0x50e574(0x673);
            break;
        case "Pareci\x20Novo":
            _0x266dfd = "6323553";
            break;
        case "ParobÃ©":
            _0x266dfd = _0x50e574(0x1f9);
            break;
        case _0x50e574(0x1f0):
            _0x266dfd = _0x50e574(0xb55);
            break;
        case _0x50e574(0x99f):
            _0x266dfd = _0x50e574(0x751);
            break;
        case "Passo\x20Fundo":
            _0x266dfd = "6323557";
            break;
        case _0x50e574(0x8d0):
            _0x266dfd = _0x50e574(0xbe7);
            break;
        case _0x50e574(0x333):
            _0x266dfd = _0x50e574(0x544);
            break;
        case _0x50e574(0x3ba):
            _0x266dfd = _0x50e574(0x3e5);
            break;
        case _0x50e574(0x7b8):
            _0x266dfd = "6323559";
            break;
        case _0x50e574(0x7e7):
            _0x266dfd = _0x50e574(0xa41);
            break;
        case _0x50e574(0xa82):
            _0x266dfd = "3454242";
            break;
        case _0x50e574(0x590):
            _0x266dfd = _0x50e574(0x799);
            break;
        case _0x50e574(0x27a):
            _0x266dfd = _0x50e574(0x455);
            break;
        case _0x50e574(0x783):
            _0x266dfd = _0x50e574(0x4d9);
            break;
        case "Pinhal\x20Grande":
            _0x266dfd = _0x50e574(0x97a);
            break;
        case _0x50e574(0x5fb):
            _0x266dfd = _0x50e574(0xa15);
            break;
        case _0x50e574(0x9cc):
            _0x266dfd = _0x50e574(0xb96);
            break;
        case "Pinto\x20Bandeira":
            _0x266dfd = "8581574";
            break;
        case _0x50e574(0x747):
            _0x266dfd = "6323565";
            break;
        case _0x50e574(0x200):
            _0x266dfd = _0x50e574(0x681);
            break;
        case _0x50e574(0x553):
            _0x266dfd = _0x50e574(0xad3);
            break;
        case _0x50e574(0x756):
            _0x266dfd = _0x50e574(0x91a);
            break;
        case "PontÃ£o":
            _0x266dfd = _0x50e574(0x57c);
            break;
        case _0x50e574(0xa6a):
            _0x266dfd = _0x50e574(0x254);
            break;
        case _0x50e574(0x656):
            _0x266dfd = _0x50e574(0x78e);
            break;
        case _0x50e574(0x738):
            _0x266dfd = _0x50e574(0x172);
            break;
        case _0x50e574(0xabf):
            _0x266dfd = "6323572";
            break;
        case "Porto\x20MauÃ¡":
            _0x266dfd = _0x50e574(0x6c6);
            break;
        case _0x50e574(0xb69):
            _0x266dfd = _0x50e574(0x390);
            break;
        case _0x50e574(0x2ef):
            _0x266dfd = _0x50e574(0x66d);
            break;
        case _0x50e574(0x545):
            _0x266dfd = _0x50e574(0x478);
            break;
        case _0x50e574(0x7d9):
            _0x266dfd = "6323577";
            break;
        case "Progresso":
            _0x266dfd = _0x50e574(0x724);
            break;
        case _0x50e574(0x7be):
            _0x266dfd = _0x50e574(0x552);
            break;
        case _0x50e574(0x581):
            _0x266dfd = _0x50e574(0x5ff);
            break;
        case _0x50e574(0xa3e):
            _0x266dfd = _0x50e574(0x2c9);
            break;
        case _0x50e574(0x35c):
            _0x266dfd = "6319189";
            break;
        case "Quevedos":
            _0x266dfd = _0x50e574(0x8b9);
            break;
        case _0x50e574(0x9b7):
            _0x266dfd = _0x50e574(0x8da);
            break;
        case _0x50e574(0x850):
            _0x266dfd = "6323583";
            break;
        case _0x50e574(0x4b9):
            _0x266dfd = _0x50e574(0x173);
            break;
        case _0x50e574(0x3cc):
            _0x266dfd = "6323584";
            break;
        case _0x50e574(0x6ba):
            _0x266dfd = _0x50e574(0x222);
            break;
        case _0x50e574(0x859):
            _0x266dfd = _0x50e574(0xb04);
            break;
        case "Rio\x20Pardo":
            _0x266dfd = _0x50e574(0xb07);
            break;
        case _0x50e574(0xaea):
            _0x266dfd = _0x50e574(0x8f6);
            break;
        case "Roca\x20Sales":
            _0x266dfd = _0x50e574(0x7bd);
            break;
        case _0x50e574(0x476):
            _0x266dfd = _0x50e574(0x761);
            break;
        case _0x50e574(0x668):
            _0x266dfd = _0x50e574(0x92b);
            break;
        case _0x50e574(0x8a0):
            _0x266dfd = "6323589";
            break;
        case _0x50e574(0x353):
            _0x266dfd = _0x50e574(0x822);
            break;
        case "Rondinha":
            _0x266dfd = _0x50e574(0x8ff);
            break;
        case _0x50e574(0x3ad):
            _0x266dfd = _0x50e574(0xae7);
            break;
        case _0x50e574(0x43c):
            _0x266dfd = _0x50e574(0x8d9);
            break;
        case _0x50e574(0x89a):
            _0x266dfd = _0x50e574(0x3b9);
            break;
        case "Saldanha\x20Marinho":
            _0x266dfd = _0x50e574(0x306);
            break;
        case _0x50e574(0xa77):
            _0x266dfd = _0x50e574(0x2af);
            break;
        case _0x50e574(0xb6e):
            _0x266dfd = _0x50e574(0x94f);
            break;
        case "Salvador\x20do\x20Sul":
            _0x266dfd = "6319185";
            break;
        case _0x50e574(0x49e):
            _0x266dfd = "6323597";
            break;
        case _0x50e574(0x6dd):
            _0x266dfd = _0x50e574(0x3c8);
            break;
        case _0x50e574(0x639):
            _0x266dfd = _0x50e574(0x8e5);
            break;
        case _0x50e574(0x346):
            _0x266dfd = "6323599";
            break;
        case _0x50e574(0x217):
            _0x266dfd = _0x50e574(0x873);
            break;
        case _0x50e574(0xacd):
            _0x266dfd = _0x50e574(0x82f);
            break;
        case _0x50e574(0x1c5):
            _0x266dfd = _0x50e574(0x863);
            break;
        case _0x50e574(0x504):
            _0x266dfd = "6319184";
            break;
        case _0x50e574(0x593):
            _0x266dfd = _0x50e574(0xbbd);
            break;
        case _0x50e574(0x712):
            _0x266dfd = "6323603";
            break;
        case _0x50e574(0x523):
            _0x266dfd = _0x50e574(0x20a);
            break;
        case _0x50e574(0x3e7):
            _0x266dfd = _0x50e574(0x428);
            break;
        case _0x50e574(0x2c2):
            _0x266dfd = _0x50e574(0xaba);
            break;
        case _0x50e574(0xbdf):
            _0x266dfd = _0x50e574(0xb0c);
            break;
        case _0x50e574(0x91e):
            _0x266dfd = _0x50e574(0xafa);
            break;
        case _0x50e574(0x832):
            _0x266dfd = _0x50e574(0x56c);
            break;
        case "Santo\x20AntÃ´nio\x20da\x20Patrulha":
            _0x266dfd = _0x50e574(0xaa3);
            break;
        case _0x50e574(0x458):
            _0x266dfd = _0x50e574(0x163);
            break;
        case "Santo\x20AntÃ´nio\x20do\x20Planalto":
            _0x266dfd = "6323611";
            break;
        case _0x50e574(0x9f7):
            _0x266dfd = _0x50e574(0x9dc);
            break;
        case _0x50e574(0x602):
            _0x266dfd = "6323613";
            break;
        case _0x50e574(0x919):
            _0x266dfd = _0x50e574(0x8cc);
            break;
        case _0x50e574(0x351):
            _0x266dfd = _0x50e574(0x894);
            break;
        case _0x50e574(0xa76):
            _0x266dfd = _0x50e574(0xadc);
            break;
        case "SÃ£o\x20Francisco\x20de\x20Assis":
            _0x266dfd = _0x50e574(0x309);
            break;
        case _0x50e574(0x63a):
            _0x266dfd = "3449120";
            break;
        case _0x50e574(0x71c):
            _0x266dfd = _0x50e574(0x9cb);
            break;
        case "SÃ£o\x20JerÃ´nimo":
            _0x266dfd = "6323618";
            break;
        case _0x50e574(0xb27):
            _0x266dfd = _0x50e574(0x16d);
            break;
        case _0x50e574(0xb08):
            _0x266dfd = _0x50e574(0xba1);
            break;
        case _0x50e574(0xb12):
            _0x266dfd = _0x50e574(0x288);
            break;
        case _0x50e574(0x168):
            _0x266dfd = "6323622";
            break;
        case _0x50e574(0x807):
            _0x266dfd = _0x50e574(0x8d2);
            break;
        case _0x50e574(0x8b1):
            _0x266dfd = _0x50e574(0x9f0);
            break;
        case _0x50e574(0x85a):
            _0x266dfd = _0x50e574(0x9da);
            break;
        case "SÃ£o\x20JosÃ©\x20do\x20Norte":
            _0x266dfd = "6323626";
            break;
        case _0x50e574(0x7e3):
            _0x266dfd = "6323627";
            break;
        case _0x50e574(0x661):
            _0x266dfd = _0x50e574(0xb65);
            break;
        case _0x50e574(0x676):
            _0x266dfd = "6323628";
            break;
        case _0x50e574(0x5d2):
            _0x266dfd = "6323629";
            break;
        case "SÃ£o\x20LourenÃ§o\x20do\x20Sul":
            _0x266dfd = "6323630";
            break;
        case "SÃ£o\x20Luiz\x20Gonzaga":
            _0x266dfd = "6319170";
            break;
        case _0x50e574(0xa4f):
            _0x266dfd = _0x50e574(0xaa1);
            break;
        case _0x50e574(0x9ca):
            _0x266dfd = _0x50e574(0xb85);
            break;
        case _0x50e574(0x472):
            _0x266dfd = _0x50e574(0xaff);
            break;
        case _0x50e574(0x1d8):
            _0x266dfd = _0x50e574(0x9ef);
            break;
        case _0x50e574(0x521):
            _0x266dfd = _0x50e574(0x6a4);
            break;
        case _0x50e574(0x2d7):
            _0x266dfd = _0x50e574(0x49c);
            break;
        case "SÃ£o\x20Pedro\x20da\x20Serra":
            _0x266dfd = "6323636";
            break;
        case _0x50e574(0x3fd):
            _0x266dfd = _0x50e574(0x4f4);
            break;
        case _0x50e574(0x23e):
            _0x266dfd = "6323637";
            break;
        case _0x50e574(0x468):
            _0x266dfd = "6323638";
            break;
        case _0x50e574(0x8dc):
            _0x266dfd = _0x50e574(0x256);
            break;
        case "SÃ£o\x20SepÃ©":
            _0x266dfd = "6323640";
            break;
        case _0x50e574(0xc01):
            _0x266dfd = _0x50e574(0x8b7);
            break;
        case _0x50e574(0x2da):
            _0x266dfd = _0x50e574(0x572);
            break;
        case _0x50e574(0x20e):
            _0x266dfd = _0x50e574(0xb24);
            break;
        case "SÃ£o\x20Vendelino":
            _0x266dfd = _0x50e574(0x68d);
            break;
        case _0x50e574(0xc15):
            _0x266dfd = _0x50e574(0xa69);
            break;
        case _0x50e574(0x195):
            _0x266dfd = _0x50e574(0x300);
            break;
        case "Sapucaia\x20do\x20Sul":
            _0x266dfd = _0x50e574(0xb51);
            break;
        case _0x50e574(0x983):
            _0x266dfd = _0x50e574(0x314);
            break;
        case _0x50e574(0xb91):
            _0x266dfd = _0x50e574(0x9c1);
            break;
        case _0x50e574(0x3a6):
            _0x266dfd = _0x50e574(0x2a6);
            break;
        case "Segredo":
            _0x266dfd = _0x50e574(0xace);
            break;
        case "Selbach":
            _0x266dfd = _0x50e574(0xa9b);
            break;
        case _0x50e574(0x204):
            _0x266dfd = _0x50e574(0x9bf);
            break;
        case _0x50e574(0x9e7):
            _0x266dfd = _0x50e574(0x350);
            break;
        case "Serafina\x20CorrÃªa":
            _0x266dfd = _0x50e574(0x895);
            break;
        case _0x50e574(0x8ac):
            _0x266dfd = _0x50e574(0x621);
            break;
        case _0x50e574(0x954):
            _0x266dfd = _0x50e574(0x837);
            break;
        case "SertÃ£o\x20Santana":
            _0x266dfd = _0x50e574(0x58c);
            break;
        case _0x50e574(0x6de):
            _0x266dfd = _0x50e574(0x42f);
            break;
        case _0x50e574(0xb94):
            _0x266dfd = _0x50e574(0x931);
            break;
        case _0x50e574(0x4c6):
            _0x266dfd = _0x50e574(0x1ae);
            break;
        case _0x50e574(0x59e):
            _0x266dfd = _0x50e574(0xa4a);
            break;
        case _0x50e574(0xb71):
            _0x266dfd = _0x50e574(0xb2e);
            break;
        case _0x50e574(0x1c7):
            _0x266dfd = _0x50e574(0x7a1);
            break;
        case _0x50e574(0x47e):
            _0x266dfd = _0x50e574(0x9ce);
            break;
        case "Tapejara":
            _0x266dfd = _0x50e574(0x55a);
            break;
        case _0x50e574(0xb4d):
            _0x266dfd = _0x50e574(0x3b2);
            break;
        case _0x50e574(0x530):
            _0x266dfd = _0x50e574(0x1dd);
            break;
        case _0x50e574(0x90a):
            _0x266dfd = _0x50e574(0x218);
            break;
        case _0x50e574(0xbfc):
            _0x266dfd = _0x50e574(0x948);
            break;
        case _0x50e574(0x68c):
            _0x266dfd = "6323668";
            break;
        case _0x50e574(0x74c):
            _0x266dfd = _0x50e574(0x9f5);
            break;
        case "Tenente\x20Portela":
            _0x266dfd = _0x50e574(0x4de);
            break;
        case _0x50e574(0x6b2):
            _0x266dfd = _0x50e574(0x3ff);
            break;
        case "TeutÃ´nia":
            _0x266dfd = _0x50e574(0xbb5);
            break;
        case _0x50e574(0x84e):
            _0x266dfd = _0x50e574(0x6ac);
            break;
        case _0x50e574(0x27b):
            _0x266dfd = "6323671";
            break;
        case _0x50e574(0x78c):
            _0x266dfd = _0x50e574(0x225);
            break;
        case _0x50e574(0xbf8):
            _0x266dfd = _0x50e574(0x5a5);
            break;
        case "TramandaÃ­":
            _0x266dfd = _0x50e574(0x605);
            break;
        case "Travesseiro":
            _0x266dfd = _0x50e574(0xb68);
            break;
        case _0x50e574(0x36f):
            _0x266dfd = "6323676";
            break;
        case _0x50e574(0x946):
            _0x266dfd = "6323677";
            break;
        case _0x50e574(0x57e):
            _0x266dfd = _0x50e574(0x302);
            break;
        case _0x50e574(0x7f2):
            _0x266dfd = _0x50e574(0x8a3);
            break;
        case _0x50e574(0x47b):
            _0x266dfd = "6323680";
            break;
        case _0x50e574(0x929):
            _0x266dfd = _0x50e574(0xa74);
            break;
        case _0x50e574(0x558):
            _0x266dfd = _0x50e574(0x84c);
            break;
        case _0x50e574(0x76b):
            _0x266dfd = "6323683";
            break;
        case "Triunfo":
            _0x266dfd = _0x50e574(0x69b);
            break;
        case _0x50e574(0x255):
            _0x266dfd = _0x50e574(0x7f7);
            break;
        case _0x50e574(0x1d5):
            _0x266dfd = _0x50e574(0xb40);
            break;
        case _0x50e574(0x401):
            _0x266dfd = _0x50e574(0x4ee);
            break;
        case _0x50e574(0x98d):
            _0x266dfd = _0x50e574(0xa3f);
            break;
        case _0x50e574(0x330):
            _0x266dfd = _0x50e574(0x745);
            break;
        case "Tuparendi":
            _0x266dfd = _0x50e574(0x591);
            break;
        case _0x50e574(0x356):
            _0x266dfd = "6323691";
            break;
        case "Ubiretama":
            _0x266dfd = _0x50e574(0xa0d);
            break;
        case _0x50e574(0xb8b):
            _0x266dfd = _0x50e574(0x263);
            break;
        case "Unistalda":
            _0x266dfd = _0x50e574(0x578);
            break;
        case _0x50e574(0x171):
            _0x266dfd = _0x50e574(0xc23);
            break;
        case "Vacaria":
            _0x266dfd = "6323696";
            break;
        case _0x50e574(0x41e):
            _0x266dfd = _0x50e574(0x7d6);
            break;
        case _0x50e574(0x6d5):
            _0x266dfd = "6323698";
            break;
        case _0x50e574(0xc1f):
            _0x266dfd = _0x50e574(0x845);
            break;
        case _0x50e574(0x7a6):
            _0x266dfd = "6323700";
            break;
        case _0x50e574(0x84d):
            _0x266dfd = _0x50e574(0x19a);
            break;
        case _0x50e574(0x722):
            _0x266dfd = "6323702";
            break;
        case _0x50e574(0x64f):
            _0x266dfd = _0x50e574(0x554);
            break;
        case _0x50e574(0x358):
            _0x266dfd = "6323704";
            break;
        case "Viadutos":
            _0x266dfd = _0x50e574(0x93f);
            break;
        case _0x50e574(0x834):
            _0x266dfd = _0x50e574(0x3a5);
            break;
        case _0x50e574(0x4bc):
            _0x266dfd = _0x50e574(0x2c0);
            break;
        case _0x50e574(0x5e8):
            _0x266dfd = "6324131";
            break;
        case "Vila\x20Flores":
            _0x266dfd = _0x50e574(0xab4);
            break;
        case "Vila\x20LÃ¢ngaro":
            _0x266dfd = _0x50e574(0x77e);
            break;
        case _0x50e574(0x30e):
            _0x266dfd = "6323710";
            break;
        case "Vila\x20Nova\x20do\x20Sul":
            _0x266dfd = "6323711";
            break;
        case _0x50e574(0xbc7):
            _0x266dfd = _0x50e574(0xae9);
            break;
        case "Vista\x20Alegre\x20do\x20Prata":
            _0x266dfd = _0x50e574(0x99e);
            break;
        case _0x50e574(0x8d4):
            _0x266dfd = _0x50e574(0x398);
            break;
        case _0x50e574(0x9f3):
            _0x266dfd = _0x50e574(0xbf4);
            break;
        case "Westfalia":
            _0x266dfd = "6319174";
            break;
        case _0x50e574(0x88f):
            _0x266dfd = "6323716";
            break;
        case _0x50e574(0x52b):
            _0x266dfd = _0x50e574(0x224);
            break;
        case _0x50e574(0x80a):
            _0x266dfd = _0x50e574(0xa5f);
            break;
        case "AdrianÃ³polis":
            _0x266dfd = "6322660";
            break;
        case "Agudos\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x811);
            break;
        case _0x50e574(0x92d):
            _0x266dfd = "6322662";
            break;
        case _0x50e574(0x772):
            _0x266dfd = _0x50e574(0xb3b);
            break;
        case _0x50e574(0x72b):
            _0x266dfd = _0x50e574(0xaed);
            break;
        case "Alto\x20ParaÃ­so":
            _0x266dfd = _0x50e574(0x80d);
            break;
        case _0x50e574(0x43b):
            _0x266dfd = "6322665";
            break;
        case _0x50e574(0x72d):
            _0x266dfd = _0x50e574(0x611);
            break;
        case _0x50e574(0x23d):
            _0x266dfd = "6322667";
            break;
        case _0x50e574(0x482):
            _0x266dfd = "6322668";
            break;
        case _0x50e574(0x903):
            _0x266dfd = _0x50e574(0x1c0);
            break;
        case _0x50e574(0x758):
            _0x266dfd = _0x50e574(0xb57);
            break;
        case _0x50e574(0x713):
            _0x266dfd = _0x50e574(0x94b);
            break;
        case _0x50e574(0x660):
            _0x266dfd = _0x50e574(0x54b);
            break;
        case "Antonina":
            _0x266dfd = _0x50e574(0x4d2);
            break;
        case _0x50e574(0x335):
            _0x266dfd = _0x50e574(0x161);
            break;
        case _0x50e574(0x6b8):
            _0x266dfd = _0x50e574(0x71d);
            break;
        case _0x50e574(0x68f):
            _0x266dfd = "6322677";
            break;
        case _0x50e574(0x789):
            _0x266dfd = _0x50e574(0x318);
            break;
        case "Araruna":
            _0x266dfd = _0x50e574(0xa6f);
            break;
        case _0x50e574(0xb2f):
            _0x266dfd = _0x50e574(0x6e0);
            break;
        case _0x50e574(0x935):
            _0x266dfd = _0x50e574(0x396);
            break;
        case _0x50e574(0x6ed):
            _0x266dfd = _0x50e574(0x7b9);
            break;
        case _0x50e574(0x5b3):
            _0x266dfd = "6322683";
            break;
        case _0x50e574(0x887):
            _0x266dfd = _0x50e574(0x734);
            break;
        case _0x50e574(0xa9c):
            _0x266dfd = _0x50e574(0x355);
            break;
        case "Balsa\x20Nova":
            _0x266dfd = _0x50e574(0x377);
            break;
        case _0x50e574(0xb66):
            _0x266dfd = _0x50e574(0x201);
            break;
        case _0x50e574(0x99d):
            _0x266dfd = _0x50e574(0x996);
            break;
        case _0x50e574(0xbd8):
            _0x266dfd = _0x50e574(0x169);
            break;
        case _0x50e574(0xa3d):
            _0x266dfd = _0x50e574(0x359);
            break;
        case _0x50e574(0x7bc):
            _0x266dfd = "6322691";
            break;
        case _0x50e574(0x3de):
            _0x266dfd = _0x50e574(0x339);
            break;
        case _0x50e574(0x672):
            _0x266dfd = "6322693";
            break;
        case "Boa\x20EsperanÃ§a":
            _0x266dfd = _0x50e574(0xbeb);
            break;
        case _0x50e574(0x392):
            _0x266dfd = _0x50e574(0x216);
            break;
        case _0x50e574(0x34b):
            _0x266dfd = _0x50e574(0x741);
            break;
        case "Boa\x20Vista\x20da\x20Aparecida":
            _0x266dfd = _0x50e574(0x827);
            break;
        case _0x50e574(0x644):
            _0x266dfd = _0x50e574(0xb8e);
            break;
        case _0x50e574(0x615):
            _0x266dfd = _0x50e574(0x985);
            break;
        case _0x50e574(0x3d5):
            _0x266dfd = _0x50e574(0x2de);
            break;
        case _0x50e574(0xb86):
            _0x266dfd = "6322701";
            break;
        case "BorrazÃ³polis":
            _0x266dfd = _0x50e574(0x8e9);
            break;
        case _0x50e574(0x162):
            _0x266dfd = _0x50e574(0xb47);
            break;
        case _0x50e574(0x2f6):
            _0x266dfd = _0x50e574(0x30a);
            break;
        case _0x50e574(0x650):
            _0x266dfd = _0x50e574(0x196);
            break;
        case _0x50e574(0x1f3):
            _0x266dfd = _0x50e574(0x771);
            break;
        case "Cafeara":
            _0x266dfd = _0x50e574(0x28b);
            break;
        case _0x50e574(0x56f):
            _0x266dfd = _0x50e574(0x400);
            break;
        case _0x50e574(0x4ea):
            _0x266dfd = _0x50e574(0x559);
            break;
        case _0x50e574(0x5c4):
            _0x266dfd = _0x50e574(0x99a);
            break;
        case _0x50e574(0x513):
            _0x266dfd = "6322710";
            break;
        case _0x50e574(0x858):
            _0x266dfd = _0x50e574(0x437);
            break;
        case _0x50e574(0x479):
            _0x266dfd = "6322711";
            break;
        case _0x50e574(0x66a):
            _0x266dfd = "6322712";
            break;
        case _0x50e574(0x296):
            _0x266dfd = _0x50e574(0x1ab);
            break;
        case _0x50e574(0x8de):
            _0x266dfd = _0x50e574(0x839);
            break;
        case _0x50e574(0xc20):
            _0x266dfd = _0x50e574(0xa65);
            break;
        case "Campo\x20do\x20Tenente":
            _0x266dfd = "6322716";
            break;
        case _0x50e574(0x967):
            _0x266dfd = _0x50e574(0xc21);
            break;
        case "Campo\x20Magro":
            _0x266dfd = _0x50e574(0x2b1);
            break;
        case _0x50e574(0x857):
            _0x266dfd = _0x50e574(0x8f9);
            break;
        case _0x50e574(0x576):
            _0x266dfd = _0x50e574(0x768);
            break;
        case _0x50e574(0xb13):
            _0x266dfd = _0x50e574(0x97f);
            break;
        case "Capanema":
            _0x266dfd = _0x50e574(0xa72);
            break;
        case _0x50e574(0x26d):
            _0x266dfd = _0x50e574(0xc18);
            break;
        case _0x50e574(0x419):
            _0x266dfd = _0x50e574(0xa0e);
            break;
        case _0x50e574(0x8b6):
            _0x266dfd = "6322726";
            break;
        case _0x50e574(0x59c):
            _0x266dfd = _0x50e574(0x231);
            break;
        case _0x50e574(0x5b4):
            _0x266dfd = _0x50e574(0xc27);
            break;
        case "Catanduvas":
            _0x266dfd = "6322729";
            break;
        case _0x50e574(0x69f):
            _0x266dfd = _0x50e574(0xc13);
            break;
        case _0x50e574(0x601):
            _0x266dfd = _0x50e574(0x6c9);
            break;
        case _0x50e574(0x94c):
            _0x266dfd = _0x50e574(0xbcf);
            break;
        case "Cianorte":
            _0x266dfd = _0x50e574(0x29a);
            break;
        case _0x50e574(0x2e3):
            _0x266dfd = _0x50e574(0x193);
            break;
        case _0x50e574(0x893):
            _0x266dfd = "6322736";
            break;
        case "Colombo":
            _0x266dfd = _0x50e574(0x402);
            break;
        case _0x50e574(0x6b0):
            _0x266dfd = _0x50e574(0x565);
            break;
        case _0x50e574(0x8cb):
            _0x266dfd = _0x50e574(0x30c);
            break;
        case _0x50e574(0x389):
            _0x266dfd = _0x50e574(0x655);
            break;
        case _0x50e574(0x331):
            _0x266dfd = _0x50e574(0x3d9);
            break;
        case "CorbÃ©lia":
            _0x266dfd = "6322742";
            break;
        case _0x50e574(0x2a7):
            _0x266dfd = _0x50e574(0x483);
            break;
        case _0x50e574(0x459):
            _0x266dfd = _0x50e574(0x261);
            break;
        case _0x50e574(0x460):
            _0x266dfd = _0x50e574(0x7c7);
            break;
        case _0x50e574(0x68a):
            _0x266dfd = _0x50e574(0xbf0);
            break;
        case _0x50e574(0x843):
            _0x266dfd = "6322750";
            break;
        case _0x50e574(0x831):
            _0x266dfd = _0x50e574(0x538);
            break;
        case "Cruzeiro\x20do\x20Oeste":
            _0x266dfd = _0x50e574(0x1f2);
            break;
        case _0x50e574(0x492):
            _0x266dfd = _0x50e574(0xb67);
            break;
        case _0x50e574(0xb48):
            _0x266dfd = _0x50e574(0x65c);
            break;
        case _0x50e574(0x3a4):
            _0x266dfd = _0x50e574(0x22c);
            break;
        case _0x50e574(0x3b1):
            _0x266dfd = _0x50e574(0x5fc);
            break;
        case "Diamante\x20do\x20Norte":
            _0x266dfd = _0x50e574(0x32d);
            break;
        case _0x50e574(0x2c5):
            _0x266dfd = "6322755";
            break;
        case _0x50e574(0x68b):
            _0x266dfd = _0x50e574(0xa18);
            break;
        case _0x50e574(0x62b):
            _0x266dfd = _0x50e574(0x85b);
            break;
        case "Doutor\x20Camargo":
            _0x266dfd = _0x50e574(0x1bc);
            break;
        case _0x50e574(0x6e3):
            _0x266dfd = _0x50e574(0x344);
            break;
        case _0x50e574(0x6e2):
            _0x266dfd = _0x50e574(0x596);
            break;
        case _0x50e574(0x43f):
            _0x266dfd = _0x50e574(0x977);
            break;
        case _0x50e574(0xb59):
            _0x266dfd = _0x50e574(0xbd2);
            break;
        case _0x50e574(0x1eb):
            _0x266dfd = _0x50e574(0xa6b);
            break;
        case "EspigÃ£o\x20Alto\x20do\x20IguaÃ§u":
            _0x266dfd = _0x50e574(0x23f);
            break;
        case _0x50e574(0x4df):
            _0x266dfd = "6322768";
            break;
        case "Farol":
            _0x266dfd = _0x50e574(0x6a6);
            break;
        case "Faxinal":
            _0x266dfd = _0x50e574(0xc19);
            break;
        case _0x50e574(0x8fe):
            _0x266dfd = _0x50e574(0x5f5);
            break;
        case "Fernandes\x20Pinheiro":
            _0x266dfd = _0x50e574(0x519);
            break;
        case _0x50e574(0x6fe):
            _0x266dfd = _0x50e574(0x5e7);
            break;
        case "FlÃ³rida":
            _0x266dfd = _0x50e574(0x8c8);
            break;
        case _0x50e574(0x206):
            _0x266dfd = _0x50e574(0x297);
            break;
        case "FloraÃ­":
            _0x266dfd = _0x50e574(0x598);
            break;
        case _0x50e574(0x43a):
            _0x266dfd = _0x50e574(0x80f);
            break;
        case _0x50e574(0xba6):
            _0x266dfd = "6322774";
            break;
        case _0x50e574(0xa9a):
            _0x266dfd = _0x50e574(0x65b);
            break;
        case _0x50e574(0x279):
            _0x266dfd = _0x50e574(0xa20);
            break;
        case _0x50e574(0xbf1):
            _0x266dfd = _0x50e574(0x44a);
            break;
        case _0x50e574(0x1ad):
            _0x266dfd = "6322778";
            break;
        case _0x50e574(0x901):
            _0x266dfd = "6322779";
            break;
        case _0x50e574(0x890):
            _0x266dfd = _0x50e574(0x949);
            break;
        case _0x50e574(0xb58):
            _0x266dfd = _0x50e574(0x17e);
            break;
        case "GoioerÃª":
            _0x266dfd = "6322783";
            break;
        case _0x50e574(0x248):
            _0x266dfd = "6322784";
            break;
        case "Grandes\x20Rios":
            _0x266dfd = "6322785";
            break;
        case _0x50e574(0x997):
            _0x266dfd = _0x50e574(0x26e);
            break;
        case _0x50e574(0x2f0):
            _0x266dfd = _0x50e574(0x5aa);
            break;
        case _0x50e574(0x75c):
            _0x266dfd = _0x50e574(0x18d);
            break;
        case _0x50e574(0x4f0):
            _0x266dfd = _0x50e574(0x174);
            break;
        case _0x50e574(0xab0):
            _0x266dfd = _0x50e574(0x48c);
            break;
        case _0x50e574(0x69d):
            _0x266dfd = _0x50e574(0xbab);
            break;
        case _0x50e574(0x5a6):
            _0x266dfd = _0x50e574(0x1e5);
            break;
        case _0x50e574(0x63d):
            _0x266dfd = "6322793";
            break;
        case _0x50e574(0x3a2):
            _0x266dfd = _0x50e574(0x600);
            break;
        case _0x50e574(0x474):
            _0x266dfd = "6322795";
            break;
        case _0x50e574(0x750):
            _0x266dfd = "6322796";
            break;
        case "Ibaiti":
            _0x266dfd = _0x50e574(0x987);
            break;
        case _0x50e574(0x81e):
            _0x266dfd = _0x50e574(0x340);
            break;
        case "IbiporÃ£":
            _0x266dfd = _0x50e574(0xb6f);
            break;
        case "IcaraÃ­ma":
            _0x266dfd = _0x50e574(0x3bb);
            break;
        case _0x50e574(0x9d7):
            _0x266dfd = _0x50e574(0x6a1);
            break;
        case "Iguatu":
            _0x266dfd = "6324250";
            break;
        case _0x50e574(0x6e5):
            _0x266dfd = _0x50e574(0x924);
            break;
        case "Imbituva":
            _0x266dfd = "6322803";
            break;
        case "InÃ¡cio\x20Martins":
            _0x266dfd = "6322804";
            break;
        case "InajÃ¡":
            _0x266dfd = _0x50e574(0x1d1);
            break;
        case _0x50e574(0x40d):
            _0x266dfd = _0x50e574(0xad8);
            break;
        case _0x50e574(0xa53):
            _0x266dfd = _0x50e574(0x86e);
            break;
        case _0x50e574(0xb7b):
            _0x266dfd = _0x50e574(0x648);
            break;
        case _0x50e574(0x81f):
            _0x266dfd = "6322809";
            break;
        case _0x50e574(0x7a8):
            _0x266dfd = _0x50e574(0x52c);
            break;
        case _0x50e574(0x383):
            _0x266dfd = _0x50e574(0x21c);
            break;
        case _0x50e574(0xb02):
            _0x266dfd = _0x50e574(0xbf3);
            break;
        case _0x50e574(0xb5c):
            _0x266dfd = "6322812";
            break;
        case _0x50e574(0x697):
            _0x266dfd = _0x50e574(0x230);
            break;
        case _0x50e574(0x421):
            _0x266dfd = _0x50e574(0x271);
            break;
        case "ItambaracÃ¡":
            _0x266dfd = "6322814";
            break;
        case _0x50e574(0xb21):
            _0x266dfd = _0x50e574(0x2d9);
            break;
        case _0x50e574(0xb0d):
            _0x266dfd = _0x50e574(0x39e);
            break;
        case "IvaiporÃ£":
            _0x266dfd = "6319116";
            break;
        case _0x50e574(0x8e6):
            _0x266dfd = "6322819";
            break;
        case "Ivatuba":
            _0x266dfd = _0x50e574(0x979);
            break;
        case "Jaboti":
            _0x266dfd = "6322821";
            break;
        case _0x50e574(0x8f1):
            _0x266dfd = _0x50e574(0x4cc);
            break;
        case _0x50e574(0x514):
            _0x266dfd = _0x50e574(0x8ef);
            break;
        case _0x50e574(0x9c4):
            _0x266dfd = _0x50e574(0x6a7);
            break;
        case _0x50e574(0x1c2):
            _0x266dfd = _0x50e574(0x461);
            break;
        case _0x50e574(0xa60):
            _0x266dfd = _0x50e574(0x588);
            break;
        case _0x50e574(0x26c):
            _0x266dfd = _0x50e574(0x27f);
            break;
        case _0x50e574(0x386):
            _0x266dfd = _0x50e574(0x5b7);
            break;
        case _0x50e574(0x95e):
            _0x266dfd = _0x50e574(0x2f2);
            break;
        case "Jardim\x20Olinda":
            _0x266dfd = _0x50e574(0x46a);
            break;
        case _0x50e574(0xa2d):
            _0x266dfd = "6322831";
            break;
        case _0x50e574(0x93a):
            _0x266dfd = _0x50e574(0x45b);
            break;
        case _0x50e574(0x292):
            _0x266dfd = _0x50e574(0xb0f);
            break;
        case _0x50e574(0x911):
            _0x266dfd = _0x50e574(0xb05);
            break;
        case _0x50e574(0x2b2):
            _0x266dfd = _0x50e574(0x820);
            break;
        case _0x50e574(0xb3c):
            _0x266dfd = "6322836";
            break;
        case "KalorÃ©":
            _0x266dfd = _0x50e574(0x253);
            break;
        case _0x50e574(0x78b):
            _0x266dfd = _0x50e574(0x729);
            break;
        case "Laranjal":
            _0x266dfd = _0x50e574(0x50b);
            break;
        case _0x50e574(0x327):
            _0x266dfd = "6322840";
            break;
        case _0x50e574(0x2c8):
            _0x266dfd = _0x50e574(0x868);
            break;
        case _0x50e574(0x3c3):
            _0x266dfd = _0x50e574(0x1fe);
            break;
        case _0x50e574(0x2a1):
            _0x266dfd = "6322843";
            break;
        case _0x50e574(0x470):
            _0x266dfd = _0x50e574(0x1c9);
            break;
        case _0x50e574(0x2a2):
            _0x266dfd = _0x50e574(0xb25);
            break;
        case _0x50e574(0x26b):
            _0x266dfd = "6322846";
            break;
        case "Luiziana":
            _0x266dfd = _0x50e574(0xc03);
            break;
        case _0x50e574(0x962):
            _0x266dfd = "6322848";
            break;
        case _0x50e574(0x433):
            _0x266dfd = _0x50e574(0x8f7);
            break;
        case _0x50e574(0x7da):
            _0x266dfd = "6322849";
            break;
        case _0x50e574(0x5f1):
            _0x266dfd = "6322850";
            break;
        case _0x50e574(0x861):
            _0x266dfd = _0x50e574(0x3bf);
            break;
        case _0x50e574(0xb06):
            _0x266dfd = _0x50e574(0x5bd);
            break;
        case _0x50e574(0x564):
            _0x266dfd = "6322853";
            break;
        case _0x50e574(0x828):
            _0x266dfd = _0x50e574(0x8be);
            break;
        case _0x50e574(0x77f):
            _0x266dfd = _0x50e574(0x4e8);
            break;
        case "Manoel\x20Ribas":
            _0x266dfd = _0x50e574(0xb78);
            break;
        case _0x50e574(0x8ad):
            _0x266dfd = "6322857";
            break;
        case _0x50e574(0x92e):
            _0x266dfd = _0x50e574(0xbbe);
            break;
        case _0x50e574(0xabb):
            _0x266dfd = _0x50e574(0x29c);
            break;
        case _0x50e574(0x29b):
            _0x266dfd = "6322859";
            break;
        case "MarilÃ¢ndia\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x5d6);
            break;
        case "Marilena":
            _0x266dfd = "6322861";
            break;
        case _0x50e574(0x429):
            _0x266dfd = _0x50e574(0x1ac);
            break;
        case _0x50e574(0x52e):
            _0x266dfd = "6322863";
            break;
        case _0x50e574(0x7f0):
            _0x266dfd = "6322865";
            break;
        case "Marmeleiro":
            _0x266dfd = _0x50e574(0x80c);
            break;
        case "Marquinho":
            _0x266dfd = _0x50e574(0x237);
            break;
        case _0x50e574(0x4eb):
            _0x266dfd = "6322868";
            break;
        case _0x50e574(0x1cd):
            _0x266dfd = _0x50e574(0xb17);
            break;
        case _0x50e574(0xb82):
            _0x266dfd = _0x50e574(0xaf3);
            break;
        case _0x50e574(0x3f3):
            _0x266dfd = _0x50e574(0x5d9);
            break;
        case "MauÃ¡\x20da\x20Serra":
            _0x266dfd = _0x50e574(0xbd1);
            break;
        case _0x50e574(0x1d4):
            _0x266dfd = _0x50e574(0x9b1);
            break;
        case _0x50e574(0x22e):
            _0x266dfd = _0x50e574(0x54e);
            break;
        case "Mirador":
            _0x266dfd = _0x50e574(0x6f7);
            break;
        case _0x50e574(0x91b):
            _0x266dfd = _0x50e574(0x871);
            break;
        case "Missal":
            _0x266dfd = "6322877";
            break;
        case _0x50e574(0x391):
            _0x266dfd = _0x50e574(0x5ec);
            break;
        case _0x50e574(0xa43):
            _0x266dfd = _0x50e574(0x8e2);
            break;
        case _0x50e574(0x465):
            _0x266dfd = _0x50e574(0xb89);
            break;
        case _0x50e574(0xaef):
            _0x266dfd = _0x50e574(0x557);
            break;
        case "Nova\x20AlianÃ§a\x20do\x20IvaÃ­":
            _0x266dfd = _0x50e574(0x9a6);
            break;
        case _0x50e574(0x44f):
            _0x266dfd = _0x50e574(0x9df);
            break;
        case _0x50e574(0x27e):
            _0x266dfd = "6322884";
            break;
        case _0x50e574(0xb2a):
            _0x266dfd = "6322885";
            break;
        case "Nova\x20EsperanÃ§a":
            _0x266dfd = _0x50e574(0x952);
            break;
        case _0x50e574(0x21a):
            _0x266dfd = _0x50e574(0x9fc);
            break;
        case _0x50e574(0x63c):
            _0x266dfd = _0x50e574(0x9a5);
            break;
        case _0x50e574(0x20d):
            _0x266dfd = "6322889";
            break;
        case _0x50e574(0x399):
            _0x266dfd = _0x50e574(0x394);
            break;
        case _0x50e574(0x484):
            _0x266dfd = _0x50e574(0x28f);
            break;
        case "Nova\x20Prata\x20do\x20IguaÃ§u":
            _0x266dfd = _0x50e574(0x797);
            break;
        case _0x50e574(0xbdc):
            _0x266dfd = _0x50e574(0x8eb);
            break;
        case "Nova\x20Santa\x20Rosa":
            _0x266dfd = "6322893";
            break;
        case "Nova\x20Tebas":
            _0x266dfd = "6322895";
            break;
        case _0x50e574(0x81c):
            _0x266dfd = "6322896";
            break;
        case "Ortigueira":
            _0x266dfd = _0x50e574(0x9a4);
            break;
        case _0x50e574(0x46f):
            _0x266dfd = "6322897";
            break;
        case _0x50e574(0xba9):
            _0x266dfd = _0x50e574(0xb2b);
            break;
        case "PÃ©rola":
            _0x266dfd = _0x50e574(0x75e);
            break;
        case "PaiÃ§andu":
            _0x266dfd = _0x50e574(0xa67);
            break;
        case _0x50e574(0x88e):
            _0x266dfd = _0x50e574(0x50d);
            break;
        case _0x50e574(0x38f):
            _0x266dfd = _0x50e574(0x416);
            break;
        case _0x50e574(0x706):
            _0x266dfd = _0x50e574(0x96c);
            break;
        case _0x50e574(0xc05):
            _0x266dfd = _0x50e574(0x247);
            break;
        case _0x50e574(0xa61):
            _0x266dfd = _0x50e574(0xadd);
            break;
        case _0x50e574(0x854):
            _0x266dfd = _0x50e574(0x5d4);
            break;
        case _0x50e574(0x7b7):
            _0x266dfd = _0x50e574(0x923);
            break;
        case _0x50e574(0x604):
            _0x266dfd = _0x50e574(0x550);
            break;
        case _0x50e574(0x404):
            _0x266dfd = _0x50e574(0xb4e);
            break;
        case _0x50e574(0x8cd):
            _0x266dfd = "6322909";
            break;
        case "Pato\x20Branco":
            _0x266dfd = "6322910";
            break;
        case "Paula\x20Freitas":
            _0x266dfd = _0x50e574(0x5f7);
            break;
        case _0x50e574(0x1d6):
            _0x266dfd = _0x50e574(0xa5d);
            break;
        case "Peabiru":
            _0x266dfd = _0x50e574(0x1bf);
            break;
        case _0x50e574(0x41a):
            _0x266dfd = _0x50e574(0xbcd);
            break;
        case _0x50e574(0x670):
            _0x266dfd = _0x50e574(0xae3);
            break;
        case _0x50e574(0x6c8):
            _0x266dfd = "6324247";
            break;
        case _0x50e574(0xaf5):
            _0x266dfd = _0x50e574(0x464);
            break;
        case _0x50e574(0x555):
            _0x266dfd = _0x50e574(0x496);
            break;
        case "PinhalÃ£o":
            _0x266dfd = _0x50e574(0x5ad);
            break;
        case "PiraÃ­\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x410);
            break;
        case _0x50e574(0xb62):
            _0x266dfd = "6322922";
            break;
        case "Pitanga":
            _0x266dfd = _0x50e574(0x805);
            break;
        case "Pitangueiras":
            _0x266dfd = "6322924";
            break;
        case "Planaltina\x20do\x20ParanÃ¡":
            _0x266dfd = _0x50e574(0x60f);
            break;
        case _0x50e574(0x553):
            _0x266dfd = _0x50e574(0x3ca);
            break;
        case _0x50e574(0x830):
            _0x266dfd = _0x50e574(0x2ba);
            break;
        case _0x50e574(0x711):
            _0x266dfd = _0x50e574(0x9ec);
            break;
        case "Porecatu":
            _0x266dfd = _0x50e574(0x1b4);
            break;
        case _0x50e574(0x29f):
            _0x266dfd = _0x50e574(0x2b3);
            break;
        case _0x50e574(0x90e):
            _0x266dfd = _0x50e574(0xa7b);
            break;
        case _0x50e574(0xa27):
            _0x266dfd = "6322931";
            break;
        case _0x50e574(0x7d5):
            _0x266dfd = "6322932";
            break;
        case _0x50e574(0x9bc):
            _0x266dfd = _0x50e574(0x9ab);
            break;
        case _0x50e574(0x879):
            _0x266dfd = "6322934";
            break;
        case _0x50e574(0x9e8):
            _0x266dfd = _0x50e574(0x6f1);
            break;
        case _0x50e574(0x883):
            _0x266dfd = _0x50e574(0x183);
            break;
        case _0x50e574(0xaf7):
            _0x266dfd = _0x50e574(0x347);
            break;
        case "Quarto\x20CentenÃ¡rio":
            _0x266dfd = _0x50e574(0xafd);
            break;
        case _0x50e574(0x1f8):
            _0x266dfd = _0x50e574(0x9dd);
            break;
        case "Quatro\x20Barras":
            _0x266dfd = _0x50e574(0xa79);
            break;
        case _0x50e574(0x87a):
            _0x266dfd = _0x50e574(0x290);
            break;
        case _0x50e574(0x55b):
            _0x266dfd = _0x50e574(0x7b2);
            break;
        case _0x50e574(0x882):
            _0x266dfd = _0x50e574(0x7f6);
            break;
        case _0x50e574(0x3f2):
            _0x266dfd = _0x50e574(0xb98);
            break;
        case _0x50e574(0x1b2):
            _0x266dfd = "6322945";
            break;
        case _0x50e574(0x345):
            _0x266dfd = _0x50e574(0x8c7);
            break;
        case _0x50e574(0x445):
            _0x266dfd = _0x50e574(0x533);
            break;
        case _0x50e574(0xac1):
            _0x266dfd = _0x50e574(0x70a);
            break;
        case _0x50e574(0x5cb):
            _0x266dfd = _0x50e574(0x295);
            break;
        case _0x50e574(0xb50):
            _0x266dfd = _0x50e574(0x29e);
            break;
        case _0x50e574(0x6fb):
            _0x266dfd = _0x50e574(0x680);
            break;
        case _0x50e574(0x422):
            _0x266dfd = _0x50e574(0x2fc);
            break;
        case _0x50e574(0x1f5):
            _0x266dfd = _0x50e574(0x2c1);
            break;
        case _0x50e574(0x8b3):
            _0x266dfd = _0x50e574(0x82b);
            break;
        case _0x50e574(0xbec):
            _0x266dfd = _0x50e574(0x6cb);
            break;
        case "Rio\x20Bom":
            _0x266dfd = "6322956";
            break;
        case _0x50e574(0x984):
            _0x266dfd = _0x50e574(0x8e7);
            break;
        case _0x50e574(0x7ae):
            _0x266dfd = _0x50e574(0x880);
            break;
        case "Rio\x20Branco\x20do\x20Sul":
            _0x266dfd = _0x50e574(0x76d);
            break;
        case _0x50e574(0x869):
            _0x266dfd = _0x50e574(0x7df);
            break;
        case "RolÃ¢ndia":
            _0x266dfd = _0x50e574(0xbdd);
            break;
        case _0x50e574(0x3b6):
            _0x266dfd = "6322962";
            break;
        case _0x50e574(0xbc1):
            _0x266dfd = "6322963";
            break;
        case _0x50e574(0x573):
            _0x266dfd = "6322964";
            break;
        case _0x50e574(0xb4c):
            _0x266dfd = _0x50e574(0xa9d);
            break;
        case _0x50e574(0xa5a):
            _0x266dfd = "6322985";
            break;
        case "SÃ£o\x20JoÃ£o":
            _0x266dfd = _0x50e574(0x511);
            break;
        case _0x50e574(0x94d):
            _0x266dfd = _0x50e574(0xa7e);
            break;
        case "SÃ£o\x20JoÃ£o\x20do\x20IvaÃ­":
            _0x266dfd = "6322987";
            break;
        case _0x50e574(0x68e):
            _0x266dfd = _0x50e574(0x32f);
            break;
        case _0x50e574(0x2df):
            _0x266dfd = _0x50e574(0xb60);
            break;
        case _0x50e574(0x4fd):
            _0x266dfd = "6322991";
            break;
        case _0x50e574(0x16e):
            _0x266dfd = "6319124";
            break;
        case _0x50e574(0x329):
            _0x266dfd = _0x50e574(0x61c);
            break;
        case _0x50e574(0x1b6):
            _0x266dfd = _0x50e574(0x214);
            break;
        case _0x50e574(0xa13):
            _0x266dfd = _0x50e574(0x5db);
            break;
        case _0x50e574(0x7f5):
            _0x266dfd = "6322994";
            break;
        case _0x50e574(0x35e):
            _0x266dfd = "6322995";
            break;
        case _0x50e574(0x787):
            _0x266dfd = _0x50e574(0x5eb);
            break;
        case "SÃ£o\x20Pedro\x20do\x20IvaÃ­":
            _0x266dfd = _0x50e574(0x743);
            break;
        case _0x50e574(0xb1e):
            _0x266dfd = _0x50e574(0xb35);
            break;
        case _0x50e574(0x7dc):
            _0x266dfd = _0x50e574(0x976);
            break;
        case _0x50e574(0x81b):
            _0x266dfd = _0x50e574(0x888);
            break;
        case _0x50e574(0x83b):
            _0x266dfd = "6322965";
            break;
        case _0x50e574(0x76e):
            _0x266dfd = _0x50e574(0xbfe);
            break;
        case _0x50e574(0x4fa):
            _0x266dfd = "6322967";
            break;
        case _0x50e574(0x34d):
            _0x266dfd = _0x50e574(0xa1e);
            break;
        case _0x50e574(0x197):
            _0x266dfd = _0x50e574(0x3e8);
            break;
        case _0x50e574(0x54f):
            _0x266dfd = _0x50e574(0xaf6);
            break;
        case "Santa\x20Cruz\x20de\x20Monte\x20Castelo":
            _0x266dfd = "6319120";
            break;
        case _0x50e574(0x51e):
            _0x266dfd = _0x50e574(0x767);
            break;
        case _0x50e574(0x407):
            _0x266dfd = _0x50e574(0xbe1);
            break;
        case _0x50e574(0xbd7):
            _0x266dfd = _0x50e574(0x39f);
            break;
        case _0x50e574(0x1af):
            _0x266dfd = _0x50e574(0x933);
            break;
        case _0x50e574(0x4a3):
            _0x266dfd = _0x50e574(0xc25);
            break;
        case _0x50e574(0x535):
            _0x266dfd = "6322974";
            break;
        case _0x50e574(0x7e8):
            _0x266dfd = _0x50e574(0xb45);
            break;
        case "Santa\x20Maria\x20do\x20Oeste":
            _0x266dfd = _0x50e574(0x2d6);
            break;
        case _0x50e574(0xab2):
            _0x266dfd = _0x50e574(0x276);
            break;
        case "Santa\x20Tereza\x20do\x20Oeste":
            _0x266dfd = _0x50e574(0x270);
            break;
        case _0x50e574(0x382):
            _0x266dfd = _0x50e574(0x506);
            break;
        case _0x50e574(0x6c2):
            _0x266dfd = _0x50e574(0x4da);
            break;
        case _0x50e574(0x51f):
            _0x266dfd = _0x50e574(0x802);
            break;
        case "Santo\x20AntÃ´nio\x20do\x20CaiuÃ¡":
            _0x266dfd = _0x50e574(0xa58);
            break;
        case _0x50e574(0x790):
            _0x266dfd = _0x50e574(0x6a2);
            break;
        case _0x50e574(0xaf8):
            _0x266dfd = _0x50e574(0x189);
            break;
        case _0x50e574(0x908):
            _0x266dfd = _0x50e574(0x87d);
            break;
        case _0x50e574(0x50a):
            _0x266dfd = _0x50e574(0xb54);
            break;
        case _0x50e574(0x983):
            _0x266dfd = _0x50e574(0x361);
            break;
        case "Saudade\x20do\x20IguaÃ§u":
            _0x266dfd = _0x50e574(0x31b);
            break;
        case "SengÃ©s":
            _0x266dfd = _0x50e574(0x731);
            break;
        case _0x50e574(0xa68):
            _0x266dfd = _0x50e574(0xbe9);
            break;
        case _0x50e574(0x91d):
            _0x266dfd = "6323006";
            break;
        case _0x50e574(0x989):
            _0x266dfd = _0x50e574(0x5e0);
            break;
        case _0x50e574(0x5a9):
            _0x266dfd = _0x50e574(0x7af);
            break;
        case _0x50e574(0x975):
            _0x266dfd = _0x50e574(0xbca);
            break;
        case _0x50e574(0x76a):
            _0x266dfd = _0x50e574(0x5f6);
            break;
        case _0x50e574(0x2b0):
            _0x266dfd = _0x50e574(0x79e);
            break;
        case _0x50e574(0xa31):
            _0x266dfd = "6323011";
            break;
        case _0x50e574(0x5c1):
            _0x266dfd = _0x50e574(0x5a0);
            break;
        case _0x50e574(0x79a):
            _0x266dfd = _0x50e574(0x19d);
            break;
        case "TelÃªmaco\x20Borba":
            _0x266dfd = _0x50e574(0x692);
            break;
        case _0x50e574(0x31c):
            _0x266dfd = _0x50e574(0x87c);
            break;
        case _0x50e574(0xb53):
            _0x266dfd = _0x50e574(0xa3b);
            break;
        case _0x50e574(0xafb):
            _0x266dfd = _0x50e574(0xa1f);
            break;
        case _0x50e574(0xa6e):
            _0x266dfd = "6323017";
            break;
        case _0x50e574(0x762):
            _0x266dfd = _0x50e574(0x1e9);
            break;
        case _0x50e574(0x74e):
            _0x266dfd = "6323019";
            break;
        case _0x50e574(0x471):
            _0x266dfd = _0x50e574(0x285);
            break;
        case _0x50e574(0x536):
            _0x266dfd = "6319127";
            break;
        case _0x50e574(0x82a):
            _0x266dfd = _0x50e574(0x94a);
            break;
        case _0x50e574(0xa42):
            _0x266dfd = _0x50e574(0x9d3);
            break;
        case "TupÃ£ssi":
            _0x266dfd = _0x50e574(0x7eb);
            break;
        case _0x50e574(0x7c5):
            _0x266dfd = _0x50e574(0x2bb);
            break;
        case _0x50e574(0x5ee):
            _0x266dfd = _0x50e574(0xa62);
            break;
        case "Umuarama":
            _0x266dfd = _0x50e574(0x4cd);
            break;
        case "UniÃ£o\x20da\x20VitÃ³ria":
            _0x266dfd = _0x50e574(0x1e6);
            break;
        case _0x50e574(0x5b0):
            _0x266dfd = _0x50e574(0x87f);
            break;
        case _0x50e574(0x675):
            _0x266dfd = _0x50e574(0xc04);
            break;
        case _0x50e574(0x1ec):
            _0x266dfd = _0x50e574(0x4c2);
            break;
        case "Vera\x20Cruz\x20do\x20Oeste":
            _0x266dfd = _0x50e574(0xc0a);
            break;
        case _0x50e574(0x457):
            _0x266dfd = _0x50e574(0x78f);
            break;
        case _0x50e574(0xc24):
            _0x266dfd = _0x50e574(0x59b);
            break;
        case _0x50e574(0x764):
            _0x266dfd = _0x50e574(0x651);
            break;
        case _0x50e574(0x78d):
            _0x266dfd = _0x50e574(0x6cf);
            break;
        case _0x50e574(0x951):
            _0x266dfd = "6323038";
            break;
    }
    if (_0x109e1d !== null) {
        var _0x288d69 = document["createElement"](_0x50e574(0xa35));
        (_0x288d69[_0x50e574(0x913)] = _0x50e574(0x220)),
            (_0x288d69["style"][_0x50e574(0x8ca)] = "width:" + (parseInt(sizeX) - 0x2) + "px;"),
            InsertContent(
                _0x288d69,
                "<div\x20id=\x22namewinDiv\x22\x20class=\x22namewinDiv\x22>PrevisÃ£o\x20MeteorolÃ³gica\x205\x20dias\x20(Epagri/Ciram)</div><div\x20class=\x22namewinDiv2\x22><a\x20href=#\x20onclick=\x22RemoveDiv(\x27idClimo\x27)\x22><i\x20class=\x22fa\x20fa-close\x20overlay-icon\x22></i></a></div>"
            ),
            _0x168726[_0x50e574(0x5f4)](_0x288d69);
        var _0x33c143 = document["createElement"](_0x50e574(0x324));
        _0x33c143[_0x50e574(0xa3a)]("id", "_mblue");
        var _0x307c9c =
                _0x50e574(0x1c1) +
                _0x158084[_0x50e574(0x8bd)]()[_0x50e574(0x579)]("\x20", "-") +
                _0x50e574(0x4d6) +
                _0x266dfd,
            _0x201323 = _0x50e574(0x15d) + _0x109e1d;
        (_0x288d69 = document[_0x50e574(0x4ac)](_0x50e574(0x998))),
            _0x288d69[_0x50e574(0xa3a)](_0x50e574(0x8af), "" + _0x201323),
            _0x288d69[_0x50e574(0xa3a)]("id", _0x50e574(0x806)),
            _0x288d69[_0x50e574(0xa3a)](_0x50e574(0xb0e), "0"),
            _0x288d69[_0x50e574(0xa3a)](_0x50e574(0x3f8), "no"),
            _0x288d69["setAttribute"](_0x50e574(0x5ac), _0x50e574(0xa57));
        var _0xe73c1f = 0x49c,
            _0x1bc8b7 = 0.92;
        _0x288d69[_0x50e574(0xa3a)](
            "style",
            _0x50e574(0x9b3) +
                _0xe73c1f +
                _0x50e574(0x33a) +
                _0x1bc8b7 +
                _0x50e574(0x823) +
                _0x1bc8b7 +
                _0x50e574(0x3cf) +
                _0x1bc8b7 +
                _0x50e574(0x524) +
                _0x1bc8b7 +
                _0x50e574(0x236) +
                _0x1bc8b7 +
                _0x50e574(0x3b7)
        ),
            _0x33c143[_0x50e574(0x5f4)](_0x288d69),
            _0x168726["appendChild"](_0x33c143),
            document["body"][_0x50e574(0x5f4)](_0x168726),
            (document[_0x50e574(0xaaa)](_0x50e574(0x85f))["style"]["cssText"] =
                "height:" + (sizeY - 0x20) + _0x50e574(0x3fb));
    }
}
function winDiv(_0x261c31, _0x2a1bcd, _0x32ea01) {
    var _0x3fdf45 = _0x1c5ef7,
        _0x30e605 = document[_0x3fdf45(0x4ac)](_0x3fdf45(0xa35));
    return (
        (_0x30e605[_0x3fdf45(0x913)] += "\x20" + _0x261c31),
        (_0x30e605[_0x3fdf45(0x763)][_0x3fdf45(0x8ca)] = "width:" + (parseInt(sizeX) - 0x2) + _0x3fdf45(0x3fb)),
        _0x30e605[_0x3fdf45(0xa3a)]("id", "name" + _0x2a1bcd),
        InsertContent(
            _0x30e605,
            _0x3fdf45(0xb79) +
                _0x32ea01["toUpperCase"]()["replace"](/_/g, "\x20") +
                "</div><div\x20class=\x22namewinDiv2\x22><!--<a\x20href=#\x20onclick=\x22MaxDiv(\x27" +
                _0x2a1bcd +
                _0x3fdf45(0x9e3) +
                _0x2a1bcd +
                "\x27)\x22><i\x20class=\x22fa\x20fa-close\x20overlay-icon\x22></i></a></div>"
        ),
        document[_0x3fdf45(0xa0a)]["appendChild"](_0x30e605),
        _0x30e605
    );
}
function meta(_0xe5133d, _0x26ce72) {
    var _0x42a742 = _0x1c5ef7;
    try {
        var _0x4efdf9 = document[_0x42a742(0x4ac)]("IFRAME");
        _0x26ce72 == 0x0
            ? _0x4efdf9[_0x42a742(0xa3a)](
                  _0x42a742(0x8af),
                  "" +
                      URLServerMeta +
                      _0x42a742(0xa4b) +
                      sizeX +
                      _0x42a742(0x45d) +
                      parseInt(sizeY - 0x50 * (h / 0x2bc)) +
                      _0x42a742(0x64d) +
                      _0xe5133d +
                      _0x42a742(0x37c) +
                      _0x26ce72 +
                      ""
              )
            : _0x4efdf9["setAttribute"](
                  _0x42a742(0x8af),
                  "" +
                      URLServerMeta +
                      _0x42a742(0xb5a) +
                      (sizeX - 0x32) +
                      _0x42a742(0x45d) +
                      parseInt(sizeY - 0x64 * (h / 0x2bc)) +
                      _0x42a742(0x64d) +
                      _0xe5133d +
                      "&css=stylef.css&tp=" +
                      _0x26ce72 +
                      ""
              ),
            _0x4efdf9["setAttribute"]("id", _0x42a742(0x221)),
            _0x4efdf9[_0x42a742(0xa3a)](_0x42a742(0xb0e), "0"),
            (_0x4efdf9["style"]["width"] = _0x42a742(0xc07)),
            (_0x4efdf9[_0x42a742(0x763)][_0x42a742(0xb8d)] = _0x42a742(0xc07)),
            _0x4efdf9[_0x42a742(0xa3a)](_0x42a742(0x3f8), _0x42a742(0xb3a)),
            document[_0x42a742(0xaaa)](_0x42a742(0x964))[_0x42a742(0x5f4)](_0x4efdf9);
    } catch (_0x2f40e1) {
        alert(_0x2f40e1);
    }
}
function pho(_0x5bf33b, _0xf7bd8e) {
    var _0x4c1d75 = _0x1c5ef7;
    try {
        document[_0x4c1d75(0xaaa)](_0x4c1d75(0xad4))["style"]["display"] = _0x4c1d75(0x740);
    } catch (_0x30ffb9) {}
    try {
        document["body"][_0x4c1d75(0x638)](document[_0x4c1d75(0xaaa)](_0x4c1d75(0x9d1)));
    } catch (_0x5d49d3) {}
    nmeta = _0xf7bd8e;
    var _0x2d8e43 = document[_0x4c1d75(0xaaa)]("photo");
    (_0x2d8e43[_0x4c1d75(0x763)]["display"] = ""),
        (_0x2d8e43["style"]["cssText"] = _0x4c1d75(0x4e2) + sizeX + "px;\x20height:" + sizeY + _0x4c1d75(0x3fb));
    while (_0x2d8e43[_0x4c1d75(0x8d3)]) {
        _0x2d8e43["removeChild"](_0x2d8e43["firstChild"]);
    }
    (t3 = document[_0x4c1d75(0x4ac)](_0x4c1d75(0x324))),
        (t3[_0x4c1d75(0x763)][_0x4c1d75(0x8ca)] = _0x4c1d75(0x4e2) + (parseInt(sizeX) - 0x2) + _0x4c1d75(0x3fb)),
        (t3[_0x4c1d75(0x913)] = _0x4c1d75(0x220)),
        InsertContent(t3, _0x4c1d75(0x9f9)),
        _0x2d8e43[_0x4c1d75(0x5f4)](t3);
    var _0x4081a6 = document[_0x4c1d75(0x4ac)](_0x4c1d75(0x324));
    (_0x4081a6[_0x4c1d75(0x913)] = "fotosCadastroTab"),
        InsertContent(
            _0x4081a6,
            _0x4c1d75(0x665) +
                _0x5bf33b +
                ",1)\x22>Fotos</a>\x20|\x20<a\x20href=#\x20onClick=\x22pho(" +
                _0x5bf33b +
                ",2)\x22>Cadastro</a>\x20|\x20<a\x20href=#\x20onClick=\x22pho(" +
                _0x5bf33b +
                _0x4c1d75(0x515) +
                _0x5bf33b +
                _0x4c1d75(0x438)
        ),
        _0x2d8e43[_0x4c1d75(0x5f4)](_0x4081a6),
        (_0x4081a6 = document["createElement"](_0x4c1d75(0xa35))),
        _0x4081a6[_0x4c1d75(0xa3a)]("id", "idphoto");
    var _0xad34d4 = 0x20 + 0x4d + 0x2;
    (_0x4081a6[_0x4c1d75(0x763)][_0x4c1d75(0x8ca)] =
        _0x4c1d75(0xb6a) + (sizeX - 0x2) + _0x4c1d75(0x8a4) + (sizeY - _0xad34d4) + "px"),
        _0x2d8e43[_0x4c1d75(0x5f4)](_0x4081a6),
        _0xf7bd8e == 0x1 && meta(_0x5bf33b, 0x0),
        _0xf7bd8e == 0x3 && meta(_0x5bf33b, 0x2),
        _0xf7bd8e == 0x2 && meta(_0x5bf33b, 0x1),
        _0xf7bd8e == 0x4 && meta(_0x5bf33b, 0x3);
}
function closePho() {
    var _0x25bd57 = _0x1c5ef7;
    ClearContent(_0x25bd57(0xbcc)),
        (document["getElementById"](_0x25bd57(0xbcc))[_0x25bd57(0x763)][_0x25bd57(0x9a1)] = "none"),
        toggleProdutoSelected(null),
        (_produto_selected = null),
        (X_ = null);
}
function ShowContent(_0x347a92) {
    var _0xf632c5 = _0x1c5ef7;
    try {
        document[_0xf632c5(0xaaa)](_0x347a92)[_0xf632c5(0x763)][_0xf632c5(0x9a1)] = "";
    } catch (_0x3c57f9) {
        _0x347a92["style"][_0xf632c5(0x9a1)] = "";
    }
}
function ClearContent(_0x2c9b98) {
    var _0x34cade = _0x1c5ef7;
    try {
        document[_0x34cade(0xaaa)](_0x2c9b98)[_0x34cade(0xb99)] = "";
    } catch (_0x2b26e8) {
        _0x2c9b98[_0x34cade(0xb99)] = "";
    }
}
function HideContent(_0x2e85e5) {
    var _0x29505a = _0x1c5ef7;
    try {
        document["getElementById"](_0x2e85e5)[_0x29505a(0x763)][_0x29505a(0x9a1)] = _0x29505a(0x740);
    } catch (_0x36c026) {
        _0x2e85e5["style"][_0x29505a(0x9a1)] = _0x29505a(0x740);
    }
}
function getProduVis(_0x2fa1, _0x11f53b, _0x29ebf0, _0x10c554, _0x1fe18b, _0xfce745, _0x4d9492) {
    ShowContent(_0x2fa1),
        HideContent(_0x11f53b),
        HideContent(_0x29ebf0),
        HideContent(_0x10c554),
        HideContent(_0x1fe18b),
        HideContent(_0xfce745),
        HideContent(_0x4d9492);
}
function getProduVisMonitora(
    _0x547c4b,
    _0x35e74d,
    _0x32f57f,
    _0x291b40,
    _0x136f53,
    _0x59c61b,
    _0x5f5d72,
    _0x3f05eb,
    _0x496416,
    _0x172a04,
    _0x531c5f,
    _0x3cb28d,
    _0x43a86d,
    _0x402686,
    _0x2ed096,
    _0x405293,
    _0x50f251,
    _0x3d9773,
    _0x9dcc6b,
    _0x5dfbb4,
    _0x4f5aac
) {
    ShowContent(_0x547c4b),
        HideContent(_0x35e74d),
        HideContent(_0x32f57f),
        HideContent(_0x291b40),
        HideContent(_0x136f53),
        HideContent(_0x59c61b),
        HideContent(_0x5f5d72),
        HideContent(_0x3f05eb),
        HideContent(_0x496416),
        HideContent(_0x172a04),
        HideContent(_0x531c5f),
        HideContent(_0x3cb28d),
        HideContent(_0x43a86d),
        HideContent(_0x402686),
        HideContent(_0x2ed096),
        HideContent(_0x405293),
        HideContent(_0x50f251),
        HideContent(_0x3d9773),
        HideContent(_0x9dcc6b),
        HideContent(_0x5dfbb4),
        HideContent(_0x4f5aac);
}
function getProduClimoVis(_0x72153e, _0x3655a0, _0x58879c, _0x3bcf63) {
    ShowContent(_0x72153e), HideContent(_0x3655a0), HideContent(_0x58879c), HideContent(_0x3bcf63);
}
function getProduDeslizVis(_0x25cf59, _0x19be2f) {
    ShowContent(_0x25cf59), HideContent(_0x19be2f);
}
function salvaPlanilha(_0x83a8fe, _0x46bb33) {
    var _0x5c9606 = _0x1c5ef7,
        _0x5087d8 = _0x5c9606(0x20c) + document[_0x5c9606(0xaaa)](_0x46bb33)[_0x5c9606(0xb99)] + _0x5c9606(0x67a),
        _0x3d36b4 = btoa(_0x5087d8),
        _0x127556 = _0x5c9606(0x2c7) + _0x3d36b4,
        _0x5465fe = document[_0x5c9606(0x4ac)]("a");
    (_0x5465fe[_0x5c9606(0x4fc)] = _0x5c9606(0x7e6) + _0x83a8fe),
        (_0x5465fe[_0x5c9606(0x945)] = _0x127556),
        (_0x5465fe[_0x5c9606(0x763)][_0x5c9606(0x9a1)] = _0x5c9606(0x740)),
        document[_0x5c9606(0xa0a)]["appendChild"](_0x5465fe),
        _0x5465fe[_0x5c9606(0x6b4)](),
        document["body"][_0x5c9606(0x638)](_0x5465fe);
}
function salvaTabela(_0xbf54f4) {
    var _0x57e42b = _0x1c5ef7,
        _0x129d66 =
            "<html\x20xmlns:o=\x22urn:schemas-microsoft-com:office:office\x22\x20xmlns:x=\x22urn:schemas-microsoft-com:office:excel\x22\x20xmlns=\x22http://www.w3.org/TR/REC-html40\x22><head><!--[if\x20gte\x20mso\x209]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>GrausDia</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>" +
            document["getElementById"](_0x57e42b(0x6e9))[_0x57e42b(0xb99)] +
            _0x57e42b(0x67a),
        _0x2af137 = btoa(_0x129d66),
        _0x364d5f = "data:application/vnd.ms-excel;base64," + _0x2af137,
        _0x554bb7 = document[_0x57e42b(0x4ac)]("a");
    (_0x554bb7[_0x57e42b(0x4fc)] = _0x57e42b(0x1c4) + _0xbf54f4),
        (_0x554bb7[_0x57e42b(0x945)] = _0x364d5f),
        (_0x554bb7[_0x57e42b(0x763)][_0x57e42b(0x9a1)] = _0x57e42b(0x740)),
        document[_0x57e42b(0xa0a)]["appendChild"](_0x554bb7),
        _0x554bb7[_0x57e42b(0x6b4)](),
        document[_0x57e42b(0xa0a)][_0x57e42b(0x638)](_0x554bb7);
}
function getParceiros() {
    var _0x4394d4 = _0x1c5ef7;
    try {
        try {
            document[_0x4394d4(0xa0a)]["removeChild"](document[_0x4394d4(0xaaa)](_0x4394d4(0x9d1)));
        } catch (_0x28fce1) {}
        var _0x331051 = document[_0x4394d4(0x4ac)]("div");
        _0x331051[_0x4394d4(0xa3a)]("id", _0x4394d4(0x9d1));
        le_ == -0x1 && (to_ = -0x1) && ((to_ = _0x4394d4(0x497)), (le_ = _0x4394d4(0xae4)));
        (_0x331051[_0x4394d4(0x913)] = _0x4394d4(0x860)),
            (_0x331051[_0x4394d4(0x763)][_0x4394d4(0x8ca)] = "width:500px;height:600px;");
        var _0x59e578 = document["createElement"](_0x4394d4(0xa35));
        (_0x59e578[_0x4394d4(0x913)] = _0x4394d4(0x220)),
            (_0x59e578[_0x4394d4(0x763)]["cssText"] = _0x4394d4(0x733)),
            InsertContent(
                _0x59e578,
                "<div\x20class=\x22namewinDiv\x22>Patrocinadores</div><div\x20class=\x22namewinDiv2\x22><a\x20href=#\x20onclick=\x22RemoveDiv(\x27idClimo\x27)\x22><i\x20class=\x22fa\x20fa-close\x20overlay-icon\x22></i></a></div>"
            ),
            _0x331051[_0x4394d4(0x5f4)](_0x59e578);
        var _0x1eea3c = document["createElement"](_0x4394d4(0x324));
        _0x1eea3c[_0x4394d4(0xa3a)]("id", _0x4394d4(0x64c)),
            (_0x1eea3c[_0x4394d4(0x763)][_0x4394d4(0x8ca)] = _0x4394d4(0x5de)),
            (_0x1eea3c["innerHTML"] = document[_0x4394d4(0xaaa)](_0x4394d4(0x447))["innerHTML"][_0x4394d4(0x579)](
                /id_/g,
                ""
            )),
            _0x331051["appendChild"](_0x1eea3c),
            document[_0x4394d4(0xa0a)][_0x4394d4(0x5f4)](_0x331051);
    } catch (_0x116f17) {
        console[_0x4394d4(0xc14)](_0x116f17);
    }
}
function toggleProdutoSelected(_0x439ae7) {
    var _0x270760 = _0x1c5ef7;
    if (_0x439ae7 == null && _produto_selected !== null) _produto_selected["removeClass"]("produto-selecionado");
    else
        _produto_selected !== null &&
            _produto_selected["data"](_0x270760(0x415)) != _0x439ae7["data"](_0x270760(0x415)) &&
            _produto_selected["removeClass"](_0x270760(0x5c0));
}
function RemoveDiv(_0x490e47) {
    var _0x70ae1 = _0x1c5ef7;
    try {
        document["body"][_0x70ae1(0x638)](document[_0x70ae1(0xaaa)](_0x490e47)),
            toggleProdutoSelected(null),
            (_produto_selected = null);
    } catch (_0x20acef) {}
}
function MaxDiv(_0x5ec602) {
    var _0x3711d6 = _0x1c5ef7;
    try {
        (document[_0x3711d6(0xaaa)](_0x5ec602)[_0x3711d6(0x763)][_0x3711d6(0x250)] = 0x270d),
            (document[_0x3711d6(0xaaa)](_0x5ec602)[_0x3711d6(0x763)]["position"] = _0x3711d6(0x305)),
            (document["getElementById"](_0x5ec602)[_0x3711d6(0x763)]["height"] = h + "px"),
            (document[_0x3711d6(0xaaa)](_0x5ec602)[_0x3711d6(0x763)][_0x3711d6(0x3da)] = w + "px"),
            (document[_0x3711d6(0xaaa)](_0x5ec602)[_0x3711d6(0x763)][_0x3711d6(0x56b)] = "0px"),
            (document[_0x3711d6(0xaaa)](_0x5ec602)[_0x3711d6(0x763)][_0x3711d6(0x7c8)] = "0px"),
            (document["getElementById"](_0x5ec602)["style"][_0x3711d6(0x3cb)] = _0x3711d6(0x205)),
            (document[_0x3711d6(0xaaa)](_0x3711d6(0x73c))[_0x3711d6(0x763)][_0x3711d6(0x9a1)] = "none"),
            (document[_0x3711d6(0xaaa)](_0x3711d6(0x85c))["innerHTML"] = ""),
            (document["getElementById"]("namewinDiv")[_0x3711d6(0xb99)] = nameDIV[_0x3711d6(0xbf9)]()),
            (document[_0x3711d6(0xaaa)](_0x3711d6(0x714))["innerHTML"] = titidDiv + _0x3711d6(0x7dd)),
            (n__ = 0x2);
        try {
            document[_0x3711d6(0xaaa)](_0x3711d6(0x9d1))["removeChild"](document[_0x3711d6(0xaaa)]("_IMGDIV"));
        } catch (_0x591db0) {}
    } catch (_0x29874d) {}
}
function prwst568(_0x3e0da7, _0x1450e4, _0xd200ec) {
    var _0x4bf2bc = _0x1c5ef7;
    if (_0x1450e4 > _0x3e0da7[_0x4bf2bc(0x6ee)] - 0x1) return _0x3e0da7;
    return _0x3e0da7[_0x4bf2bc(0x1e4)](0x0, _0x1450e4) + _0xd200ec + _0x3e0da7[_0x4bf2bc(0x1e4)](_0x1450e4 + 0x1);
}
function InsertContent(_0xedf3b0, _0x4f1d1c) {
    var _0x12f9ed = _0x1c5ef7;
    try {
        (document[_0x12f9ed(0xaaa)](_0xedf3b0)[_0x12f9ed(0xb99)] = ""),
            (document["getElementById"](_0xedf3b0)[_0x12f9ed(0xb99)] = _0x4f1d1c);
    } catch (_0x21ec7f) {
        (_0xedf3b0["innerHTML"] = ""), (_0xedf3b0[_0x12f9ed(0xb99)] = _0x4f1d1c);
    }
}
function ClearContent(_0x57d715) {
    var _0x442010 = _0x1c5ef7;
    try {
        document[_0x442010(0xaaa)](_0x57d715)[_0x442010(0xb99)] = "";
    } catch (_0x435afd) {
        _0x57d715["innerHTML"] = "";
    }
}
function HideContent(_0x3a999f) {
    var _0x261fb4 = _0x1c5ef7;
    try {
        document["getElementById"](_0x3a999f)["style"][_0x261fb4(0x9a1)] = _0x261fb4(0x740);
    } catch (_0x52cfcf) {
        _0x3a999f[_0x261fb4(0x763)]["display"] = _0x261fb4(0x740);
    }
}
function shadeColor2(_0x469ea9, _0x21ab5d) {
    var _0x40f811 = _0x1c5ef7,
        _0x591461 = parseInt(_0x469ea9[_0x40f811(0x4a0)](0x1), 0x10),
        _0x52fa4d = _0x21ab5d < 0x0 ? 0x0 : 0xff,
        _0x50e347 = _0x21ab5d < 0x0 ? _0x21ab5d * -0x1 : _0x21ab5d,
        _0x365e27 = _0x591461 >> 0x10,
        _0x4a190d = (_0x591461 >> 0x8) & 0xff,
        _0xe22f04 = _0x591461 & 0xff;
    return (
        "#" +
        (0x1000000 +
            (Math[_0x40f811(0x418)]((_0x52fa4d - _0x365e27) * _0x50e347) + _0x365e27) * 0x10000 +
            (Math[_0x40f811(0x418)]((_0x52fa4d - _0x4a190d) * _0x50e347) + _0x4a190d) * 0x100 +
            (Math[_0x40f811(0x418)]((_0x52fa4d - _0xe22f04) * _0x50e347) + _0xe22f04))
            [_0x40f811(0xb31)](0x10)
            [_0x40f811(0x4a0)](0x1)
    );
}
var Keyy = 0x0;
function encod(_0x1a5dcb, _0x2f803f, _0x1144af, _0xb5e23, _0x3c61ea, _0x4f91b0, _0x15658b, _0xb462ef) {
    var _0x23c9f7 = _0x1c5ef7,
        _0x12830e = new Date(),
        _0x23c84b = _0x15658b[_0x23c9f7(0x2fe)]("-"),
        _0x57e793 =
            parseInt(
                Math[_0x23c9f7(0x2ee)](parseFloat(_0xb462ef), 0x3) *
                    parseFloat(_0x23c84b[0x2]) *
                    (parseFloat(_0x23c84b[0x1]) * 0xc) *
                    (0x1e * parseFloat(_0x23c84b[0x0]))
            ) +
            "" +
            parseInt(Math[_0x23c9f7(0x2ee)](parseInt(_0x1144af), 0x3)) *
                _0x4f91b0[_0x23c9f7(0x6ee)] *
                (parseInt(_0xb5e23) + 0x1) *
                (parseInt(_0x2f803f) + 0x1);
    (keyy = new Date()[_0x23c9f7(0x452)]()[_0x23c9f7(0xb31)]()),
        (keyy = keyy[_0x23c9f7(0xb31)]()[_0x23c9f7(0x1e4)](0x0, keyy[_0x23c9f7(0x6ee)] - 0x5));
    if (_0x1a5dcb == 0x0)
        return encodeURI(
            _0x23c9f7(0x75b) +
                _0x2f803f +
                _0x23c9f7(0x698) +
                _0x1144af +
                "&produto=" +
                _0x4f91b0 +
                _0x23c9f7(0x77b) +
                _0xb5e23 +
                "&grupo=" +
                _0x3c61ea +
                "&data=" +
                _0x15658b +
                _0x23c9f7(0xb61) +
                _0xb462ef +
                _0x23c9f7(0xb88) +
                estado_ +
                "&tipoEstacao_=" +
                tipoEstacao_ +
                _0x23c9f7(0x434) +
                _0x12830e[_0x23c9f7(0x452)]() +
                _0x23c9f7(0x8a5) +
                _0x57e793 +
                "&idestacao=" +
                nmestaclick +
                ":\x20" +
                _0x2f803f +
                _0x23c9f7(0x2f1) +
                keyy
        );
    if (_0x1a5dcb == 0x1)
        return encodeURI(
            _0x23c9f7(0x75b) +
                _0x2f803f +
                _0x23c9f7(0x698) +
                _0x1144af +
                _0x23c9f7(0xae8) +
                _0x4f91b0 +
                "&cd_variavel=" +
                _0xb5e23 +
                _0x23c9f7(0x678) +
                sizeX +
                "&HS=" +
                sizeY +
                _0x23c9f7(0x2ce) +
                _0x3c61ea +
                "&data=" +
                _0x15658b +
                _0x23c9f7(0xb61) +
                _0xb462ef +
                _0x23c9f7(0xb88) +
                estado_ +
                "&tipoEstacao_=" +
                tipoEstacao_ +
                _0x23c9f7(0x434) +
                _0x12830e["getTime"]() +
                _0x23c9f7(0x8a5) +
                _0x57e793 +
                "&idestacao=" +
                nmestaclick +
                ":\x20" +
                _0x2f803f +
                _0x23c9f7(0x2f1) +
                keyy
        );
}
function validDate(_0x1cbbce, _0x4d662e, _0x3ed0dd) {
    var _0x1d3544 = _0x1c5ef7,
        _0x530cc9 = 0x1;
    try {
        var _0x4a2ddd = _0x1cbbce[_0x1d3544(0x2fe)]("" + _0x4d662e),
            _0x483767 = new Date(
                parseInt(_0x4a2ddd[0x2]),
                parseInt(_0x4a2ddd[0x1]) - 0x1,
                parseInt(_0x4a2ddd[0x0]),
                0x0,
                0x0,
                0x0,
                0x0
            ),
            _0x1e3b6d = new Date();
        _0x1e3b6d[_0x1d3544(0x4d4)](_0x1e3b6d[_0x1d3544(0x2ea)]() - parseInt(_0x3ed0dd)),
            _0x483767[_0x1d3544(0x452)]() < _0x1e3b6d[_0x1d3544(0x452)]() && (_0x530cc9 = 0x0);
    } catch (_0xb05258) {
        _0x530cc9 = 0x0;
    }
    return _0x530cc9;
}
function validDate2(_0x52395b, _0x532f64, _0x21e315, _0x48beda) {
    var _0x59ff16 = _0x1c5ef7,
        _0x5a15cc = 0x1;
    try {
        var _0x4aa21c = _0x52395b["split"]("" + _0x532f64),
            _0x424cf3 = new Date(
                parseInt(_0x4aa21c[0x2]),
                parseInt(_0x4aa21c[0x1]) - 0x1,
                parseInt(_0x4aa21c[0x0]),
                0x0,
                0x0,
                0x0,
                0x0
            );
        _0x4aa21c = _0x21e315["split"]("" + _0x532f64);
        var _0x5b9dcd = new Date(
            parseInt(_0x4aa21c[0x2]),
            parseInt(_0x4aa21c[0x1]) - 0x1,
            parseInt(_0x4aa21c[0x0]),
            0x0,
            0x0,
            0x0,
            0x0
        );
        (_0x5b9dcd[_0x59ff16(0x452)]() - _0x424cf3[_0x59ff16(0x452)]()) / (0x3e8 * 0x3c * 0x3c * 0x18) > _0x48beda &&
            (_0x5a15cc = 0x0);
    } catch (_0x397d74) {
        _0x5a15cc = 0x0;
    }
    return _0x5a15cc;
}
function convertDMS(_0x39af89, _0x5b199d) {
    var _0x44ed4b = _0x1c5ef7,
        _0x47c504 = Math["abs"](_0x39af89),
        _0x36382b = Math[_0x44ed4b(0x4f1)](_0x47c504),
        _0x56e749 = Math[_0x44ed4b(0x4f1)]((_0x47c504 - _0x36382b) * 0x3c),
        _0x2d633d = _0x39af89 > 0x0 ? "n" : "s",
        _0x30d5fc = Math["abs"](_0x5b199d),
        _0x53ea51 = Math[_0x44ed4b(0x4f1)](_0x30d5fc),
        _0x4e2353 = Math[_0x44ed4b(0x4f1)]((_0x30d5fc - _0x53ea51) * 0x3c),
        _0x4812dd = _0x5b199d > 0x0 ? "e" : "w";
    return _0x36382b + _0x2d633d + _0x56e749 + "\x20" + _0x53ea51 + _0x4812dd + _0x4e2353;
}
function _0x1a69() {
    var _0x52700a = [
        "Bom\x20Sucesso\x20do\x20Sul",
        "um\x20mÃªs",
        "&estado_=",
        "6322880",
        "prototype",
        "UniÃ£o\x20da\x20Serra",
        "RomelÃ¢ndia",
        "height",
        "6322698",
        "4219309",
        "4205308",
        "Seberi",
        "SÃ£o\x20Miguel\x20do\x20Oeste",
        "6323400",
        "Severiano\x20de\x20Almeida",
        "script",
        "6324120",
        "01-01",
        "6322944",
        "innerHTML",
        "Benedito\x20Novo",
        "4209151",
        "substr",
        "6323479",
        "Angelina",
        "Nova\x20AraÃ§Ã¡",
        "GrÃ£o\x20ParÃ¡",
        "6323620",
        "Rio\x20Fortuna",
        "Alerta\x20meteorolÃ³gico\x20da\x20Ãºltima\x20hora",
        "Cruzaltense",
        "Guabiruba",
        "FlorestÃ³polis",
        "<li\x20class=\x27no-action\x27>Sem\x20alertas\x20registrados\x20no\x20perÃ­odo.</li>",
        "Excesso\x20(mm)",
        "Ouro\x20Verde\x20do\x20Oeste",
        "item",
        "6322791",
        "SÃ£o\x20Bento\x20do\x20Sul",
        "Santa\x20Terezinha",
        "Boletim:\x20",
        "alerta",
        "Caibi",
        "load",
        "Treviso",
        "<br><i\x20class=\x22fa\x20fa-calendar\x22\x20style=\x22margin-right:\x204px;font-size:\x2014px;\x22></i>",
        "\x20<i\x20class=\x22fa\x20fa-calendar\x22\x20style=\x22margin-left:\x2012px;margin-right:\x204px;\x22></i>",
        "6319175",
        "#pomar-maca",
        "<li><img\x20src=\x27./img/vento2/ven20.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>WNW\x20-\x20Oeste-Noroeste</span></li>",
        "addLayer",
        "4216701",
        "6323199",
        "6323173",
        "6323086",
        "6323602",
        "6322858",
        "4217709",
        "Novo\x20Hamburgo",
        "Rondon",
        "Rio\x20do\x20Sul",
        "4212304",
        "4210852",
        "Alto\x20Bela\x20Vista",
        "Aratiba",
        "Vista\x20Alegre",
        "Guaraciaba",
        "Campo\x20ErÃª",
        "6323008",
        "6323516",
        "photo",
        "6322914",
        "6324134",
        "6322733",
        "#metodologia-banana-chilling",
        "6322872",
        "6322763",
        "getElementsByTagName",
        "\x2000:00:00",
        "\x20MÃ¡xima\x20do\x20dia",
        "6324124",
        "Santa\x20InÃªs",
        "Barra\x20do\x20JacarÃ©",
        "6323149",
        "Praia\x20Grande",
        "6323228",
        "Nova\x20Santa\x20BÃ¡rbara",
        "6322961",
        "list-radio-items",
        "Santiago",
        "#metodolodia-citros",
        "6322970",
        "#list-alertas",
        "preventDefault",
        "Lajeado\x20do\x20Bugre",
        "append",
        "Palmeira\x20das\x20MissÃµes",
        "6319193",
        "not",
        "6319126",
        "6323425",
        "6322694",
        "Rio\x20Azul",
        "responseXML",
        "Gravatal",
        "6323402",
        "6322746",
        "Foz\x20do\x20JordÃ£o",
        "YYYY",
        "6322818",
        "6323715",
        "6323193",
        ".radio-list",
        "fa-search",
        "Torres",
        "toUpperCase",
        "SiderÃ³polis",
        "6323171",
        "Taquari",
        "4202099",
        "6322966",
        "-09-30",
        "Bozano",
        "SÃ£o\x20Valentim",
        "poucos\x20segundos",
        "6322847",
        "6323029",
        "Palotina",
        "6323351",
        "100%",
        "OtacÃ­lio\x20Costa",
        "mapa_banana",
        "6323032",
        "6324140",
        "Xavantina",
        "[data-var-meteor],\x20[data-meteorologico],\x20[data-diarios]",
        "Bandeirante",
        "Molhamento\x20Total",
        "6323428",
        "Canelinha",
        "4210209",
        "6322730",
        "error",
        "SÃ£o\x20Vicente\x20do\x20Sul",
        "6323049",
        "6319206",
        "6322724",
        "6322766",
        "6323471",
        "6323437",
        "Frederico\x20Westphalen",
        "#boletim-cadastro-maca",
        "6323290",
        "Vale\x20Real",
        "Campo\x20Bonito",
        "6322717",
        "Horizontina",
        "6323695",
        "Virmond",
        "6322973",
        "<br>",
        "6322728",
        "\x20-\x20Ãšltima\x20hora",
        "4212007",
        "31-03-",
        "6323227",
        "6323156",
        "4204194",
        "mapa_alerta.jsp",
        "4219408",
        "https://ciram.epagri.sc.gov.br/ciram_arquivos/site/prev-modelo-setamuni-epagrimob.html?",
        "Lages",
        ".var-meteor-selected",
        "#metodologia-banana-efolhas",
        "6322675",
        "Braganey",
        "6323610",
        "Paulo\x20Lopes",
        "6319210",
        "4216107",
        "Montauri",
        "SÃ£o\x20JosÃ©\x20das\x20MissÃµes",
        "6322690",
        "4203808",
        ".checkbox-divisao[value=ig]",
        "4217501",
        "6323619",
        "SÃ£o\x20JosÃ©\x20da\x20Boa\x20Vista",
        "6323383",
        "SangÃ£o",
        "Uruguaiana",
        "6323571",
        "6319188",
        "6322789",
        "31-05-",
        "4217402",
        "/shape.zip",
        "Obs:\x20O\x20",
        "Nova\x20PetrÃ³polis",
        "8581575",
        "4218855",
        "4204806",
        "6323336",
        "6322782",
        "6323196",
        "6323046",
        "Garibaldi",
        "311",
        "6322936",
        "-05-31",
        "4207106",
        "FF0000",
        "Almirante\x20TamandarÃ©\x20do\x20Sul",
        "Pescaria\x20Brava",
        "6322982",
        "list-selected",
        "closePopup",
        "6323542",
        "6322788",
        "Negativo\x20Acumulado\x20(mm)",
        "6323203",
        "Irani",
        "\x20lidClimo",
        "4218202",
        "6322735",
        "6323523",
        "Sapiranga",
        "6322720",
        "Santa\x20AmÃ©lia",
        "6323263",
        "31-05",
        "6323701",
        "6323524",
        "6323267",
        "6323013",
        "6323147",
        "Governador\x20Celso\x20Ramos",
        "6323465",
        "6323417",
        "input[name=",
        "EstÃ¢ncia\x20Velha",
        "Leoberto\x20Leal",
        "Cidreira",
        "doenca",
        "4201653",
        "-\x20automÃ¡tica",
        "Cacique\x20Doble",
        "Ãšltimas\x2024\x20horas",
        "6322713",
        "6322862",
        "Francisco\x20Alves",
        "6323661",
        "Santa\x20Isabel\x20do\x20IvaÃ­",
        "imageOverlay",
        "CaÃ§apava\x20do\x20Sul",
        "Quitandinha",
        "#estressebovino",
        "6322928",
        "Fraiburgo",
        "SÃ£o\x20JosÃ©\x20dos\x20Pinhais",
        "6319224",
        "4215075",
        "draggable",
        "<li\x20class=\x27no-action\x27>",
        "4204004",
        "6322759",
        "20/06/",
        "GuaporÃ©",
        "6322913",
        "6322669",
        "https://www.meteoblue.com/pt/tempo/14-dias/",
        "Jandaia\x20do\x20Sul",
        ".checkbox-divisao[value=mapa_maca]",
        "Risco\x20Deslizamento\x20-\x20",
        "Santa\x20Maria\x20do\x20Herval",
        "6323235",
        "Soledade",
        "#btn-more-info",
        "6322844",
        "6323208",
        "6323158",
        "\x27\x20style=\x27",
        "MatelÃ¢ndia",
        "Ãgua\x20Doce",
        "graus_dia_acumulado14",
        "Mirim\x20Doce",
        "6322805",
        "#mapa_maca",
        "Bom\x20PrincÃ­pio",
        "Medianeira",
        "Tunas",
        "Paulo\x20Frontin",
        "Mariano\x20Moro",
        "SÃ£o\x20Miguel\x20das\x20MissÃµes",
        "Novo\x20Horizonte",
        "SÃ£o\x20Bernardino",
        "Derrubadas",
        "#ig",
        "6323665",
        "6323268",
        "6323484",
        "Braga",
        "6323054",
        "Ãšltimas\x2024\x20horas\x20",
        "1141",
        "substring",
        "6322792",
        "6323027",
        "ceil",
        "6323305",
        "6323018",
        "4201505",
        "EsperanÃ§a\x20Nova",
        "Ventania",
        "4216255",
        "4207809",
        "6323109",
        "Passa\x20Sete",
        "291",
        "6322748",
        "CÃ©u\x20Azul",
        "6323376",
        "RibeirÃ£o\x20Claro",
        "Ouro",
        "ALERTA\x20METEOROLÃ“GICO",
        "QuatiguÃ¡",
        "6323554",
        "SÃ£o\x20Carlos",
        "6323064",
        "6323249",
        "9991",
        "6322842",
        "Itati",
        "Piratini",
        "6322687",
        "6323167",
        "4200408",
        "Senador\x20Salgado\x20Filho",
        "auto",
        "Flor\x20da\x20Serra\x20do\x20Sul",
        "Alpestre",
        "6323370",
        "ItaiÃ³polis",
        "6323604",
        "bgColor",
        "<html\x20xmlns:o=\x22urn:schemas-microsoft-com:office:office\x22\x20xmlns:x=\x22urn:schemas-microsoft-com:office:excel\x22\x20xmlns=\x22http://www.w3.org/TR/REC-html40\x22><head><!--[if\x20gte\x20mso\x209]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>GrausDia</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>",
        "Nova\x20Laranjeiras",
        "SÃ£o\x20ValÃ©rio\x20do\x20Sul",
        "4202057",
        "4206405",
        "Chuvisca",
        "Tente\x20Novamente",
        "Ibiam",
        "6322992",
        "Pedras\x20Grandes",
        "6322695",
        "Santa\x20Cruz\x20do\x20Sul",
        "6323666",
        "Penha",
        "Nova\x20EsperanÃ§a\x20do\x20Sudoeste",
        "igvideiracampanha",
        "6322811",
        "detach",
        "6323335",
        "6323339",
        "nameidClimo",
        "_cadastro",
        "6323585",
        "#report-singledate",
        "6322672",
        "6323672",
        "Boa\x20Vista\x20do\x20Sul",
        "4215695",
        "Jaguaruna",
        "4206306",
        "Ipira",
        "4215000",
        "6322753",
        "diarios",
        "Mercedes",
        "4213351",
        "6322813",
        "6322727",
        "safari",
        "1013",
        "6324118",
        "Charqueadas",
        ");-o-transform-origin:\x200\x200;-webkit-transform:\x20scale(",
        "6322867",
        "BalneÃ¡rio\x20Arroio\x20do\x20Silva",
        "Dois\x20IrmÃ£os\x20das\x20MissÃµes",
        "Ibarama",
        "Estrela\x20Velha",
        "6323457",
        "Alvorada\x20do\x20Sul",
        "SÃ£o\x20Pedro\x20do\x20ButiÃ¡",
        "6322764",
        "6323534",
        "4219705",
        "list-variaveis-open",
        "InhacorÃ¡",
        "6323312",
        "6324139",
        "Caxambu\x20do\x20Sul",
        "6322903",
        "Goioxim",
        "4202578",
        "Nova\x20CandelÃ¡ria",
        "4205001",
        "6319214",
        "Lagoa\x20dos\x20TrÃªs\x20Cantos",
        "4215406",
        "agrupamento",
        "zIndex",
        "<li><img\x20src=\x27./img/vento2/ven2.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>NNE\x20-\x20Norte-Nordeste</span></li>",
        "Ponte\x20Serrada",
        "6322837",
        "6319191",
        "Tucunduva",
        "6323639",
        "\x20=\x20",
        "4213302",
        "6323349",
        "#FEFEFE",
        "Jaboticaba",
        "Dom\x20Pedro\x20de\x20AlcÃ¢ntara",
        "Treze\x20de\x20Maio",
        "4212205",
        "Canudos\x20do\x20Vale",
        "cultura/arroz",
        "6322744",
        "#bananachilling",
        "6323693",
        "1221",
        "Tijucas",
        "6323421",
        "6323250",
        "Ponte\x20Alta\x20do\x20Norte",
        "6323081",
        "marcador",
        "Londrina",
        "Japira",
        "CapitÃ£o\x20LeÃ´nidas\x20Marques",
        "6322786",
        "Salete",
        "6322978",
        "6322815",
        "D\x20[de]\x20MMMM\x20[de]\x20YYYY",
        "apply.daterangepicker",
        "6323192",
        "find",
        "6322976",
        "Itatiba\x20do\x20Sul",
        "6323145",
        "Foz\x20do\x20IguaÃ§u",
        "Pinhal",
        "Tiradentes\x20do\x20Sul",
        "Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez",
        "ownerDocument",
        "Nova\x20Aurora",
        "6322827",
        "message",
        "4207700",
        "6323434",
        "6323526",
        "4207858",
        "6323020",
        "Crissiumal",
        "4208955",
        "6323621",
        "6323455",
        "Arroio\x20dos\x20Ratos",
        "6322705",
        "location",
        "6323385",
        "6323463",
        "6322891",
        "6322941",
        "Cerro\x20Branco",
        "Joaquim\x20TÃ¡vora",
        "geral",
        "4215802",
        "6322949",
        "Campina\x20do\x20SimÃ£o",
        "6322772",
        "6323346",
        "AraricÃ¡",
        "6322734",
        "Marialva",
        "6322864",
        "Descanso",
        "6322950",
        "Porto\x20Amazonas",
        "CapÃ£o\x20Bonito\x20do\x20Sul",
        "Lindoeste",
        "Lobato",
        "571",
        "Capela\x20de\x20Santana",
        "#atividade_agricola\x20option:selected",
        "6323650",
        "CornÃ©lio\x20ProcÃ³pio",
        "<li><img\x20src=\x27./img/vento2/ven7.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>ESE\x20-\x20Leste-Sudeste</span></li>",
        "4216305",
        "4210506",
        "Luzerna",
        "trunc",
        "6319128",
        "6324262",
        "6324128",
        "Tamboara",
        "6322718",
        "Juranda",
        "6322929",
        "Calculadas",
        "mouseout",
        "\x20Ã \x20",
        "ItapoÃ¡",
        "weekdaysMin",
        "Nova\x20Prata",
        "6322926",
        "6323024",
        "CapitÃ£o",
        "6323404",
        "Morrinhos\x20do\x20Sul",
        "4210407",
        "6323707",
        "6322953",
        "Santa\x20VitÃ³ria\x20do\x20Palmar",
        "graus_dia_acumulado10",
        "Faxinal\x20dos\x20Guedes",
        "Diamante\x20do\x20Sul",
        ".alerta-diarios-selected",
        "data:application/vnd.ms-excel;base64,",
        "LeÃ³polis",
        "6323580",
        "Formosa\x20do\x20Sul",
        "4215703",
        "appendTo",
        "6324370",
        "&grupo=",
        "#btn-toggle-menu",
        "4202081",
        "4207007",
        "\x20-\x20MÃ©dia\x20",
        "4211108",
        "Dois\x20Lajeados",
        "6323358",
        "6322975",
        "SÃ£o\x20Paulo\x20das\x20MissÃµes",
        "6323495",
        "6322817",
        "SÃ£o\x20Valentim\x20do\x20Sul",
        "call",
        "#nhoras",
        "4206702",
        "6322700",
        "SÃ£o\x20Jorge\x20do\x20IvaÃ­",
        "6323132",
        "toFixed",
        "4214151",
        "Cidade\x20GaÃºcha",
        "format",
        "Morro\x20da\x20FumaÃ§a",
        "AntÃ´nio\x20Carlos",
        "/Composite.png",
        "6323179",
        "Indaial",
        "getDate",
        "IrineÃ³polis",
        "LacerdÃ³polis",
        "Data:\x20MarÃ§o/",
        "pow",
        "Porto\x20Xavier",
        "GuairaÃ§Ã¡",
        "&ka=",
        "6322829",
        "graus_dia_acumulado11",
        "next",
        "Mariana\x20Pimentel",
        "BrasilÃ¢ndia\x20do\x20Sul",
        "<img\x20src=\x22./img/loading3.gif\x22\x20width=100\x20height=100/>",
        "4213153",
        "4207908",
        "6319143",
        "MiraguaÃ­",
        "6322952",
        "nodeName",
        "split",
        "SÃ£o\x20JosÃ©",
        "6323646",
        "Mato\x20Castelhano",
        "6323678",
        "4218400",
        "6323462",
        "absolute",
        "6323595",
        "Coronel\x20Freitas",
        "6323541",
        "6323617",
        "6322704",
        "Lebon\x20RÃ©gis",
        "6322739",
        "Urussanga",
        "Vila\x20Maria",
        "PressÃ£o\x20NÃ­vel\x20Mar(hPa)",
        "6323056",
        "CaiÃ§ara",
        "addClass",
        "Nova\x20Bassano",
        "6323648",
        "4201000",
        "bindTooltip",
        "input[name=agrupamento]",
        "6322678",
        "6323134",
        "01-10",
        "6323003",
        "Terra\x20Boa",
        "right",
        "6323549",
        "6323194",
        "6323088",
        "Painel",
        "properties",
        "6323303",
        "div",
        "#metodologia-pressaonivelmar",
        "4204400",
        "Laranjeiras\x20do\x20Sul",
        "4200200",
        "SÃ£o\x20JosÃ©\x20das\x20Palmeiras",
        "6323498",
        "exec",
        "change",
        "6322754",
        "4209508",
        "6322988",
        "Tupandi",
        "Contenda",
        "4212700",
        "Paverama",
        "4211892",
        "Apucarana",
        "Ãguas\x20Frias",
        "MaÃ§ambara",
        "IbirapuitÃ£",
        "6322692",
        "px;-ms-zoom:",
        "6323453",
        "Catanduvas",
        "show",
        "6323316",
        "4203501",
        "6322798",
        "Selecione\x20um\x20Alerta\x20FitossanitÃ¡rio\x20no\x20menu\x20esquerdo\x20Atividade\x20AgropecuÃ¡ria\x20para\x20acessar\x20este\x20produto",
        "6323488",
        "Mato\x20LeitÃ£o",
        "6323035",
        "RamilÃ¢ndia",
        "Santa\x20Clara\x20do\x20Sul",
        "6322937",
        "Entre\x20Rios",
        "#boletim-tecnico-milho",
        "Arvorezinha",
        "Boa\x20Ventura\x20de\x20SÃ£o\x20Roque",
        "6323216",
        "Salto\x20do\x20Lontra",
        "6323130",
        "6323445",
        "6323654",
        "SÃ£o\x20Borja",
        "6323076",
        "Ronda\x20Alta",
        "ApiÃºna",
        "6322685",
        "TuruÃ§u",
        "6319209",
        "Vespasiano\x20Correa",
        "6322689",
        "BarÃ£o\x20do\x20Triunfo",
        "IbiaÃ§Ã¡",
        "Quatro\x20IrmÃ£os",
        "Witmarsum",
        "SÃ£o\x20Miguel\x20do\x20IguaÃ§u",
        "6323544",
        "%s\x20atrÃ¡s",
        "6323002",
        "6323295",
        "Gaurama",
        "[Hoje\x20Ã s]\x20LT",
        "4204251",
        "6323058",
        "6323396",
        "411",
        "6323444",
        "/maÃ§Ã£_SC.zip",
        "4200556",
        "6324123",
        "6323230",
        "6323107",
        "TrÃªs\x20Arroios",
        "4209177",
        "6323057",
        "6323182",
        "CirÃ­aco",
        "Sombrio",
        "hide",
        "6323119",
        "6322686",
        "4203253",
        "6323090",
        "Data:\x20",
        "Arroio\x20do\x20Meio",
        "&tp=",
        "24/06/",
        "legenda-print",
        "1154",
        "6323545",
        "Imbituba",
        "Santa\x20Terezinha\x20de\x20Itaipu",
        "Iretama",
        "6323311",
        "4201802",
        "JapurÃ¡",
        ".idClimo",
        "Candiota",
        "Conselheiro\x20Mairinck",
        "999",
        "1171",
        "4212650",
        "Morro\x20Reuter",
        "4200101",
        "Palmeira",
        "6323574",
        "Moreira\x20Sales",
        "Boa\x20EsperanÃ§a\x20do\x20IguaÃ§u",
        "Garuva",
        "6322890",
        "6323373",
        "6322681",
        "Dia1",
        "6323714",
        "Nova\x20Londrina",
        "east",
        "TimbÃ³",
        "#boletim-quick-sidebar-wrapper",
        "#frankliniella",
        "6319115",
        "6322971",
        "4219101",
        "infomenu-alerta-doenca.jsp",
        "GuaraqueÃ§aba",
        "Barra\x20Bonita",
        "CuriÃºva",
        "6323706",
        "Sede\x20Nova",
        "Condor",
        "media",
        "print",
        "img\x20{\x20max-width:\x20none\x20!important;\x20}",
        "6323374",
        "KML",
        "Roque\x20Gonzales",
        "#stats-tipo-alerta",
        "6323289",
        "Presidente\x20GetÃºlio",
        "Curitiba",
        "6323664",
        "#atividade_agricola",
        "6323531",
        "6323121",
        "Roncador",
        ");-webkit-transform-origin:\x200\x200",
        "li:contains(\x22",
        "6323594",
        "Pedras\x20Altas",
        "6322800",
        "6323175",
        "chosenLabel",
        "\x20-\x20MÃ©dia\x20do\x20dia",
        "6322851",
        "#sojaEsporos",
        "Monte\x20Belo\x20do\x20Sul",
        "Ermo",
        "LidianÃ³polis",
        "cor",
        "busca.jsp?",
        "Rio\x20das\x20Antas",
        "6323337",
        "6323598",
        "Abdon\x20Batista",
        "6322925",
        "overflow",
        "Restinga\x20Seca",
        "SÃ£o\x20JosÃ©\x20do\x20Cerrito",
        "Urubici",
        ";-moz-transform:\x20scale(",
        "T(ÂºC)\x20InstantÃ¢nea",
        "Paim\x20Filho",
        "#station-code",
        "#station-city",
        "Schroeder",
        "Bom\x20Sucesso",
        "6323258",
        "DD\x20MMMM\x20YYYY",
        "4219606",
        "6322741",
        "width",
        "4217956",
        "4211058",
        "\x27\x20id=\x27",
        "Bela\x20Vista\x20do\x20ParaÃ­so",
        "Saudades",
        "1181",
        "Janeiro_Fevereiro_MarÃ§o_Abril_Maio_Junho_Julho_Agosto_Setembro_Outubro_Novembro_Dezembro",
        "AraranguÃ¡",
        "Novo\x20Xingu",
        "6323187",
        "6324119",
        "4216602",
        "Santa\x20Tereza",
        "6322969",
        "6319141",
        "dados_doenca",
        "6323101",
        "6323492",
        "Flores\x20da\x20Cunha",
        "#btn-boletim",
        "4211900",
        ".ranges\x20li:last-child",
        "4203154",
        "Quinta\x20do\x20Sol",
        "Mato\x20Rico",
        "4210100",
        "Constantina",
        "#monitoramento-frio-maca",
        "TrÃªs\x20Barras",
        "scrolling",
        "VariÃ¡veis\x20MeteorolÃ³gicas",
        "PodCast",
        "px;",
        "6323422",
        "SÃ£o\x20Pedro\x20das\x20MissÃµes",
        "Marema",
        "6319176",
        "6322706",
        "Tupanci\x20do\x20Sul",
        "6322737",
        "21/04/",
        "ParanavaÃ­",
        "[AmanhÃ£\x20Ã s]\x20LT",
        "ChapadÃ£o\x20do\x20Lageado",
        "Santa\x20Helena",
        "em\x20%s",
        "\x2023:00:00",
        "4201257",
        "Ponte\x20Alta",
        "#metodologia-incendio",
        "IndianÃ³polis",
        "DireÃ§Ã£o\x20Vento\x20MÃ¡ximo\x20(Graus)",
        "6323448",
        "6322921",
        "6323375",
        "PetrolÃ¢ndia",
        "4209854",
        "6323359",
        "value",
        "6322901",
        "Rio\x20do\x20Campo",
        "round",
        "CarambeÃ­",
        "Perobal",
        "271",
        "Armazenamento\x20(mm)",
        "font-size14",
        "Vale\x20Verde",
        "4218806",
        "4202859",
        "ItambÃ©",
        "Reserva\x20do\x20IguaÃ§u",
        "addData",
        "6323413",
        "4208906",
        "6323405",
        "4218350",
        "6323605",
        "Mariluz",
        "4206900",
        "6323093",
        "808080",
        "bindPopup",
        "Alto\x20Feliz",
        "6323659",
        "6323389",
        "#metodologia-videira-seca",
        "4214508",
        "LupionÃ³polis",
        "&dt=",
        "SÃ£o\x20JoÃ£o\x20Batista",
        "6323504",
        "6322709",
        ",4)\x22>VariÃ¡veis</a>",
        "Herveiras",
        "Floresta",
        "Alto\x20ParanÃ¡",
        "RosÃ¡rio\x20do\x20Sul",
        "Ãguas\x20de\x20ChapecÃ³",
        "monitoramento-uredosporos",
        "Engenheiro\x20BeltrÃ£o",
        "4209706",
        "6324137",
        "4206603",
        "6323419",
        "Linha\x20Nova",
        "Rancho\x20Alegre",
        "4202701",
        "parceiros",
        "6323277",
        "4218103",
        "6322780",
        "Gramado\x20dos\x20Loureiros",
        "#info-alerta-",
        "days",
        "#station-proprietario",
        "Nova\x20AmÃ©rica\x20da\x20Colina",
        "Macieira",
        "Bom\x20Jardim\x20da\x20Serra",
        "getTime",
        "#boletim-tecnico-maracuja",
        "Itaara",
        "6323562",
        "Nova\x20BrÃ©scia",
        "VerÃª",
        "Santo\x20AntÃ´nio\x20das\x20MissÃµes",
        "Coronel\x20Domingos\x20Soares",
        "4214409",
        "6322832",
        "4214904",
        "&H=",
        "Garruchos",
        "6323497",
        "Coronel\x20Vivida",
        "6322825",
        "6323344",
        "MMM/YYYY",
        "6322918",
        "Munhoz\x20de\x20Melo",
        "monitoramento",
        "6323341",
        "SÃ£o\x20Pedro\x20do\x20Sul",
        "addKML",
        "6322830",
        "4200051",
        "#metodologia-banana-sigatoka",
        "6323466",
        "850",
        "Ourizona",
        "Loanda",
        "Tomazina",
        "SÃ£o\x20Martinho\x20da\x20Serra",
        "Mostardas",
        "Guaratuba",
        "EvapotranspiraÃ§Ã£o\x20Real\x20(mm)",
        "Rodeio\x20Bonito",
        "VARIÃVEL\x20METEOROLÃ“GICA",
        "6323576",
        "Cambira",
        "6323508",
        "TrÃªs\x20Forquilhas",
        "4202453",
        "BoqueirÃ£o\x20do\x20LeÃ£o",
        "TabaÃ­",
        "6324127",
        "Coronel\x20Bicaco",
        "6323450",
        "AmaporÃ£",
        "6322743",
        "Nova\x20OlÃ­mpia",
        "6323068",
        ":visible",
        "clone",
        "#83d082",
        "6323085",
        "iframe",
        "JÃ³ia",
        "6322790",
        "4213500",
        "6323163",
        "6323190",
        "Muitos\x20CapÃµes",
        "6323468",
        "Cruzeiro\x20do\x20Sul",
        "var-meteor-selected",
        "#list-alerta-meteor",
        "Flor\x20do\x20SertÃ£o",
        "6322920",
        "150px",
        "201",
        "6323372",
        "4215679",
        "daterangepicker",
        "6323635",
        "Coronel\x20Barros",
        "Sananduva",
        "4206652",
        "slice",
        "Cocal\x20do\x20Sul",
        "4213401",
        "Santa\x20Izabel\x20do\x20Oeste",
        "31-12",
        "4202537",
        "4212502",
        "loaded",
        "6323279",
        "1023",
        "6323529",
        "T(ÂºC)\x20MÃ­nima\x20da\x20Relva",
        "createElement",
        "dados_alerta_doenca",
        "remove",
        "Monte\x20Castelo",
        "Maximiliano\x20de\x20Almeida",
        "6323051",
        "ObservaÃ§Ã£o:\x20O\x20perÃ­odo\x20mÃ¡ximo\x20para\x20o\x20acesso\x20a\x20este\x20produto\x20Ã©\x20dos\x20Ãºltimos\x203\x20meses",
        "6323100",
        "Nova\x20Palma",
        "6323443",
        "6323140",
        "alerta-diarios-selected",
        "documentElement",
        "Relvado",
        "6323399",
        "DD/MM/YYYY",
        "Vicente\x20Dutra",
        "Esteio",
        "Canoinhas",
        "Modelo",
        "ParaÃ­so\x20do\x20Sul",
        "Nova\x20Santa\x20Rita",
        "6323031",
        "6319129",
        "CriciÃºma",
        "4207502",
        "Silveira\x20Martins",
        "BackCompat",
        "setInterval",
        "CatuÃ­pe",
        "mouseover",
        "%dÂº",
        "6322822",
        "6323026",
        "getFullYear",
        "addTo",
        "Cerro\x20Grande",
        "Coqueiros\x20do\x20Sul",
        "6322673",
        "Marker",
        "setDate",
        "6323430",
        "_brasil_",
        "6323214",
        "6323157",
        "6324141",
        "6319122",
        "<li><img\x20src=\x27./img/vento2/ven4.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>ENE\x20-\x20Leste-Nordeste</span></li>",
        "4217204",
        "MaquinÃ©",
        "6323670",
        "FÃªnix",
        "6323514",
        "Joinville",
        "width:",
        "4207684",
        "4209102",
        "Santa\x20CecÃ­lia",
        "Morro\x20Grande",
        "6323314",
        "6322855",
        "ConcÃ³rdia",
        "Cafezal\x20do\x20Sul",
        "Marumbi",
        "6319207",
        "hasClass",
        "6323687",
        "6323493",
        "Guapirama",
        "floor",
        "Jaquirana",
        "6323525",
        "6319180",
        "Formigueiro",
        "4203709",
        "\x20-\x20MÃ­nima\x20",
        "6323360",
        "JardinÃ³polis",
        "Salto\x20do\x20ItararÃ©",
        "6324361",
        "download",
        "SÃ£o\x20Jorge\x20do\x20PatrocÃ­nio",
        "Glorinha",
        "T(ÂºC)\x20Minima",
        "1153",
        "6323356",
        "</span>",
        "4219853",
        "Santa\x20Margarida\x20do\x20Sul",
        "#station-quick-sidebar-wrapper.right-menu-open",
        "6322979",
        "6323540",
        "4214805",
        "Presidente\x20Nereu",
        "Sapopema",
        "6322839",
        "6323061",
        "6322900",
        "Capinzal",
        "locale",
        "4216909",
        "6319165",
        "Panambi",
        "CambÃ©",
        "JaguapitÃ£",
        ",3)\x22>Sensores/Instrumentos</a>\x20\x20|\x20<a\x20href=#\x20onClick=\x22pho(",
        "4206207",
        "6323324",
        "<li><img\x20src=\x27./img/vento2/ven16.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>WSW\x20-\x20Oeste-Sudoeste</span></li>",
        "6322769",
        "6323429",
        "\x20Ã©\x20calculado\x20entre\x2001/OUT\x20e\x2031/MAR.\x0aClique\x20no\x20campo\x20da\x20Data\x20e\x20selecione\x20um\x20dia\x20entre\x20o\x20perÃ­odo\x20de\x20cÃ¡lculo.\x0a\x0aOs\x20dados\x20que\x20serÃ£o\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20Ãºltimo\x20dia\x20de\x20cÃ¡lculo,\x20",
        "6323530",
        "6323394",
        "Santa\x20FÃ©",
        "Santo\x20AntÃ´nio\x20da\x20Platina",
        "6323096",
        "SÃ£o\x20Nicolau",
        "Manoel\x20Viana",
        "Santa\x20Rosa",
        ");-moz-transform-origin:\x200\x200;-o-transform:\x20scale(",
        "6323436",
        "Santiago\x20do\x20Sul",
        "IpÃª",
        "4202438",
        "Gaspar",
        "4217105",
        "Ã‚ngulo",
        "6322810",
        "6323226",
        "MaringÃ¡",
        "6319132",
        "Tapes",
        "<button\x20class=\x27btn\x20btn-info\x27\x20type=\x27button\x27\x20id=\x27btn-imprimir-meteograma\x27><i\x20class=\x27fa\x20fa-print\x27></i></button>",
        "EstaÃ§Ã£o\x20Clicada",
        "6322947",
        "6323144",
        "Santa\x20LÃºcia",
        "TrÃªs\x20Barras\x20do\x20ParanÃ¡",
        "<li><img\x20src=\x27./img/vento2/ven15.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>SW\x20-\x20Sudoeste</span></li>",
        "6322747",
        "Santa\x20Terezinha\x20do\x20Progresso",
        "ItajaÃ­",
        "\x20-\x20Soma\x20do\x20dia",
        "parent",
        "6323106",
        "text",
        "Imigrante",
        "send",
        "2245720KFEyyN",
        "6323110",
        "6323334",
        "6323558",
        "Pouso\x20Novo",
        "6323142",
        "4211405",
        "</h6>",
        "TangarÃ¡",
        "6323239",
        "6322674",
        "6323116",
        "kmzLayer",
        "6322874",
        "Santa\x20CecÃ­lia\x20do\x20PavÃ£o",
        "6322907",
        "#outras",
        "6323578",
        "Planalto",
        "6323703",
        "Pinhal\x20de\x20SÃ£o\x20Bento",
        "mapa_arroz",
        "6322881",
        "TrÃªs\x20Passos",
        "6322707",
        "6324136",
        "Quedas\x20do\x20IguaÃ§u",
        "Alegria",
        "54vkJGwO",
        "toggleClass",
        "sourceTarget",
        "6323271",
        "6323241",
        "3460739",
        "trim",
        "Mandirituba",
        "6322738",
        "DionÃ­sio\x20Cerqueira",
        "Fortaleza\x20dos\x20Valos",
        "#mapa-arroz-irrigado",
        "6323191",
        "inArray",
        "top",
        "6323608",
        "[Ãšltimo]\x20dddd\x20[Ã s]\x20LT",
        "map",
        "CafelÃ¢ndia",
        "#bananacrescimentofolha",
        "NULL",
        "6323642",
        "RosÃ¡rio\x20do\x20IvaÃ­",
        "Canoas",
        "<li\x20data-alerta=\x27",
        "CandÃ³i",
        "VargeÃ£o",
        "6323694",
        "replace",
        "6323480",
        "6323515",
        "6323569",
        "SÃ£o\x20Francisco\x20do\x20Sul",
        "TrÃªs\x20Coroas",
        "6323170",
        "Salto\x20Veloso",
        "Putinga",
        "Mes1",
        "6323407",
        "UniÃ£o\x20do\x20Oeste",
        "4202602",
        "SÃ£o\x20Pedro\x20de\x20AlcÃ¢ntara",
        "4207759",
        "6322826",
        "Tigrinhos",
        "#list-alertas\x20.list-selected",
        "Riqueza",
        "6323658",
        "6323439",
        "6323122",
        "#pac-search-icon",
        "Picada\x20CafÃ©",
        "6323690",
        "1313",
        "Santana\x20da\x20Boa\x20Vista",
        ".alerta-inicial",
        "Engenho\x20Velho",
        "6322760",
        "4209607",
        "6322771",
        "getElementsByName",
        "<br>Ãšltima\x20GeraÃ§Ã£o:\x20",
        "6323036",
        "Cascavel",
        "CbkYTPgEQbNLja",
        "Sinimbu",
        "6323539",
        "6323012",
        "CapÃ£o\x20Alto",
        "6323387",
        "%\x20da\x20PrecipitaÃ§Ã£o\x20Normal",
        "BarÃ£o",
        "6323673",
        "GuaraniaÃ§u",
        "#metodologia-videira-huglin",
        "atividade_alerta.jsp",
        "Siqueira\x20Campos",
        "6322787",
        "Tipo_SeleÃ§Ã£o",
        "allowtransparency",
        "6322919",
        "6323042",
        "climograma",
        "Uniflor",
        "6323221",
        ".checkbox-divisao[value=sc]",
        "Assis\x20Chateaubriand",
        "Castro",
        "4216800",
        "6323177",
        "6322828",
        "list-diarios-open",
        "101",
        "Liberato\x20Salzano",
        "6319135",
        "58974BixSHB",
        "6322852",
        "null",
        "6323104",
        "produto-selecionado",
        "Tapira",
        "Graus\x20Dia\x20(TB10Â°C)",
        "4202156",
        "CalifÃ³rnia",
        "6323297",
        "6319208",
        "Dona\x20Francisca",
        "position",
        "Passo\x20de\x20Torres",
        "6323266",
        "RebouÃ§as",
        "Carlos\x20Barbosa",
        "EsperanÃ§a\x20do\x20Sul",
        "6323222",
        "\x20./img/marker_green.png",
        "6323522",
        "EstaÃ§Ã£o",
        "SÃ£o\x20Leopoldo",
        "4202131",
        "6322905",
        "MediÃ§Ã£o\x20do\x20perÃ­odo\x20de\x2001/04\x20a\x20",
        "6322860",
        "6323500",
        "GuarujÃ¡\x20do\x20Sul",
        "6322871",
        "<svg\x20class=\x22loader-legenda\x22\x20viewBox=\x220\x200\x2032\x2032\x22\x20width=\x2228\x22\x20height=\x2228\x22><circle\x20class=\x22spinner\x20spinner-green\x22\x20cx=\x2216\x22\x20cy=\x2216\x22\x20r=\x2214\x22\x20fill=\x22none\x22></circle></svg><p\x20class=\x22legenda-carregando\x22>Aguarde,\x20carregando..</p>",
        "6322993",
        "4205209",
        "4201950",
        "left:0px;height:auto;z-index:500;",
        "Laguna",
        "6323005",
        "tipoagrup",
        "4215356",
        "FlorianÃ³polis",
        "_scrollable",
        "west",
        "<i\x20class=\x22fa\x20fa-flag\x22\x20style=\x22margin-right:\x204px;\x22></i>",
        "6322770",
        "Victor\x20Graeff",
        "6323231",
        "</div>",
        "6322996",
        "6322878",
        "val",
        "UbiratÃ£",
        "removeLayer",
        "Cacequi",
        "MamborÃª",
        "EugÃªnio\x20de\x20Castro",
        "6323160",
        "appendChild",
        "6322767",
        "6323009",
        "6322911",
        "4212908",
        "#stats-doenca",
        "ChapecÃ³",
        "Pinheirinho\x20do\x20Vale",
        "6322752",
        "6323188",
        "SÃ£o\x20JoÃ£o\x20do\x20Oeste",
        "6323579",
        "6322794",
        "Cerro\x20Azul",
        "Santo\x20Cristo",
        "4208203",
        "Paranapoema",
        "6323674",
        "subtract",
        "IvorÃ¡",
        "name",
        "6323048",
        "slideUp",
        "AnitÃ¡polis",
        "3467789",
        "SÃ£o\x20JosÃ©\x20do\x20Cedro",
        "4216354",
        "6319118",
        "6323320",
        "6322666",
        "createShape",
        "document",
        "#report-range-hist",
        "Bom\x20Jesus\x20do\x20Sul",
        "6323040",
        "6323053",
        "sem\x20dados",
        "9994",
        "6323166",
        "4203006",
        "6319125",
        "4211504",
        "marker",
        "6323206",
        "PrecipitaÃ§Ã£o\x20total\x20da\x20hora\x20(mm)\x20-\x20automÃ¡tica",
        "6323656",
        "Porto\x20UniÃ£o",
        "4218251",
        "#revisaobibliografica-maca",
        "6323368",
        "1151",
        "#bananasigatoka",
        "4200804",
        "6323176",
        "6319131",
        "Douradina",
        "39CE3C",
        "#boletim-quick-sidebar-wrapper.right-menu-open",
        "Dona\x20Emma",
        "D\x20[de]\x20MMMM\x20[de]\x20YYYY\x20[Ã s]\x20HH:mm",
        "cultura/",
        "north",
        "cultura/videira/campanha",
        "4218004",
        "</span></li>",
        "tabelaresumos",
        "uniform",
        "#sc",
        "removeChild",
        "Santa\x20CecÃ­lia\x20do\x20Sul",
        "SÃ£o\x20Francisco\x20de\x20Paula",
        "92hBgxFH",
        "Nova\x20FÃ¡tima",
        "Guarapuava",
        "6319142",
        "4208708",
        "#mapa_arroz",
        "6323323",
        ".alerta-fitossanitario",
        "6323412",
        "BocaiÃºva\x20do\x20Sul",
        "#metodologia-apicultura",
        "6323432",
        "height:",
        "6322808",
        "6323197",
        "Luiz\x20Alves",
        "./img/alert",
        "_parceiros",
        "&estacao=",
        "Carazinho",
        "VeranÃ³polis",
        "CÃ¢ndido\x20de\x20Abreu",
        "6323037",
        "Bela\x20Vista\x20do\x20Toldo",
        "(Graus)",
        "6323251",
        "6322740",
        "PortÃ£o",
        "Mes2",
        "4209409",
        "6323098",
        "\x20-\x20Ãšltimas\x2024hrs",
        "6322776",
        "6322751",
        "\x20DireÃ§Ã£o\x20Vento\x20MÃ¡ximo:\x20",
        "ZortÃ©a",
        "Major\x20Vieira",
        "AntÃ´nio\x20Olinto",
        "SÃ£o\x20JosÃ©\x20do\x20Sul",
        "ObservaÃ§Ã£o:\x20O\x20perÃ­odo\x20para\x20o\x20acesso\x20aos\x20dados\x20horÃ¡rios\x20Ã©\x20dos\x20Ãºltimos\x2090\x20dias",
        "alerta_doenca",
        "SÃ£o\x20LourenÃ§o\x20do\x20Oeste",
        "<img\x20class=\x22imgLogo\x22\x20src=\x22./img/epagri.gif\x22><a\x20href=#\x20onClick=\x22pho(",
        "6323328",
        "-03-31",
        "Rolador",
        "mapaarroz",
        "Campina\x20da\x20Lagoa",
        "4207205",
        "6323178",
        "6323575",
        "431",
        "6323114",
        "PiÃªn",
        "post",
        "Bituruna",
        "6323552",
        "Cachoeira\x20do\x20Sul",
        "UraÃ­",
        "SÃ£o\x20JosÃ©\x20dos\x20Ausentes",
        "6323225",
        "&WS=",
        "Bom\x20Progresso",
        "</table></body></html>",
        "attr",
        "<div\x20id=\x22content\x22>",
        "Personalizado",
        "sojaEsporos",
        "Faxinalzinho",
        "6322951",
        "6323566",
        "#boletim-cadastro-associacao",
        "event",
        "<li><img\x20src=\x27./img/vento2/ven3.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>NE\x20-\x20Nordeste</span></li>",
        "313",
        "4217253",
        "Monte\x20Alegre\x20dos\x20Campos",
        "idClimo\x20overlayPosition\x20",
        "1231",
        "CorumbataÃ­\x20do\x20Sul",
        "Dois\x20Vizinhos",
        "TaquaruÃ§u\x20do\x20Sul",
        "6323644",
        "SÃ£o\x20JoÃ£o\x20do\x20Triunfo",
        "Arapoti",
        "%d\x20horas",
        "browser",
        "6324210",
        "Passos\x20Maia",
        "Fagundes\x20Varela",
        "year",
        "BalneÃ¡rio\x20Pinhal",
        "ItaipulÃ¢ndia",
        "&cd_cultura=",
        "CSS1Compat",
        "6319195",
        "6323684",
        "6323384",
        "Guaraci",
        "Rio\x20do\x20Oeste",
        "CentenÃ¡rio\x20do\x20Sul",
        "CentenÃ¡rio",
        "6322801",
        "6319123",
        "6323310",
        "6323634",
        "6323395",
        "6322765",
        "6322824",
        "IjuÃ­",
        "PrecipitaÃ§Ã£o\x20Total\x20(mm)",
        "6323161",
        "4215109",
        "6324132",
        "apply",
        "21FsRsOn",
        "SÃ£o\x20JoÃ£o\x20do\x20Sul",
        "Colorado",
        "6323099",
        "Terra\x20de\x20Areia",
        "mapa_maca",
        "click",
        "<br>DireÃ§Ã£o:\x20",
        "PossÃ­vel\x20Geada\x20Moderada\x20T.MÃ­n\x20<=1Â°C\x20(Dias)",
        "6323403",
        "Arapongas",
        "4208302",
        "Rio\x20dos\x20Ãndios",
        "6323440",
        "6323126",
        "6323236",
        "6323084",
        "6323229",
        "Frei\x20RogÃ©rio",
        "Treze\x20TÃ­lias",
        "Santana\x20do\x20ItararÃ©",
        "Aplicar",
        "Hora",
        "TimbÃ³\x20Grande",
        "6323573",
        "6323247",
        "PinhÃ£o",
        "6322731",
        "T(ÂºC)\x20Globo\x20Negro",
        "6322955",
        "6323260",
        "6319199",
        "6323125",
        "6323030",
        "/doc.kml",
        "off",
        "6323129",
        "CÃ¢ndido\x20GodÃ³i",
        "DireÃ§Ã£o\x20Vento\x20MÃ©dio\x20(Graus)",
        "Vale\x20do\x20Sol",
        "4210605",
        "#btn-legenda-epagri",
        "David\x20Canabarro",
        "6323150",
        "SÃ£o\x20JoÃ£o\x20do\x20ItaperiÃº",
        "Campo\x20Belo\x20do\x20Sul",
        "IndependÃªncia",
        "Santa\x20BÃ¡rbara\x20do\x20Sul",
        "Sete\x20de\x20Setembro",
        "6323300",
        "6322680",
        "4212809",
        "EnÃ©as\x20Marques",
        "Doutor\x20Ulysses",
        "6324362",
        "ImbaÃº",
        ".alerta-meteor-selected",
        "Quilombo",
        "6323280",
        "tabelaprodalerta",
        ".note-alertas",
        "todas",
        "6323240",
        "AssaÃ­",
        "length",
        "toLocaleString",
        "6323318",
        "6322935",
        "Bom\x20Retiro\x20do\x20Sul",
        "Cerro\x20Negro",
        "all",
        "6323077",
        "Ernestina",
        "6322875",
        "Caxias\x20do\x20Sul",
        "Guaramirim",
        "GravataÃ­",
        "Reserva",
        "6323369",
        "4200903",
        "Figueira",
        "4202206",
        "6324115",
        "JaborÃ¡",
        "#legenda-alerta",
        "4203956",
        "29100",
        "color:\x20#F7F700;",
        "Palmital",
        "6319200",
        "first",
        "4219002",
        "3451782",
        "4213807",
        "CaibatÃ©",
        "XanxerÃª",
        "6323065",
        "4212403",
        "<br>\x20NÃºmero\x20de\x20GeraÃ§Ãµes\x20=\x20",
        "Pontal\x20do\x20ParanÃ¡",
        "Santana\x20do\x20Livramento",
        "AndirÃ¡",
        "_NMDIV",
        "#boletim-apicultura",
        "1161",
        "Arroio\x20do\x20Padre",
        "#metodologia-videira-mildio",
        "6323292",
        "Para",
        "6323148",
        "SÃ£o\x20Gabriel",
        "6322676",
        "fa-close",
        "4201901",
        "6323108",
        "6323474",
        "Vera\x20Cruz",
        "igvideira",
        "6319190",
        "Cunha\x20PorÃ£",
        "4216503",
        "6323060",
        "6323354",
        "6322838",
        "latlng",
        "Altamira\x20do\x20ParanÃ¡",
        "getDAY_YEAR",
        "Alto\x20Piquiri",
        "6323476",
        "6319203",
        "MondaÃ­",
        "6323004",
        "BraÃ§o\x20do\x20Norte",
        "width:498px;",
        "6322684",
        "slideDown",
        "4210001",
        "4218509",
        "Porto\x20Alegre",
        "Entre\x20Rios\x20do\x20Sul",
        "6323342",
        "#metodologia-stressbovinos",
        "forms_",
        "4205704",
        "day",
        "6323491",
        "none",
        "6322696",
        "6323117",
        "6322997",
        "6324248",
        "6323689",
        "6323255",
        "PirapÃ³",
        "6323270",
        "6323298",
        "Tente\x20novamente.\x20Houve\x20um\x20problema\x20de\x20instabilidade\x20da\x20Internet",
        "6319171",
        "Tavares",
        "6323398",
        "Toledo",
        "6323210",
        "HonÃ³rio\x20Serpa",
        "6323556",
        "4205431",
        "6323353",
        "Doutor\x20Ricardo",
        "6323517",
        "PoÃ§o\x20das\x20Antas",
        "6323186",
        "Anahy",
        "1155",
        "1743984fbcSGv",
        "cd_estacao=",
        "Guamiranga",
        "4210308",
        "6322915",
        "igscvideira",
        "6323243",
        "6323588",
        "Tijucas\x20do\x20Sul",
        "style",
        "Vitorino",
        "#mapa_banana",
        "SÃ£o\x20BonifÃ¡cio",
        "6319121",
        "6322721",
        "4203600",
        "Tamarana",
        "Trindade\x20do\x20Sul",
        "Serra\x20Alta",
        "6322959",
        "Salgado\x20Filho",
        "6323183",
        "TubarÃ£o",
        "6322732",
        "AltÃ´nia",
        "Barra\x20do\x20QuaraÃ­",
        "Ciclo:\x20",
        ".\x0aOs\x20dados\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20Indice\x20do\x20Frio\x20Noturno\x20dessa\x20mÃ©dia",
        "4214607",
        "Caseiros",
        ".checkbox-divisao[value=zoneamento]",
        "EstaÃ§Ã£o\x20Clicada:\x20",
        "Augusto\x20Pestana",
        "&cd_variavel=",
        "#metodologia-videira-friomodif",
        "MuÃ§um",
        "6323709",
        "Mangueirinha",
        "6772hULEdg",
        "UR(%)\x20InstantÃ¢nea",
        "Blumenau",
        "Pinhal\x20da\x20Serra",
        ".checkbox-divisao[value=mapa_banana]",
        "<br>Total\x20de\x20",
        "1250",
        "SÃ£o\x20Pedro\x20do\x20IguaÃ§u",
        "6323133",
        "ArapuÃ£",
        "4213609",
        "Lapa",
        "Toropi",
        "Wenceslau\x20Braz",
        "6323570",
        "6323033",
        "Santo\x20AntÃ´nio\x20do\x20ParaÃ­so",
        "4214300",
        "Graus\x20Dia\x20(TB11Â°C)",
        "meteograma?cd_estacao=",
        "1152",
        "6323347",
        "6324133",
        "6322894",
        "Ametista\x20do\x20Sul",
        "6323561",
        "Teixeira\x20Soares",
        "4203402",
        "6323139",
        "6323264",
        "6323010",
        "Lajeado",
        "6323062",
        "3447422",
        "4204350",
        "6323333",
        "4200606",
        "23/06/",
        "Vanini",
        "lidClimo",
        "Irati",
        "Chiapetta",
        "4219200",
        ".range_inputs",
        "6323120",
        "head",
        "Rio\x20Branco\x20do\x20IvaÃ­",
        "6323007",
        "Palma\x20Sola",
        "4217006",
        "6322942",
        "Bom\x20Jesus",
        "BalneÃ¡rio\x20RincÃ£o",
        "6323406",
        ".png",
        "ParanaguÃ¡",
        "Pedro\x20OsÃ³rio",
        "6322682",
        "21/06/",
        "Machadinho",
        "Bela\x20Vista\x20da\x20Caroba",
        "6319186",
        "ProtÃ¡sio\x20Alves",
        "\x20Data\x20da\x20MÃ¡xima\x20",
        "#btn-tamanho-fonte",
        "Canela",
        "Floriano\x20Peixoto",
        "Vargem",
        "01-09",
        "Turvo",
        "4215687",
        "6322745",
        "left",
        "\x20horas\x20com\x20",
        "4204558",
        "Boa\x20Vista\x20do\x20BuricÃ¡",
        "4207650",
        "5708532OatLzq",
        "Novo\x20Machado",
        "pt-br",
        "Espumoso",
        "uma\x20hora",
        "6323127",
        "<br>\x20Data\x20Espigamento\x20=\x20",
        "4203105",
        "Porto\x20VitÃ³ria",
        "6323697",
        "Dois\x20IrmÃ£os",
        "6323299",
        "Presidente\x20Lucena",
        "Mallet",
        "6323254",
        "SÃ£o\x20SebastiÃ£o\x20da\x20Amoreira",
        "<img\x20src=\x22./img/print.png\x22\x20width=20\x20height=20\x20border=0\x20onClick=\x22printthis()\x22>",
        "Nova\x20Trento",
        "6322960",
        "6323355",
        "Belmonte",
        "legend",
        "SÃ£o\x20JosÃ©\x20do\x20Ouro",
        "input:radio",
        "6323550",
        "GrausDia",
        "PejuÃ§ara",
        "Santa\x20MÃ´nica",
        "6323326",
        "Calmon",
        "6323023",
        "6323118",
        "4200309",
        "outras",
        "6319134",
        "MaripÃ¡",
        "UR(%)\x20MÃ­nima",
        "TrÃªs\x20de\x20Maio",
        "Ascurra",
        "\x20-\x20MÃ¡ximo\x20do\x20dia",
        "SÃ£o\x20Mateus\x20do\x20Sul",
        "6322943",
        "6323685",
        "\x20Ã©\x20calculado\x20entre\x2001/SET\x20e\x2031/MAI.\x0aClique\x20no\x20campo\x20da\x20Data\x20e\x20selecione\x20um\x20dia\x20entre\x20o\x20perÃ­odo\x20de\x20cÃ¡lculo\x20ou\x20selecione\x20outro\x20aleta\x20no\x20menu.\x0a\x0aOs\x20dados\x20que\x20serÃ£o\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20Ãºltimo\x20dia\x20de\x20cÃ¡lculo,\x20",
        "6323499",
        "Rio\x20dos\x20Cedros",
        "6324129",
        "ButiÃ¡",
        "checked",
        "871",
        "6323215",
        "6323095",
        "PossÃ­vel\x20Geada\x20Fraca\x20T.MÃ­n\x20<=3Â°C\x20(Dias)",
        "6322980",
        "6319138",
        "6323097",
        "6322923",
        "_fmblue",
        "SÃ£o\x20JosÃ©\x20do\x20Herval",
        "6319140",
        "[Ontem\x20Ã s]\x20LT",
        "AbatiÃ¡",
        "\x20Ã©\x20calculado\x20entre\x2001/OUT\x20e\x2031/MAR.\x0aOs\x20dados\x20mostrados\x20no\x20mapa\x20referem-se\x20ao\x20acumulado\x20do\x20Ãºltimo\x20dia\x20de\x20cÃ¡lculo:\x20",
        "6322866",
        "6323034",
        "6323291",
        "6322773",
        "Vento\x20MÃ©dio(km/h)",
        "6322661",
        "4210050",
        "Rio\x20Negrinho",
        "Itapema",
        "6323050",
        "6323293",
        "contentWindow",
        "Alfredo\x20Wagner",
        "4204608",
        "abs",
        "SÃ£o\x20TomÃ©",
        "Novo\x20Itacolomi",
        "6323278",
        "Ibema",
        "Iracema\x20do\x20Oeste",
        "6322835",
        "GuatambÃº",
        "6323590",
        ";zoom:\x20",
        "4206504",
        "%d\x20meses",
        "startDate",
        "6322697",
        "ManfrinÃ³polis",
        "marker-label",
        "Tunas\x20do\x20ParanÃ¡",
        "6322954",
        "<center><p\x20class=\x22semDadosProduto\x22>NÃ£o\x20Existem\x20Dados\x20Suficiente\x20para\x20Confeccionar\x20este\x20Produto\x20para\x20esta\x20EstaÃ§Ã£o</p></center>",
        "um\x20minuto",
        "#grafico",
        "6324214",
        "Ponta\x20Grossa",
        "Cruzeiro\x20do\x20IguaÃ§u",
        "Santo\x20AntÃ´nio\x20do\x20Palma",
        "relative",
        "ViamÃ£o",
        "Arroio\x20do\x20Sal",
        "Benjamin\x20Constant\x20do\x20Sul",
        "6323657",
        "Campestre\x20da\x20Serra",
        "6322714",
        "#boletim-cadastro-apicultor",
        "SabÃ¡udia",
        "10812",
        "Minas\x20do\x20LeÃ£o",
        "children",
        "6323482",
        "Marques\x20de\x20Souza",
        "#metodologia-videira-podridao",
        "Dezesseis\x20de\x20Novembro",
        "Cruz\x20Machado",
        "HH:mm:ss",
        "6323699",
        "#report-singlehour",
        "Palmitos",
        "Cultura",
        "AgrolÃ¢ndia",
        "6323527",
        "3465719",
        "6323682",
        "VenÃ¢ncio\x20Aires",
        "Tio\x20Hugo",
        "100",
        "Redentora",
        "update",
        "4210555",
        "Campina\x20das\x20MissÃµes",
        "Paranacity",
        "Bento\x20GonÃ§alves",
        "Pomerode",
        "Campo\x20MourÃ£o",
        "CambarÃ¡",
        "Rio\x20Grande",
        "SÃ£o\x20JosÃ©\x20do\x20InhacorÃ¡",
        "6322758",
        "textLink2",
        "Campos\x20Borges",
        "4211256",
        "_mblue",
        "idClimo\x20overlayPosition",
        "MandaguaÃ§u",
        "#sojaEsporosTabela",
        "6323601",
        "Ano1",
        "6323364",
        "<style>",
        "resumos_diarios",
        "6322841",
        "Rio\x20Negro",
        "monthsShort",
        "<img\x20src=\x22./img/loading3.gif\x22\x20\x20width=\x22100\x22\x20height=\x22100\x22>",
        "4202073",
        "Laurentino",
        "6322807",
        "Ano2",
        "Veloc.\x20MÃ©dia\x20Vento\x2010min\x20(km/h)",
        "6322876",
        "4218707",
        "6323600",
        "no-name",
        "CandelÃ¡ria",
        "CambarÃ¡\x20do\x20Sul",
        "Colinas",
        "4209904",
        "Pranchita",
        "Quatro\x20Pontes",
        "4200507",
        "6323014",
        "6322983",
        "Boletim",
        "6323028",
        "6322958",
        "Porto\x20Belo",
        "QuerÃªncia\x20do\x20Norte",
        "Primeiro\x20de\x20Maio",
        "startOf",
        "4208807",
        "203",
        "Astorga",
        "6323000",
        "CapÃ£o\x20do\x20LeÃ£o",
        "Alto\x20Alegre",
        "Barra\x20do\x20Rio\x20Azul",
        "Domingo_Segunda-Feira_TerÃ§a-Feira_Quarta-Feira_Quinta-Feira_Sexta-Feira_SÃ¡bado",
        "4209458",
        "Palmas",
        "Xangri-lÃ¡",
        "General\x20Carneiro",
        "6323052",
        "\x20Data\x20da\x20MÃ¡xima\x20nas\x20",
        "ClevelÃ¢ndia",
        "6323615",
        "6323655",
        "prepend",
        "#outros-produtos\x20li",
        "6323246",
        "1081",
        "Sagrada\x20FamÃ­lia",
        "4216206",
        "133",
        "./img/bb",
        "6323392",
        "Urupema",
        "Rolante",
        "#apisonline",
        "Ipumirim",
        "6323679",
        "px;\x20height:",
        "&date=",
        "#report-range-hist\x20span",
        "prop",
        "6323386",
        "Dia",
        "log",
        "6323415",
        "SÃ©rio",
        "Marechal\x20CÃ¢ndido\x20Rondon",
        "has",
        "src",
        "graH",
        "SÃ£o\x20JosÃ©\x20do\x20HortÃªncio",
        "6323288",
        "RibeirÃ£o\x20do\x20Pinhal",
        "4211876",
        "4215901",
        "CarlÃ³polis",
        "6323641",
        "<li><img\x20src=\x27./img/vento2/ven18.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>W\x20-\x20Oeste</span></li>",
        "6323581",
        "Amaral\x20Ferrador",
        "462",
        "var-meteor",
        "toLowerCase",
        "6322854",
        "pop",
        "#tipoagrupamento",
        "6323512",
        "Barros\x20Cassal",
        "estacao",
        "mapabanana",
        "Monte\x20Carlo",
        "dados_historicos",
        "6322946",
        "6322775",
        "6323382",
        "cssText",
        "Congonhinhas",
        "6323614",
        "Pato\x20Bragado",
        "4207601",
        "6324212",
        "Paulo\x20Bento",
        "4212254",
        "6323623",
        "firstChild",
        "Vista\x20GaÃºcha",
        "4205175",
        "push",
        "6323276",
        "6323244",
        "6323593",
        "6323582",
        "6323102",
        "SÃ£o\x20SebastiÃ£o\x20do\x20CaÃ­",
        "6323181",
        "Campina\x20Grande\x20do\x20Sul",
        "6323451",
        "climograma_graus_dia_regiao",
        "<li><img\x20src=\x27./img/vento2/ven14.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>SSW\x20-\x20Sul-Sudoeste</span></li>",
        "6322879",
        "Herval",
        "variavel",
        "6324138",
        "IvatÃ©",
        "6322957",
        "Itapuca",
        "6322702",
        "unidades_frio_acumulado",
        "6322892",
        "4210704",
        "right-menu-open",
        "6323365",
        "6322823",
        "<li><img\x20src=\x27./img/vento2/ven0.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>N\x20-\x20Norte</span></li>",
        "Jacarezinho",
        "Campos\x20Novos",
        "4206009",
        "RadiaÃ§Ã£o\x20MÃ©dia(W/m2)",
        ".page-logo",
        "6323587",
        "6319117",
        "6323452",
        "6322719",
        "4213203",
        "Sul\x20Brasil",
        "6323329",
        "6323489",
        "Fazenda\x20Rio\x20Grande",
        "6323591",
        "31/05/",
        "Francisco\x20BeltrÃ£o",
        "dddd,\x20D\x20[de]\x20MMMM\x20[de]\x20YYYY\x20[Ã s]\x20HH:mm",
        "AmpÃ©re",
        "#legenda-data",
        "removeClass",
        "492",
        "Doutor\x20Pedrinho",
        "Santo\x20InÃ¡cio",
        "4217758",
        "Taquara",
        "fa-circle",
        "6323533",
        "4218756",
        "Porto\x20Barreiro",
        "Ãšltima\x20Hora",
        "CamaquÃ£",
        "JundiaÃ­\x20do\x20Sul",
        "322",
        "className",
        "4208450",
        "#btn-imprimir",
        "Palmitinho",
        "6323198",
        "6323123",
        "Santo\x20Expedito\x20do\x20Sul",
        "6323568",
        "Miraselva",
        "SÃ£o\x20CristovÃ£o\x20do\x20Sul",
        "SertanÃ³polis",
        "Santo\x20Ã‚ngelo",
        "height:\x20850px;",
        "6323207",
        "4211603",
        "mapa",
        "6322906",
        "6322802",
        "6323135",
        "BalneÃ¡rio\x20CamboriÃº",
        "getJSON",
        "6323510",
        "TrÃªs\x20Palmeiras",
        "6323237",
        "6319172",
        "innerHeight",
        "Almirante\x20TamandarÃ©",
        "Maria\x20Helena",
        "Garopaba",
        "<br>\x20NÃºmero\x20de\x20GeraÃ§Ãµes\x20",
        "6323660",
        "#metodologia-videira-frio",
        "6322972",
        "491",
        "Ariranha\x20do\x20IvaÃ­",
        "6323427",
        "Itaqui",
        "SÃ£o\x20Domingos",
        "submit",
        "JesuÃ­tas",
        "data",
        "3461679",
        "Ponto:\x20",
        "horario",
        "6323705",
        "<svg\x20class=\x27loader-leftmenu\x27\x20viewBox=\x270\x200\x2032\x2032\x27\x20width=\x2726\x27\x20height=\x2726\x27><circle\x20class=\x27spinner\x20spinner-red\x27\x20cx=\x2716\x27\x20cy=\x2716\x27\x20r=\x2714\x27\x20fill=\x27none\x27></circle></svg>",
        "6323039",
        "4211751",
        "4204152",
        "6323043",
        "href",
        "TrÃªs\x20Cachoeiras",
        "#zoneamento",
        "6323667",
        "6322781",
        "6323021",
        "6322671",
        "Chopinzinho",
        "SÃ£o\x20JoÃ£o\x20do\x20CaiuÃ¡",
        "#pac-input",
        "6323596",
        "#metodologia-stressaves",
        "XambrÃª",
        "6322886",
        "#epagri",
        "SertÃ£o",
        "Arroio\x20Grande",
        "4212239",
        "6323343",
        "4204509",
        "ChuÃ­",
        "6319217",
        "Planalto\x20Alegre",
        "4201406",
        "6323045",
        "Jardim\x20Alegre",
        "6323438",
        "6324116",
        "Videira",
        "Lunardelli",
        "6323202",
        "idphoto",
        "#legenda",
        "./img/cc",
        "Campo\x20Largo",
        "6324122",
        "fotos",
        "AntÃ´nio\x20Prado",
        "6324130",
        "6322902",
        "PalhoÃ§a",
        "6323304",
        "Agudo",
        "Meleiro",
        "#btn-legenda",
        "Feliz",
        "Alecrim",
        "title",
        "Sulina",
        "6322999",
        "6322761",
        "4213005",
        "6322820",
        "6323563",
        "html",
        "ISNA",
        "Charrua",
        "layer",
        "6322722",
        "6323487",
        "6323285",
        "6323380",
        "Sarandi",
        "Rio\x20Bonito\x20do\x20IguaÃ§u",
        "6322699",
        "#legenda-alerta,\x20#legenda-data",
        "6322797",
        "Data\x20da\x20MÃ­nima\x20",
        "Sertaneja",
        "Boa\x20Vista\x20do\x20Incra",
        "BotuverÃ¡",
        "4211009",
        "TupanciretÃ£",
        "Mafra",
        "cdDoenca",
        "6323041",
        "JosÃ©\x20Boiteux",
        "4202875",
        "6323423",
        "mapamaca",
        "Vidal\x20Ramos",
        "6322688",
        "GuaÃ­ra",
        "IFRAME",
        "Coxilha",
        "6322708",
        "Ãšltimas\x2024\x20Horas",
        "6323431",
        "Barbosa\x20Ferraz",
        "6323713",
        "Passo\x20do\x20Sobrado",
        "Santa\x20Rosa\x20do\x20Sul",
        "display",
        "4201208",
        "Bom\x20Retiro",
        "6324209",
        "6322888",
        "6322882",
        "301",
        "Dom\x20Pedrito",
        "target",
        "Palmares\x20do\x20Sul",
        "6322933",
        "fitBounds",
        "AceguÃ¡",
        "#station-date",
        "192",
        "4215752",
        "6322873",
        "6323164",
        "overflow-x:none;overflow:\x20hidden;width:1130px;height:",
        "6323067",
        "6323391",
        "endDate",
        "Quinze\x20de\x20Novembro",
        "Forquilhinha",
        "4204202",
        "4201109",
        "openPopup",
        "Prado\x20Ferreira",
        ".checkbox-divisao[value=outras]",
        "Erebango",
        "6323653",
        "Herval\x20do\x20Oeste",
        "6323649",
        "compatMode",
        "background-color",
        "JaguariaÃ­va",
        "6323481",
        "Novo\x20Tiradentes",
        "Jacuizinho",
        "6323397",
        "Ouro\x20Verde",
        "SÃ£o\x20Martinho",
        "6324171",
        "Pinheiro\x20Machado",
        "6323078",
        "6323663",
        "IbirubÃ¡",
        "4217550",
        "idClimo",
        "font-size16",
        "6323022",
        "4217600",
        "IporÃ£\x20do\x20Oeste",
        "UR(%)\x20MÃ¡xima",
        "IguaraÃ§u",
        "fadeOut",
        "545790aCVaeY",
        "6323625",
        "\x27></i>",
        "6323612",
        "6322939",
        "Doutor\x20MaurÃ­cio\x20Cardoso",
        "6322883",
        "6323321",
        "[Ãšltima]\x20dddd\x20[Ã s]\x20LT",
        "4205605",
        "\x27)\x22><i\x20class=\x22fa\x20fa-plus-square\x20overlay-icon\x22></i></a>--><a\x20href=#\x20onclick=\x22RemoveDiv(\x27",
        "6319213",
        "4203204",
        "OsÃ³rio",
        "Sentinela\x20do\x20Sul",
        "Presidente\x20Castelo\x20Branco",
        "4219358",
        "6323469",
        "cultura",
        "6322927",
        "Ipiranga\x20do\x20Sul",
        "6323536",
        "6319181",
        "6323624",
        "6323505",
        "6323174",
        "VitÃ³ria\x20das\x20MissÃµes",
        ".gif",
        "6323669",
        "DD\x20\x20MMMM\x20\x20YYYY",
        "Santo\x20Augusto",
        "get",
        "<div\x20class=\x22namewinDiv\x22>Fotos\x20e\x20Cadastro</div><div\x20class=\x22namewinDiv2\x22><a\x20href=#\x20onclick=\x22closePho()\x22><i\x20class=\x22fa\x20fa-close\x20overlay-icon\x22></i></a></div>",
        "4212056",
        "4204707",
        "6322887",
        "6323242",
        "Cristal\x20do\x20Sul",
        "Itapiranga",
        "HH:mm",
        "icon",
        "#dengue",
        "CorupÃ¡",
        "box",
        "6323506",
        "6323424",
        "Ituporanga",
        "4203907",
        "4203303",
        "body",
        "alerta-meteor-selected",
        "4208500",
        "6323692",
        "6322725",
        "a[href]:after\x20{\x20content:\x20\x22\x22;\x20}",
        "DD-MM-YYYY",
        "PressÃ£o\x20NÃ­vel\x20EstaÃ§Ã£o(hPa)",
        "TaiÃ³",
        "SÃ£o\x20Manoel\x20do\x20ParanÃ¡",
        "6319173",
        "6323564",
        "SÃ£o\x20Joaquim",
        "Coronel\x20Pilar",
        "6322757",
        "6324114",
        "6323296",
        "Ivoti",
        "6323307",
        "6323537",
        "6322968",
        "6323016",
        "6322777",
        "6323350",
        "6323378",
        "Farroupilha",
        "4208104",
        "keyup",
        "|Alerta_Doenca|",
        "Porto\x20Rico",
        "<li><img\x20src=\x27./img/vento2/ven6.gif\x27\x20style=\x27width:9px;\x20height:12px;\x20margin-right:5px;\x27><span>E\x20-\x20Leste</span></li>",
        "\x27></i><span>",
        "font-weight:\x20bold;",
        "#page-container",
        "Nova\x20PÃ¡dua",
        "Jataizinho",
        "6323535",
        "#station-name",
        "1063",
        "Tapejara",
        "Montenegro",
        "6323275",
        "6323301",
        "DIV",
        "Barra\x20do\x20Guarita",
        "forEach",
        "Muliterno",
        "4211801",
        "setAttribute",
        "6323015",
        "Dom_2Âª_3Âª_4Âª_5Âª_6Âª_SÃ¡b",
        "BarracÃ£o",
        "QuaraÃ­",
        "6323688",
        "Brusque",
        "6323560",
        "Tuneiras\x20do\x20Oeste",
        "Morretes",
        "%d\x20dias",
        "Erechim",
        "4209003",
        "6323138",
        "Curitibanos",
        "CapÃ£o\x20da\x20Canoa",
        "6323662",
        "/metaestac/fotos.jsp?W=",
        "offsetWidth",
        "#cebolanet",
        "px;\x20height:\x20100%;",
        "SÃ£o\x20Marcos",
        "6323410",
        "6323105",
        "4213104",
        "Ipiranga",
        "ParaÃ­so",
        "4204905",
        "BalneÃ¡rio\x20PiÃ§arras",
        "true",
        "6322981",
        "6323331",
        "SÃ£o\x20JerÃ´nimo\x20da\x20Serra",
        "cultura/videira/ig",
        "6323128",
        "6322912",
        "<html><head><title>teste</title></head><body>",
        "6322659",
        "JaniÃ³polis",
        "ParaÃ­so\x20do\x20Norte",
        "6323025",
        "6323518",
        "6323401",
        "6322715",
        "Mata",
        "6322899",
        "SerranÃ³polis\x20do\x20IguaÃ§u",
        "6323645",
        "Ponte\x20Preta",
        "6322762",
        "<br>Nenhum\x20Risco\x20de\x20Deslizamento\x20",
        "</li>",
        "Tibagi",
        "6322679",
        "4217808",
        "#btn-agora",
        "6322723",
        "fadeIn",
        "6323681",
        "6323155",
        "SÃ£o\x20Domingos\x20do\x20Sul",
        "Salto\x20do\x20JacuÃ­",
        "6323283",
        "6322940",
        "dddd\x20[Ã s]\x20LT",
        "6322930",
        "4214003",
        "6323414",
        "6322986",
        "6323441",
        ".checkbox-divisao",
        "zoneamento",
        "Pelotas",
        "Igrejinha",
        "6323503",
        "6323112",
        "Dia2",
        "AlteraÃ§Ã£o\x20Armazenamento\x20(mm)",
        "tendencias",
        "Jaguari",
        "6323361",
        "setStartDate",
        "print-container",
        "Lajeado\x20Grande",
        "4216057",
        "epagri",
        "4204301",
        "6323379",
        "6323486",
        "variaveisHistorico",
        "31/03/",
        "6323220",
        "6323454",
        "6323327",
        "Data\x20da\x20MÃ­nima\x20nas\x20",
        "Celso\x20Ramos",
        "Formosa\x20do\x20Oeste",
        "6323652",
        "Atalaia",
        "6322984",
        "BalneÃ¡rio\x20Gaivota",
        "4216404",
        "tipoAlert",
        "6323631",
        "Dilermando\x20de\x20Aguiar",
        "6323609",
        "join",
        "maps/",
        "Imbuia",
        ".gmaps",
        "6323381",
        "6323281",
        "getElementById",
        "Ãguas\x20Mornas",
        "4211702",
        "<br>Data:\x20",
        "6323262",
        "Cordilheira\x20Alta",
        "Guaporema",
        "JoaÃ§aba",
        "Santa\x20Mariana",
        "6323232",
        "6323708",
        "Produto\x20Clicado",
        "%d\x20minutos",
        "meteograma",
        "Faxinal\x20do\x20Soturno",
        "6323458",
        "6323606",
        "MariÃ³polis",
        "01/01\x20a\x20",
        "Campo\x20Bom",
        "<p\x20class=\x27list-item-title\x27><span\x20class=\x27nome-doenca\x27>",
        "Porto\x20Lucena",
        "Seara",
        "Realeza",
        "DireÃ§Ã£o:\x20",
        "11pdGjZK",
        "Ibirama",
        "Ãšltima\x20GeraÃ§Ã£o:\x20",
        "#legenda-itens",
        "6323168",
        "nohide",
        "IomerÃª",
        "4218905",
        "6323092",
        "6323357",
        "Santa\x20Maria",
        "6323651",
        "6323071",
        "Marcelino\x20Ramos",
        "-10-01",
        "Santo\x20Amaro\x20da\x20Imperatriz",
        "6323567",
        "produ2_",
        "6323433",
        "Horas\x20Frio(Total)",
        "9996",
        "6322806",
        "Obs1:\x20O\x20",
        "6323494",
        "6323169",
        "6323616",
        "6322904",
        "MarÃ§o/",
        "Lauro\x20Muller",
        "#metodologia-deslizamento",
        "6323195",
        "Itacurubi",
        "6322917",
        "300px",
        "Nova\x20Erechim",
        "6323233",
        "6323592",
        "&produto=",
        "6323712",
        "Riozinho",
        "<li><i\x20class=\x27fa\x20fa-play\x20fa-rotate-270\x27\x20style=\x27color:\x20#000000;\x20font-size:\x2017px;\x27></i><span>Outras\x20InstituiÃ§Ãµes</span></li>",
        "form1",
        "6322663",
        "#texto-cadastro",
        "Nossa\x20Senhora\x20das\x20GraÃ§as",
        "fast",
        "7wUgDRv",
        "4216008",
        "6322870",
        "6323475",
        "Pinhais",
        "6319119",
        "PrudentÃ³polis",
        "Santo\x20AntÃ´nio\x20do\x20Sudoeste",
        "MMMM-YYYY",
        "6323607",
        "Terra\x20Roxa",
        "Nicolau\x20Vergueiro",
        "6322938",
        "0000FF",
        "6323633",
        "212",
        "6323115",
        "ItaÃºna\x20do\x20Sul",
        "6323426",
        "3451136",
        "6322834",
        "Mandaguari",
        "6323586",
        "SÃ£o\x20JoÃ£o\x20do\x20PolÃªsine",
        "6323080",
        "<br\x20/>",
        "6323483",
        "6319183",
        "IvaÃ­",
        "frameborder",
        "6322833",
        "color:\x20#",
        "6323082",
        "SÃ£o\x20Jorge",
        "Cantagalo",
        "css",
        "Encantado",
        "6324135",
        "6322869",
        "<h6\x20id=\x22nome-estacao-overlay\x22><i\x20class=\x22fa\x20fa-flag\x22\x20style=\x22margin-right:\x204px;\x22></i>",
        "<div\x20id=\x22dados-estacao-overlay\x22>",
        "CapÃ£o\x20do\x20CipÃ³",
        "Pantano\x20Grande",
        "GET",
        "9641",
        "SÃ£o\x20Pedro\x20do\x20ParanÃ¡",
        "charCodeAt",
        "4211306",
        "ItaperuÃ§u",
        "6323449",
        "4210803",
        "6323643",
        "6322845",
        "Coronel\x20Martins",
        "SÃ£o\x20JoÃ£o\x20da\x20Urtiga",
        "container",
        "6323273",
        "Nova\x20Cantu",
        "6322898",
        "6323165",
        "6323151",
        "6319177",
        "AraucÃ¡ria",
        "4208401",
        "toString",
        "#station-altitude",
        "climograma_unidades_frio_regiao",
        "Campinas\x20do\x20Sul",
        "6322998",
        ".checkbox-divisao[value=epagri]",
        "Data\x20da\x20MÃ¡xima\x20",
        "31-03",
        "4204756",
        "yes",
        "6322664",
        "Jussara",
        "4201307",
        "BiguaÃ§u",
        "Campo\x20Alegre",
        "6323686",
        "./img/vento2/ven",
        "getMonth",
        "\x20-\x20",
        "6323089",
        "6322977",
        "403410VusCdq",
        "6322703",
        "Cruzmaltina",
        "<br>\x20Severidade\x20=\x20",
        "4205159",
        "lastIndexOf",
        "SÃ£o\x20Carlos\x20do\x20IvaÃ­",
        "Tapera",
        "6322908",
        "Ãšltimos\x207\x20Dias",
        "RenascenÃ§a",
        "6323647",
        "Barra\x20Funda",
        "Terra\x20Rica",
        "6323001",
        "6323555",
        "Princesa",
        "6322670",
        "Godoy\x20Moreira",
        "Entre\x20Rios\x20do\x20Oeste",
        "/metaestac/cadastro.jsp?W=",
        "4211454",
        "ItaguajÃ©",
        "#mapa-banana",
        "4201604",
        "Piratuba",
        "6322990",
        "&nhoras=",
        "Piraquara",
        "6323152",
        "text/xml",
        "6318995",
        "Bandeirantes",
        "6322749",
        "6323675",
        "Porto\x20Vera\x20Cruz",
        "overflow:hidden;text-align:center;vertical-align:middle;width:",
        "Cancelar",
        "263",
        "261",
        "Salvador\x20das\x20MissÃµes",
        "6322799",
        "6323113",
        "Sobradinho",
        "Cultura:\x20",
        "Epagri",
        "#list-alerta-meteor\x20li[data-meteorologico]",
        "6323224",
        "Iraceminha",
        "6323332",
        "6322856",
        "<div\x20id=\x22namewinDiv\x22\x20class=\x22namewinDiv\x22>",
        "\x20Ã©\x20calculado\x20com\x20a\x20mÃ©dia\x20das\x20mÃ­nimas\x20do\x20mÃªs\x20de\x20MarÃ§o/",
        "IporÃ£",
        "closest",
        "6323282",
        "4202800",
        "menu-toggled",
        "6323201",
        "#station-quick-sidebar-wrapper",
        "Matinhos",
        "Morro\x20Redondo",
        "Barra\x20Velha",
        "6323632",
    ];
    _0x1a69 = function () {
        return _0x52700a;
    };
    return _0x1a69();
}
function ddToDms(_0x41ad0d, _0x18d2c6) {
    var _0x466d43 = parseFloat(_0x41ad0d),
        _0x383f74 = parseFloat(_0x18d2c6),
        _0x22d53f,
        _0x599b46,
        _0x513659;
    return (
        (_0x22d53f = _0x466d43 >= 0x0 ? "N" : "S"),
        (_0x22d53f = getDms(_0x466d43) + _0x22d53f),
        (_0x599b46 = _0x383f74 >= 0x0 ? "E" : "W"),
        (_0x599b46 = getDms(_0x383f74) + _0x599b46),
        (_0x513659 = "[" + _0x22d53f + "&nbsp;&nbsp;&nbsp;" + _0x599b46 + "]"),
        _0x513659
    );
}
function getDms(_0x5801ea) {
    var _0x1a6603 = _0x1c5ef7,
        _0x1ebe9c,
        _0x59ccca,
        _0x3360f0,
        _0x3ca470;
    return (
        (_0x5801ea = Math["abs"](_0x5801ea)),
        (_0x1ebe9c = Math[_0x1a6603(0x4f1)](_0x5801ea)),
        (_0x3ca470 = _0x1ebe9c + "Âº"),
        (_0x59ccca = Math["floor"]((_0x5801ea - _0x1ebe9c) * 0x3c)),
        (_0x3ca470 += _0x59ccca + "\x27"),
        (_0x3360f0 = Math[_0x1a6603(0x418)]((_0x5801ea - _0x1ebe9c - _0x59ccca / 0x3c) * 0xe10 * 0x3e8) / 0x3e8),
        (_0x3ca470 += _0x3360f0 + "\x22"),
        _0x3ca470
    );
}
$["fn"][_0x1c5ef7(0x5e4)] = function () {
    var _0x2bae75 = _0x1c5ef7;
    return this[_0x2bae75(0x56e)](function () {
        var _0x1c9c1c = _0x2bae75,
            _0x4e7981 = this,
            _0xe4fdda =
                !_0x4e7981[_0x1c9c1c(0x2fd)] ||
                $[_0x1c9c1c(0x56a)](_0x4e7981["nodeName"]["toLowerCase"](), [
                    _0x1c9c1c(0x48a),
                    "#document",
                    _0x1c9c1c(0x97b),
                    "body",
                ]) != -0x1;
        if (!_0xe4fdda) return _0x4e7981;
        var _0x5f3e90 =
            (_0x4e7981[_0x1c9c1c(0x817)] || _0x4e7981)[_0x1c9c1c(0x613)] || _0x4e7981[_0x1c9c1c(0x27d)] || _0x4e7981;
        return $[_0x1c9c1c(0x691)][_0x1c9c1c(0x232)] || _0x5f3e90["compatMode"] == _0x1c9c1c(0x4c7)
            ? _0x5f3e90[_0x1c9c1c(0xa0a)]
            : _0x5f3e90[_0x1c9c1c(0x4b8)];
    });
};
