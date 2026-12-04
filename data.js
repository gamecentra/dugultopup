/* =========================================
   DUGUL STORE — DATA.JS
   BAGIAN 1/20 — FORMAT DATA & MOBILE LEGENDS
========================================= */

"use strict";

window.STORE_CATALOG = [];

function makeGame(id, name, image, category, groups) {
  return {
    id,
    name,
    image,
    category,
    groups
  };
}

function makeItems(rows) {
  return rows.map(([name, price, bonus = ""]) => ({
    name: String(name),
    price: Number(price),
    ...(bonus ? { bonus: String(bonus) } : {})
  }));
}

/* =========================================
   1. MOBILE LEGENDS
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "mobile-legends",
    "MOBILE LEGENDS",
    "assets/game/mobilelegends.jpg",
    "Game",
    [
      {
        name: "DIAMONDS",
        items: makeItems([
          ["5 Diamonds", 1675],
          ["10 Diamonds", 3479],
          ["12 Diamonds", 3859],
          ["19 Diamonds", 6241],
          ["28 Diamonds", 9209],
          ["44 Diamonds", 13953],
          ["54 Diamonds", 16595],
          ["59 Diamonds", 17674],
          ["71 Diamonds", 22465],
          ["74 Diamonds", 23450],
          ["85 Diamonds", 26418],
          ["88 Diamonds", 27406],
          ["110 Diamonds", 33235],
          ["113 Diamonds", 35344],
          ["128 Diamonds", 42685],
          ["148 Diamonds", 48816],
          ["170 Diamonds", 52563],
          ["176 Diamonds", 58684],
          ["184 Diamonds", 62276],
          ["222 Diamonds", 74898],
          ["240 Diamonds", 74016],
          ["258 Diamonds", 86804],
          ["277 Diamonds", 86357],
          ["284 Diamonds", 87399],
          ["296 Diamonds", 90832],
          ["301 Diamonds", 95186],
          ["305 Diamonds", 101230],
          ["333 Diamonds", 104480],
          ["346 Diamonds", 108827],
          ["356 Diamonds", 112387],
          ["370 Diamonds", 113783],
          ["384 Diamonds", 117598],
          ["408 Diamonds", 124398],
          ["424 Diamonds", 128917],
          ["452 Diamonds", 147732],
          ["518 Diamonds", 170076],
          ["845 Diamonds", 273549],
          ["875 Diamonds", 280042],
          ["938 Diamonds", 300598],
          ["966 Diamonds", 314324],
          ["1045 Diamonds", 316339],
          ["1136 Diamonds", 367682],
          ["1159 Diamonds", 376696],
          ["1443 Diamonds", 465383],
          ["1506 Diamonds", 485939],
          ["1704 Diamonds", 549023],
          ["2010 Diamonds", 574729],
          ["2232 Diamonds", 694051],
          ["2380 Diamonds", 737049],
          ["2578 Diamonds", 801494],
          ["2625 Diamonds", 816651],
          ["3453 Diamonds", 1080536],
          ["3738 Diamonds", 1172116],
          ["4020 Diamonds", 1235306],
          ["4588 Diamonds", 1228269],
          ["4830 Diamonds", 1332469],
          ["5398 Diamonds", 1629501],
          ["6030 Diamonds", 1850469],
          ["6840 Diamonds", 2068318],
          ["8040 Diamonds", 2470672],
          ["9660 Diamonds", 2896320],
          ["10050 Diamonds", 2678670],
          ["14490 Diamonds", 4339480],
          ["16080 Diamonds", 4931224],
          ["18090 Diamonds", 5666317],
          ["19320 Diamonds", 5782040],
          ["20100 Diamonds", 6161530],
          ["21330 Diamonds", 6397793],
          ["23340 Diamonds", 7012948],
          ["24150 Diamonds", 7225380],
          ["26160 Diamonds", 7840953],
          ["28170 Diamonds", 8456106]
        ])
      },
      {
        name: "WEEKLY DIAMONDS PASS & BUNDLE",
        items: makeItems([
          ["Weekly Diamond Pass", 30490],
          ["Weekly Diamond Pass x2", 62990],
          ["Weekly Diamond Pass x3", 93990],
          ["Weekly Elite Bundle", 17317],
          ["Monthly Epic Bundle", 84884]
        ])
      },
      {
        name: "2X FRIST RECHARGE",
        items: makeItems([
          ["100 Diamonds (50+50)", 17317],
          ["300 Diamonds (150+150)", 50751],
          ["500 Diamonds (250+250)", 84884],
          ["1000 Diamonds (500+500)", 169759]
        ])
      },
      {
        name: "TOP UP GLOBAL",
        items: makeItems([
          ["Weekly Diamond Pass", 36551],
          ["Weekly Diamond Pass", 40141],
          ["Twilight Pass", 175318],
          ["Twilight Pass", 203960],
          ["11 Diamonds", 3520],
          ["22 Diamonds", 6939],
          ["70 Diamonds", 23616],
          ["223 Diamonds", 69401],
          ["336 Diamonds", 103600],
          ["570 Diamonds", 176002],
          ["1163 Diamonds", 347000],
          ["2398 Diamonds", 694004],
          ["6042 Diamonds", 1715008],
          ["140 Diamonds", 46685],
          ["Weekly Elite Bundle", 17317],
          ["Monthly Epic Bundle", 84884]
        ])
      },
      {
        name: "STARLIGHT GIF (7H)",
        items: makeItems([
          ["STARLIGHT BIASA ( GIF 7HARI )", 40000],
          ["STARLIGHT PREMIUM ( GIF 7 HARI )", 96000]
        ])
      }
    ]
  )
);
/* =========================================
   2. FREE FIRE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "free-fire",
    "FREE FIRE",
    "assets/game/freefire.jpg",
    "Game",
    [
      {
        name: "DIAMONDS",
        items: makeItems([
          ["5 Diamonds", 984],
          ["10 Diamonds", 1862],
          ["12 Diamonds", 1970],
          ["20 Diamonds", 3618],
          ["25 Diamonds", 4997],
          ["30 Diamonds", 5661],
          ["50 Diamonds", 7650],
          ["55 Diamonds", 8360],
          ["70 Diamonds", 9250],
          ["80 Diamonds", 12254],
          ["100 Diamonds", 14480],
          ["120 Diamonds", 18132],
          ["130 Diamonds", 19291],
          ["140 Diamonds", 18850],
          ["145 Diamonds", 21067],
          ["150 Diamonds", 22049],
          ["190 Diamonds", 27926],
          ["200 Diamonds", 29885],
          ["210 Diamonds", 30326],
          ["280 Diamonds", 39679],
          ["355 Diamonds", 47350],
          ["420 Diamonds", 58866],
          ["425 Diamonds", 59771],
          ["475 Diamonds", 67607],
          ["495 Diamonds", 69565],
          ["500 Diamonds", 70543],
          ["510 Diamonds", 72503],
          ["545 Diamonds", 77401],
          ["565 Diamonds", 79360],
          ["600 Diamonds", 86218],
          ["635 Diamonds", 89154],
          ["720 Diamonds", 96000],
          ["800 Diamonds", 113106],
          ["860 Diamonds", 122540],
          ["930 Diamonds", 132335],
          ["1000 Diamonds", 142129],
          ["1050 Diamonds", 146950],
          ["1075 Diamonds", 156000],
          ["1080 Diamonds", 152909],
          ["1440 Diamonds", 204000],
          ["1450 Diamonds", 205000],
          ["2160 Diamonds", 303000],
          ["2180 Diamonds", 305000],
          ["7290 Diamonds", 986460],
          ["36500 Diamonds", 5005000],
          ["73100 Diamonds", 10010000]
        ])
      },
      {
        name: "MEMBERSHIP & LEVEL UP PASS",
        items: makeItems([
          ["Member Mingguan", 28200],
          ["Member Bulanan", 91715],
          ["BP Card", 46108],
          ["Level Up Pass Level 6", 5598],
          ["Level Up Pass Level 10", 9262],
          ["Level Up Pass Level 15", 9262],
          ["Level Up Pass Level 20", 9262],
          ["Level Up Pass Level 25", 9262],
          ["Level Up Pass Level 30", 15159]
        ])
      }
    ]
  )
);
/* =========================================
   3. FREE FIRE MAX
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "free-fire-max",
    "FREE FIRE MAX",
    "assets/game/freefiremax.jpg",
    "Game",
    [
      {
        name: "DIAMONS",
        items: makeItems([
          ["5 Diamonds", 984],
          ["10 Diamonds", 1862],
          ["12 Diamonds", 1970],
          ["20 Diamonds", 3618],
          ["25 Diamonds", 4997],
          ["30 Diamonds", 5661],
          ["50 Diamonds", 7650],
          ["55 Diamonds", 7960],
          ["70 Diamonds", 9250],
          ["80 Diamonds", 12254],
          ["100 Diamonds", 14480],
          ["120 Diamonds", 18132],
          ["130 Diamonds", 19291],
          ["140 Diamonds", 18850],
          ["145 Diamonds", 21067],
          ["150 Diamonds", 22049],
          ["190 Diamonds", 27926],
          ["200 Diamonds", 29885],
          ["210 Diamonds", 30326],
          ["280 Diamonds", 39679],
          ["355 Diamonds", 47350],
          ["420 Diamonds", 58866],
          ["425 Diamonds", 59771],
          ["475 Diamonds", 67607],
          ["495 Diamonds", 69565],
          ["500 Diamonds", 70543],
          ["510 Diamonds", 72503],
          ["545 Diamonds", 77401],
          ["565 Diamonds", 79360],
          ["600 Diamonds", 86218],
          ["635 Diamonds", 89154],
          ["720 Diamonds", 96000],
          ["800 Diamonds", 109106],
          ["860 Diamonds", 118540],
          ["930 Diamonds", 128335],
          ["1000 Diamonds", 129800],
          ["1050 Diamonds", 146950],
          ["1075 Diamonds", 156000],
          ["1080 Diamonds", 152909],
          ["1440 Diamonds", 204000],
          ["1450 Diamonds", 205000],
          ["2160 Diamonds", 303000],
          ["2180 Diamonds", 305000],
          ["7290 Diamonds", 925000],
          ["36500 Diamonds", 5005000],
          ["73100 Diamonds", 10010000]
        ])
      },
      {
        name: "MEMBERSHIP & LEVEL UP PASS",
        items: makeItems([
          ["Member Mingguan", 28200],
          ["Member Bulanan", 91715],
          ["BP Card", 46108],
          ["Level Up Pass Level 6", 5598],
          ["Level Up Pass Level 10", 9262],
          ["Level Up Pass Level 15", 9262],
          ["Level Up Pass Level 20", 9262],
          ["Level Up Pass Level 25", 9262],
          ["Level Up Pass Level 30", 15159]
        ])
      }
    ]
  )
);
/* =========================================
   4. ROBLOX
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "roblox",
    "ROBLOX",
    "assets/game/roblox.jpg",
    "Game",
    [
      {
        name: "ROBUX",
        items: makeItems([
          ["50 Robux", 6500],
          ["100 Robux", 12600],
          ["200 Robux", 25200],
          ["300 Robux", 37500],
          ["400 Robux", 49800],
          ["500 Robux", 62500],
          ["600 Robux", 74800],
          ["700 Robux", 87200],
          ["800 Robux", 99800],
          ["900 Robux", 112300],
          ["1000 Robux", 124500],
          ["1500 Robux", 187000],
          ["2000 Robux", 250000],
          ["2500 Robux", 311000],
          ["3000 Robux", 373000],
          ["4000 Robux", 497000],
          ["5000 Robux", 625000]
        ])
      }
    ]
  )
);
/* =========================================
   5. MAGIC CHES GOGO
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "magic-chess-gogo",
    "MAGIC CHES GOGO",
    "assets/game/magicchesgogo.jpg",
    "Game",
    [
      {
        name: "DIAMONS & WEEKLY CARD",
        items: makeItems([
          ["5 Diamond", 1780],
          ["Weekly Card", 31700],
          ["12 Diamonds (11+1 Bonus)", 4303],
          ["19 Diamonds (17+2)", 6540],
          ["28 Diamonds (25+3)", 9524],
          ["44 Diamonds (40+4)", 15218],
          ["59 Diamonds (53+6)", 20000],
          ["85 Diamonds (77+8)", 29000],
          ["170 Diamonds (154+16)", 57836],
          ["240 Diamonds (217+23)", 81232],
          ["296 Diamonds (256+40)", 95878],
          ["408 Diamonds (367+41)", 137276],
          ["568 Diamonds (503+65)", 187999],
          ["875 Diamonds (774+101)", 288971],
          ["2.010 Diamonds (1.708+302)", 637916],
          ["4.830 Diamonds (4.003+827)", 1520959]
        ])
      },
      {
        name: "2X RECHARGE BONUS",
        items: makeItems([
          ["100 Diamonds (50+50)", 18986],
          ["300 Diamonds (150+150)", 55841, "1x/User"],
          ["500 Diamonds (250+250)", 92932, "1x/User"],
          ["1.000 Diamonds (500+500)", 186358, "1x/User"]
        ])
      },
      {
        name: "LATEST BOUNTY",
        items: makeItems([
          ["Lukas's Battle Bounty", 18786],
          ["Battle for Discounts", 18786]
        ])
      }
    ]
  )
);
/* =========================================
   6. PUBG MOBILE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "pubg-mobile",
    "PUBG MOBILE",
    "assets/game/pubgmobile.jpg",
    "Game",
    [
      {
        name: "UC",
        items: makeItems([
          ["60 UC", 16793],
          ["120 UC", 33587],
          ["600 UC +60 Bonus", 170750],
          ["3.000 UC +850 Bonus", 849915],
          ["6.000 UC +2.100 Bonus", 1698820],
          ["12.000 UC +4.200 Bonus", 3396740],
          ["18.000 UC +6.300 Bonus", 5094960],
          ["24.000 UC +8.400 Bonus", 6793180],
          ["36.000 UC +12.600 Bonus", 10189920],
          ["48.000 UC +16.800 Bonus", 13585960]
        ])
      }
    ]
  )
);
/* =========================================
   7. EA ESPORT FC MOBILE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "ea-esport-fc-mobile",
    "EA ESPORT FC MOBILE",
    "assets/game/eaesportfcmobile.jpg",
    "Game",
    [
      {
        name: "FC COIN",
        items: makeItems([
          ["40 FC Points", 6900],
          ["100 FC Points", 16200],
          ["520 FC Points", 78000],
          ["1.070 FC Points", 156475],
          ["2.200 FC Points", 323250],
          ["5.750 FC Points", 784325],
          ["12.000 FC Points", 1569100]
        ])
      },
      {
        name: "SILVER",
        items: makeItems([
          ["39 Silver", 6900],
          ["99 Silver", 16200],
          ["499 Silver", 78000],
          ["999 Silver", 156475],
          ["1.999 Silver", 323250],
          ["4.999 Silver", 784325],
          ["9.999 Silver", 1569100]
        ])
      }
    ]
  )
);
/* =========================================
   8. HONOR OF KINGS
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "honor-of-kings",
    "HONOR OF KINGS",
    "assets/game/honorofkings.jpg",
    "Game",
    [
      {
        name: "TOKENS",
        items: makeItems([
          ["16 Tokens", 3700],
          ["80 Tokens", 16500],
          ["240 Tokens", 47500],
          ["400 Tokens", 80500],
          ["560 Tokens", 109500],
          ["2.400 Tokens +108 Bonus", 480500],
          ["4.000 Tokens +180 Bonus", 800500],
          ["8.000 Tokens +360 Bonus", 1599500]
        ])
      }
    ]
  )
);
/* =========================================
   9. BOLD STRIKE
   Nama dipertahankan sesuai katalog yang dikirim.
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "bold-strike",
    "BOLD STRIKE",
    "assets/game/bloodstrike.jpg",
    "Game",
    [
      {
        name: "GOLD",
        items: makeItems([
          ["300+20 Gold", 42500],
          ["500+40 Gold", 70500],
          ["1000+100 Gold", 140500],
          ["2000+260 Gold", 280500],
          ["5000+800 Gold", 710000]
        ])
      }
    ]
  )
);
/* =========================================
   10. FOOTBALL MASTER 2
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "football-master-2",
    "FOOTBALL MASTER 2",
    "assets/game/footballmaster2.jpg",
    "Game",
    [
      {
        name: "FMP",
        items: makeItems([
          ["18 FMP", 4772],
          ["95 FMP", 21716],
          ["191 FMP", 43226],
          ["382 FMP", 85951],
          ["972 FMP", 214128],
          ["1.944 FMP", 427756],
          ["3.888 FMP", 855012],
          ["9.900 FMP", 2136780]
        ])
      }
    ]
  )
);
/* =========================================
   11. FOOTBALL DREAMS BE A PRO
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "football-dreams-be-a-pro",
    "FOOTBALL DREAMS BE A PRO",
    "assets/game/footballdreamsbeapro.jpg",
    "Game",
    [
      {
        name: "SUPREME",
        items: makeItems([
          ["60 Supreme", 14637],
          ["180 Supreme", 42793],
          ["300 Supreme", 71127],
          ["680 Supreme", 142212],
          ["940 Supreme", 212499],
          ["1.280 Supreme", 283868],
          ["1.980 Supreme", 425349],
          ["3.120 Supreme", 707360],
          ["6.480 Supreme", 1417616]
        ])
      },
      {
        name: "SPECIAL",
        items: makeItems([
          ["INDONESIAN GARUDA", 23996]
        ])
      }
    ]
  )
);
/* =========================================
   12. RAGNAROK M CLASSIC
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "ragnarok-m-classic",
    "RAGNAROK M CLASSIC",
    "assets/game/ragnarokmclasic.jpg",
    "Game",
    [
      {
        name: "ZENY",
        items: makeItems([
          ["1.8 Million Zeny", 48747],
          ["3 Million + 60 Thousand Zeny", 80912],
          ["6.8 Million + 272 Thousand Zeny", 158485],
          ["12.8 Million + 768 Thousand Zeny", 280522],
          ["32.8 Million + 2.7 Million Zeny", 715692],
          ["64.8 Million + 7.2 Million Zeny", 1383142],
          ["144 Million +16 Million Zeny", 3109124]
        ])
      },
      {
        name: "SUPPLY & ADVENTURE LOG",
        items: makeItems([
          ["Abundant Double Zeny Supply", 492431],
          ["Petty Double Zeny Supply Box", 165108],
          ["Upgrade Adventure Log", 113076],
          ["Collection Adventure Log", 374178]
        ])
      }
    ]
  )
);
/* =========================================
   13. ZEPOTO
   Ejaan dipertahankan sesuai katalog.
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "zepoto",
    "ZEPOTO",
    "assets/game/zepeto.jpg",
    "Game",
    [
      {
        name: "ZEMS",
        items: makeItems([
          ["14 Zems", 15000],
          ["28 Zems", 31300],
          ["58 Zems", 62300],
          ["128 Zems", 132000],
          ["323 Zems", 333100],
          ["1.000 Zems", 1000500]
        ])
      },
      {
        name: "COINS",
        items: makeItems([
          ["4.680 Coins", 16300],
          ["9.700 Coins", 31300],
          ["25.200 Coins", 77700],
          ["40.700 Coins", 124200],
          ["110.000 Coins", 325300],
          ["300.000 Coins", 864100]
        ])
      },
      {
        name: "PREMIUM",
        items: makeItems([
          ["Premium (1M)", 64300]
        ])
      }
    ]
  )
);
/* =========================================
   14. GAME PC — VALORANT
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "valorant",
    "VALORANT",
    "assets/game-pc/valorant.jpg",
    "Game PC",
    [
      {
        name: "VP",
        items: makeItems([
          ["475 VP", 53219],
          ["1.000 VP", 105939],
          ["1.475 VP", 158659],
          ["2.050 VP", 211378],
          ["2.525 VP", 264097],
          ["3.050 VP", 316817],
          ["3.650 VP", 366713],
          ["4.125 VP", 419432],
          ["4.650 VP", 472151],
          ["5.350 VP", 526753],
          ["5.700 VP", 577590],
          ["5.825 VP", 579473],
          ["6.350 VP", 632192],
          ["7.300 VP", 732924],
          ["7.400 VP", 737632],
          ["9.000 VP", 892966],
          ["11.000 VP", 1035120],
          ["11.475 VP", 1087839],
          ["12.000 VP", 1140559],
          ["13.050 VP", 1245998],
          ["14.650 VP", 1401333],
          ["15.100 VP", 1456876],
          ["16.350 VP", 1561373],
          ["16.700 VP", 1612210],
          ["18.300 VP", 1767544],
          ["20.000 VP", 1927586],
          ["22.000 VP", 2069740]
        ])
      }
    ]
  )
);
/* =========================================
   15. GAME PC — POINT BLANK
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "point-blank",
    "POINT BLANK",
    "assets/game-pc/pointblank.jpg",
    "Game PC",
    [
      {
        name: "PB CASH",
        items: makeItems([
          ["1.200 PB Cash", 10340],
          ["2.400 PB Cash", 20180],
          ["6.000 PB Cash", 49700],
          ["12.000 PB Cash", 98899],
          ["24.000 PB Cash", 197297],
          ["36.000 PB Cash", 295696],
          ["60.000 PB Cash", 492494]
        ])
      }
    ]
  )
);
/* =========================================
   16. GAME PC — LEAGUE OF LEGENDS
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "league-of-legends-pc",
    "LEAGUE OF LEGENDS",
    "assets/game-pc/leagueoflegends.png",
    "Game PC",
    [
      {
        name: "RP",
        items: makeItems([
          ["575 RP", 58800],
          ["1.380 RP", 136500],
          ["2.800 RP", 272500],
          ["4.500 RP", 427900],
          ["6.500 RP", 602700],
          ["13.500 RP", 1165900]
        ])
      }
    ]
  )
);

/* =========================================
   GAME PC — MARVEL RIVALS
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "marvel-rivals",
    "MARVEL RIVALS",
    "assets/game-pc/marvelrivals.png",
    "Game PC",
    [
      {
        name: "LATTICES",
        items: makeItems([
          ["100 Lattices", 18565],
          ["500 Lattices", 91023],
          ["1.000 Lattices", 182935],
          ["2.180 Lattices", 365569],
          ["5.680 Lattices", 913469],
          ["11.680 Lattices", 1826637]
        ])
      }
    ]
  )
);
/* =========================================
   17. ENTERTAINMENT — POPPO LIVE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "poppo-live",
    "POPPO LIVE",
    "assets/entertainment/poppolive.jpg",
    "Entertainment",
    [
      {
        name: "COINS",
        items: makeItems([
          ["1.000 Coins", 2684],
          ["7.000 Coins", 15190],
          ["21.000 Coins", 44570],
          ["25.500 Coins", 54099],
          ["43.500 Coins", 92412],
          ["43.750 Coins", 93008],
          ["70.000 Coins", 147401],
          ["83.000 Coins", 175391],
          ["88.000 Coins", 186310],
          ["88.990 Coins", 188493],
          ["178.000 Coins", 376487],
          ["180.000 Coins", 381053],
          ["210.000 Coins", 441203],
          ["270.000 Coins", 571230],
          ["273.000 Coins", 577185],
          ["252.000 Coins", 732225],
          ["350.000 Coins", 735004],
          ["430.000 Coins", 911285],
          ["450.000 Coins", 950988],
          ["455.000 Coins", 962701],
          ["700.000 Coins", 1469509],
          ["1.050.000 Coins", 2204013],
          ["1.400.000 Coins", 2938517],
          ["1.750.000 Coins", 3673022],
          ["2.100.000 Coins", 4407526],
          ["2.450.000 Coins", 5142030],
          ["2.800.000 Coins", 5876535],
          ["3.150.000 Coins", 6611039],
          ["3.500.000 Coins", 7345544],
          ["4.200.000 Coins", 8814552],
          ["4.900.000 Coins", 10283561],
          ["5.600.000 Coins", 11752570],
          ["6.300.000 Coins", 13221578],
          ["7.000.000 Coins", 14690587],
          ["8.750.000 Coins", 18363109],
          ["10.500.000 Coins", 22035631],
          ["12.250.000 Coins", 25708152],
          ["14.000.000 Coins", 29380674],
          ["15.750.000 Coins", 33053196],
          ["17.500.000 Coins", 36725718],
          ["19.250.000 Coins", 40398239],
          ["21.000.000 Coins", 44070761],
          ["24.500.000 Coins", 51415805],
          ["28.000.000 Coins", 58760848],
          ["31.500.000 Coins", 66105892],
          ["35.000.000 Coins", 73450935]
        ])
      }
    ]
  )
);
/* =========================================
   18. ENTERTAINMENT — BIGO LIVE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "bigo-live",
    "BIGO LIVE",
    "assets/entertainment/bigolive.jpg",
    "Entertainment",
    [
      {
        name: "DIAMONDS",
        items: makeItems([
          ["25 Diamonds", 9495],
          ["50 Diamonds", 18489],
          ["100 Diamonds", 36478],
          ["150 Diamonds", 54672],
          ["200 Diamonds", 72661],
          ["250 Diamonds", 90650],
          ["300 Diamonds", 108639],
          ["500 Diamonds", 180799],
          ["750 Diamonds", 270949],
          ["1.000 Diamonds", 361098],
          ["2.000 Diamonds", 721492],
          ["3.000 Diamonds", 1082091],
          ["4.000 Diamonds", 1442485],
          ["5.000 Diamonds", 1803083],
          ["7.500 Diamonds", 2704375],
          ["10.000 Diamonds", 3605666],
          ["20.000 Diamonds", 7210832],
          ["30.000 Diamonds", 10815999],
          ["50.000 Diamonds", 18026331]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — CHAMET
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "chamet",
    "CHAMET",
    "assets/entertainment/chamet.png",
    "Entertainment",
    [
      {
        name: "DIAMONDS",
        items: makeItems([
          ["18.750 Diamonds", 60488],
          ["62.500 Diamonds", 200804],
          ["187.500 Diamonds", 600385],
          ["625.000 Diamonds", 2003540],
          ["1.875.000 Diamonds", 5999348],
          ["3.750.000 Diamonds", 11987924],
          ["6.250.000 Diamonds", 20030900]
        ])
      }
    ]
  )
);
/* =========================================
   19. ENTERTAINMENT — WESING
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "wesing",
    "WESING",
    "assets/entertainment/wesing.jpg",
    "Entertainment",
    [
      {
        name: "KCOINS",
        items: makeItems([
          ["37 Kcoins", 10400],
          ["112 Kcoins", 30100],
          ["373 Kcoins", 99100],
          ["933 Kcoins", 247000],
          ["1.866 Kcoins", 493400],
          ["3.731 Kcoins", 986300],
          ["5.597 Kcoins", 1479000]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — SUGO
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "sugo",
    "SUGO: VOICE LIVE CHAT PARTY",
    "assets/entertainment/sugo.jpg",
    "Entertainment",
    [
      {
        name: "COINS",
        items: makeItems([
          ["1.200 Coins", 20738],
          ["2.400 Coins", 41180],
          ["6.250 Coins", 102506],
          ["12.500 Coins", 204716],
          ["37.500 Coins", 613558],
          ["65.000 Coins", 1022400],
          ["130.000 Coins", 2044504]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — LITA
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "lita",
    "LITA",
    "assets/entertainment/lita.jpg",
    "Entertainment",
    [
      {
        name: "LITA COINS",
        items: makeItems([
          ["300 Lita Coins", 39688],
          ["600 Lita Coins", 78877],
          ["1.000 Lita Coins", 130195],
          ["2.000 Lita Coins", 259889],
          ["5.000 Lita Coins", 648973],
          ["10.000 Lita Coins", 1296514]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — LIVU
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "livu",
    "LIVU",
    "assets/entertainment/livu.jpg",
    "Entertainment",
    [
      {
        name: "COIN",
        items: makeItems([
          ["299 Coin", 54716],
          ["650 Coin", 90896],
          ["990 Coin", 145004],
          ["2.500 Coin", 325148],
          ["5.000 Coin", 627332],
          ["10.000 Coin", 1166360],
          ["20.000 Coin", 2268716],
          ["50.000 Coin", 5388188]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — LIKE
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "like",
    "LIKE",
    "assets/entertainment/like.jpg",
    "Entertainment",
    [
      {
        name: "DIAMONDS",
        items: makeItems([
          ["100 Diamonds", 36277],
          ["200 Diamonds", 72053],
          ["500 Diamonds", 178991],
          ["1.000 Diamonds", 357481],
          ["1.500 Diamonds", 535972],
          ["2.000 Diamonds", 714461],
          ["2.500 Diamonds", 892952],
          ["3.000 Diamonds", 1071442],
          ["3.500 Diamonds", 1249933],
          ["4.000 Diamonds", 1428423],
          ["4.500 Diamonds", 1606914],
          ["5.000 Diamonds", 1785206],
          ["10.000 Diamonds", 3569914],
          ["20.000 Diamonds", 7139328]
        ])
      }
    ]
  )
);
/* =========================================
   20. ENTERTAINMENT — STARMAKER
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "starmaker",
    "STARMAKER",
    "assets/entertainment/starmaker.jpg",
    "Entertainment",
    [
      {
        name: "COINS + BONUS",
        items: makeItems([
          ["60+5 Coins", 13500],
          ["420+40 Coins", 91700],
          ["300+25 Coins", 65600],
          ["600+60 Coins", 130800],
          ["1.000+110 Coins", 219500],
          ["1.200+150 Coins", 266500],
          ["1.600+200 Coins", 355200],
          ["2.100+300 Coins", 472600],
          ["2.700+400 Coins", 608200],
          ["3.000+450 Coins", 677400],
          ["3.400+550 Coins", 775200],
          ["5.000+850 Coins", 1147000],
          ["6.000+1.100 Coins", 1387000],
          ["6.500+1.200 Coins", 1503100],
          ["7.000+1.300 Coins", 1616600],
          ["10.000+1.900 Coins", 2315700],
          ["14.000+2.800 Coins", 3261500]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — WETV
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "wetv",
    "WETV",
    "assets/entertainment/wetv.jpg",
    "Entertainment",
    [
      {
        name: "VIP",
        items: makeItems([
          ["12 Months VIP", 476200]
        ])
      }
    ]
  )
);

/* =========================================
   ENTERTAINMENT — VIDIO
========================================= */

window.STORE_CATALOG.push(
  makeGame(
    "vidio",
    "VIDIO",
    "assets/entertainment/vidio.jpg",
    "Entertainment",
    [
      {
        name: "ULTIMATE",
        items: makeItems([
          ["Ultimate All Screen 1 Tahun", 1379500],
          ["Ultimate Mobile 30 Hari", 105500],
          ["Ultimate Mobile 1 Tahun", 765500],
          ["Ultimate All Screen 30 Hari", 200500],
          ["Ultimate Mobile 3 Bulan", 263658]
        ])
      },
      {
        name: "PLATINUM",
        items: makeItems([
          ["Platinum 30 Hari", 54500],
          ["Platinum Extra 30 Hari", 76500],
          ["Platinum 3 Bulan", 118500],
          ["Platinum Extra 3 Bulan", 187500],
          ["Platinum 1 Tahun", 398500],
          ["Platinum Extra 1 Tahun", 553500]
        ])
      }
    ]
  )
);

/* =========================================
   SELESAI DATA.JS
========================================= */

console.log(
  `DUGUL STORE: ${window.STORE_CATALOG.length} produk katalog berhasil dimuat.`
);
