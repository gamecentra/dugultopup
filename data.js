/* =====================================================
   DUGUL STORE - PENGATURAN UTAMA
   Edit kode diskon di bagian ini.
===================================================== */

const STORE_CONFIG = {
  name: "DUGUL STORE",
  currency: "IDR",

  helpWhatsApp: "6283130951231",
  paymentWhatsApp: "628818238236",

  discounts: {
    regular: {
      code: "ADMIN TAMPAN1",
      enabled: true,
      type: "fixed",
      value: 0
    },

    flash: {
      code: "WARDISKONJADI5PERAK",
      enabled: true,
      type: "fixed",
      value: 0,
      startHour: 22,
      startMinute: 0,
      durationMs: 100,
      maxUsers: 1
    }
  },

  banners: [
    "assets/banner/banner1.png",
    "assets/banner/banner2.png",
    "assets/banner/banner3.png",
    "assets/banner/banner4.png",
    "assets/banner/banner5.png"
  ],

  bannerInterval: 3000,
  initialProducts: 6
};

/*
  Catatan:
  Nilai diskon masih 0 karena kamu belum menetapkan
  nominal potongan untuk kedua kode.
  Ubah value setelah menentukan diskonnya.
*/

/* =====================================================
   KATALOG 80 PRODUK
   Kategori utama hanya GAME, GAME PC, ENTERTAINMENT.
===================================================== */

