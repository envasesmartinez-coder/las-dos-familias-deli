/* MENÚ DE LAS DOS FAMILIAS DELI: un solo archivo para todo el sitio.
   Cambia aquí nombre, precio o foto y se actualiza el menú, la portada y el pedido.
   precios: [["opción", dólares]]. Opción "" = precio único. Lista vacía [] = precio por confirmar.
   foto: nombre del archivo en assets/img/platos (sin .webp). fotoPendiente: la foto no es del platillo exacto.
   nuevo: true muestra la etiqueta "Nuevo"; proximamente: true lo muestra sin poder pedirse. */
window.OPCIONES = {"una": ["1 grande", "1 large"], "dos": ["2 medianas", "2 medium"], "sincarne": ["Sin carne", "No meat"], "concarne": ["Con carne", "With meat"], "sinpapas": ["Sin papas", "No fries"], "conpapas": ["Con papas", "With fries"], "chica": ["Chica", "Small"], "grande": ["Grande", "Large"], "roll": ["Roll", "Roll"], "hero": ["Hero", "Hero"]};
window.MENU = [
{"clave": "TA", "es": "Tacos", "en": "Tacos", "notaEs": "Con cilantro, cebolla, rábano y rodajas de lima.", "notaEn": "Served with cilantro, onions, radishes, and lime wedges.", "prefijo": true, "platillos": [
  {"clave": "TA1", "es": "Pollo", "en": "Chicken", "precios": [["", 14]], "foto": "tacos-pollo"},
  {"clave": "TA2", "es": "Al pastor", "en": "Al pastor", "precios": [["", 15]], "foto": "tacos-al-pastor"},
  {"clave": "TA3", "es": "Carnitas", "en": "Carnitas", "precios": [["", 15]], "foto": "tacos-carnitas"},
  {"clave": "TA4", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["", 15]], "foto": "tacos-carne-enchilada"},
  {"clave": "TA5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 15]], "foto": "tacos-cecina"},
  {"clave": "TA6", "es": "Longaniza", "en": "Sausage", "precios": [["", 15]], "foto": "tacos-longaniza"},
  {"clave": "TA7", "es": "Bistec", "en": "Steak", "precios": [["", 15]], "foto": "tacos-bistec"},
  {"clave": "TA8", "es": "Lengua", "en": "Beef tongue", "precios": [["", 15]], "foto": "tacos-lengua"},
  {"clave": "TA9", "es": "Oreja", "en": "Pig's ear", "precios": [["", 15]], "foto": "tacos-oreja"}
]},
{"clave": "TO", "es": "Tortas", "en": "Tortas (Mexican sandwiches)", "notaEs": "", "notaEn": "", "prefijo": true, "platillos": [
  {"clave": "TO1", "es": "Milanesa de pollo", "en": "Breaded chicken cutlet", "precios": [["", 13]], "foto": "tortas-milanesa-de-pollo"},
  {"clave": "TO2", "es": "Milanesa de res", "en": "Breaded beef cutlet", "precios": [["", 14]], "foto": "tortas-milanesa-de-res"},
  {"clave": "TO3", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["", 14]], "foto": "tortas-carne-enchilada"},
  {"clave": "TO4", "es": "Al pastor", "en": "Al pastor", "precios": [["", 14]], "foto": "tortas-al-pastor"},
  {"clave": "TO5", "es": "Cecina", "en": "Thinly sliced cured beef", "precios": [["", 16]], "foto": "tortas-cecina"},
  {"clave": "TO6", "es": "Bistec", "en": "Steak", "precios": [["", 15]], "foto": "tortas-bistec"},
  {"clave": "TO7", "es": "Longaniza", "en": "Sausage", "precios": [["", 14]], "foto": "tortas-longaniza"},
  {"clave": "TO8", "es": "Carnitas", "en": "Slow-cooked pork", "precios": [["", 14]], "foto": "tortas-carnitas"},
  {"clave": "TO9", "es": "Cubana", "en": "Cuban-style sandwich", "precios": [["", 16]], "foto": "tortas-cubana"},
  {"clave": "TO10", "es": "Torta Cariñosa", "en": "Torta Cariñosa", "precios": [["", 18]], "foto": "torta-carinosa"},
  {"clave": "TO11", "es": "Torta La Chingona (pastor o bistec)", "en": "Torta La Chingona (al pastor or steak)", "precios": [["", 15]], "foto": "torta-la-chingona"}
]},
{"clave": "CE", "es": "Cemitas", "en": "Cemitas (Mexican sandwiches)", "notaEs": "", "notaEn": "", "prefijo": true, "platillos": [
  {"clave": "CE1", "es": "Milanesa de pollo", "en": "Breaded chicken cutlet", "precios": [["", 13]], "foto": "cemitas-milanesa-de-pollo"},
  {"clave": "CE2", "es": "Milanesa de res", "en": "Breaded beef cutlet", "precios": [["", 14]], "foto": "cemitas-milanesa-de-pollo"},
  {"clave": "CE3", "es": "Carne enchilada", "en": "Chili-marinated pork", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"},
  {"clave": "CE4", "es": "Al pastor", "en": "Al pastor", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"},
  {"clave": "CE5", "es": "Pata de res", "en": "Beef foot", "precios": [["", 16]], "foto": "cemitas-milanesa-de-pollo"},
  {"clave": "CE6", "es": "Bistec", "en": "Steak", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"},
  {"clave": "CE7", "es": "Longaniza", "en": "Sausage", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"},
  {"clave": "CE8", "es": "Carnitas", "en": "Carnitas", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"},
  {"clave": "CE9", "es": "Lengua", "en": "Beef tongue", "precios": [["", 14]], "foto": "cemitas-carne-enchilada"}
]},
{"clave": "DE", "es": "Desayunos", "en": "Breakfast", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "DE1", "es": "Philly Cheesesteak en hero", "en": "Philly Cheesesteak Hero", "precios": [["", 12]], "foto": "desayunos-philly-cheesesteak-en-hero"},
  {"clave": "DE2", "es": "Roll de huevo y queso", "en": "Egg & Cheese Roll", "precios": [["", 5]], "foto": "desayunos-roll-de-huevo-y-queso"},
  {"clave": "DE3", "es": "Roll de tocino, huevo y queso", "en": "Bacon, Egg & Cheese Roll", "precios": [["", 6]], "foto": "desayunos-roll-de-tocino-huevo-y-queso"},
  {"clave": "DE4", "es": "Wrap de pollo", "en": "Chicken Wrap", "precios": [["", 12]], "foto": "desayunos-wrap-de-pollo"},
  {"clave": "DE5", "es": "Bagel con queso crema", "en": "Cream Cheese Bagel", "precios": [["", 5]], "foto": "desayunos-bagel-con-queso-crema"},
  {"clave": "DE6", "es": "Sándwich frío de jamón en hero", "en": "Cold Ham Sandwich Hero", "precios": [["", 10]], "foto": "desayunos-sandwich-frio-de-jamon-en-hero"},
  {"clave": "DE7", "es": "BLT (tocino, lechuga y tomate)", "en": "BLT Roll / Hero", "precios": [["roll", 6], ["hero", 7.5]], "foto": "desayunos-blt"},
  {"clave": "DE8", "es": "Chorizo con huevo", "en": "Chorizo With Egg Roll / Hero", "precios": [["roll", 10], ["hero", 12]], "foto": "desayunos-chorizo-con-huevo"},
  {"clave": "DE9", "es": "Roll de jamón, huevo y queso", "en": "Ham, Egg & Cheese Roll", "precios": [["", 6]], "foto": "desayunos-roll-de-huevo-y-queso"}
]},
{"clave": "EN", "es": "Enchiladas", "en": "Enchiladas", "notaEs": "Con salsa verde o roja, lechuga, crema, queso cotija y aguacate. Servidas con arroz y frijoles.", "notaEn": "With green or red sauce, lettuce, crema, cotija cheese, and avocado. Served with rice and beans.", "prefijo": true, "platillos": [
  {"clave": "EN1", "es": "Pollo", "en": "Chicken", "precios": [["", 15]], "foto": "enchiladas-pollo"},
  {"clave": "EN2", "es": "Queso", "en": "Cheese", "precios": [["", 14]], "foto": "enchiladas-queso"},
  {"clave": "EN3", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 17]], "foto": "enchiladas-cecina"},
  {"clave": "EN4", "es": "Bistec", "en": "Steak", "precios": [["", 17]], "foto": "enchiladas-bistec"}
]},
{"clave": "CH", "es": "Chilaquiles", "en": "Chilaquiles", "notaEs": "Totopos con salsa verde o roja, crema agria, queso cotija y aguacate. Servidos con arroz y frijoles.", "notaEn": "Tortilla chips with green or red salsa, sour cream, cotija cheese, and avocado. Served with rice and beans.", "prefijo": true, "platillos": [
  {"clave": "CH1", "es": "Pollo", "en": "Chicken chilaquiles", "precios": [["", 15]], "foto": "chilaquiles-pollo"},
  {"clave": "CH2", "es": "Huevo", "en": "Chilaquiles with egg", "precios": [["", 13]], "foto": "chilaquiles-huevo"},
  {"clave": "CH3", "es": "Bistec", "en": "Steak chilaquiles", "precios": [["", 17]], "foto": "chilaquiles-bistec"},
  {"clave": "CH4", "es": "Carne enchilada", "en": "Chilaquiles with spicy marinated pork", "precios": [["", 17]], "foto": "chilaquiles-bistec"}
]},
{"clave": "NA", "es": "Nachos", "en": "Nachos", "notaEs": "Frijoles pintos, queso mozzarella, queso cheddar, crema agria, queso cotija, aguacate, tomate, cebolla, cilantro y jalapeños.", "notaEn": "Pinto beans, mozzarella cheese, cheddar cheese, sour cream, cotija cheese, avocado, tomato, onion, cilantro, and jalapeños.", "prefijo": true, "platillos": [
  {"clave": "NA1", "es": "Pollo", "en": "Chicken", "precios": [["", 15]], "foto": "nachos-pollo"},
  {"clave": "NA2", "es": "Al pastor", "en": "Al pastor", "precios": [["", 16]], "foto": "nachos-al-pastor"},
  {"clave": "NA3", "es": "Carnitas", "en": "Carnitas", "precios": [["", 16]], "foto": "nachos-pollo"},
  {"clave": "NA4", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["", 16]], "foto": "nachos-al-pastor"},
  {"clave": "NA5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 16]], "foto": "nachos-cecina"},
  {"clave": "NA6", "es": "Longaniza", "en": "Sausage", "precios": [["", 16]], "foto": "nachos-al-pastor"},
  {"clave": "NA7", "es": "Bistec", "en": "Steak", "precios": [["", 16]], "foto": "nachos-cecina"},
  {"clave": "NA8", "es": "Lengua", "en": "Beef tongue", "precios": [["", 16]], "foto": "nachos-cecina"},
  {"clave": "NA9", "es": "Camarón", "en": "Shrimp", "precios": [["", 17]], "foto": "nachos-camaron"},
  {"clave": "NA10", "es": "Nachos El Patrón", "en": "Nachos El Patrón", "precios": [["", 21]], "foto": "nachos-el-patron"}
]},
{"clave": "BU", "es": "Burritos", "en": "Burritos", "notaEs": "Frijoles pintos, queso mozzarella y crema agria. Se sirve con lechuga, tomate y aguacate.", "notaEn": "Pinto beans, mozzarella cheese, and sour cream. Served with lettuce, tomato, and avocado.", "prefijo": true, "platillos": [
  {"clave": "BU1", "es": "Pollo", "en": "Chicken", "precios": [["", 15]], "foto": "burritos-pollo"},
  {"clave": "BU2", "es": "Al pastor", "en": "Al pastor", "precios": [["", 16]], "foto": "burritos-al-pastor"},
  {"clave": "BU3", "es": "Carnitas", "en": "Carnitas", "precios": [["", 16]], "foto": "burritos-carnitas"},
  {"clave": "BU4", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["", 16]], "foto": "burritos-al-pastor"},
  {"clave": "BU5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 16]], "foto": "burritos-cecina"},
  {"clave": "BU6", "es": "Longaniza", "en": "Sausage", "precios": [["", 16]], "foto": "burritos-longaniza"},
  {"clave": "BU7", "es": "Bistec", "en": "Steak", "precios": [["", 16]], "foto": "burritos-longaniza"},
  {"clave": "BU8", "es": "Lengua", "en": "Beef tongue", "precios": [["", 16]], "foto": "burritos-carnitas"}
]},
{"clave": "QU", "es": "Quesadillas", "en": "Quesadillas", "notaEs": "Tortillas hechas a mano.", "notaEn": "Handmade tortillas.", "prefijo": true, "etiqueta": ["Tortilla hecha a mano", "Handmade tortilla"], "platillos": [
  {"clave": "QU1", "es": "Pollo", "en": "Chicken", "precios": [["una", 14], ["dos", 17]], "foto": "quesadillas-pollo"},
  {"clave": "QU2", "es": "Al pastor", "en": "Al pastor", "precios": [["una", 15], ["dos", 17]], "foto": "quesadillas-al-pastor"},
  {"clave": "QU3", "es": "Carnitas", "en": "Carnitas", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-carnitas"},
  {"clave": "QU4", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-al-pastor"},
  {"clave": "QU5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-cecina"},
  {"clave": "QU6", "es": "Longaniza", "en": "Sausage", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-longaniza"},
  {"clave": "QU7", "es": "Bistec", "en": "Steak", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-cecina"},
  {"clave": "QU8", "es": "Huitlacoche", "en": "Huitlacoche (corn truffle)", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-huitlacoche"},
  {"clave": "QU9", "es": "Camarón", "en": "Shrimp", "precios": [["una", 16], ["dos", 19]], "foto": "quesadillas-camaron"},
  {"clave": "QU10", "es": "Flor de calabaza", "en": "Squash blossom", "precios": [["una", 15], ["dos", 18]], "foto": "quesadillas-carnitas"}
]},
{"clave": "TP", "es": "Tacos placeros", "en": "Placero-style tacos", "notaEs": "Dos tortillas de maíz rellenas de arroz, carne a elección, cebollas cocidas, jalapeños y un trozo de nopal.", "notaEn": "Two corn tortillas filled with rice, a choice of meat, cooked onions, jalapeños, and a piece of nopal.", "prefijo": true, "platillos": [
  {"clave": "TP1", "es": "Huevo con arroz", "en": "Egg with rice", "precios": [["", 15]], "foto": "tacos-placeros-huevo-con-arroz"},
  {"clave": "TP2", "es": "Papas con carne", "en": "Potatoes with meat", "precios": [["", 18]], "foto": "tacos-placeros-papas-con-carne", "fotoPendiente": true}
]},
{"clave": "HU", "es": "Huaraches", "en": "Huaraches", "notaEs": "Tortilla con frijoles pintos, lechuga, crema agria, queso y la carne de tu elección.", "notaEn": "Tortilla with pinto beans, lettuce, sour cream, cheese, and the meat of your choice.", "prefijo": true, "platillos": [
  {"clave": "HU1", "es": "Pollo", "en": "Chicken", "precios": [["", 14]], "foto": "huaraches-pollo"},
  {"clave": "HU2", "es": "Bistec", "en": "Steak", "precios": [["", 15]], "foto": "huaraches-bistec"},
  {"clave": "HU3", "es": "Carnitas", "en": "Carnitas", "precios": [["", 15]], "foto": "huaraches-pollo"},
  {"clave": "HU4", "es": "Al pastor", "en": "Al pastor", "precios": [["", 15]], "foto": "huaraches-bistec"},
  {"clave": "HU5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 15]], "foto": "huaraches-pollo"},
  {"clave": "HU6", "es": "Lengua", "en": "Beef tongue", "precios": [["", 15]], "foto": "huaraches-bistec"}
]},
{"clave": "PI", "es": "Picaditas", "en": "Picaditas", "notaEs": "3 picaditas con salsa verde o roja, queso y crema agria.", "notaEn": "3 picaditas (small tortillas) served with red or green sauce, cheese, and sour cream.", "prefijo": true, "opcionInicial": 1, "platillos": [
  {"clave": "PI1", "es": "Pollo", "en": "Chicken", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"},
  {"clave": "PI2", "es": "Bistec", "en": "Steak", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"},
  {"clave": "PI3", "es": "Al pastor", "en": "Al pastor", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"},
  {"clave": "PI4", "es": "Carnitas", "en": "Carnitas", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"},
  {"clave": "PI5", "es": "Lengua", "en": "Beef tongue", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"},
  {"clave": "PI6", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "picaditas-pollo"}
]},
{"clave": "SO", "es": "Sopes", "en": "Sopes", "notaEs": "3 sopes con frijol, lechuga, queso y crema agria.", "notaEn": "3 sopes (thick tortillas) served with beans, lettuce, cheese, and sour cream.", "prefijo": true, "opcionInicial": 1, "platillos": [
  {"clave": "SO1", "es": "Pollo", "en": "Chicken", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"},
  {"clave": "SO2", "es": "Bistec", "en": "Steak", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"},
  {"clave": "SO3", "es": "Al pastor", "en": "Al pastor", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"},
  {"clave": "SO4", "es": "Carnitas", "en": "Carnitas", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"},
  {"clave": "SO5", "es": "Lengua", "en": "Beef tongue", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"},
  {"clave": "SO6", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["sincarne", 15], ["concarne", 18]], "foto": "sopes-pollo"}
]},
{"clave": "TS", "es": "Tostadas", "en": "Tostadas", "notaEs": "2 tostadas con carne a elección, lechuga, crema agria, tomate y queso.", "notaEn": "Two tostadas with choice of meat, lettuce, sour cream, tomato, and cheese.", "prefijo": true, "platillos": [
  {"clave": "TS1", "es": "Pollo", "en": "Chicken", "precios": [["", 12]], "foto": "tostadas-pollo"},
  {"clave": "TS2", "es": "Al pastor", "en": "Al pastor", "precios": [["", 12]], "foto": "tostadas-al-pastor"},
  {"clave": "TS3", "es": "Carnitas", "en": "Carnitas", "precios": [["", 12]], "foto": "tostadas-carnitas"},
  {"clave": "TS4", "es": "Carne enchilada", "en": "Spicy marinated pork", "precios": [["", 12]], "foto": "tostadas-al-pastor"},
  {"clave": "TS5", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 12]], "foto": "tostadas-carnitas"},
  {"clave": "TS6", "es": "Longaniza", "en": "Sausage", "precios": [["", 12]], "foto": "tostadas-longaniza"},
  {"clave": "TS7", "es": "Bistec", "en": "Steak", "precios": [["", 12]], "foto": "tostadas-carnitas"}
]},
{"clave": "AN", "es": "Antojitos", "en": "Snacks & sides", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "AN1", "es": "Guacamole con totopos", "en": "Guacamole + Chips", "precios": [["", 9.99]], "foto": "antojitos-guacamole-con-totopos"},
  {"clave": "AN2", "es": "Arroz y frijoles", "en": "Rice + Beans", "precios": [["", 7]], "foto": "antojitos-arroz-y-frijoles"},
  {"clave": "AN3", "es": "Crema (2 oz)", "en": "Sour Cream (2 oz)", "precios": [["", 1]], "foto": "antojitos-crema"},
  {"clave": "AN4", "es": "Chiles de árbol fritos", "en": "Fried Chiles de Árbol", "precios": [["", 1.5]], "foto": "antojitos-chiles-de-arbol-fritos"},
  {"clave": "AN5", "es": "Elotes preparados", "en": "Prepared Corn (Elotes)", "precios": [["", 4.5]], "foto": "antojitos-elotes-preparados"},
  {"clave": "AN6", "es": "Chicharrón preparado", "en": "Prepared Chicharrón", "precios": [["", 11.99]], "foto": "antojitos-chicharron-preparado", "fotoPendiente": true},
  {"clave": "AN7", "es": "Plátanos fritos", "en": "Fried Plantains", "precios": [["", 5]], "foto": "antojitos-platanos-fritos"}
]},
{"clave": "PL", "es": "Platos", "en": "Dishes", "notaEs": "Con arroz, frijoles, ensalada y una porción de tortillas.", "notaEn": "Served with rice, beans, salad, and a portion of tortillas.", "prefijo": true, "platillos": [
  {"clave": "PL1", "es": "Bistec a la mexicana", "en": "Mexican-style steak", "precios": [["", 17]], "foto": "platos-bistec-a-la-mexicana"},
  {"clave": "PL2", "es": "Pollo a la mexicana", "en": "Mexican-style chicken", "precios": [["", 16]], "foto": "platos-pollo-a-la-mexicana"},
  {"clave": "PL3", "es": "Carne asada", "en": "Grilled steak", "precios": [["", 17]], "foto": "platos-carne-asada"},
  {"clave": "PL4", "es": "Cecina", "en": "Cecina (thin cured beef)", "precios": [["", 17]], "foto": "platos-cecina", "fotoPendiente": true}
]},
{"clave": "CA", "es": "Caldos", "en": "Soups", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "CA1", "es": "Pozole rojo de puerco (con 2 tostadas)", "en": "Red pork pozole (with 2 tostadas)", "precios": [["", 17]], "foto": "caldos-pozole-rojo-de-puerco"},
  {"clave": "CA2", "es": "Pozole blanco de puerco (con 2 tostadas)", "en": "White pork pozole (with 2 tostadas)", "precios": [["", 17]], "foto": "caldos-pozole-blanco-de-puerco"},
  {"clave": "CA3", "es": "Caldo de res (con una orden de tortillas)", "en": "Beef broth (with an order of tortillas)", "precios": [["", 17]], "foto": "caldo-de-res"},
  {"clave": "CA4", "es": "Sopa de pancita de res", "en": "Beef tripe soup", "precios": [["", 22]], "foto": "caldos-sopa-de-pancita-de-res"}
]},
{"clave": "CO", "es": "Comidas (guisados)", "en": "House meals", "notaEs": "Todos los platos llevan arroz y frijoles o ensalada. Pregunta por el guisado especial del día.", "notaEn": "All dishes come with rice and beans or salad. Ask about the special of the day.", "prefijo": false, "platillos": [
  {"clave": "CO1", "es": "Ensalada de pollo", "en": "Chicken salad", "precios": [], "foto": "comidas-ensalada-de-pollo"},
  {"clave": "CO2", "es": "Chicharrón en salsa verde", "en": "Pork cracklings in green sauce", "precios": [], "foto": "comidas-chicharron-en-salsa-verde"},
  {"clave": "CO3", "es": "Enmoladas de mole", "en": "Enmoladas (mole enchiladas)", "precios": [], "foto": "comidas-enmoladas-de-mole"},
  {"clave": "CO4", "es": "Plato de huevo con chorizo", "en": "Eggs with chorizo plate", "precios": [], "foto": "comidas-plato-de-huevo-con-chorizo"},
  {"clave": "CO5", "es": "Adobo rojo de pollo", "en": "Chicken in red adobo", "precios": [], "foto": "comidas-adobo-rojo-de-pollo"},
  {"clave": "CO6", "es": "Costilla en salsa verde", "en": "Pork ribs in green sauce", "precios": [], "foto": "comidas-costilla-en-salsa-verde"},
  {"clave": "CO7", "es": "Mixiotes de pollo", "en": "Chicken mixiotes", "precios": [], "foto": "comidas-mixiotes-de-pollo", "fotoPendiente": true},
  {"clave": "CO8", "es": "Mixiotes de res", "en": "Beef mixiotes", "precios": [], "foto": "comidas-mixiotes-de-res", "fotoPendiente": true},
  {"clave": "CO9", "es": "Chuletas de puerco", "en": "Pork chops", "precios": [], "foto": "comidas-chuletas-de-puerco"},
  {"clave": "CO10", "es": "Mole poblano", "en": "Mole poblano", "precios": [], "foto": "comidas-mole-poblano"},
  {"clave": "CO11", "es": "Fajitas de camarón", "en": "Shrimp fajitas", "precios": [], "foto": "comidas-fajitas-de-camaron"},
  {"clave": "CO12", "es": "Fajitas mixtas", "en": "Mixed fajitas", "precios": [], "foto": "comidas-fajitas-mixtas"}
]},
{"clave": "BI", "es": "Birria", "en": "Birria", "notaEs": "Toda la birria viene con consomé.", "notaEn": "All birria comes with consommé.", "prefijo": false, "etiqueta": ["Con consomé", "With consommé"], "platillos": [
  {"clave": "BI1", "es": "Nachos de birria", "en": "Birria nachos", "precios": [["", 18]], "foto": "nachos-al-pastor", "fotoPendiente": true},
  {"clave": "BI2", "es": "Tacos de birria", "en": "Birria tacos", "precios": [["", 17]], "foto": "birria-tacos-de-birria"},
  {"clave": "BI3", "es": "Burrito de birria", "en": "Birria burrito", "precios": [["", 18]], "foto": "burritos-carnitas"},
  {"clave": "BI4", "es": "Quesabirria", "en": "Quesabirria", "precios": [["", 20]], "foto": "birria-quesabirria"}
]},
{"clave": "HA", "es": "Hamburguesas", "en": "Burgers", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "HA1", "es": "Hamburguesa hawaiana", "en": "Hawaiian Burger", "precios": [["sinpapas", 15], ["conpapas", 18]], "foto": "hamburguesa-hawaiana"},
  {"clave": "HA2", "es": "Hamburguesa clásica", "en": "Classic Burger", "precios": [["sinpapas", 12], ["conpapas", 15]], "foto": "hamburguesa-clasica"},
  {"clave": "HA3", "es": "Hamburguesa mexicana", "en": "Mexican Burger", "precios": [["sinpapas", 14], ["conpapas", 17]], "foto": "hamburguesa-mexicana"},
  {"clave": "HA4", "es": "Hamburguesa suprema", "en": "Burger Supreme", "precios": [["sinpapas", 17], ["conpapas", 20]], "foto": "hamburguesa-suprema"}
]},
{"clave": "AL", "es": "Alitas", "en": "Wings", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "AL1", "es": "Alitas búfalo (8 pzas)", "en": "Buffalo wings (8 pcs)", "precios": [["", 15]], "foto": "alitas-bufalo"},
  {"clave": "AL2", "es": "Alitas BBQ (8 pzas)", "en": "BBQ wings (8 pcs)", "precios": [["", 15]], "foto": "alitas-bbq"},
  {"clave": "AL3", "es": "Alitas mango habanero (8 pzas)", "en": "Mango habanero wings (8 pcs)", "precios": [["", 15]], "foto": "alitas-mango-habanero"},
  {"clave": "AL4", "es": "Papas fritas", "en": "French fries", "precios": [["", 5]], "foto": "alitas-papas-fritas"}
]},
{"clave": "BE", "es": "Bebidas", "en": "Drinks", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "BE1", "es": "Refrescos en lata", "en": "Can soda", "precios": [["", 1.5]], "foto": "bebidas-refrescos-en-lata"},
  {"clave": "BE2", "es": "Boing", "en": "Boing", "precios": [["", 2.75]], "foto": "bebidas-boing", "fotoPendiente": true},
  {"clave": "BE3", "es": "Refrescos de 2 litros", "en": "2L sodas", "precios": [["", 4]], "foto": "bebidas-refrescos-de-2-litros"},
  {"clave": "BE4", "es": "Jarritos de 2 litros", "en": "2L Jarritos", "precios": [["", 3.75]], "foto": "bebidas-jarritos-de-2-litros"}
]},
{"clave": "AG", "es": "Aguas frescas", "en": "Fresh waters", "notaEs": "", "notaEn": "", "prefijo": true, "platillos": [
  {"clave": "AG1", "es": "Limón", "en": "Lime", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-limon"},
  {"clave": "AG2", "es": "Pepino", "en": "Cucumber", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-pepino"},
  {"clave": "AG3", "es": "Sandía", "en": "Watermelon", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-sandia"},
  {"clave": "AG4", "es": "Naranja", "en": "Orange", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-naranja"},
  {"clave": "AG5", "es": "Jamaica", "en": "Hibiscus", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-jamaica"},
  {"clave": "AG6", "es": "Horchata", "en": "Horchata", "precios": [["chica", 5], ["grande", 8]], "foto": "aguas-frescas-horchata"}
]},
{"clave": "PO", "es": "Postres", "en": "Desserts", "notaEs": "", "notaEn": "", "prefijo": false, "platillos": [
  {"clave": "PO1", "es": "Tres leches", "en": "Tres leches", "precios": [["", 5]], "foto": "postres-tres-leches"},
  {"clave": "PO2", "es": "Tiramisú", "en": "Tiramisu", "precios": [["", 5]], "foto": "postres-tiramisu"},
  {"clave": "PO3", "es": "Flan", "en": "Flan", "precios": [["", 6]], "foto": "postres-flan"},
  {"clave": "PO4", "es": "Gelatinas", "en": "Gelatin", "precios": [["", 4.5]], "foto": "postres-gelatinas"},
  {"clave": "PO5", "es": "Churros rellenos", "en": "Filled churros", "precios": [["", 6]], "foto": "postres-churros-rellenos"}
]}
];