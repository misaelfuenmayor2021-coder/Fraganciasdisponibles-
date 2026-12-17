// Base maestra de 518 fragancias extraídas de FRAGANCIAS Actualmente.pdf
// Categorías permitidas: "Caballeros", "Damas", "Unisex", "Nicho", "Autor", "Árabe", "Niños y niñas"

function obtenerCarpetaLotePorId(id) {
  const num = Number(id);
  if (num >= 1 && num <= 150) return "lote-1";
  if (num >= 151 && num <= 300) return "lote-2";
  if (num >= 301 && num <= 450) return "lote-3";
  return "lote-4";
}

function obtenerRutaFotoLote(item) {
  const id = typeof item === "object" && item !== null ? item.id : item;
  const idPad = String(id).padStart(3, "0");
  const carpeta = obtenerCarpetaLotePorId(id);
  return `fotos/${carpeta}/${idPad}.jpg`;
}

const STORAGE_FOTOS_FRAGANCIAS = "fitocosmetica_fotos_fragancias_v1";

function obtenerFotosSubidas() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_FOTOS_FRAGANCIAS)) || {};
  } catch (e) {
    return {};
  }
}

function guardarFotoSubida(id, valorFoto) {
  const fotos = obtenerFotosSubidas();
  fotos[String(id)] = valorFoto;
  localStorage.setItem(STORAGE_FOTOS_FRAGANCIAS, JSON.stringify(fotos));
}

function eliminarFotoSubida(id) {
  const fotos = obtenerFotosSubidas();
  delete fotos[String(id)];
  localStorage.setItem(STORAGE_FOTOS_FRAGANCIAS, JSON.stringify(fotos));
}

function obtenerFotoFraganciaActiva(item) {
  const fotos = obtenerFotosSubidas();
  const idStr = String(typeof item === "object" && item !== null ? item.id : item);
  if (fotos[idStr]) {
    return fotos[idStr];
  }
  return obtenerRutaFotoLote(item);
}