const CATALOG = [
  {id:1,name:"FREE FIRE",category:"GAME",image:"freefire.jpg",groups:["DIAMONDS","MEMBERSHIP & LEVEL UP PASS"],items:[]},
  {id:2,name:"FREE FIRE MAX",category:"GAME",image:"freefiremax.jpg",groups:["DIAMONDS","MEMBERSHIP & LEVEL UP PASS"],items:[]},
  {id:3,name:"MOBILE LEGENDS",category:"GAME",image:"mobilelegends.jpg",groups:["DIAMONDS","WEEKLY DIAMOND PASS & BUNDLE","2X FIRST RECHARGE","TOP UP GLOBAL","STARLIGHT GIF 7H"],items:[]},
  {id:4,name:"ROBLOX",category:"GAME",image:"roblox.jpg",groups:["ROBUX"],items:[]},
  {id:5,name:"MAGIC CHESS GOGO",category:"GAME",image:"magicchess.jpg",groups:["DIAMONDS & WEEKLY CARD","2X RECHARGE BONUS","LATEST BOUNTY"],items:[]},
  {id:6,name:"PUBG MOBILE",category:"GAME",image:"pubg.jpg",groups:["UC"],items:[]},
  {id:7,name:"VALORANT",category:"GAME PC",image:"valorant.jpg",groups:["VP"],items:[]},
  {id:8,name:"EA ESPORT FC MOBILE",category:"GAME",image:"fc-mobile.jpg",groups:["FC COIN","SILVER"],items:[]},
  {id:9,name:"VIDIO",category:"ENTERTAINMENT",image:"vidio.jpg",groups:["ULTIMATE","PLATINUM"],items:[]},
  {id:10,name:"HONOR OF KINGS",category:"GAME",image:"honorofkings.jpg",groups:["TOKENS"],items:[]},
  {id:11,name:"BLOOD STRIKE",category:"GAME",image:"bloodstrike.jpg",groups:["GOLD"],items:[]},
  {id:12,name:"FOOTBALL MASTER 2",category:"GAME",image:"footballmaster2.jpg",groups:["FMP"],items:[]},
  {id:13,name:"FOOTBALL DREAMS BE A PRO",category:"GAME",image:"footballdreams.jpg",groups:["SUPREME TOKENS","INDONESIAN GARUDA"],items:[]},
  {id:14,name:"RAGNAROK M CLASSIC",category:"GAME",image:"ragnarokmclassic.jpg",groups:["ZENY","SUPPLY & ADVENTURE LOG"],items:[]},
  {id:15,name:"ZEPETO",category:"ENTERTAINMENT",image:"zepeto.jpg",groups:["ZEMS","COINS","PREMIUM"],items:[]},
  {id:16,name:"KING OF AVALON",category:"GAME",image:"kingofavalon.jpg",groups:["DIAMONDS"],items:[]},
  {id:17,name:"UNDAWN",category:"GAME",image:"undawn.jpg",groups:["KARTU & PASS","RC"],items:[]},
  {id:18,name:"METAL SLUG AWAKENING",category:"GAME",image:"metalslugawakening.jpg",groups:["RUBY","KARTU"],items:[]},
  {id:19,name:"CAPTAIN TSUBASA ACE",category:"GAME",image:"captaintsubasa.jpg",groups:["GOLDEN BALL PACK"],items:[]},
  {id:20,name:"BE THE KING: JUDGE DESTINY",category:"GAME",image:"betheking.jpg",groups:["GOLD","ULT TOKENS"],items:[]},
  {id:21,name:"TOP ELEVEN",category:"GAME",image:"topeleven.jpg",groups:["GEMS"],items:[]},
  {id:22,name:"DELTA FORCE",category:"GAME",image:"deltaforce.jpg",groups:["DELTA COINS"],items:[]},
  {id:23,name:"CLOUD SONG SAGA OF SKYWALKERS",category:"GAME",image:"cloudsong.jpg",groups:["TICKETS"],items:[]},
  {id:24,name:"HARRY POTTER MAGIC AWAKENED",category:"GAME",image:"harrypotter.jpg",groups:["JEWELS"],items:[]},
  {id:25,name:"ARENA OF VALOR",category:"GAME",image:"arenaofvalor.jpg",groups:["VOUCHERS"],items:[]},
  {id:26,name:"AFK JOURNEY",category:"GAME",image:"afkjourney.jpg",groups:["DRAGON CRYSTALS","ESPERIA MONTHLY"],items:[]},
  {id:27,name:"RACING MASTER",category:"GAME",image:"racingmaster.jpg",groups:["GEMS"],items:[]},
  {id:28,name:"ONMYOJI ARENA",category:"GAME",image:"onmyojiarena.jpg",groups:["JADE"],items:[]},
  {id:29,name:"MU ORIGIN 2",category:"GAME",image:"muorigin2.jpg",groups:["BADGES"],items:[]},
  {id:30,name:"MOB RUSH",category:"GAME",image:"mobrush.jpg",groups:["DIAMONDS","PACK & BENEFITS"],items:[]},
  {id:31,name:"MU ORIGIN 3 SEA",category:"GAME",image:"muorigin3.jpg",groups:["DIVINE DIAMONDS"],items:[]},
  {id:32,name:"IDENTITY V",category:"GAME",image:"identityv.jpg",groups:["ECHOES"],items:[]},
  {id:33,name:"LEGACY FATE SACRED AND FEARLESS",category:"GAME",image:"legacyfate.jpg",groups:["TOKEN"],items:[]},
  {id:34,name:"RAINBOW SIX MOBILE",category:"GAME",image:"rainbowsixmobile.jpg",groups:["PLATINUM","FIRST PURCHASE ONLY"],items:[]},
  {id:35,name:"CALL OF DUTY MOBILE ID",category:"GAME",image:"codmobile.jpg",groups:["CP"],items:[]},
  {id:36,name:"SNOWBREAK CONTAINMENT ZONE",category:"GAME",image:"snowbreak.jpg",groups:["BITGOLD"],items:[]},
  {id:37,name:"HONKAI IMPACT 3",category:"GAME",image:"honkaiimpact3.jpg",groups:["MONTHLY CARD","B-CHIPS","CRYSTAL"],items:[]},
  {id:38,name:"PATH TO NOWHERE",category:"GAME",image:"pathtonowhere.jpg",groups:["ULTRACUBES","PACK & SPESIAL"],items:[]},
  {id:39,name:"HEAVEN BURNS RED",category:"GAME",image:"heavenburnsred.jpg",groups:["PAID QUARTZ"],items:[]},
  {id:40,name:"ARENA BREAKOUT",category:"GAME",image:"arenabreakout.jpg",groups:["BONDS","PAKET & BATTLE PASS"],items:[]},
  {id:41,name:"LEGEND OF RUNETERRA",category:"GAME",image:"legendofruneterra.jpg",groups:["COINS"],items:[]},
  {id:42,name:"LIFEAFTER",category:"GAME",image:"lifeafter.jpg",groups:["CREDITS"],items:[]},
  {id:43,name:"LOVE AND DEEPSPACE",category:"GAME",image:"loveanddeepspace.jpg",groups:["AURUM PASS","CRYSTALS","COMPANIONSHIP PACK"],items:[]},
  {id:44,name:"WATCHER OF REALMS",category:"GAME",image:"watcherofrealms.jpg",groups:["W-GOLD"],items:[]},
  {id:45,name:"HONKAI STAR RAIL",category:"GAME",image:"honkaistarrail.jpg",groups:["EXPRESS SUPPLY PASS","ONEIRIC SHARD"],items:[]},
  {id:46,name:"ZENLESS ZONE ZERO",category:"GAME",image:"zenlesszonezero.jpg",groups:["MONOCHROME","INTER-KNOT MEMBERSHIP"],items:[]},
  {id:47,name:"SPEED DRIFTERS",category:"GAME",image:"speeddrifters.jpg",groups:["DIAMONDS"],items:[]},
  {id:48,name:"TAMASHI RISE OF YOKAI",category:"GAME",image:"tamashi.jpg",groups:["SYCEE"],items:[]},
  {id:49,name:"MARVEL DUEL",category:"GAME",image:"marvelduel.jpg",groups:["STARDUST & ISO-GEMS"],items:[]},
  {id:50,name:"GHOST STORY LOVE DESTINY",category:"GAME",image:"ghoststory.jpg",groups:["MONTHLY PASS","PRIVILEGE MONTHLY CARD","JADE"],items:[]},
  {id:51,name:"RAGNAROK ORIGIN",category:"GAME",image:"ragnarokorigin.jpg",groups:["NYAN BERRY"],items:[]},
  {id:52,name:"STATE OF SURVIVAL",category:"GAME",image:"stateofsurvival.jpg",groups:["DIAMONDS"],items:[]},
  {id:53,name:"TEAMFIGHT TACTICS MOBILE",category:"GAME",image:"teamfighttactics.jpg",groups:["TFT COINS"],items:[]},
  {id:54,name:"GENSHIN IMPACT",category:"GAME",image:"genshinimpact.jpg",groups:["GENESIS CRYSTAL","CHRONAL NEXSUS"],items:[]},
  {id:55,name:"THE LORD OF THE RINGS: RISE TO WAR",category:"GAME",image:"lotrrisetowar.jpg",groups:["GEMS"],items:[]},
  {id:56,name:"RAGNAROK X NEXT GENERATION",category:"GAME",image:"ragnarokx.jpg",groups:["DIAMONDS","SPESIAL ITEM"],items:[]},
  {id:57,name:"ONE PUNCH MAN THE STRONGEST",category:"GAME",image:"onepunchman.jpg",groups:["KUPON"],items:[]},
  {id:58,name:"LEAGUE OF LEGENDS: WILD RIFT",category:"GAME",image:"wildrift.jpg",groups:["CORES"],items:[]},
  {id:59,name:"GROWTOPIA",category:"GAME",image:"growtopia.jpg",groups:["GEMS","PASS & SUBSCRIPTION"],items:[]},
  {id:60,name:"TOM AND JERRY: CHASE",category:"GAME",image:"tomandjerry.jpg",groups:["DIAMONDS"],items:[]},
  {id:61,name:"HAGO",category:"ENTERTAINMENT",image:"hago.jpg",groups:["DIAMONDS"],items:[]},
  {id:62,name:"PUNISHING GRAY RAVEN",category:"GAME",image:"punishinggrayraven.jpg",groups:["ANDROID","IOS"],items:[]},
  {id:63,name:"PIXEL GUN 3D",category:"GAME",image:"pixelgun3d.jpg",groups:["COINS","KEYS","GEMS","PIXEL PASS TICKETS","SETS"],items:[]},
  {id:64,name:"ASTRA: KNIGHTS OF VEDA",category:"GAME",image:"astraknightsofveda.jpg",groups:["RUBIES"],items:[]},
  {id:65,name:"LEGEND OF MUSHROOM: RUSH",category:"GAME",image:"legendofmushroom.jpg",groups:["GEMS + BONUS ITEMS"],items:[]},
  {id:66,name:"HEROIC UNCLE KIM",category:"GAME",image:"heroicunclekim.jpg",groups:["DEMON COINS","GEMS","ADS PASS"],items:[]},
  {id:67,name:"TOTAL FOOTBALL",category:"GAME",image:"totalfootball.jpg",groups:["TF POINT PACKAGE"],items:[]},
  {id:68,name:"POINT BLANK",category:"GAME PC",image:"pointblank.jpg",groups:["PB CASH"],items:[]},
  {id:69,name:"LEAGUE OF LEGENDS (PC)",category:"GAME PC",image:"leagueoflegends.jpg",groups:["RP"],items:[]},
  {id:70,name:"MARVEL RIVALS",category:"GAME PC",image:"marvelrivals.jpg",groups:["LATTICES"],items:[]},
  {id:71,name:"POPPO LIVE",category:"ENTERTAINMENT",image:"poppo.jpg",groups:["COINS"],items:[]},
  {id:72,name:"BIGO LIVE",category:"ENTERTAINMENT",image:"bigolive.jpg",groups:["DIAMONDS"],items:[]},
  {id:73,name:"CHAMET",category:"ENTERTAINMENT",image:"chamet.jpg",groups:["DIAMONDS"],items:[]},
  {id:74,name:"WESING",category:"ENTERTAINMENT",image:"wesing.jpg",groups:["KCOINS"],items:[]},
  {id:75,name:"SUGO: VOICE LIVE CHAT PARTY",category:"ENTERTAINMENT",image:"sugo.jpg",groups:["COINS"],items:[]},
  {id:76,name:"LITA",category:"ENTERTAINMENT",image:"lita.jpg",groups:["LITA COINS"],items:[]},
  {id:77,name:"LIVU",category:"ENTERTAINMENT",image:"livu.jpg",groups:["COIN"],items:[]},
  {id:78,name:"LIKE",category:"ENTERTAINMENT",image:"like.jpg",groups:["DIAMONDS"],items:[]},
  {id:79,name:"STARMAKER GLOBAL",category:"ENTERTAINMENT",image:"starmaker.jpg",groups:["COINS"],items:[]},
  {id:80,name:"WETV",category:"ENTERTAINMENT",image:"wetv.jpg",groups:["VIP"],items:[]}
];

/*
  Format menambah nominal:
  CATALOG[0].items.push({
    group: "DIAMONDS",
    name: "5 Diamonds",
    price: 984,
    note: ""
  });

  Harga wajib angka rupiah tanpa titik.
  Contoh: Rp1.000.500 ditulis 1000500.
*/
