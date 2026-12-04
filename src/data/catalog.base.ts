/**
 * EL CATÁLOGO DE LA PÁGINA, EN EL CÓDIGO. Aquí se editan las barras, sus opciones, precios, preguntas y textos.
 *
 * Es la base: lo que Julissa cambie en su agenda (Mi página web) se guarda aparte, como cambios encima de esto, y la página
 * junta las dos cosas al compilar (src/lib/catalogOverlay.ts). Lo que cambies aquí sale en la página y en su editor, salvo en lo
 * que ella haya cambiado (eso se respeta; en su editor le aparece con la opción de volver a lo del código).
 * Antes de subir un cambio: npm run verify:catalog-overlay (y `npx tsc --noEmit`).
 */
import type { CatalogDoc } from './catalogTypes';

export const CATALOG_BASE: CatalogDoc = {
 "schemaVersion": 1,
 "services": [
  {
   "id": "coffee-bar",
   "name": "Coffee Bar",
   "shortName": "Coffee",
   "description": "Barra de café premium con 32 opciones de bebidas calientes y frías. Perfecta para eventos corporativos, bodas y celebraciones especiales.",
   "category": "bebidas",
   "emoji": "☕",
   "image": "/barras/coffee-bar.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "bebidas",
     "label": "Bebidas",
     "instruction": "Elige 4 bebidas en total entre calientes y frías",
     "type": "choose-n",
     "totalMax": 4,
     "categories": [
      {
       "name": "Calientes",
       "options": [
        "Americano",
        "Capuccino",
        "Latte clásico",
        "Latte caramelo",
        "Latte vainilla",
        "Moka latte",
        "Matcha latte",
        "Chaí latte"
       ]
      },
      {
       "name": "Frías",
       "options": [
        "Chaí latte",
        "Tiramisú latte",
        "Horchata latte",
        "Brown sugar shaken espresso",
        "Coco matcha",
        "Ice lotus latte",
        "Strawberry matcha",
        "Banana bread iced latte",
        "Dalgona latte",
        "Dalgona caramel",
        "Frappe clásico",
        "Frappe caramelo",
        "Moka frappe",
        "Chaí frappe",
        "Taro Frappe",
        "Matcha Frappe",
        "Ice latte",
        "Caramel latte",
        "Vainilla latte",
        "Affogato",
        "Cold brew",
        "Ice moka",
        "Taro latte",
        "Iced matcha latte"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "smoothie-bar",
   "name": "Smoothie Bar",
   "shortName": "Smoothies",
   "description": "Smoothies frescos y naturales con frutas de temporada. Elige tus sabores favoritos y personaliza con toppings.",
   "category": "bebidas",
   "image": "/barras/smoothies.jpg",
   "minPersonas": 30,
   "emoji": "🥤",
   "selectionGroups": [
    {
     "id": "sabores",
     "label": "Sabores de Smoothie",
     "instruction": "Elige 2 sabores para tu evento",
     "type": "choose-n",
     "totalMax": 2,
     "options": [
      "Pepino",
      "Mango",
      "Fresa",
      "Sandía",
      "Piña",
      "Frutos rojos"
     ]
    },
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 4 toppings para acompañar",
     "type": "choose-n",
     "totalMax": 4,
     "categories": [
      {
       "name": "Gomitas",
       "options": [
        "Panditas",
        "Gomitas de tiburón",
        "Gomita de manguito enchilado",
        "Mangusano",
        "Gomita de gusano",
        "Aros de manzana",
        "Aros de durazno",
        "Gomitas de frutas",
        "Gomitas de corazón",
        "Ositos enchilados"
       ]
      },
      {
       "name": "Cacahuates",
       "options": [
        "Cacahuates japoneses",
        "Cacahuates enchilados",
        "Cacahuates con queso",
        "Cacahuates estilo hot nuts",
        "Cacahuates con ajo"
       ]
      },
      {
       "name": "Dulces",
       "options": [
        "Pica Fresas",
        "Tamborines",
        "Banderillas dulces",
        "Banderillas picantes",
        "Banderillas azules",
        "Paletas de elote",
        "Paletas mango",
        "Paletas de piña",
        "Skwinkles",
        "Paletas bomba mix",
        "Pelón pelo rico mini",
        "Paletas de corazón"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "frappes-bar",
   "name": "Frappes Bar",
   "shortName": "Frappes",
   "description": "Deliciosos frappes artesanales en 16 sabores únicos. La bebida perfecta para eventos al aire libre.",
   "category": "bebidas",
   "image": "/barras/frappes.jpg",
   "minPersonas": 30,
   "emoji": "🧋",
   "selectionGroups": [
    {
     "id": "frappes",
     "label": "Sabores de Frappe",
     "instruction": "Elige 2 sabores de frappe para tu evento",
     "type": "choose-n",
     "totalMax": 2,
     "options": [
      "Frappe ferrero",
      "Frappe pinguino",
      "Frappe gansito",
      "Frappe de galleta chips",
      "Frappe clásico",
      "Frappe caramelo",
      "Moka frappe",
      "Oreo frappe",
      "Taro frappe",
      "Chaí frappe",
      "Chocoroll frappe",
      "Nutella frappe",
      "Lotus frappes",
      "Frappe abuelita",
      "Frappe chessecake",
      "Frappe fresa"
     ]
    }
   ]
  },
  {
   "id": "drinks-bar",
   "name": "Drinks Bar",
   "shortName": "Cócteles",
   "description": "Barra de cócteles con alcohol. 24 opciones de tragos clásicos y modernos para animar tu celebración.",
   "category": "bebidas",
   "image": "/barras/drinks-bar.jpg",
   "minPersonas": 30,
   "emoji": "🍹",
   "selectionGroups": [
    {
     "id": "cockteles",
     "label": "Cócteles con Alcohol",
     "instruction": "Elige 3 cócteles para tu barra",
     "type": "choose-n",
     "totalMax": 3,
     "options": [
      "Margarita fresa",
      "Margarita clásica",
      "Margarita mango",
      "Margarita azul",
      "Mezcalita jamaica",
      "Mezcalita piña",
      "Mezcalita maracuya",
      "Mezcalita fresa",
      "Mojito clásico",
      "Mojito fresa",
      "Mojito frutos rojos",
      "Gin tonic",
      "Gin frutos rojos",
      "Tequila sunrise",
      "Paloma",
      "Paloma sandía",
      "Daiquiri fresa",
      "Daiquiri mango",
      "Piña colada",
      "Laguna azul",
      "Sex on the beach",
      "Manhattan",
      "Bloody mary",
      "Cosmopolitan"
     ]
    },
    {
     "id": "tipo-servicio",
     "label": "Tipo de Servicio",
     "instruction": "Elige el tipo de servicio para tu barra",
     "type": "choose-1",
     "options": [
      "1 cóctel por persona",
      "Refill ilimitado"
     ]
    }
   ]
  },
  {
   "id": "mocktails-bar",
   "name": "Mocktails Bar",
   "shortName": "Mocktails",
   "description": "Cócteles sin alcohol llenos de sabor y color. Perfectos para eventos familiares y baby showers.",
   "category": "bebidas",
   "emoji": "🍸",
   "image": "/barras/mocktails.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "mocktails",
     "label": "Mocktails (Sin Alcohol)",
     "instruction": "Elige 3 mocktails para tu barra",
     "type": "choose-n",
     "totalMax": 3,
     "options": [
      "Margarita fresa",
      "Margarita clásica",
      "Margarita mango",
      "Piña colada",
      "Shirley temple",
      "Mango Mule",
      "Electric blue",
      "San francisco",
      "Mojito clásico",
      "Mojito frutos rojos",
      "Butterfly pea tea",
      "Gin frutos rojos",
      "Cranberry orange",
      "Paloma",
      "Paraíso tropical",
      "Spritz de kiwi y fresa"
     ]
    },
    {
     "id": "tipo-servicio",
     "label": "Tipo de Servicio",
     "instruction": "Elige el tipo de servicio para tu barra",
     "type": "choose-1",
     "options": [
      "1 cóctel por persona",
      "Refill ilimitado"
     ]
    }
   ]
  },
  {
   "id": "mimosas-bar",
   "name": "Mimosas Bar",
   "shortName": "Mimosas",
   "description": "Elegante barra de mimosas clásicas con champagne. El toque sofisticado que tu evento merece.",
   "category": "bebidas",
   "emoji": "🥂",
   "image": "/barras/mimosas.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "menu",
     "label": "Menú Incluido",
     "instruction": "Barra completa de mimosas",
     "type": "fixed-display",
     "fixedItems": [
      {
       "label": "Sabor",
       "items": [
        "Mimosa Clásica"
       ]
      }
     ]
    },
    {
     "id": "tipo-servicio",
     "label": "Tipo de Servicio",
     "instruction": "Elige el tipo de servicio para tu barra",
     "type": "choose-1",
     "options": [
      "1 cóctel por persona",
      "Refill ilimitado"
     ]
    }
   ]
  },
  {
   "id": "cantaritos-bar",
   "name": "Cantaritos Bar",
   "shortName": "Cantaritos",
   "description": "Refrescantes cantaritos estilo jaliscience. Elige tu tequila favorito para una experiencia auténtica.",
   "category": "bebidas",
   "emoji": "🍊",
   "image": "/barras/cantaritos.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "tequila",
     "label": "Tequila",
     "instruction": "Elige 1 tequila para tu barra",
     "type": "choose-1",
     "options": [
      "Jose Cuervo Cristalino",
      "Jose Cuervo Especial Plata",
      "Jose Cuervo Especial Reposado",
      "Gran Malo",
      "Tequila Azul"
     ]
    },
    {
     "id": "tipo-servicio",
     "label": "Tipo de Servicio",
     "instruction": "Elige el tipo de servicio para tu barra",
     "type": "choose-1",
     "options": [
      "1 cóctel por persona",
      "Refill ilimitado"
     ]
    },
    {
     "id": "cantarito-recuerdo",
     "label": "Cantaritos rentados o de regalo",
     "instruction": "Elige si los cantaritos de barro son rentados o de regalo para los invitados",
     "type": "choose-1",
     "options": [
      "Cantaritos rentados",
      "Cantaritos de regalo para los invitados"
     ]
    }
   ]
  },
  {
   "id": "tapiocas-bar",
   "name": "Tapiocas y Bubble Tea",
   "shortName": "Bubble Tea",
   "description": "Barra de tapiocas y bubble tea artesanal. Elige sabores, tipo de tapioca y perlas explosivas.",
   "category": "bebidas",
   "image": "/barras/tapiocas.jpg",
   "minPersonas": 30,
   "emoji": "🧋",
   "selectionGroups": [
    {
     "id": "tipo-tapioca",
     "label": "Tipo de Tapioca",
     "instruction": "Elige el tipo de tapioca para tu barra",
     "type": "choose-1",
     "options": [
      "Clásica",
      "Brown sugar"
     ]
    },
    {
     "id": "sabores",
     "label": "Sabores de Bebida",
     "instruction": "Elige 2 sabores para tu evento",
     "type": "choose-n",
     "totalMax": 2,
     "options": [
      "Taro",
      "Matcha",
      "Té negro",
      "Maracuyá",
      "Té verde",
      "Chai",
      "Soda Candy",
      "Lichi",
      "Dragón fruit",
      "Mango tropical",
      "Soda italiana manzana verde",
      "Soda italiana cereza",
      "Soda italiana mora azul",
      "Soda italiana fresa",
      "Soda italiana frutos rojos"
     ]
    },
    {
     "id": "perlas",
     "label": "Perlas Explosivas",
     "instruction": "Elige 1 tipo de perla explosiva",
     "type": "choose-1",
     "options": [
      "Mango",
      "Fresa",
      "Mora azul",
      "Manzana verde"
     ]
    }
   ]
  },
  {
   "id": "hot-cakes-bar",
   "name": "Mini Hot Cakes Bar",
   "shortName": "Hot Cakes",
   "description": "Esponjosos mini hot cakes con toppings dulces y glaseados a elegir. Un clásico que encanta a chicos y grandes.",
   "category": "dulce",
   "emoji": "🥞",
   "image": "/barras/hot-cakes.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Crema batida",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña"
     ]
    }
   ]
  },
  {
   "id": "donas-bar",
   "name": "Mini Donas Bar",
   "shortName": "Mini Donas",
   "description": "Mini donas esponjosas con variedad de toppings y glaseados coloridos para endulzar tu evento.",
   "category": "dulce",
   "image": "/barras/donas.jpg",
   "minPersonas": 30,
   "emoji": "🍩",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Crema batida",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña"
     ]
    }
   ]
  },
  {
   "id": "crepas-bar",
   "name": "Crepas Bar",
   "shortName": "Crepas",
   "description": "Deliciosas crepas artesanales con rellenos dulces y salados. Personalizadas con tus toppings favoritos.",
   "category": "dulce",
   "image": "/barras/crepas.jpg",
   "minPersonas": 30,
   "emoji": "🥐",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa",
        "Jamón"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Queso crema",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña",
      "Queso manchego",
      "Crema batida"
     ]
    }
   ]
  },
  {
   "id": "helados-bar",
   "name": "Ice Cream Bar",
   "shortName": "Helados",
   "description": "Barra de helados artesanales con toppings premium. Elige sabores, toppings y glaseados a tu gusto.",
   "category": "dulce",
   "image": "/barras/helados.jpg",
   "minPersonas": 30,
   "emoji": "🍦",
   "selectionGroups": [
    {
     "id": "sabores",
     "label": "Sabores de Helado",
     "instruction": "Elige 3 sabores de helado",
     "type": "choose-n",
     "totalMax": 3,
     "options": [
      "Vainilla",
      "Chocolate",
      "Fresa",
      "Mango",
      "Limón",
      "Pistache",
      "Galleta",
      "Cajeta"
     ]
    },
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Crema batida",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña"
     ]
    }
   ]
  },
  {
   "id": "cake-bar",
   "name": "Cake Bar",
   "shortName": "Cake Bar",
   "description": "Rebanadas de pastel artesanal en sabores exclusivos con toppings y glaseados a elegir.",
   "category": "dulce",
   "emoji": "🎂",
   "image": "/barras/cake-bar.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "sabor-pastel",
     "label": "Sabor de Pastel",
     "instruction": "Elige 1 sabor de pastel",
     "type": "choose-1",
     "options": [
      "3 Leches",
      "Vainilla",
      "Red Velvet",
      "Chocolate",
      "Mokka"
     ]
    },
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Crema batida",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña"
     ]
    }
   ]
  },
  {
   "id": "rolles-bar",
   "name": "Rolles Bar",
   "shortName": "Rolles",
   "description": "Rolles artesanales esponjosos con toppings dulces y glaseados coloridos. Una experiencia única y deliciosa.",
   "category": "dulce",
   "image": "/barras/rolles.jpg",
   "minPersonas": 30,
   "emoji": "🌀",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 6 toppings (máx 2 por categoría)",
     "type": "choose-n",
     "totalMax": 6,
     "categories": [
      {
       "name": "Frutas y Semillas",
       "options": [
        "Fresas",
        "Plátano",
        "Uvas",
        "Moras y zarzamora",
        "Durazno",
        "Arándanos",
        "Coco rallado",
        "Almendras",
        "Nueces",
        "Granola",
        "Ciruela pasa"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Galetas y Cereales",
       "options": [
        "Oreo",
        "Galleta de chispas",
        "Cremax",
        "Emperador",
        "Mamut",
        "Mazapán",
        "Bombones",
        "Chococrispi",
        "Froot loops",
        "Cheerios miel",
        "Cookie crisp",
        "Nesquik"
       ],
       "maxPerCategory": 2
      },
      {
       "name": "Chocolates",
       "options": [
        "Chispas Turin",
        "Chispas de chocolate",
        "Lunetas",
        "m&m",
        "Chocoretas",
        "Krankys",
        "Chispas de chocolate blanco",
        "Kinder delice",
        "Bocadín",
        "Carlos V",
        "Kinder bueno",
        "Kisses"
       ],
       "maxPerCategory": 2
      }
     ]
    },
    {
     "id": "glaseados",
     "label": "Glaseados",
     "instruction": "Elige 4 glaseados",
     "type": "choose-n",
     "totalMax": 4,
     "options": [
      "Chocolate liquido",
      "Lechera",
      "Miel de maple",
      "Miel natural",
      "Nutella",
      "Cajeta",
      "Crema batida",
      "Mermelada de fresa",
      "Mermelada de frutos rojos",
      "Mermelada de piña"
     ]
    }
   ]
  },
  {
   "id": "dessert-bar",
   "name": "Dessert Bar",
   "shortName": "Postres",
   "description": "Barra de postres premium con más de 25 opciones artesanales. Desde cheesecakes hasta galletas personalizadas.",
   "category": "dulce",
   "image": "/barras/dessert-bar.jpg",
   "minPersonas": 30,
   "emoji": "🍮",
   "selectionGroups": [
    {
     "id": "menu",
     "label": "Postres",
     "instruction": "Elige los postres que desees — tu cotización se calcula según los tipos seleccionados",
     "type": "choose-n",
     "categories": [
      {
       "name": "Postres Clásicos",
       "options": [
        "Carlota (limón o durazno)",
        "Pay de limón",
        "Tartaletas frutales",
        "Mini pan de queso de bola",
        "Mojaditos",
        "Beso de nuez",
        "Alfajores",
        "Mini Queso napolitano",
        "Mini flan",
        "Tortuga",
        "Miki pay de queso"
       ]
      },
      {
       "name": "Mini Cheesecakes",
       "options": [
        "Mini cheesecake frutos rojos",
        "Mini cheesecake de lotus",
        "Mini cheesecake oreo",
        "Mini cheesecake de tortuga",
        "Mini cheesecake Ferrero",
        "Mini cheesecake maracuyá"
       ]
      },
      {
       "name": "Dulces y Galletas",
       "options": [
        "Brownie",
        "Cupcakes",
        "Galletas personalizadas",
        "Polvorones",
        "Galletas de avellana y nuez",
        "Mini muffins",
        "Empanaditas (queso y jamón / queso / carne)",
        "Canapés rellenos"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "snack-bar",
   "name": "Snack Bar",
   "shortName": "Snacks",
   "description": "La barra más divertida con más de 50 opciones de botanas, gomitas, dulces y frutas. ¡Imposible resistirse!",
   "category": "salado",
   "image": "/barras/snack-bar.jpg",
   "minPersonas": 30,
   "emoji": "🍿",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 12 toppings (máx 3 por categoría)",
     "type": "choose-n",
     "totalMax": 12,
     "categories": [
      {
       "name": "Sabritas",
       "options": [
        "Sabritas original",
        "Sabritas limón",
        "Rancheritos",
        "Toreadas",
        "Takis fuego",
        "Fritos",
        "Doritos nacho",
        "Doritos chile",
        "Cheetos",
        "Rufles",
        "Papas habanero",
        "Churrumaiz",
        "Flaming hot",
        "Papas rancho",
        "Papas queso",
        "Timmy"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Gomitas",
       "options": [
        "Panditas",
        "Panditas enchilados",
        "Gusanitos",
        "Gusanitos enchilados",
        "Mango gusano",
        "Manguitos",
        "Mango tajín",
        "Tiburones",
        "Aros de manzana",
        "Aros de durazno",
        "Frutitas",
        "Corazones",
        "Sandías",
        "Piñas enchiladas",
        "Dulci gomas",
        "Pingüinos"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Dulces",
       "options": [
        "Picafresas",
        "Tamborines",
        "Banderillas picantes",
        "Banderillas dulce",
        "Banderillas azules",
        "Paletas de elote",
        "Paletas mix",
        "Paletas de piña",
        "Paletas de corazón",
        "Skwinkles",
        "Pelón pelo rico mini",
        "Bomba mix"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Cacahuates",
       "options": [
        "Japonés",
        "Enchilado",
        "Hot nuts",
        "Con queso",
        "Con limón y sal",
        "Holandes",
        "Garapiñado",
        "Habanero"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Frutas",
       "options": [
        "Jícama",
        "Pepino",
        "Zanahoria",
        "Piña",
        "Manzana",
        "Sandía",
        "Mango"
       ],
       "maxPerCategory": 3
      }
     ]
    }
   ]
  },
  {
   "id": "charcuteria-bar",
   "name": "Charcutería Bar",
   "shortName": "Charcutería",
   "description": "Elegante barra de charcutería con quesos finos, carnes frías, frutos y panes artesanales.",
   "category": "salado",
   "emoji": "🧀",
   "image": "/barras/charcuteria.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Selección de Charcutería",
     "instruction": "Elige 9 elementos (máx 3 por categoría)",
     "type": "choose-n",
     "totalMax": 9,
     "categories": [
      {
       "name": "Pan y Galletas",
       "maxPerCategory": 3,
       "options": [
        "Pan baguette",
        "Pan de campo",
        "Galletas saladas",
        "Tostadas melba",
        "Crostini",
        "Pan integral",
        "Crackers"
       ]
      },
      {
       "name": "Frutos Frescos y Secos",
       "maxPerCategory": 3,
       "options": [
        "Uvas verdes",
        "Uvas moradas",
        "Fresas",
        "Arándanos",
        "Frambuesas",
        "Higos",
        "Dátiles",
        "Nueces",
        "Almendras",
        "Pistaches",
        "Avellanas",
        "Cacahuates naturales",
        "Higos secos",
        "Chabacanos secos",
        "Pasas"
       ]
      },
      {
       "name": "Quesos",
       "maxPerCategory": 3,
       "options": [
        "Brie",
        "Manchego",
        "Gouda",
        "Cheddar",
        "Parmesano",
        "Mozzarella",
        "Provolone",
        "Queso de cabra",
        "Camembert",
        "Gruyere",
        "Edam",
        "Cotija"
       ]
      },
      {
       "name": "Carnes Frías",
       "maxPerCategory": 3,
       "options": [
        "Jamón serrano",
        "Prosciutto",
        "Salami",
        "Pepperoni",
        "Pavo ahumado",
        "Chorizo ibérico",
        "Bresaola"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "esquites-bar",
   "name": "Esquites Bar",
   "shortName": "Esquites",
   "description": "Esquites estilo Crunch & Munch con botanas, cacahuates y verduras para armar tu combinación perfecta.",
   "category": "salado",
   "image": "/barras/esquites.jpg",
   "minPersonas": 30,
   "emoji": "🌽",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 4 toppings para tus esquites",
     "type": "choose-n",
     "totalMax": 4,
     "categories": [
      {
       "name": "Sabritas",
       "options": [
        "Sabritas original",
        "Sabritas limón",
        "Rancheritos",
        "Toreadas",
        "Takis fuego",
        "Fritos",
        "Doritos nacho",
        "Doritos chile",
        "Cheetos",
        "Rufles",
        "Papas habanero",
        "Churrumaiz"
       ]
      },
      {
       "name": "Cacahuates",
       "options": [
        "Japonés",
        "Enchilado",
        "Hot nuts",
        "Con queso",
        "Con limón y sal",
        "Holandes",
        "Garapiñado",
        "Habanero"
       ]
      },
      {
       "name": "Verduras",
       "options": [
        "Jícama",
        "Pepino",
        "Zanahoria"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "tostielotes-bar",
   "name": "Tostielotes Bar",
   "shortName": "Tostielotes",
   "description": "Tostielotes crujientes con las mismas opciones de toppings que los esquites para una experiencia diferente.",
   "category": "salado",
   "emoji": "🌽",
   "image": "/barras/tostielotes.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 4 toppings para tus tostielotes",
     "type": "choose-n",
     "totalMax": 4,
     "categories": [
      {
       "name": "Sabritas",
       "options": [
        "Sabritas original",
        "Sabritas limón",
        "Rancheritos",
        "Toreadas",
        "Takis fuego",
        "Fritos",
        "Doritos nacho",
        "Doritos chile",
        "Cheetos",
        "Rufles",
        "Papas habanero",
        "Churrumaiz"
       ]
      },
      {
       "name": "Cacahuates",
       "options": [
        "Japonés",
        "Enchilado",
        "Hot nuts",
        "Con queso",
        "Con limón y sal",
        "Holandes",
        "Garapiñado",
        "Habanero"
       ]
      },
      {
       "name": "Verduras",
       "options": [
        "Jícama",
        "Pepino",
        "Zanahoria"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "maruchan-bar",
   "name": "Maruchan Bar",
   "shortName": "Maruchan",
   "description": "La popular barra de maruchan con toppings al estilo snack. Un hit garantizado en cualquier reunión.",
   "category": "salado",
   "image": "/barras/maruchan.jpg",
   "minPersonas": 30,
   "emoji": "🍜",
   "selectionGroups": [
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 4 toppings para tu maruchan",
     "type": "choose-n",
     "totalMax": 4,
     "categories": [
      {
       "name": "Sabritas",
       "options": [
        "Sabritas original",
        "Sabritas limón",
        "Rancheritos",
        "Toreadas",
        "Takis fuego",
        "Fritos",
        "Doritos nacho",
        "Doritos chile",
        "Cheetos",
        "Rufles",
        "Papas habanero",
        "Churrumaiz"
       ]
      },
      {
       "name": "Cacahuates",
       "options": [
        "Japonés",
        "Enchilado",
        "Hot nuts",
        "Con queso",
        "Con limón y sal",
        "Holandes",
        "Garapiñado",
        "Habanero"
       ]
      },
      {
       "name": "Verduras",
       "options": [
        "Jícama",
        "Pepino",
        "Zanahoria"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "chilaquiles-bar",
   "name": "Chilaquiles Bar",
   "shortName": "Chilaquiles",
   "description": "Auténticos chilaquiles en salsa roja y verde. Elige tu proteína favorita para el desayuno perfecto.",
   "category": "salado",
   "image": "/barras/chilaquiles.jpg",
   "minPersonas": 30,
   "emoji": "🌶️",
   "selectionGroups": [
    {
     "id": "salsas",
     "label": "Salsas Incluidas",
     "instruction": "Ambas salsas están incluidas en tu barra",
     "type": "fixed-display",
     "fixedItems": [
      {
       "label": "Salsas",
       "items": [
        "Salsa Roja",
        "Salsa Verde"
       ]
      }
     ]
    },
    {
     "id": "proteina",
     "label": "Proteína",
     "instruction": "Elige 1 proteína para tus chilaquiles",
     "type": "choose-1",
     "options": [
      "Pollo",
      "Carne",
      "Huevo"
     ]
    }
   ]
  },
  {
   "id": "ice-bar",
   "name": "Ice Bar",
   "shortName": "Ice Bar",
   "description": "Barra de paletas artesanales heladas con toppings estilo antojito. Fresco, divertido y delicioso.",
   "category": "dulce",
   "emoji": "🍡",
   "image": "/barras/ice-bar.jpg",
   "minPersonas": 30,
   "selectionGroups": [
    {
     "id": "sabor-paleta",
     "label": "Sabor de Paleta",
     "instruction": "Elige los sabores que quieras",
     "type": "choose-n",
     "options": [
      "Variado",
      "Mango",
      "Piña",
      "Fresa",
      "Limón",
      "Uva",
      "Piña chamoy",
      "Chicle",
      "Mango chamoy"
     ]
    },
    {
     "id": "toppings",
     "label": "Toppings",
     "instruction": "Elige 12 toppings (máx 3 por categoría)",
     "type": "choose-n",
     "totalMax": 12,
     "categories": [
      {
       "name": "Cacahuates",
       "options": [
        "Japonés",
        "Enchilado",
        "Hot nuts",
        "Con queso",
        "Con limón y sal",
        "Holandes",
        "Garapiñado",
        "Habanero"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Frutas",
       "options": [
        "Jícama",
        "Pepino",
        "Zanahoria",
        "Piña",
        "Manzana",
        "Sandía",
        "Mango"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Dulces",
       "options": [
        "Picafresas",
        "Tamborines",
        "Banderillas picantes",
        "Banderillas dulce",
        "Banderillas azules",
        "Paletas de elote",
        "Paletas mix",
        "Paletas de piña",
        "Paletas de corazón",
        "Skwinkles",
        "Pelón pelo rico mini",
        "Bomba mix"
       ],
       "maxPerCategory": 3
      },
      {
       "name": "Gomitas",
       "options": [
        "Panditas",
        "Panditas enchilados",
        "Gusanitos",
        "Gusanitos enchilados",
        "Mango gusano",
        "Manguitos",
        "Mango tajín",
        "Tiburones",
        "Aros de manzana",
        "Aros de durazno",
        "Frutitas",
        "Corazones",
        "Sandías",
        "Piñas enchiladas",
        "Dulci gomas",
        "Pingüinos"
       ],
       "maxPerCategory": 3
      }
     ]
    }
   ]
  },
  {
   "id": "brunch-bar",
   "name": "Barra Brunch",
   "shortName": "Brunch",
   "description": "Barra completa de brunch con alimentos, bebidas y postres para un evento matutino de lujo.",
   "category": "brunch",
   "image": "/barras/brunch.jpg",
   "emoji": "🥗",
   "minPersonas": 20,
   "selectionGroups": [
    {
     "id": "alimentos",
     "label": "Alimentos",
     "instruction": "Elige 3 alimentos",
     "type": "choose-n",
     "totalMax": 3,
     "options": [
      "Croissant",
      "Bowls de frutas",
      "Fruta",
      "Tapas",
      "Mini hot cakes",
      "Mini waffles",
      "Mini donas",
      "Mini sándwich",
      "Cups de charcutería",
      "Mini chapatas",
      "Mini hamburguesas",
      "Mini pizzas",
      "Canapés"
     ]
    },
    {
     "id": "bebidas",
     "label": "Bebidas",
     "instruction": "Elige 2 bebidas",
     "type": "choose-n",
     "totalMax": 2,
     "options": [
      "Jugo de naranja",
      "Vitrolero de agua fresca",
      "Botellas de agua",
      "Café americano",
      "Smoothie frutal"
     ]
    },
    {
     "id": "panes-postres",
     "label": "Pan o Postre",
     "instruction": "Elige 1 opción",
     "type": "choose-n",
     "totalMax": 1,
     "options": [
      "Mix de pan dulce",
      "Mix de galletas",
      "Galletas de chispas",
      "Brownies",
      "Muffins",
      "Mini donas dulces",
      "Empanaditas dulces",
      "Empanaditas saladas"
     ]
    }
   ]
  },
  {
   "id": "desayuno-buffet",
   "name": "Barra Desayuno Buffet",
   "shortName": "Desayuno",
   "description": "Buffet de desayuno completo con alimentos, acompañamientos, bebidas y postres según tu paquete.",
   "category": "brunch",
   "image": "/barras/desayuno-buffet.jpg",
   "emoji": "🍳",
   "minPersonas": 20,
   "selectionGroups": [
    {
     "id": "menu",
     "label": "Menú del Buffet",
     "instruction": "Tu paquete ya incluye una cantidad en cada categoría. Puedes elegir más: cada 2 opciones extra suben el precio por persona.",
     "type": "choose-n",
     "categories": [
      {
       "name": "Alimentos",
       "included": 2,
       "options": [
        "Chilaquiles rojos",
        "Chilaquiles verdes",
        "Croissant",
        "Chapatas",
        "Bagels",
        "Tacos dorados",
        "Salbutes",
        "Molletes",
        "Sincronizadas",
        "Huevos con salchicha",
        "Huevos con jamón",
        "Huevos estrellados"
       ]
      },
      {
       "name": "Acompañamientos",
       "included": 3,
       "options": [
        "Hot cakes",
        "Waffles",
        "Frijoles",
        "Fruta",
        "Yogurt",
        "Bowls frutales",
        "Ensalada",
        "Tocino",
        "Cereales (2 opciones)",
        "Tabla de queso y carnes frías",
        "Avena y granola"
       ]
      },
      {
       "name": "Bebidas",
       "included": 2,
       "options": [
        "Café americano",
        "Jugo de naranja",
        "Jugo verde",
        "Jugo de toronja",
        "Jugo de piña",
        "Smoothie de frutos rojos",
        "Smoothie chocolate",
        "Naranjada",
        "Limonada",
        "Fresa limón",
        "Tamarindo",
        "Piña colada",
        "Pepino limón",
        "Jamaica",
        "Horchata",
        "Horchata de coco",
        "Mango",
        "Maracuyá",
        "Piñada",
        "Sandía limón",
        "Mango piña",
        "Agua de piña colada",
        "Agua de frutas",
        "Jamaica con frutos rojos",
        "Sandía"
       ]
      },
      {
       "name": "Pan, Galletas y Postres",
       "included": 1,
       "options": [
        "Mini hot cakes",
        "Mini donas",
        "Mix de pan dulce",
        "Mix de galletas",
        "Galletas de chispas",
        "Mini donas dulces",
        "Muffins",
        "Orejitas",
        "Empanaditas"
       ]
      }
     ]
    }
   ]
  }
 ],
 "pricing": {
  "services": {
   "coffee-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 75
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 70
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 68
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 65
     }
    ],
    "minimumTotal": 2250
   },
   "smoothie-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 58
     }
    ],
    "minimumTotal": 1950
   },
   "frappes-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 58
     }
    ],
    "minimumTotal": 1950
   },
   "drinks-bar": {
    "variants": {
     "cristal": [
      {
       "fromPersonas": 30,
       "pricePerPerson": 115
      },
      {
       "fromPersonas": 50,
       "pricePerPerson": 110
      },
      {
       "fromPersonas": 70,
       "pricePerPerson": 105
      },
      {
       "fromPersonas": 100,
       "pricePerPerson": 100
      }
     ],
     "desechable": [
      {
       "fromPersonas": 30,
       "pricePerPerson": 95
      },
      {
       "fromPersonas": 50,
       "pricePerPerson": 90
      },
      {
       "fromPersonas": 70,
       "pricePerPerson": 85
      },
      {
       "fromPersonas": 100,
       "pricePerPerson": 80
      }
     ]
    },
    "minimumTotal": 2500
   },
   "mocktails-bar": {
    "variants": {
     "cristal": [
      {
       "fromPersonas": 30,
       "pricePerPerson": 80
      },
      {
       "fromPersonas": 50,
       "pricePerPerson": 75
      },
      {
       "fromPersonas": 70,
       "pricePerPerson": 72
      },
      {
       "fromPersonas": 100,
       "pricePerPerson": 70
      }
     ],
     "desechable": [
      {
       "fromPersonas": 30,
       "pricePerPerson": 75
      },
      {
       "fromPersonas": 50,
       "pricePerPerson": 70
      },
      {
       "fromPersonas": 70,
       "pricePerPerson": 68
      },
      {
       "fromPersonas": 100,
       "pricePerPerson": 65
      }
     ]
    },
    "minimumTotal": 2000
   },
   "mimosas-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 100
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 98
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 95
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 90
     }
    ],
    "minimumTotal": 2000
   },
   "cantaritos-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 85
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 82
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 80
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 75
     }
    ],
    "minimumTotal": 2000,
    "takeHomePerPerson": 35
   },
   "tapiocas-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 70
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 66
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 62
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 60
     }
    ],
    "minimumTotal": 1950
   },
   "hot-cakes-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 55
     }
    ],
    "minimumTotal": 1950
   },
   "donas-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 55
     }
    ],
    "minimumTotal": 1950
   },
   "crepas-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 72
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 70
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 60
     }
    ],
    "minimumTotal": 2100
   },
   "helados-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 55
     }
    ],
    "minimumTotal": 1950
   },
   "cake-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 68
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 58
     }
    ],
    "minimumTotal": 2100
   },
   "rolles-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 68
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 58
     }
    ],
    "minimumTotal": 2100
   },
   "dessert-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 55
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 50
     }
    ],
    "minimumTotal": 2000
   },
   "snack-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 52
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 50
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 40
     }
    ],
    "minimumTotal": 1800
   },
   "charcuteria-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 90
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 85
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 80
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 75
     }
    ],
    "minimumTotal": 2800
   },
   "esquites-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 55
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 50
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 48
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 45
     }
    ],
    "minimumTotal": 1800
   },
   "tostielotes-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 55
     }
    ],
    "minimumTotal": 1950
   },
   "maruchan-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 62
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 55
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 50
     }
    ],
    "minimumTotal": 1950
   },
   "chilaquiles-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 115
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 110
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 100
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 95
     }
    ],
    "minimumTotal": 2200
   },
   "ice-bar": {
    "tiers": [
     {
      "fromPersonas": 30,
      "pricePerPerson": 65
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 60
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 58
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 55
     }
    ],
    "minimumTotal": 1950
   },
   "brunch-bar": {
    "tiers": [
     {
      "fromPersonas": 20,
      "pricePerPerson": 115
     },
     {
      "fromPersonas": 30,
      "pricePerPerson": 110
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 100
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 98
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 95
     }
    ],
    "minimumTotal": 2000
   },
   "desayuno-buffet": {
    "tiers": [
     {
      "fromPersonas": 20,
      "pricePerPerson": 150
     },
     {
      "fromPersonas": 30,
      "pricePerPerson": 130
     },
     {
      "fromPersonas": 50,
      "pricePerPerson": 120
     },
     {
      "fromPersonas": 70,
      "pricePerPerson": 110
     },
     {
      "fromPersonas": 100,
      "pricePerPerson": 100
     }
    ],
    "minimumTotal": 2000,
    "extraPickSurcharge": {
     "every": 2,
     "percent": 15
    }
   }
  },
  "discounts": [
   {
    "id": "barras-2",
    "kind": "multi-bar",
    "label": "Descuento por 2 barras",
    "percent": 5,
    "minBars": 2,
    "minPersonasPerBar": 50
   },
   {
    "id": "barras-3",
    "kind": "multi-bar",
    "label": "Descuento por 3 barras",
    "percent": 10,
    "minBars": 3,
    "minPersonasPerBar": 50
   },
   {
    "id": "barras-4",
    "kind": "multi-bar",
    "label": "Descuento por 4 barras o más",
    "percent": 15,
    "minBars": 4,
    "minPersonasPerBar": 50
   }
  ],
  "stacking": "best",
  "rangeSpread": 0.1,
  "roundTo": 50,
  "refillSurchargePercent": 30,
  "refillAffectsMinimum": false,
  "combo": {
   "tierGuests": 30,
   "extraPerPerson": 5
  }
 },
 "faq": [
  {
   "q": "¿Para cuántas personas se contrata una barra?",
   "a": "La mayoría de las barras se contratan desde 30 invitados; las barras de brunch (Barra Brunch y Desayuno Buffet) desde 20. Cada barra puede llevar su propio número de invitados."
  },
  {
   "q": "¿Cuánto dura el servicio?",
   "a": "Con 30 a 69 invitados el servicio dura 2 horas, de 70 a 99 dura 3 horas y con 100 o más dura 4 horas, o hasta que se acabe el producto. Las barras de cócteles con refill ilimitado duran 2 horas y media con menos de 50 invitados, 3 horas de 50 a 69, 3 horas y media de 70 a 89 y 4 horas con 90 o más."
  },
  {
   "q": "¿Qué incluye el precio?",
   "a": "Incluye mobiliario, traslado, staff, desechables y personalización de la barra (decoración y etiquetas). El estimado de la página es aproximado: el precio final lo confirmamos contigo por WhatsApp."
  },
  {
   "q": "¿Cómo se aparta la fecha y cuándo se paga?",
   "a": "Para agendar tu fecha se pide un anticipo del 40 %; el resto se liquida a más tardar un día antes del evento."
  },
  {
   "q": "¿Y si mi grupo es pequeño, de 10 a 15 personas?",
   "a": "Puedes elegir la opción combinada: juntas dos barras (por ejemplo 15 invitados de coffee bar y 15 de mini hot cakes) y basta que sumen 30 invitados en total, con mínimo 10 en cada una. Cada barra cuesta 5 pesos más por persona sobre su precio normal. Es ideal para estudios de pilates, fitness y celebraciones chicas."
  },
  {
   "q": "¿Puedo combinar varias barras?",
   "a": "Sí. Con 2 barras tienes 5 % de descuento, con 3 barras 10 % y con 4 o más 15 %, siempre que cada barra sea para al menos 50 personas."
  },
  {
   "q": "¿En qué zonas dan servicio?",
   "a": "Atendemos todo Tabasco. Fuera del centro de la ciudad y en municipios distintos de Villahermosa y Cárdenas puede aplicar un cargo extra de traslado, que confirmamos contigo."
  },
  {
   "q": "¿Cómo pido mi cotización?",
   "a": "Arma tu cotización en la página: eliges barras, toppings, número de invitados y la fecha, y te mostramos un estimado. Después se abre WhatsApp con el resumen listo para enviarnos."
  }
 ],
 "quoteCopy": {
  "coffee-bar": [
   "-Incluye 4 bebidas de su elección de nuestro menú (calientes o frías) que se le brindarán a sus invitados.",
   "Más de 30 bebidas como: capuccino, americano, ice lattes, matcha, frappe, taro, chaí y más.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "smoothie-bar": [
   "-Incluye 2 sabores de smoothie de su elección, a base de frutas.",
   "-Incluye 4 toppings de su elección (gomitas, cacahuates o dulces).",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "frappes-bar": [
   "-Incluye 2 sabores de frappe de su elección de nuestro menú.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "mocktails-bar": [
   "-Incluye 3 mocktails (bebidas sin alcohol) de su elección de nuestro menú que se le brindarán a sus invitados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "mimosas-bar": [
   "-Barra completa de mimosas, refrescantes y dulces, con 3 sabores: clásica, toronja y fresa.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "cantaritos-bar": [
   "-Incluye 1 tequila de su elección.",
   "-Cantaritos de barro personalizados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "tapiocas-bar": [
   "-Incluye 2 sabores de bebida de su elección.",
   "-Incluye 1 tipo de tapioca y 1 tipo de perla explosiva a elegir.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "hot-cakes-bar": [
   "-Mini hot cakes preparados al momento.",
   "-Incluye 6 toppings de su elección (máximo 2 por categoría) y 4 glaseados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "donas-bar": [
   "-Mini donas preparadas al momento.",
   "-Incluye 6 toppings de su elección (máximo 2 por categoría) y 4 glaseados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "crepas-bar": [
   "-Crepas preparadas al momento, al gusto de cada invitado.",
   "-Incluye 6 toppings de su elección (máximo 2 por categoría) y 4 glaseados o untables.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "helados-bar": [
   "-Incluye 3 sabores de helado de su elección.",
   "-Incluye 6 toppings de su elección (máximo 2 por categoría) y 4 glaseados o jarabes.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "cake-bar": [
   "-Pasteles individuales preparados al gusto de cada invitado.",
   "-Incluye 1 sabor de pastel de su elección, 6 toppings (máximo 2 por categoría) y 4 glaseados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "rolles-bar": [
   "-Rolles calientitos preparados al gusto de cada invitado.",
   "-Incluye 6 toppings de su elección (máximo 2 por categoría) y 4 glaseados.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "dessert-bar": [
   "-Postres gourmet elaborados con ingredientes de alta calidad.",
   "-Los postres se eligen de nuestro menú de más de 25 opciones.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "snack-bar": [
   "-Incluye 12 toppings de su elección (máximo 3 por categoría): sabritas, gomitas, dulces, cacahuates y frutas.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "charcuteria-bar": [
   "-Incluye 9 elementos de su elección (máximo 3 por categoría): panes y galletas, frutos frescos y secos, quesos y carnes frías.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "esquites-bar": [
   "-Esquites preparados al gusto de cada invitado.",
   "-Incluye 4 toppings de su elección (sabritas, cacahuates o verduras).",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "tostielotes-bar": [
   "-Tostielotes preparados al gusto de cada invitado.",
   "-Incluye 4 toppings de su elección (sabritas, cacahuates o verduras).",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "maruchan-bar": [
   "-Maruchan preparadas al gusto de cada invitado.",
   "-Incluye 4 toppings de su elección (sabritas, cacahuates o verduras).",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "chilaquiles-bar": [
   "-Chilaquiles en salsa roja y verde (ambas incluidas).",
   "-Incluye 1 proteína de su elección.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "ice-bar": [
   "-Paletas preparadas: de agua con toppings como dulces y gomitas, y de leche con coberturas, chocolates y fruta.",
   "-Incluye 12 toppings de su elección (máximo 3 por categoría).",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "brunch-bar": [
   "-Incluye 3 alimentos, 2 bebidas y 1 opción de pan o postre de su elección.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "desayuno-buffet": [
   "-Incluye 2 alimentos, 3 acompañamientos, 2 bebidas y 1 pan, galleta o postre de su elección.",
   "-Cada 2 opciones extra que elijan suben 15 % el precio por persona.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas y diseño personalizables."
  ],
  "drinks-bar": [
   "-Incluye 3 bebidas de su elección de nuestro menú que se le brindarán a sus invitados.",
   "Bebidas como: mojitos, mezcalita, ginger tonic, tequila sunrise, piñas coladas, margaritas etc.",
   "",
   "-La barra incluye personalización de decoración como globos, flores o imágenes.",
   "-Etiquetas o imagen personalizable en vaso."
  ]
 },
 "estimateNotes": {
  "includes": "Incluye mobiliario, traslado, staff, desechables y personalización.",
  "travel": "Fuera del centro de la ciudad y en municipios distintos de Villahermosa y Cárdenas puede aplicar un cargo extra de traslado, que confirmamos contigo.",
  "payment": "Para agendar tu fecha se pide un anticipo del 40 %; el resto se liquida a más tardar un día antes del evento."
 }
};