const CATALOGO_FRAGANCIAS = [
  {
    "id": 1,
    "nombre": "212 HEROES FOREVER YOUNG/CAROLINA HERRERA/2022/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "001.jpg"
  },
  {
    "id": 2,
    "nombre": "212 HEROES MEN/CAROLINA HERRERA/2021/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "002.jpg"
  },
  {
    "id": 3,
    "nombre": "212 MEN AQUA/CAROLINA HERRERA/2017/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "003.jpg"
  },
  {
    "id": 4,
    "nombre": "212 MEN/CAROLINA HERRERA/1999/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "004.jpg"
  },
  {
    "id": 5,
    "nombre": "212 SEXY FEM/CAROLINA HERRERA/2004/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "005.jpg"
  },
  {
    "id": 6,
    "nombre": "212 SEXY MEN/CAROLINA HERRERA/2006/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "006.jpg"
  },
  {
    "id": 7,
    "nombre": "212 VIP BLACK MEN/CAROLINA HERRERA/2017/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "007.jpg"
  },
  {
    "id": 8,
    "nombre": "212 VIP BLACK RED / CAROLINA HERRERA /2020 / MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "008.jpg"
  },
  {
    "id": 9,
    "nombre": "212 VIP CLUB EDITION/CAROLINA HERRERA/2015/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "009.jpg"
  },
  {
    "id": 10,
    "nombre": "212 VIP FEM/CAROLINA HERRERA/2010/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "010.jpg"
  },
  {
    "id": 11,
    "nombre": "212 VIP MEN PARTY FEVER/CAROLINA HERRERA/2018/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "011.jpg"
  },
  {
    "id": 12,
    "nombre": "212 VIP MEN WILD PARTY/CAROLINA HERRERA/2016/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "012.jpg"
  },
  {
    "id": 13,
    "nombre": "212 VIP MEN WINS/CAROLINA HERRERA/2021/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "013.jpg"
  },
  {
    "id": 14,
    "nombre": "212 VIP MEN/CAROLINA HERRERA/2011/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "014.jpg"
  },
  {
    "id": 15,
    "nombre": "212 VIP PARTY FEVER FEM/CAROLINA HERRERA/2018/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "015.jpg"
  },
  {
    "id": 16,
    "nombre": "212 VIP ROSE FEM/CAROLINA HERRERA/2014/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "016.jpg"
  },
  {
    "id": 17,
    "nombre": "212 VIP ROSE RED / CAROLINA HERRERA / 2020",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "017.jpg"
  },
  {
    "id": 18,
    "nombre": "212 VIP WILD PARTY/CAROLINA HERRERA/2016/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "018.jpg"
  },
  {
    "id": 19,
    "nombre": "212 VIP WINS/CAROLINA HERRERA/2021/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "019.jpg"
  },
  {
    "id": 20,
    "nombre": "212/CAROLINA HERRERA/1997/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "020.jpg"
  },
  {
    "id": 21,
    "nombre": "273 BEVERLY HILLS BY FRED HAYMAN",
    "casa": "FRED HAYMAN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "021.jpg"
  },
  {
    "id": 22,
    "nombre": "360º CORAL FEM/PERRY ELLIS/2014/FEM",
    "casa": "PERRY ELLIS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "022.jpg"
  },
  {
    "id": 23,
    "nombre": "360º FEM /PERRY ELLIS/1993",
    "casa": "PERRY ELLIS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "023.jpg"
  },
  {
    "id": 24,
    "nombre": "360º FOR MEN/PERRY ELLIS/1995/MAS",
    "casa": "PERRY ELLIS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "024.jpg"
  },
  {
    "id": 25,
    "nombre": "360º RED FOR MEN/PERRY ELLIS/2003/MAS",
    "casa": "PERRY ELLIS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "025.jpg"
  },
  {
    "id": 26,
    "nombre": "5TH AVENUE/ELIZABETH ARDEN/1996/FEM",
    "casa": "ELIZABETH ARDEN",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "026.jpg"
  },
  {
    "id": 27,
    "nombre": "9 AM / AFNAN / FEM",
    "casa": "AFNAN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "027.jpg"
  },
  {
    "id": 28,
    "nombre": "9 AM DIVE/AFNAN/UNISEX",
    "casa": "AFNAN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "028.jpg"
  },
  {
    "id": 29,
    "nombre": "9 PM POUR FEMME AFNAN",
    "casa": "AFNAN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "029.jpg"
  },
  {
    "id": 30,
    "nombre": "9 PM REBEL- AFNAN",
    "casa": "AFNAN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "030.jpg"
  },
  {
    "id": 31,
    "nombre": "9PM/AFNAN/2020/MEN",
    "casa": "AFNAN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "031.jpg"
  },
  {
    "id": 32,
    "nombre": "ACQUA DI GIO MEN/GIORGIO ARMANI/1996/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "032.jpg"
  },
  {
    "id": 33,
    "nombre": "ACQUA DI GIO PROFUMO MEN/GIORGIO ARMANI/2015/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "033.jpg"
  },
  {
    "id": 34,
    "nombre": "ACQUA DI GIOIA/GIORGIO ARMANI/2010/FEM",
    "casa": "ARMANI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "034.jpg"
  },
  {
    "id": 35,
    "nombre": "ADRENALINE FOR MEN/YANBAL/MAS",
    "casa": "YANBAL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "035.jpg"
  },
  {
    "id": 36,
    "nombre": "ADRENALINE NIGHT MEN/ENRIQUE IGLESIAS/2015/MAS",
    "casa": "ENRIQUE IGLESIAS",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "036.jpg"
  },
  {
    "id": 37,
    "nombre": "ADRENALINE/YANBAL/¿?/FEM",
    "casa": "YANBAL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "037.jpg"
  },
  {
    "id": 38,
    "nombre": "AGUA DEL SOL/ESCADA/2016/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "038.jpg"
  },
  {
    "id": 39,
    "nombre": "AHLI VEGA /PARFUMS/UNIX",
    "casa": "PARFUMS DE MARLY",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "039.jpg"
  },
  {
    "id": 40,
    "nombre": "AJWAD LATTAFA/LATTAFA/UNIX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "040.jpg"
  },
  {
    "id": 41,
    "nombre": "ALEXANDRIA II/XERJOFF/2012/UNI",
    "casa": "XERJOFF",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "041.jpg"
  },
  {
    "id": 42,
    "nombre": "ALL BLACK FEM/CONVERSE/2018 FEM",
    "casa": "CONVERSE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "042.jpg"
  },
  {
    "id": 43,
    "nombre": "ALLURE HOMME SPORT/CHANEL/2004/MAS",
    "casa": "CHANEL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "043.jpg"
  },
  {
    "id": 44,
    "nombre": "AMARIGE/GIVENCHY/1991/FEM",
    "casa": "GIVENCHY",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "044.jpg"
  },
  {
    "id": 45,
    "nombre": "AMBER OUD AQUA DUBAI/ AL HARAMAIN/UNIX",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "045.jpg"
  },
  {
    "id": 46,
    "nombre": "AMBER OUD BLEU EDITION/AL HARAMAIN/UNIX",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "046.jpg"
  },
  {
    "id": 47,
    "nombre": "AMBER OUD GOLD EDITION UNISEX/AL HARAMAIN/2018/UNI",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "047.jpg"
  },
  {
    "id": 48,
    "nombre": "AMBER ROMANCE/VICTORIA SECRET S/2008?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "048.jpg"
  },
  {
    "id": 49,
    "nombre": "AMBER ROUGE/ORIENTICA/UNIX",
    "casa": "ORIENTICA",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "049.jpg"
  },
  {
    "id": 50,
    "nombre": "AMOR AMOR FEM/CACHAREL/2003/FEM",
    "casa": "CACHAREL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "050.jpg"
  },
  {
    "id": 51,
    "nombre": "ANAIS ANAIS/CACHAREL/1979/FEM",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "051.jpg"
  },
  {
    "id": 52,
    "nombre": "ANGE OU DEMON FEM/GIVENCHY/2006/FEM",
    "casa": "GIVENCHY",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "052.jpg"
  },
  {
    "id": 53,
    "nombre": "ANGEL MEN/THIERRY MUGLER/1996/MAS",
    "casa": "THIERRY MUGLER",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "053.jpg"
  },
  {
    "id": 54,
    "nombre": "ANGEL/THIERRY MUGLER/1992/FEM",
    "casa": "THIERRY MUGLER",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "054.jpg"
  },
  {
    "id": 55,
    "nombre": "ANIMALE FEM/ANIMALE PARFUMS/1987/FEM",
    "casa": "ANIMALE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "055.jpg"
  },
  {
    "id": 56,
    "nombre": "ANIMALE MEN/ANIMALE PARFUMS/1987/MAS",
    "casa": "ANIMALE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "056.jpg"
  },
  {
    "id": 57,
    "nombre": "AQUA KISS",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-1",
    "foto": "057.jpg"
  },
  {
    "id": 58,
    "nombre": "AQVA POUR HOMME MEN/BVLGARI/2005/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "058.jpg"
  },
  {
    "id": 59,
    "nombre": "ARABIANS TONKA/MONTALE/2019/UNI",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "059.jpg"
  },
  {
    "id": 60,
    "nombre": "ARABIANS/MONTALE/2017/UNI",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "060.jpg"
  },
  {
    "id": 61,
    "nombre": "ARMANI BLACK CODE/GIORGIO ARMANI/2004/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "061.jpg"
  },
  {
    "id": 62,
    "nombre": "ARMANI CODE ABSOLU/GIORGIO ARMANI/2019/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "062.jpg"
  },
  {
    "id": 63,
    "nombre": "ARRURU NATURALS (BELLEZA EXPRESS)",
    "casa": "BELLEZA EXPRESS",
    "categoria": "Niños y niñas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "063.jpg"
  },
  {
    "id": 64,
    "nombre": "ARSENAL BLUE MEN/GILLES CANTUEL/1998/MAS",
    "casa": "GILLES CANTUEL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "064.jpg"
  },
  {
    "id": 65,
    "nombre": "ASAD BOURBON LATTAFA",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "065.jpg"
  },
  {
    "id": 66,
    "nombre": "ASAD ZANZIBAR/LATTAFA/MAS",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "066.jpg"
  },
  {
    "id": 67,
    "nombre": "ASAD/LATTAFA PERFUMES/2021/MAS",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "067.jpg"
  },
  {
    "id": 68,
    "nombre": "AVENTUS FOR HER/CREED/2016/FEM",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "068.jpg"
  },
  {
    "id": 69,
    "nombre": "AVENTUS/CREED/2010/MAS",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "069.jpg"
  },
  {
    "id": 70,
    "nombre": "AZZARO MEN /AZZARO/1978/MAS",
    "casa": "AZZARO",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "070.jpg"
  },
  {
    "id": 71,
    "nombre": "BABY/TOUS/NIÑOS",
    "casa": "TOUS",
    "categoria": "Niños y niñas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-1",
    "foto": "071.jpg"
  },
  {
    "id": 72,
    "nombre": "BACCARAT ROUGE 540 /FRANCIS KURKDJIAN/2016/UNI",
    "casa": "FRANCIS KURKDJIAN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "072.jpg"
  },
  {
    "id": 73,
    "nombre": "BAD BOY MEN/CAROLINA HERRERA/2019/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "073.jpg"
  },
  {
    "id": 74,
    "nombre": "BADE E AL OUD/AMETHYSTE BY LATTAFA/2021/UNI",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "074.jpg"
  },
  {
    "id": 75,
    "nombre": "BADE'E AL OUD HONOR & GLORY LATTAFA / UNISEX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "075.jpg"
  },
  {
    "id": 76,
    "nombre": "BADEE AL OUD SUBLIME/LATTAFA PERFUMES/2023/UNI",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "076.jpg"
  },
  {
    "id": 77,
    "nombre": "BAHARARA KING/BHARARA/MAS",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "077.jpg"
  },
  {
    "id": 78,
    "nombre": "BFF FEM/KIM KARDASHIAN/FEM",
    "casa": "KIM KARDASHIAN",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "078.jpg"
  },
  {
    "id": 79,
    "nombre": "BHARARA BLEU/BHARARA/MAS",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "079.jpg"
  },
  {
    "id": 80,
    "nombre": "BHARARA NICHE/BHARARA/FEM",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "080.jpg"
  },
  {
    "id": 81,
    "nombre": "BHARARA ONYX/BHARARA/2023/MAS",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "081.jpg"
  },
  {
    "id": 82,
    "nombre": "BHARARA ROSE/BHARARA / FEM",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "082.jpg"
  },
  {
    "id": 83,
    "nombre": "BIG PONY 4 /RALPH LAUREN /FEM",
    "casa": "RALPH LAUREN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "083.jpg"
  },
  {
    "id": 84,
    "nombre": "BLACK GOLD MEN/MANCERA/2017/MAS",
    "casa": "MANCERA",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "084.jpg"
  },
  {
    "id": 85,
    "nombre": "BLACK XS FEM/PACO RABANNE/2007/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "085.jpg"
  },
  {
    "id": 86,
    "nombre": "BLACK XS L APHRODISIAQUE MEN/PACO RABANNE/2013/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "086.jpg"
  },
  {
    "id": 87,
    "nombre": "BLACK XS LEXCES MEN/PACO RABANNE/2012/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "087.jpg"
  },
  {
    "id": 88,
    "nombre": "BLACK XS LOS ANGELES MEN/PACO RABANNE/2016/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "088.jpg"
  },
  {
    "id": 89,
    "nombre": "BLACK XS MEN/PACO RABANNE/2005/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "089.jpg"
  },
  {
    "id": 90,
    "nombre": "BLEECKER STREET/ BOND 9 /UNISEX",
    "casa": "BOND",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "090.jpg"
  },
  {
    "id": 91,
    "nombre": "BLEU/CHANEL/2010/MAS",
    "casa": "CHANEL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "091.jpg"
  },
  {
    "id": 92,
    "nombre": "BLUE JEANS/GIANNI VERSACE/1994/MAS",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "092.jpg"
  },
  {
    "id": 93,
    "nombre": "BLUE LABEL/GIVENCHY/2004/MAS",
    "casa": "GIVENCHY",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "093.jpg"
  },
  {
    "id": 94,
    "nombre": "BLUE SEDUCTION FOR WOMEN/ANTONIO BANDERAS/2008/FEM",
    "casa": "ANTONIO BANDERAS",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "094.jpg"
  },
  {
    "id": 95,
    "nombre": "BLUE SEDUCTION/ANTONIO BANDERAS/2007/MAS",
    "casa": "ANTONIO BANDERAS",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "095.jpg"
  },
  {
    "id": 96,
    "nombre": "BLV POUR HOMME/BVLGARI/2001/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "096.jpg"
  },
  {
    "id": 97,
    "nombre": "BOMBA CH",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-1",
    "foto": "097.jpg"
  },
  {
    "id": 98,
    "nombre": "BOMBSHELL FEM/VICTORIA S SECRET/2010",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "098.jpg"
  },
  {
    "id": 99,
    "nombre": "BONBON/VIKTOR & ROLF/2014/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "099.jpg"
  },
  {
    "id": 100,
    "nombre": "BOND Nº9 SIGNATURE PERFUME/BOND Nº9/2009/UNI",
    "casa": "BOND",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "100.jpg"
  },
  {
    "id": 101,
    "nombre": "BOSS BOTTLED MEN/ HUGO BOSS/ 1998/ MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "101.jpg"
  },
  {
    "id": 102,
    "nombre": "BOSS BOTTLED NIGHT MEN/HUGO BOSS/2010/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "102.jpg"
  },
  {
    "id": 103,
    "nombre": "BOSS BOTTLED TONIC MEN/HUGO BOSS/2017/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "103.jpg"
  },
  {
    "id": 104,
    "nombre": "BOSS BOTTLED UNLIMITED MEN/HUGO BOSS/2014/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "104.jpg"
  },
  {
    "id": 105,
    "nombre": "BOSS IN MOTION MEN/HUGO BOSS/2002/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "105.jpg"
  },
  {
    "id": 106,
    "nombre": "BOSS INTENSE/HUGO BOSS/2003/FEM",
    "casa": "HUGO BOSS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "106.jpg"
  },
  {
    "id": 107,
    "nombre": "BOSS ORANGE MEN/HUGO BOSS/2011/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "107.jpg"
  },
  {
    "id": 108,
    "nombre": "BOSS ORANGE/HUGO BOSS/2009/FEM",
    "casa": "HUGO BOSS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "108.jpg"
  },
  {
    "id": 109,
    "nombre": "BOSS THE SCENT MEN/HUGO BOSS/2015/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "109.jpg"
  },
  {
    "id": 110,
    "nombre": "BRIGHT CRYSTAL FEM/VERSACE/2006/FEM",
    "casa": "VERSACE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "110.jpg"
  },
  {
    "id": 111,
    "nombre": "BULGARI POUR HOMME /BVLGARI/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "111.jpg"
  },
  {
    "id": 112,
    "nombre": "BURBERRY FEM/BURBERRY/1995/FEM",
    "casa": "BURBERRY",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "112.jpg"
  },
  {
    "id": 113,
    "nombre": "BVLGARI MAN EXTREME/BVLGARI/2013/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "113.jpg"
  },
  {
    "id": 114,
    "nombre": "BVLGARI MAN IN BLACK MEN/BVLGARI/2014/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "114.jpg"
  },
  {
    "id": 115,
    "nombre": "BVLGARI MAN WOOD ESSENCE/BVLGARI/2018/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "115.jpg"
  },
  {
    "id": 116,
    "nombre": "BVLGARI MAN/BVLGARI/2010/MAS",
    "casa": "BVLGARI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "116.jpg"
  },
  {
    "id": 117,
    "nombre": "CAN CAN BURLESQUE FEM/PARIS HILTON/2014/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "117.jpg"
  },
  {
    "id": 118,
    "nombre": "CAN CAN FEM/PARIS HILTON/2007/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "118.jpg"
  },
  {
    "id": 119,
    "nombre": "CAROLINA HERRERA FEM/CAROLINA HERRERA/1988/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "119.jpg"
  },
  {
    "id": 120,
    "nombre": "CAROLINA HERRERA FOR MEN/CAROLINA HERRERA/1991/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "120.jpg"
  },
  {
    "id": 121,
    "nombre": "CCORI ROSE/YANBAL/FEM",
    "casa": "YANBAL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "121.jpg"
  },
  {
    "id": 122,
    "nombre": "CEDRAT BOISE/MANCERA/2011/UNI",
    "casa": "MANCERA",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "122.jpg"
  },
  {
    "id": 123,
    "nombre": "CELOS/YANBAL/¿?/FEM",
    "casa": "YANBAL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "123.jpg"
  },
  {
    "id": 124,
    "nombre": "CEREZA - AMBIENTADOR",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "SIN STOCK",
    "lote": "lote-1",
    "foto": "124.jpg"
  },
  {
    "id": 125,
    "nombre": "CH AFRICA FEM/CAROLINA HERRERA/2015/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-1",
    "foto": "125.jpg"
  },
  {
    "id": 126,
    "nombre": "CH AFRICA MEN/CAROLINA HERRERA/2015/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "126.jpg"
  },
  {
    "id": 127,
    "nombre": "CH FEM/CAROLINA HERRERA/2007/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "127.jpg"
  },
  {
    "id": 128,
    "nombre": "CH MEN CENTRAL PARK/CAROLINA HERRERA/2016/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "128.jpg"
  },
  {
    "id": 129,
    "nombre": "CH MEN/CAROLINA HERRERA/2009/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "129.jpg"
  },
  {
    "id": 130,
    "nombre": "CH PRIVÉ MEN/CAROLINA HERRERA/2015/MAS",
    "casa": "CAROLINA HERRERA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "130.jpg"
  },
  {
    "id": 131,
    "nombre": "CHANCE EAU TENDRE/CHANEL/2010/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "131.jpg"
  },
  {
    "id": 132,
    "nombre": "CHANCE/CHANEL/2002/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "132.jpg"
  },
  {
    "id": 133,
    "nombre": "CHANEL Nº5 FEM/CHANEL/1921/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "133.jpg"
  },
  {
    "id": 134,
    "nombre": "CHERRY IN THE AIR FEM/ESCADA/2013/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "134.jpg"
  },
  {
    "id": 135,
    "nombre": "CHOCOLATE GREEDY/MONTALE/2007/UNI",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "135.jpg"
  },
  {
    "id": 136,
    "nombre": "CIELO/YANBAL/FEM",
    "casa": "YANBAL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "136.jpg"
  },
  {
    "id": 137,
    "nombre": "CK FREE FOR MEN/CALVIN KLEIN/2009/MAS",
    "casa": "CALVIN KLEIN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "137.jpg"
  },
  {
    "id": 138,
    "nombre": "CK IN2U FEM/CALVIN KLEIN/2007/FEM",
    "casa": "CALVIN KLEIN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "138.jpg"
  },
  {
    "id": 139,
    "nombre": "CK IN2U MEN/CALVIN KLEIN/2007/MAS",
    "casa": "CALVIN KLEIN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "139.jpg"
  },
  {
    "id": 140,
    "nombre": "CK ONE/CALVIN KLEIN/1994/UNI",
    "casa": "CALVIN KLEIN",
    "categoria": "Unisex",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "140.jpg"
  },
  {
    "id": 141,
    "nombre": "CLASSIQUE/JEAN PAUL GAULTIER/1993/FEM",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "141.jpg"
  },
  {
    "id": 142,
    "nombre": "CLOUD INTENSE - ARIANA GRANDE ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "142.jpg"
  },
  {
    "id": 143,
    "nombre": "CLOUD PINK/ARIANA GRANDE/2023/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "143.jpg"
  },
  {
    "id": 144,
    "nombre": "CLOUD/ARIANA GRANDE/2018/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "144.jpg"
  },
  {
    "id": 145,
    "nombre": "CLUB DE NUIT BLUE ICONIC ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "0",
    "lote": "lote-1",
    "foto": "145.jpg"
  },
  {
    "id": 146,
    "nombre": "CLUB DE NUIT INTENSE/ARMAF/MAS ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-1",
    "foto": "146.jpg"
  },
  {
    "id": 147,
    "nombre": "CLUB DE NUIT MILESTONE ARMAF/FEM ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "147.jpg"
  },
  {
    "id": 148,
    "nombre": "CLUB DE NUIT WOMAN ARMAF/FEM",
    "casa": "PARFUMS DE MARLY",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "148.jpg"
  },
  {
    "id": 149,
    "nombre": "CLUB THE NUIT UNTOLD /ARMAF/MAS ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "149.jpg"
  },
  {
    "id": 150,
    "nombre": "COCO MADEMOISELLE FEM/CHANEL/2001/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-1",
    "foto": "150.jpg"
  },
  {
    "id": 151,
    "nombre": "COCO/CHANEL/1984/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "151.jpg"
  },
  {
    "id": 152,
    "nombre": "COCONUT PASSION FEM/VICTORIA SECRET/2010/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "152.jpg"
  },
  {
    "id": 153,
    "nombre": "COOL WATER INTENSE FOR HER/DAVIDOFF/2019/FEM DAVIDOFF",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "153.jpg"
  },
  {
    "id": 154,
    "nombre": "COOL WATER/DAVIDOFF/1988/MAS DAVIDOFF",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "154.jpg"
  },
  {
    "id": 155,
    "nombre": "CR7/CRISTIANO RONALDO/2017/MAS",
    "casa": "CRISTIANO RONALDO",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "155.jpg"
  },
  {
    "id": 156,
    "nombre": "CREED GREEN IRISH TWEED/ CREED/1985/ MAS",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "156.jpg"
  },
  {
    "id": 157,
    "nombre": "CREED MELLÉSIME IMPÉRIAL/CREED/1995/UNI",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "157.jpg"
  },
  {
    "id": 158,
    "nombre": "CREED ORIGINAL VETIVER/CREED/2004/MAS",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "158.jpg"
  },
  {
    "id": 159,
    "nombre": "CREED SILVER MOUNTAIN WATER/ CREED/ 1995/UNI",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "159.jpg"
  },
  {
    "id": 160,
    "nombre": "CREED VIKING/CREED/2017/MAS",
    "casa": "CREED",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "160.jpg"
  },
  {
    "id": 161,
    "nombre": "CURVE FOR MEN/LIZ CLAIBORNE/1996/MAS",
    "casa": "LIZ CLAIBORNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "161.jpg"
  },
  {
    "id": 162,
    "nombre": "D ORSAY/ESIKA/2009/MAS",
    "casa": "ESIKA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "162.jpg"
  },
  {
    "id": 163,
    "nombre": "DAY DREAMS/MONTALE/2017/UNISEX",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "163.jpg"
  },
  {
    "id": 164,
    "nombre": "DAZZLE FEM/PARIS HILTON/2012/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "164.jpg"
  },
  {
    "id": 165,
    "nombre": "DECLARATION/CARTIER/1998/MAS",
    "casa": "CARTIER",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "165.jpg"
  },
  {
    "id": 166,
    "nombre": "DELINA/PARFUMS DE MARLY/2017/FEM",
    "casa": "PARFUMS DE MARLY",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "166.jpg"
  },
  {
    "id": 167,
    "nombre": "DESIRE BLUE/DUNHILL/2002/MAS",
    "casa": "DUNHILL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "167.jpg"
  },
  {
    "id": 168,
    "nombre": "DEVOTION/DOLCE&GABBANA/2023/FEM",
    "casa": "DOLCE & GABBANA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "168.jpg"
  },
  {
    "id": 169,
    "nombre": "DIESEL BAD MEN /DIESEL/2016/MAS",
    "casa": "DIESEL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "169.jpg"
  },
  {
    "id": 170,
    "nombre": "DIESEL FUEL FOR LIFE HOMME/DIESEL/2007/MAS",
    "casa": "DIESEL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "170.jpg"
  },
  {
    "id": 171,
    "nombre": "DIESEL PLUS PLUS MEN\\DIESEL/1997/MAS",
    "casa": "DIESEL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "171.jpg"
  },
  {
    "id": 172,
    "nombre": "DIESEL ZERO PLUS FEM /DIESEL/1999/FEM",
    "casa": "DIESEL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "172.jpg"
  },
  {
    "id": 173,
    "nombre": "DISNEY BLUE / ESKULIN / INF",
    "casa": "DISNEY",
    "categoria": "Niños y niñas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "173.jpg"
  },
  {
    "id": 174,
    "nombre": "DISNEY FROZEN/DISNEY/¿?/INF",
    "casa": "DISNEY",
    "categoria": "Niños y niñas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "174.jpg"
  },
  {
    "id": 175,
    "nombre": "DISNEY PIXAR CARS NIÑOS",
    "casa": "DISNEY",
    "categoria": "Niños y niñas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "175.jpg"
  },
  {
    "id": 176,
    "nombre": "DISNEY PRINCESS NIÑAS",
    "casa": "DISNEY",
    "categoria": "Niños y niñas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "176.jpg"
  },
  {
    "id": 177,
    "nombre": "DKNY BE DELICIOUS FEM/DONNA KARAN/2004/FEM",
    "casa": "DONNA KARAN DKNY",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "177.jpg"
  },
  {
    "id": 178,
    "nombre": "DOLCE & GABBANA MEN/DOLCE & GABBANA/1994/MAS",
    "casa": "DOLCE & GABBANA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "178.jpg"
  },
  {
    "id": 179,
    "nombre": "DOLCE & GABBANA POUR HOMME INTENSO/DOLCE & GABBANA",
    "casa": "DOLCE & GABBANA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "179.jpg"
  },
  {
    "id": 180,
    "nombre": "DRAKKAR NOIR/GUY LAROCHE/1982/MAS",
    "casa": "LAROCHE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "180.jpg"
  },
  {
    "id": 181,
    "nombre": "DUBAI NIGHT/AL HARAMAIN/UNISEX",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "181.jpg"
  },
  {
    "id": 182,
    "nombre": "DUCATI SPORT/DUCATI/2018 MAS",
    "casa": "DUCATI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "182.jpg"
  },
  {
    "id": 183,
    "nombre": "DYLAN BLUE FEM/VERSACE/2017/FEM",
    "casa": "VERSACE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "183.jpg"
  },
  {
    "id": 184,
    "nombre": "EAU DE CARTIER/CARTIER/2001/UNISEX",
    "casa": "CARTIER",
    "categoria": "Unisex",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "184.jpg"
  },
  {
    "id": 185,
    "nombre": "EAU DE LACOSTE SENSUELLE/LACOSTE/2013/FEM",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "185.jpg"
  },
  {
    "id": 186,
    "nombre": "EAU SO SEXY FEM/VICTORIA S SECRET/2014/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "186.jpg"
  },
  {
    "id": 187,
    "nombre": "ECLAIRE - LATTAFA",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "187.jpg"
  },
  {
    "id": 188,
    "nombre": "ELIXIR/SHAKIRA/2012/FEM",
    "casa": "SHAKIRA",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "188.jpg"
  },
  {
    "id": 189,
    "nombre": "EMBLEM/MONT BLANC/2014/MAS",
    "casa": "MONTBLANC",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "189.jpg"
  },
  {
    "id": 190,
    "nombre": "EMEER/LATTAFA PERFUMES/2023/UNI",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "190.jpg"
  },
  {
    "id": 191,
    "nombre": "EMPORIO ARMANI WHITE MEN/GIORGIO ARMANI/2001/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "191.jpg"
  },
  {
    "id": 192,
    "nombre": "EROS ENERGY VERSACE",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "192.jpg"
  },
  {
    "id": 193,
    "nombre": "EROS FEM/VERSACE/2014/FEM",
    "casa": "VERSACE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "193.jpg"
  },
  {
    "id": 194,
    "nombre": "EROS FLAME/VERSACE/2018/MAS",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "194.jpg"
  },
  {
    "id": 195,
    "nombre": "EROS MEN/VERSACE/2012/MAS",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "195.jpg"
  },
  {
    "id": 196,
    "nombre": "ESCAPE MEN/CALVIN KLEIN/1993/MAS",
    "casa": "CALVIN KLEIN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "196.jpg"
  },
  {
    "id": 197,
    "nombre": "ESCAPE/CALVIN KLEIN/1991/FEM",
    "casa": "CALVIN KLEIN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "197.jpg"
  },
  {
    "id": 198,
    "nombre": "ETERNITY MEN/CALVIN KLEIN/1989/MAS",
    "casa": "CALVIN KLEIN",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "198.jpg"
  },
  {
    "id": 199,
    "nombre": "EUPHORIA FEM/CALVIN KLEIN/2005/FEM",
    "casa": "CALVIN KLEIN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "199.jpg"
  },
  {
    "id": 200,
    "nombre": "EUPHORIA MEN/CALVIN KLEIN/2006/MAS",
    "casa": "CALVIN KLEIN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "200.jpg"
  },
  {
    "id": 201,
    "nombre": "EXCLUSIVE AZURE FANTASY ORIENTICA/MAS",
    "casa": "ORIENTICA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "201.jpg"
  },
  {
    "id": 202,
    "nombre": "EXPLORER/MONTBLANC/20197MAS",
    "casa": "MONTBLANC",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "202.jpg"
  },
  {
    "id": 203,
    "nombre": "FACONABLE",
    "casa": "FACONNABLE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "203.jpg"
  },
  {
    "id": 204,
    "nombre": "FAHRENHEIT BY CRISTIAN DIOR",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "204.jpg"
  },
  {
    "id": 205,
    "nombre": "FAKHAR BLACK LATTAFA",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "205.jpg"
  },
  {
    "id": 206,
    "nombre": "FAKHAR EXTRAIT/LATTAFA PERFUMES/2023/MAS",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "206.jpg"
  },
  {
    "id": 207,
    "nombre": "FAME PARFUM/PACO RABANNE/2023/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "207.jpg"
  },
  {
    "id": 208,
    "nombre": "FAME/LADY GAGA/2012/FEM LADY GAGA",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "208.jpg"
  },
  {
    "id": 209,
    "nombre": "FAME/PACO RABANNE/2022/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "209.jpg"
  },
  {
    "id": 210,
    "nombre": "FANTASY FEM/BRITNEY SPEARS/2006/FEM",
    "casa": "BRITNEY SPEARS",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "210.jpg"
  },
  {
    "id": 211,
    "nombre": "FANTASY MIDNIGHT BY BRITNEY SPEARS",
    "casa": "BRITNEY SPEARS",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "211.jpg"
  },
  {
    "id": 212,
    "nombre": "FANTASY THE NICE REMIX/BRITNEY SPEARS/2014/FEM",
    "casa": "BRITNEY SPEARS",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "212.jpg"
  },
  {
    "id": 213,
    "nombre": "FERRARI BLACK MEN/FERRARI/1999/MAS",
    "casa": "FERRARI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "213.jpg"
  },
  {
    "id": 214,
    "nombre": "FIERCE/ABERCROMBIE&FITCH/2002/MAS",
    "casa": "ABERCROMBIE&FITCH",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "214.jpg"
  },
  {
    "id": 215,
    "nombre": "FIESTA CARIOCA FEM/ESCADA/2017/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "215.jpg"
  },
  {
    "id": 216,
    "nombre": "FLORA FEM/GUCCI/2009/FEM",
    "casa": "GUCCI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "216.jpg"
  },
  {
    "id": 217,
    "nombre": "FLOWER BY KENZO FEM/KENZO/2000/FEM",
    "casa": "KENZO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "217.jpg"
  },
  {
    "id": 218,
    "nombre": "FLOWERBOMB/VIKTOR&ROLF/2005/FEM",
    "casa": "VIKTOR & ROLF",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "218.jpg"
  },
  {
    "id": 219,
    "nombre": "FRUITS OF THE MUSK/MONTALE/2008/UNISEX",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "219.jpg"
  },
  {
    "id": 220,
    "nombre": "FUCKING FABULOUS/TOM FORD/2017/UNI",
    "casa": "TOM FORD",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "220.jpg"
  },
  {
    "id": 221,
    "nombre": "FUNNY FEM/MOSCHINO/2007/FEM",
    "casa": "MOSCHINO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "221.jpg"
  },
  {
    "id": 222,
    "nombre": "GABRIELLE/CHANEL/2017/FEM",
    "casa": "CHANEL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "222.jpg"
  },
  {
    "id": 223,
    "nombre": "GAIA BY YANBAL/YANBAL/¿?/FEM",
    "casa": "YANBAL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "223.jpg"
  },
  {
    "id": 224,
    "nombre": "GARDEN LOVE SPELL FEM/VICTORIA SECRET S/2008?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "224.jpg"
  },
  {
    "id": 225,
    "nombre": "GARNET/ROYALTY BY MALUMA/2022/PERFUME",
    "casa": "MALUMA",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "225.jpg"
  },
  {
    "id": 226,
    "nombre": "GAULTIER DIVINE/ JEAN PAUL / FEM",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "226.jpg"
  },
  {
    "id": 227,
    "nombre": "GIVENCHY POUR HOMME/GIVENCHY/2002/MAS",
    "casa": "GIVENCHY",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "227.jpg"
  },
  {
    "id": 228,
    "nombre": "GLAM ANGEL VICTORIA'S SECRET",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "228.jpg"
  },
  {
    "id": 229,
    "nombre": "GOLD ANGEL - VICTORIA S SECRET",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "229.jpg"
  },
  {
    "id": 230,
    "nombre": "GOLD RUSH MAN/PARIS HILTON/2017/MAS",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "230.jpg"
  },
  {
    "id": 231,
    "nombre": "GOLD RUSH/PARIS HILTON/2016/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "231.jpg"
  },
  {
    "id": 232,
    "nombre": "GOOD GIRL BLUSH//CAROLINA HERRERA/2023/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "232.jpg"
  },
  {
    "id": 233,
    "nombre": "GOOD GIRL LEGERE FEM/CAROLINA HERRERA/2018/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "233.jpg"
  },
  {
    "id": 234,
    "nombre": "GOOD GIRL SUPREME FEM/CAROLINA HERRERA/2020/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "234.jpg"
  },
  {
    "id": 235,
    "nombre": "GOOD GIRL/CAROLINA HERRERA/2016/FEM",
    "casa": "CAROLINA HERRERA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "235.jpg"
  },
  {
    "id": 236,
    "nombre": "GUCCI GUILTY/GUCCI/2010/FEM",
    "casa": "GUCCI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "236.jpg"
  },
  {
    "id": 237,
    "nombre": "GUCCI GUILTY/GUCCI/2011/MAS",
    "casa": "GUCCI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "237.jpg"
  },
  {
    "id": 238,
    "nombre": "GUCCI POUR HOMME II MEN/GUCCI/2007/MAS",
    "casa": "GUCCI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "238.jpg"
  },
  {
    "id": 239,
    "nombre": "GUCCI POUR HOMME/GUCCI/2008/MAS",
    "casa": "GUCCI",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "239.jpg"
  },
  {
    "id": 240,
    "nombre": "GUESS FEM/GUESS?/2006/FEM",
    "casa": "GUESS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "240.jpg"
  },
  {
    "id": 241,
    "nombre": "GUESS GOLD/GUESS?/2006/FEM",
    "casa": "GUESS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "241.jpg"
  },
  {
    "id": 242,
    "nombre": "GUESS MAN/GUESS/2006/MAS",
    "casa": "GUESS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "242.jpg"
  },
  {
    "id": 243,
    "nombre": "HALLOWEEN MAN/JESUS DEL POZO/2012/MAS",
    "casa": "JESUS DEL POZO",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "243.jpg"
  },
  {
    "id": 244,
    "nombre": "HALLOWEEN/JESUS DEL POZO/1997/FEM",
    "casa": "JESUS DEL POZO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "244.jpg"
  },
  {
    "id": 245,
    "nombre": "HAPPY FOR MEN/CLINIQUE/1999/MAS",
    "casa": "CLINIQUE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "245.jpg"
  },
  {
    "id": 246,
    "nombre": "HAYA/LATTAFA PERFUMES/2022/FEM",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "246.jpg"
  },
  {
    "id": 247,
    "nombre": "HEIRESS/PARIS HILTON/2006/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "247.jpg"
  },
  {
    "id": 248,
    "nombre": "HER CONFESSION/LATTAFA/2024/FEM",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "248.jpg"
  },
  {
    "id": 249,
    "nombre": "HEROD MEN/PARFUMS DE MARLY/2012/MAS",
    "casa": "PARFUMS DE MARLY",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "249.jpg"
  },
  {
    "id": 250,
    "nombre": "HIS CONFESSION/LATTAFA/MEN",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "250.jpg"
  },
  {
    "id": 251,
    "nombre": "HUGO BY HUGO BOSS MEN/HUGO BOSS/1995/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "251.jpg"
  },
  {
    "id": 252,
    "nombre": "HUGO ELEMENT MEN/HUGO BOSS/2009/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "252.jpg"
  },
  {
    "id": 253,
    "nombre": "HUGO ENERGISE MEN/HUGO BOSS/2005/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "253.jpg"
  },
  {
    "id": 254,
    "nombre": "HUGO ICED MEN/HUGO BOSS/2017/EDT MASCULINA",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "254.jpg"
  },
  {
    "id": 255,
    "nombre": "HUGO JUST DIFFERENT MEN/HUGO BOSS/2011/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "255.jpg"
  },
  {
    "id": 256,
    "nombre": "HUGO MAN EXTREME MEN/HUGO BOSS/2016/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "256.jpg"
  },
  {
    "id": 257,
    "nombre": "HUGO RED MEN/HUGO BOSS/2013/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "257.jpg"
  },
  {
    "id": 258,
    "nombre": "HUGO WOMAN/HUGO BOSS/1997/FEM",
    "casa": "HUGO BOSS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "258.jpg"
  },
  {
    "id": 259,
    "nombre": "HUGO XX FEM/HUGO BOSS/2007/FEM",
    "casa": "HUGO BOSS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "259.jpg"
  },
  {
    "id": 260,
    "nombre": "HUGO XY/HUGO BOSS/2007/MAS",
    "casa": "HUGO BOSS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "260.jpg"
  },
  {
    "id": 261,
    "nombre": "I LOVE LOVE/MOSCHINO/2004/FEM",
    "casa": "MOSCHINO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "261.jpg"
  },
  {
    "id": 262,
    "nombre": "IL BLANC/ ILMIN/ UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "262.jpg"
  },
  {
    "id": 263,
    "nombre": "IL CIEL/ILMIN/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "263.jpg"
  },
  {
    "id": 264,
    "nombre": "IL DOLCE/ILMIN PARFUMS//UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "264.jpg"
  },
  {
    "id": 265,
    "nombre": "IL EGO/ILMIN/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "265.jpg"
  },
  {
    "id": 266,
    "nombre": "IL EROTIQUE/ILMIN /2021/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "266.jpg"
  },
  {
    "id": 267,
    "nombre": "IL FEMME/ILMIN /2018/FEM",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "267.jpg"
  },
  {
    "id": 268,
    "nombre": "IL GOUTE/ILMIN/ UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "268.jpg"
  },
  {
    "id": 269,
    "nombre": "IL KAKUNO/ILMIN/UNI",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "269.jpg"
  },
  {
    "id": 270,
    "nombre": "IL MALE/ILMIN/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "270.jpg"
  },
  {
    "id": 271,
    "nombre": "IL NOIR/ILMIN/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "271.jpg"
  },
  {
    "id": 272,
    "nombre": "IL ORGASME/ILMIN UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "272.jpg"
  },
  {
    "id": 273,
    "nombre": "IL PIETE/ILMIN/ UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "273.jpg"
  },
  {
    "id": 274,
    "nombre": "IL SEXUAL/ILMIN/UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "274.jpg"
  },
  {
    "id": 275,
    "nombre": "IL VELOURS/ILMIN/ UNISEX",
    "casa": "ILMIN",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "275.jpg"
  },
  {
    "id": 276,
    "nombre": "INCANTO CHARMS FEM/SALVATORE FERRAGAMO/2006/FEM",
    "casa": "FERRAGAMO",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "276.jpg"
  },
  {
    "id": 277,
    "nombre": "INSURRECTION MEN/REYANE TRADITION/1999/MAS",
    "casa": "REYANE TRADITION",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "277.jpg"
  },
  {
    "id": 278,
    "nombre": "INTENSE CAFE/MONTALE/2013/UNI",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "278.jpg"
  },
  {
    "id": 279,
    "nombre": "INTERLUDE MEN/AMOUAGE/2012/MAS",
    "casa": "AMOUAGE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "279.jpg"
  },
  {
    "id": 280,
    "nombre": "INVICTUS AQUA MEN/PACO RABANNE/2016/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "280.jpg"
  },
  {
    "id": 281,
    "nombre": "INVICTUS INTENSE/PACO RABANNE/2016/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "281.jpg"
  },
  {
    "id": 282,
    "nombre": "INVICTUS LEGEND MEN/PACO RABANNE/20197MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "282.jpg"
  },
  {
    "id": 283,
    "nombre": "INVICTUS MEN/PACO RABANNE/2013/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "283.jpg"
  },
  {
    "id": 284,
    "nombre": "INVICTUS ONYX COLLECTOR EDITION/PACO RABANNE/2020",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "284.jpg"
  },
  {
    "id": 285,
    "nombre": "INVICTUS PARFUM / MEN / PACCO RABANNE",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "285.jpg"
  },
  {
    "id": 286,
    "nombre": "INVICTUS VICTORY ELIXIR/PACO RABANNE/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "286.jpg"
  },
  {
    "id": 287,
    "nombre": "INVICTUS VICTORY/PACO RABANNE/2021/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "287.jpg"
  },
  {
    "id": 288,
    "nombre": "ISLAND BLISS/ARMAF/FEM",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "288.jpg"
  },
  {
    "id": 289,
    "nombre": "ISSEY MIYAKE FEM/ISSEY MIYAKE/1992/FEM",
    "casa": "ISSEY MIYAKE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-2",
    "foto": "289.jpg"
  },
  {
    "id": 290,
    "nombre": "ISSEY MIYAKE MEN/ISSEY MIYAKE/1994/MAS",
    "casa": "ISSEY MIYAKE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "290.jpg"
  },
  {
    "id": 291,
    "nombre": "ISSEY MIYAKE SPORT/ISSEY MIYAKE/2012/MAS",
    "casa": "ISSEY MIYAKE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "291.jpg"
  },
  {
    "id": 292,
    "nombre": "J ADORE/CHRISTIAN DIOR/1999/FEM",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "292.jpg"
  },
  {
    "id": 293,
    "nombre": "JADE/ROYALTY BY MALUMA/2022/PERFUME",
    "casa": "MALUMA",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "293.jpg"
  },
  {
    "id": 294,
    "nombre": "JAPANESE CHERRY BLOSSOM/BATH & BODY WORKS/2011/FEM",
    "casa": "BATH & BODY WORKS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "294.jpg"
  },
  {
    "id": 295,
    "nombre": "JEAN MARIE FARINA/ROGER & GALLET/1806/MAS",
    "casa": "ROGER & GALLET",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "295.jpg"
  },
  {
    "id": 296,
    "nombre": "JEAN PASCAL BY JEAN PASCAL / MAS",
    "casa": "JEAN PASCAL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "296.jpg"
  },
  {
    "id": 297,
    "nombre": "JEAN PAUL LA BELLE/LE MALE/FEM",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-2",
    "foto": "297.jpg"
  },
  {
    "id": 298,
    "nombre": "JEAN PAUL LEBEAU/LE MALE",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "298.jpg"
  },
  {
    "id": 299,
    "nombre": "JOY BY DIOR/CHRISTIAN DIOR/2018/FEM",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "299.jpg"
  },
  {
    "id": 300,
    "nombre": "JUICED BERRY FEM/VICTORIA S SECRET/?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-2",
    "foto": "300.jpg"
  },
  {
    "id": 301,
    "nombre": "K BY DOLCE & GABBANA MEN/DOLCE & GABBANA/2019/MAS",
    "casa": "DOLCE & GABBANA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "301.jpg"
  },
  {
    "id": 302,
    "nombre": "KHAMRAH LATTAFA / UNISEX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "302.jpg"
  },
  {
    "id": 303,
    "nombre": "KHAMRAH QAHWA/LATTAFA PERFUMES/2023/UNI",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "303.jpg"
  },
  {
    "id": 304,
    "nombre": "KIM KARDASHIAN/KIM KARDASHIAN/2010/FEM",
    "casa": "KIM KARDASHIAN",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "304.jpg"
  },
  {
    "id": 305,
    "nombre": "KING OF SEDUCTION/ANTONIO BANDERAS/MAS",
    "casa": "ANTONIO BANDERAS",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "305.jpg"
  },
  {
    "id": 306,
    "nombre": "KISS FEM/VICTORIA S SECRET/¿?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "306.jpg"
  },
  {
    "id": 307,
    "nombre": "L AVENTUTE AL HARAMAIN/2016",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "307.jpg"
  },
  {
    "id": 308,
    "nombre": "L IMMENSITE/LOUIS VUITTON/2018/MAS LOUIS VUITTON",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "308.jpg"
  },
  {
    "id": 309,
    "nombre": "L IMPERATRICE 3/DOLCE & GABBANA/2009/FEM",
    "casa": "DOLCE & GABBANA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "309.jpg"
  },
  {
    "id": 310,
    "nombre": "LA BELLE PARADISE GARDEN/ JEAN PAUL/ FEM",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "310.jpg"
  },
  {
    "id": 311,
    "nombre": "LA VIE EST BELLE FEM/LANCÔME/2012/FEM",
    "casa": "LANCOME",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "311.jpg"
  },
  {
    "id": 312,
    "nombre": "LACOSTE BLANCA MEN/LACOSTE/2011/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "312.jpg"
  },
  {
    "id": 313,
    "nombre": "LACOSTE BLUE MEN/LACOSTE/2011/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "313.jpg"
  },
  {
    "id": 314,
    "nombre": "LACOSTE ELEGANT FEM/LACOSTE/2015/FEM",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "314.jpg"
  },
  {
    "id": 315,
    "nombre": "LACOSTE ENERGIZED/LACOSTE/2016/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "315.jpg"
  },
  {
    "id": 316,
    "nombre": "LACOSTE ESSENTIAL MEN/LACOSTE/2005/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "316.jpg"
  },
  {
    "id": 317,
    "nombre": "LACOSTE MAGNETIC POUR ELLE/LACOSTE/2016/FE",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "317.jpg"
  },
  {
    "id": 318,
    "nombre": "LACOSTE MAGNETIC POUR HOMME/LACOSTE/2016",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "318.jpg"
  },
  {
    "id": 319,
    "nombre": "LACOSTE NATURAL/LACOSTE/2015/FEM",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "319.jpg"
  },
  {
    "id": 320,
    "nombre": "LACOSTE NOIR MEN/LACOSTE/2013/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "320.jpg"
  },
  {
    "id": 321,
    "nombre": "LACOSTE RED MEN/LACOSTE/2004/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "321.jpg"
  },
  {
    "id": 322,
    "nombre": "LACOSTE ROUGE/LACOSTE/2012/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "322.jpg"
  },
  {
    "id": 323,
    "nombre": "LACOSTE SPARKLING FEM/LACOSTE/2015/FEM",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "323.jpg"
  },
  {
    "id": 324,
    "nombre": "LACOSTE VERT/ LACOSTE/2011/MAS",
    "casa": "LACOSTE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "324.jpg"
  },
  {
    "id": 325,
    "nombre": "LADY MILLION FEM/PACO RABANNE/2010/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "325.jpg"
  },
  {
    "id": 326,
    "nombre": "LADY MILLION LUCKY/PACO RABANNE/2018/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "326.jpg"
  },
  {
    "id": 327,
    "nombre": "LAPIDUS POUR HOMME MEN/TED LAPIDUS/1987/MAS",
    "casa": "TED LAPIDUS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "327.jpg"
  },
  {
    "id": 328,
    "nombre": "LAYTON /PARFUMS DE MARLY/UNIX",
    "casa": "PARFUMS DE MARLY",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "328.jpg"
  },
  {
    "id": 329,
    "nombre": "LE BEAU PARADISE GARDEN/JEAN PAUL/MEN",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "329.jpg"
  },
  {
    "id": 330,
    "nombre": "LE MALE ELIXIR/LE MALE/MAS",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "330.jpg"
  },
  {
    "id": 331,
    "nombre": "LE MALE/JEAN PAUL GAULTIER/1995/MAS",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "331.jpg"
  },
  {
    "id": 332,
    "nombre": "LEGACY MEN/CRISTIANO RONALDO/2015/MAS",
    "casa": "CRISTIANO RONALDO",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "332.jpg"
  },
  {
    "id": 333,
    "nombre": "LEGEND FEM/MONT BLANC/2012/FEM",
    "casa": "MONTBLANC",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "333.jpg"
  },
  {
    "id": 334,
    "nombre": "LEGEND MEN/MONT BLANC/2011/MAS",
    "casa": "MONTBLANC",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "334.jpg"
  },
  {
    "id": 335,
    "nombre": "LEGEND SPIRIT MEN/MONTBLANC/2016/MAS",
    "casa": "MONTBLANC",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "335.jpg"
  },
  {
    "id": 336,
    "nombre": "LEGENDARY MEN/ HARLEY DAVIDSON/1994 MAS",
    "casa": "HARLEY DAVIDSON",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "336.jpg"
  },
  {
    "id": 337,
    "nombre": "LIGHT BLUE FEM/DOLCE & GABBANA/2001/FEM",
    "casa": "DOLCE & GABBANA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "337.jpg"
  },
  {
    "id": 338,
    "nombre": "LIGHT BLUE MEN/DOLCE & GABBANA/2007/MAS",
    "casa": "DOLCE & GABBANA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "338.jpg"
  },
  {
    "id": 339,
    "nombre": "LIVE/JENNIFER LOPEZ/2005/FEM",
    "casa": "JENNIFER LOPEZ",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "339.jpg"
  },
  {
    "id": 340,
    "nombre": "LOEWE 7 ANONIMO/LOEWE/2016/MAS",
    "casa": "LOEWE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "340.jpg"
  },
  {
    "id": 341,
    "nombre": "LOEWE 7/LOEWE/2010/MAS",
    "casa": "LOEWE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "341.jpg"
  },
  {
    "id": 342,
    "nombre": "LOLITA LEMPICKA/LOLITA LEMPICKA/1997/FEM",
    "casa": "LOLITA LEMPICKA",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "342.jpg"
  },
  {
    "id": 343,
    "nombre": "LONDON BY BURBERRY/BURBERRY/2006/FEM",
    "casa": "BURBERRY",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "343.jpg"
  },
  {
    "id": 344,
    "nombre": "LOQUITO POR TI",
    "casa": "BATH & BODY WORKS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "344.jpg"
  },
  {
    "id": 345,
    "nombre": "LOST IN FANTASY/VICTORIA S SECRET/2011/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "345.jpg"
  },
  {
    "id": 346,
    "nombre": "LOVE/SOFIA VERGARA/2015/FEM",
    "casa": "SOFIA VERGARA",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "346.jpg"
  },
  {
    "id": 347,
    "nombre": "LOVERDOSE/DIESEL/2011/FEM",
    "casa": "DIESEL",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "347.jpg"
  },
  {
    "id": 348,
    "nombre": "MANGO & HIBISCUS/VICTORIAS SECRET/2011/BRUMA PERFU",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "348.jpg"
  },
  {
    "id": 349,
    "nombre": "MAYAR - LATTAFA",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "349.jpg"
  },
  {
    "id": 350,
    "nombre": "MEGAMARE/ORTO PARISI/2019/UNISEX",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "350.jpg"
  },
  {
    "id": 351,
    "nombre": "MEOW FEM/KATY PERRY/2011/FEM",
    "casa": "KATY PERRY",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "351.jpg"
  },
  {
    "id": 352,
    "nombre": "MERCEDES BENZ CLUB/MERCEDES-BENZ/2013/MAS",
    "casa": "MERCEDES-BENZ",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "352.jpg"
  },
  {
    "id": 353,
    "nombre": "MISS DIOR CHERIE/CHRISTIAN DIOR/2005/FEM",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "353.jpg"
  },
  {
    "id": 354,
    "nombre": "MOCHINO FOREVER MEN/MOCHINO/MAS",
    "casa": "MOSCHINO",
    "categoria": "Caballeros",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "354.jpg"
  },
  {
    "id": 355,
    "nombre": "MOD BLUSH/ARIANA GRANDE/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "355.jpg"
  },
  {
    "id": 356,
    "nombre": "MOD VANILLA/ARIANA GRANDE/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "356.jpg"
  },
  {
    "id": 357,
    "nombre": "MOON SPARKLE/ESCADA/2008/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "357.jpg"
  },
  {
    "id": 358,
    "nombre": "MUSAMAN WHITE INTENSE/LATTAFA/UNX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "358.jpg"
  },
  {
    "id": 359,
    "nombre": "MUST DE CARTIER FEM/CARTIER/1981/FEM",
    "casa": "CARTIER",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "359.jpg"
  },
  {
    "id": 360,
    "nombre": "NAUTICA VOYAGE MEN/NAUTICA/MEN",
    "casa": "NAUTICA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "360.jpg"
  },
  {
    "id": 361,
    "nombre": "NENUCO (RECKITT & COLMAN)",
    "casa": "RECKITT",
    "categoria": "Niños y niñas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "361.jpg"
  },
  {
    "id": 362,
    "nombre": "NITRO RED/DUMONT/2020/MAS",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "362.jpg"
  },
  {
    "id": 363,
    "nombre": "NO LIMITS MEN /PHILIPP PLEIN PARFUMS/2020/MAS",
    "casa": "PHILIPP PLEIN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "363.jpg"
  },
  {
    "id": 364,
    "nombre": "NOBLE BLUSH/LATTAFA/FEM",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "364.jpg"
  },
  {
    "id": 365,
    "nombre": "NOIR EXTREME/TOM FORD/2015/MAS",
    "casa": "TOM FORD",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "365.jpg"
  },
  {
    "id": 366,
    "nombre": "NUIT D ISSEY/ISSEY MIYAKE/2014/MAS",
    "casa": "ISSEY MIYAKE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "366.jpg"
  },
  {
    "id": 367,
    "nombre": "ODYSEY SPECTRA/ ARMAF/ UNX ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "367.jpg"
  },
  {
    "id": 368,
    "nombre": "ODYSSEY AOUD ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "368.jpg"
  },
  {
    "id": 369,
    "nombre": "ODYSSEY CANDEE/ARMAF/2024/FEM ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "369.jpg"
  },
  {
    "id": 370,
    "nombre": "ODYSSEY DUBAI CHOCOLAT ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "370.jpg"
  },
  {
    "id": 371,
    "nombre": "ODYSSEY HOMME ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "371.jpg"
  },
  {
    "id": 372,
    "nombre": "ODYSSEY HOMME WHITE EDITION ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "372.jpg"
  },
  {
    "id": 373,
    "nombre": "ODYSSEY LIMONI FRESH ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "373.jpg"
  },
  {
    "id": 374,
    "nombre": "ODYSSEY MANDARIN SKY ELIXIR ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "374.jpg"
  },
  {
    "id": 375,
    "nombre": "ODYSSEY MANDARIN SKY/MAS ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "375.jpg"
  },
  {
    "id": 376,
    "nombre": "ODYSSEY MEGA MAN ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "376.jpg"
  },
  {
    "id": 377,
    "nombre": "ODYSSEY TYRANT SPECIAL EDITION ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "377.jpg"
  },
  {
    "id": 378,
    "nombre": "ODYSSEY WILD ONE GOLD EDITION ARMAF ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "378.jpg"
  },
  {
    "id": 379,
    "nombre": "OHM BY YANBAL FOR MEN/YANBAL/MAS",
    "casa": "YANBAL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "379.jpg"
  },
  {
    "id": 380,
    "nombre": "OLYMPEA AQUA/PACO RABANNE/2016/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "380.jpg"
  },
  {
    "id": 381,
    "nombre": "OLYMPEA FEM/PACO RABANNE/2015/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "381.jpg"
  },
  {
    "id": 382,
    "nombre": "OMBRE LEATHER 16/TOM FORD/2016/UNISEX",
    "casa": "TOM FORD",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "382.jpg"
  },
  {
    "id": 383,
    "nombre": "OMBRE NOMADE/LOUIS VUITTON/UNIX LOUIS VUITTON",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "383.jpg"
  },
  {
    "id": 384,
    "nombre": "OMNIA AMETHYSTE FEM/BVLGARI/2007/FEM",
    "casa": "BVLGARI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "384.jpg"
  },
  {
    "id": 385,
    "nombre": "OMNIA CORAL FEM/BVLGARI/2012/FEM",
    "casa": "BVLGARI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "385.jpg"
  },
  {
    "id": 386,
    "nombre": "OMNIA CRISTALLINE FEM/ BVLGARI/2005/FEM",
    "casa": "BVLGARI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "386.jpg"
  },
  {
    "id": 387,
    "nombre": "OMNIA PARAIBA/BVLGARI/2015/FEM",
    "casa": "BVLGARI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "387.jpg"
  },
  {
    "id": 388,
    "nombre": "OMNIA PINK SAPPHIRE/BVLGARI/2018/FEM",
    "casa": "BVLGARI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "388.jpg"
  },
  {
    "id": 389,
    "nombre": "ONE MILLION ELIXIR MEN/PACO RABANNE/2022/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "389.jpg"
  },
  {
    "id": 390,
    "nombre": "ONE MILLION GOLD - PACO RABANNE",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "390.jpg"
  },
  {
    "id": 391,
    "nombre": "ONE MILLION INTENSE MEN/PACO RABANNE/2013/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "391.jpg"
  },
  {
    "id": 392,
    "nombre": "ONE MILLION LUCKY MEN/PACO RABANNE/2018/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "392.jpg"
  },
  {
    "id": 393,
    "nombre": "ONE MILLION MEN/PACO RABANNE/2008/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "393.jpg"
  },
  {
    "id": 394,
    "nombre": "ONE MILLION PRIVE/PACO RABANNE/2016/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "394.jpg"
  },
  {
    "id": 395,
    "nombre": "ONLY THE BRAVE TATTOO/DIESEL/2012/MAS",
    "casa": "DIESEL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "395.jpg"
  },
  {
    "id": 396,
    "nombre": "ONLY THE BRAVE/DIESEL/2009/MAS",
    "casa": "DIESEL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "396.jpg"
  },
  {
    "id": 397,
    "nombre": "ONYX/ROYALTY BY MALUMA/2022/PERFUME",
    "casa": "MALUMA",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "397.jpg"
  },
  {
    "id": 398,
    "nombre": "ORANGE OUD MONTALE UNISEX",
    "casa": "MONTALE",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "398.jpg"
  },
  {
    "id": 399,
    "nombre": "ORGANZA /GIVENCHY /1996/FEM",
    "casa": "GIVENCHY",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "399.jpg"
  },
  {
    "id": 400,
    "nombre": "OSADIA /YANBAL/MEN",
    "casa": "YANBAL",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "400.jpg"
  },
  {
    "id": 401,
    "nombre": "OSCAR DE LA RENTA MEN/OSCAR DE LA RENTA/1980/MAS",
    "casa": "OSCAR DE LA RENTA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "401.jpg"
  },
  {
    "id": 402,
    "nombre": "OSCAR FEM/OSCAR DE LA RENTA/1977/FEM",
    "casa": "OSCAR DE LA RENTA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "402.jpg"
  },
  {
    "id": 403,
    "nombre": "OSHAHEEN GOLD/LATTAFA/UNISEX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "403.jpg"
  },
  {
    "id": 404,
    "nombre": "OUD FOR GLORY /LATTAFA/UNIX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "404.jpg"
  },
  {
    "id": 405,
    "nombre": "OUD FOR GREATNESS LATTAFA/LATTAFA/UNIX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "405.jpg"
  },
  {
    "id": 406,
    "nombre": "OUD SAFFRON/ORIENTICA/2021/UNI",
    "casa": "ORIENTICA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "406.jpg"
  },
  {
    "id": 407,
    "nombre": "OUD TOBACCO/MONTALE/2020/UNI",
    "casa": "MONTALE",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "407.jpg"
  },
  {
    "id": 408,
    "nombre": "OUD VIOLET/MANCERA/UNISEX",
    "casa": "MANCERA",
    "categoria": "Árabe",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "408.jpg"
  },
  {
    "id": 409,
    "nombre": "OUR MOMENT (ONE DIRECTION)2013/FEM",
    "casa": "ONE DIRECTION",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "409.jpg"
  },
  {
    "id": 410,
    "nombre": "PACO/PACO RABANNE (PUIG)/1996/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "410.jpg"
  },
  {
    "id": 411,
    "nombre": "PALOMA PICASSO FEM/PALOMA PICASSO/1984/FEM",
    "casa": "PALOMA PICASSO",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "411.jpg"
  },
  {
    "id": 412,
    "nombre": "PARIS HILTON FEM/PARIS HILTON/2005/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "412.jpg"
  },
  {
    "id": 413,
    "nombre": "PARIS HILTON MEN/PARIS HILTON/2005/MAS",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "413.jpg"
  },
  {
    "id": 414,
    "nombre": "PASSION STRUCK/VICTORIA´S SECRET/2010/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "414.jpg"
  },
  {
    "id": 415,
    "nombre": "PASSPORT IN PARIS/PARIS HILTON/2011/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "415.jpg"
  },
  {
    "id": 416,
    "nombre": "PHANTOM PARFUM/PACO RABANNE/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "416.jpg"
  },
  {
    "id": 417,
    "nombre": "PHANTOM/PACO RABANNE/2021/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "417.jpg"
  },
  {
    "id": 418,
    "nombre": "PI NEO/GIVENCHY/2008/MAS",
    "casa": "GIVENCHY",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "418.jpg"
  },
  {
    "id": 419,
    "nombre": "PINK CHIFFON FEM/BATH&BODY WORKS/2012/FEM.",
    "casa": "BATH & BODY WORKS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "419.jpg"
  },
  {
    "id": 420,
    "nombre": "PINK- COCONUT MILK & PINEAPPLE/VICTORIA S SECRET/2011/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "420.jpg"
  },
  {
    "id": 421,
    "nombre": "PINK HOT CRUSH/VICTORIA'S SECRET/2011/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "421.jpg"
  },
  {
    "id": 422,
    "nombre": "PINK SOFT&DREAMY/VISTORIA'S SECRET/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "422.jpg"
  },
  {
    "id": 423,
    "nombre": "PINK TOTAL FLIRT/VICTORIA'S SECRET/?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "423.jpg"
  },
  {
    "id": 424,
    "nombre": "PINK WILD & BREEZY/VICTORIA'S SECRET/2011/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "424.jpg"
  },
  {
    "id": 425,
    "nombre": "PISA/LATTAFA PRIDE/2024/MAS",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "425.jpg"
  },
  {
    "id": 426,
    "nombre": "POISON GIRL/CHRISTIAN DIOR/2016/FEM",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "426.jpg"
  },
  {
    "id": 427,
    "nombre": "POLO BLUE/ RALPH LAUREN/ 2002/ MAS",
    "casa": "RALPH LAUREN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "427.jpg"
  },
  {
    "id": 428,
    "nombre": "POLO MEN /RALPH LAUREN/1980/MAS",
    "casa": "RALPH LAUREN",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "428.jpg"
  },
  {
    "id": 429,
    "nombre": "POLO RED/RALPH LAUREN/2013/MAS",
    "casa": "RALPH LAUREN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "429.jpg"
  },
  {
    "id": 430,
    "nombre": "POLO SPORT MEN/RALPH LAUREN/1993/MAS",
    "casa": "RALPH LAUREN",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "430.jpg"
  },
  {
    "id": 431,
    "nombre": "PRADA CANDY FEM/PRADA/FEM PRADA",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "431.jpg"
  },
  {
    "id": 432,
    "nombre": "PRADA CANDY NIGHT/PRADA/2019/FEM PRADA",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "432.jpg"
  },
  {
    "id": 433,
    "nombre": "PSYCHEDELIC LOVE/INITIO/2017/UNI INITIO",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "433.jpg"
  },
  {
    "id": 434,
    "nombre": "PURE SEDUCTION FEM/VICTORIA S SECRET/2000/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "434.jpg"
  },
  {
    "id": 435,
    "nombre": "PURE XS MEN/PACO RABANNE/2017/MAS",
    "casa": "PACO RABANNE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "435.jpg"
  },
  {
    "id": 436,
    "nombre": "PURR KATY PERRY/ FEM",
    "casa": "KATY PERRY",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "436.jpg"
  },
  {
    "id": 437,
    "nombre": "RALPH FEM/RALPH LAUREN/2001/FEM",
    "casa": "RALPH LAUREN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "437.jpg"
  },
  {
    "id": 438,
    "nombre": "RALPH LOVE/RALPH LAUREN/2016/FEM",
    "casa": "RALPH LAUREN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "438.jpg"
  },
  {
    "id": 439,
    "nombre": "REHAD/INITIO/UNISEX INITIO",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "SIN STOCK",
    "lote": "lote-3",
    "foto": "439.jpg"
  },
  {
    "id": 440,
    "nombre": "REM ARIANA GRANDE FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "440.jpg"
  },
  {
    "id": 441,
    "nombre": "RICCI RICCI/NINA RICCI/2009/FEM",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "441.jpg"
  },
  {
    "id": 442,
    "nombre": "ROCK IN RIO/ESCADA/2005/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "442.jpg"
  },
  {
    "id": 443,
    "nombre": "ROCK!/SHAKIRA/2014/FEM",
    "casa": "SHAKIRA",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "443.jpg"
  },
  {
    "id": 444,
    "nombre": "ROSES MUSK/MONTALE/..../FEM",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "444.jpg"
  },
  {
    "id": 445,
    "nombre": "RUSH/GUCCI/1999/FEM",
    "casa": "GUCCI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "445.jpg"
  },
  {
    "id": 446,
    "nombre": "S BY SHAKIRA /SHAKIRA/2010/FEM",
    "casa": "SHAKIRA",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "446.jpg"
  },
  {
    "id": 447,
    "nombre": "SANTAL 33/LE LABO/2011/UNISEX LE LABO",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "447.jpg"
  },
  {
    "id": 448,
    "nombre": "SANTOS MEN/CARTIER/1981/MAS",
    "casa": "CARTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "448.jpg"
  },
  {
    "id": 449,
    "nombre": "SAUVAGE ELIXIR/CHRISTIAN DIOR/MAS",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-3",
    "foto": "449.jpg"
  },
  {
    "id": 450,
    "nombre": "SAUVAGE MEN/CHRISTIAN DIOR/2015/MAS",
    "casa": "CHRISTIAN DIOR",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-3",
    "foto": "450.jpg"
  },
  {
    "id": 451,
    "nombre": "SCANDAL FEM/JEAN PAUL GAULTIER/2017/FEM",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "451.jpg"
  },
  {
    "id": 452,
    "nombre": "SCANDAL MEN /JEAN PAUL GAULTIER/2021/MAS",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "452.jpg"
  },
  {
    "id": 453,
    "nombre": "SCANDAL POUR HOMME INTENSE",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "453.jpg"
  },
  {
    "id": 454,
    "nombre": "SELENA GOMEZ FEM/SELENA GOMEZ/2012/FEM SELENA GOMEZ",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "454.jpg"
  },
  {
    "id": 455,
    "nombre": "SEXY ANGEL (F) SPLASH - VICTORIA S SECRET",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "455.jpg"
  },
  {
    "id": 456,
    "nombre": "SHEER LOVE VICTORIA'S SECRET FOR WOMEN/VICTORIA'S",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "456.jpg"
  },
  {
    "id": 457,
    "nombre": "SI ARMANI /GIORGIO ARMANI/2013/FEM",
    "casa": "ARMANI",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "457.jpg"
  },
  {
    "id": 458,
    "nombre": "SIGNATURE MEN/BECKHAM/2008/MAS DAVID BECKHAM",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "458.jpg"
  },
  {
    "id": 459,
    "nombre": "SIREN/PARIS HILTON/2009/FEM",
    "casa": "PARIS HILTON",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "459.jpg"
  },
  {
    "id": 460,
    "nombre": "SIRENITA / MASTER KIDS / ¿? / INF",
    "casa": "MASTER KIDS",
    "categoria": "Niños y niñas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "460.jpg"
  },
  {
    "id": 461,
    "nombre": "SOFIA FEM/SOFIA VERGARA/2014/FEM",
    "casa": "SOFIA VERGARA",
    "categoria": "Autor",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "461.jpg"
  },
  {
    "id": 462,
    "nombre": "SOLO FOR MEN/YANBAL/¿?/MAS",
    "casa": "YANBAL",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "462.jpg"
  },
  {
    "id": 463,
    "nombre": "SOLO/LOEWE/2004/MAS",
    "casa": "LOEWE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "463.jpg"
  },
  {
    "id": 464,
    "nombre": "SORBETTO ROSSO/ESCADA/2018/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "464.jpg"
  },
  {
    "id": 465,
    "nombre": "SPICEBOMB/VIKTOR&ROLF/2012/MAS",
    "casa": "VIKTOR & ROLF",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "465.jpg"
  },
  {
    "id": 466,
    "nombre": "STARRY NIGHT/MONTALE/2015/UNI",
    "casa": "MONTALE",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "466.jpg"
  },
  {
    "id": 467,
    "nombre": "STARWALKER MEN/MONT BLANC/2005/MAS",
    "casa": "MONTBLANC",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "467.jpg"
  },
  {
    "id": 468,
    "nombre": "STRONGER WITH YOU/EMPORIO ARMANI/2017/MAS",
    "casa": "ARMANI",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "468.jpg"
  },
  {
    "id": 469,
    "nombre": "SWEET LIKE CANDY/ARIANA GRANDE/2016/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "469.jpg"
  },
  {
    "id": 470,
    "nombre": "SWISS ARMY FEM/SWISS ARMY/2002/FEM",
    "casa": "VICTORINOX",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "470.jpg"
  },
  {
    "id": 471,
    "nombre": "SWISS ARMY MEN/SWISS ARMY/1998/MAS",
    "casa": "VICTORINOX",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "471.jpg"
  },
  {
    "id": 472,
    "nombre": "TAJ SUNSET FEM/ESCADA/2011/FEM",
    "casa": "ESCADA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "472.jpg"
  },
  {
    "id": 473,
    "nombre": "TEMPTATION VICTORIA S SECRET",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "473.jpg"
  },
  {
    "id": 474,
    "nombre": "THANK U, NEXT/ARIANA GRANDE/2019/FEM ARIANA GRANDE",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "474.jpg"
  },
  {
    "id": 475,
    "nombre": "THE BIG PONY COLLECTION/RALPH LAUREN/20",
    "casa": "RALPH LAUREN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "475.jpg"
  },
  {
    "id": 476,
    "nombre": "THE MOST WANTED/ AZZARO /MAS",
    "casa": "AZZARO",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "476.jpg"
  },
  {
    "id": 477,
    "nombre": "THE ONE FOR MEN/DOLCE & GABBANA/2008/MAS",
    "casa": "DOLCE & GABBANA",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "477.jpg"
  },
  {
    "id": 478,
    "nombre": "THE ONE/DOLCE & GABBANA/2006/FEM",
    "casa": "DOLCE & GABBANA",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "478.jpg"
  },
  {
    "id": 479,
    "nombre": "THE SCENT FOR HER FEM/HUGO BOSS/2016/FEM",
    "casa": "HUGO BOSS",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "479.jpg"
  },
  {
    "id": 480,
    "nombre": "THE SCENT OF PEACE FOR HIM/BOND Nº9 NYC/2013/MAS",
    "casa": "BOND",
    "categoria": "Nicho",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "480.jpg"
  },
  {
    "id": 481,
    "nombre": "THE SECRET/ANTONIO BANDERAS/2010/MAS",
    "casa": "ANTONIO BANDERAS",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "481.jpg"
  },
  {
    "id": 482,
    "nombre": "THE TRAGEDY OF LORD GEORGE/PEN MENHALIGON S/2016/MAS",
    "casa": "PENHALIGON S",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "482.jpg"
  },
  {
    "id": 483,
    "nombre": "TOMMY GIRL FEM/TOMMY HILFIGER/1996/FEM",
    "casa": "TOMMY HILFIGER",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "483.jpg"
  },
  {
    "id": 484,
    "nombre": "TOMMY MEN/HILFIGER/1995/MAS",
    "casa": "TOMMY HILFIGER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "484.jpg"
  },
  {
    "id": 485,
    "nombre": "TOUCH FEM/FRED HAYMAN/1993/FEM",
    "casa": "FRED HAYMAN",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "485.jpg"
  },
  {
    "id": 486,
    "nombre": "TOUCH OF PINK FEM/LACOSTE/2004/FEM",
    "casa": "LACOSTE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "486.jpg"
  },
  {
    "id": 487,
    "nombre": "TOY 2 BUBBLE GUM FEM/MOSCHINO/2021/FEM",
    "casa": "MOSCHINO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "487.jpg"
  },
  {
    "id": 488,
    "nombre": "TOY 2 FEM/MOSCHINO/2018/FEM",
    "casa": "MOSCHINO",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "488.jpg"
  },
  {
    "id": 489,
    "nombre": "TOY 2 PEARL/MOSCHINO/2023/UNI",
    "casa": "MOSCHINO",
    "categoria": "Unisex",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "489.jpg"
  },
  {
    "id": 490,
    "nombre": "TOY BOY MEN /MOSCHINO/2019/MAS",
    "casa": "MOSCHINO",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "490.jpg"
  },
  {
    "id": 491,
    "nombre": "TRIBU/UNITED COLORS OF BENETTON/1993/FEM",
    "casa": "BENETTON",
    "categoria": "Unisex",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "491.jpg"
  },
  {
    "id": 492,
    "nombre": "ULTRA MALE/JEAN PAUL GAULTIER/2015/MAS",
    "casa": "JEAN PAUL GAULTIER",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "492.jpg"
  },
  {
    "id": 493,
    "nombre": "ULTRA VIOLET/AL HARAMAIN/FEM",
    "casa": "AL HARAMAIN",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "493.jpg"
  },
  {
    "id": 494,
    "nombre": "ULTRAVIOLETA/PACO RABANNE/1999/FEM",
    "casa": "PACO RABANNE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "494.jpg"
  },
  {
    "id": 495,
    "nombre": "URBAN HOME /DAVID BECKAM/MAS",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "495.jpg"
  },
  {
    "id": 496,
    "nombre": "VAINILLA LACE/VICTORIA SECRET S/2008?/FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "496.jpg"
  },
  {
    "id": 497,
    "nombre": "VALENTINO DONNA BORN IN ROMA INTENSE/VALENTINO/202 VALENTINO DONNA",
    "casa": "OTROS",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "497.jpg"
  },
  {
    "id": 498,
    "nombre": "VALENTINO UOMO BORN IN ROMA/VALENTINO/2019/MAS VALENTINO DONNA",
    "casa": "OTROS",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "498.jpg"
  },
  {
    "id": 499,
    "nombre": "VELVET GOLD/ORIENTICA/2022/FEM",
    "casa": "ORIENTICA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "499.jpg"
  },
  {
    "id": 500,
    "nombre": "VELVET PETALS HEAT - SPLASH - VICTORIA S SECRET",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "500.jpg"
  },
  {
    "id": 501,
    "nombre": "VERSACE EAU FRAICHE MEN/VERSACE/2006/MAS",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "501.jpg"
  },
  {
    "id": 502,
    "nombre": "VERSACE POUR HOMME DYLAN BLUE/VERSACE/2016/MAS",
    "casa": "VERSACE",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "502.jpg"
  },
  {
    "id": 503,
    "nombre": "VERY GOOD GIRL /CAROLINA HERRERA FEM",
    "casa": "CARGUE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "503.jpg"
  },
  {
    "id": 504,
    "nombre": "VICTORIA'S SECRET \"NIGHT ANGEL\" - VICTORIA'S SECR FEM",
    "casa": "VICTORIA S SECRET",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "504.jpg"
  },
  {
    "id": 505,
    "nombre": "VIKING DUBAI - BHARARA",
    "casa": "BHARARA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "505.jpg"
  },
  {
    "id": 506,
    "nombre": "VIVA LA JUICY FEM/JUICY COUTURE/2008/FEM",
    "casa": "JUICY COUTURE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "506.jpg"
  },
  {
    "id": 507,
    "nombre": "VIVA LA JUICY SUCRE/JUICY COUTURE/2016/FEM",
    "casa": "JUICY COUTURE",
    "categoria": "Damas",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "507.jpg"
  },
  {
    "id": 508,
    "nombre": "WHITE COTTON HD",
    "casa": "OTROS",
    "categoria": "Unisex",
    "stockPdf": "SIN STOCK",
    "lote": "lote-4",
    "foto": "508.jpg"
  },
  {
    "id": 509,
    "nombre": "WINNER SPORT/ESIKA /MAS",
    "casa": "ESIKA",
    "categoria": "Caballeros",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "509.jpg"
  },
  {
    "id": 510,
    "nombre": "XJ 1861 NAXOS/XERJOFF/2015/UNI",
    "casa": "XERJOFF",
    "categoria": "Nicho",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "510.jpg"
  },
  {
    "id": 511,
    "nombre": "Y/YVES SAINT LAURENT/2017/MAS",
    "casa": "SAINT LAURENT",
    "categoria": "Caballeros",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "511.jpg"
  },
  {
    "id": 512,
    "nombre": "YARA CANDY /LATTAFA /FEM",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "512.jpg"
  },
  {
    "id": 513,
    "nombre": "YARA FEM/LATTAFA/FEM",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "513.jpg"
  },
  {
    "id": 514,
    "nombre": "YARA MOI LATTAFA",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "514.jpg"
  },
  {
    "id": 515,
    "nombre": "YARA TOUCH/LATTAFA/UNIX",
    "casa": "LATTAFA",
    "categoria": "Árabe",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "515.jpg"
  },
  {
    "id": 516,
    "nombre": "YELLOW DIAMOND/VERSACE/2011/FEM",
    "casa": "VERSACE",
    "categoria": "Damas",
    "stockPdf": "DISPONIBLE",
    "lote": "lote-4",
    "foto": "516.jpg"
  },
  {
    "id": 517,
    "nombre": "YUM YUM/ARMAF/FEM ARMAF",
    "casa": "OTROS",
    "categoria": "Árabe",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "517.jpg"
  },
  {
    "id": 518,
    "nombre": "ZLATAN POUR HOMME/ZLATAN IBRAHIMOVIC PARFUMS/2015",
    "casa": "ZLATAN IBRAHIMOVIC",
    "categoria": "Autor",
    "stockPdf": "BAJO STOCK",
    "lote": "lote-4",
    "foto": "518.jpg"
  }
];
