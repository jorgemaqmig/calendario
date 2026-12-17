// 🎁 Configuración de los 25 regalos del Calendario de Adviento
// Cada caja de regalo tiene su propio papel de regalo (boxColor) y cinta (ribbonColor)
// De cada regalo sale su carta personalizada con texto e imagen.

const gifts = [
  {
    day: 1,
    title: "Fantasy Hydrogel Eye Pad",
    description: "Para que te los pongas algún día mientras juegas a la Switch o ves alguna peli/serie, espero que te gusten mucho y que te den una sensación muy guay.",
    boxColor: "#661315", // Burdeos profundo
    lidColor: "#3f090b",
    ribbonColor: "#e4c676", // Oro champán
    image: "fotos/hydrogelpad.jpeg",
    stationeryIcon: "🕊️",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 2,
    title: "Papa  Noel de Chocolate",
    description: "Un pequeño Papa Noel para la merendola de hoy, CHOCOLATEEEEEEEEEE.",
    boxColor: "#1e382b", // Verde bosque
    lidColor: "#10241a",
    ribbonColor: "#e6ace1", // Crema suave
    image: "fotos/papanoel.jpeg",
    stationeryIcon: "🍬",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 3,
    title: "Technic Powder Vitamine C",
    description: "Tus míticos polvos de Technic que alguna vez nos ha costado mucho encontrar, nunca está de más tener de repuesto.",
    boxColor: "#7c3b28", // Terracota cálido
    lidColor: "#3a1a10",
    ribbonColor: "#e9d2af", // Marfil
    image: "fotos/polvos.jpeg",
    stationeryIcon: "🍿",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 4,
    title: "Cocoa Oil Face Mask",
    description: "Una mascarilla más para que te pongas algún día super chill, o para que nos la pongamos los dos... ¡lo que prefieras!.",
    boxColor: "#8f475b", // Rosa antiguo
    lidColor: "#582a36",
    ribbonColor: "#ebd8a7", // Oro suave
    image: "fotos/cocoaoil.jpeg",
    stationeryIcon: "✨",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 5,
    title: "Vela Aromática",
    description: "La velita que tengo en mi habitación, ahora la tendrás en la tuya. Para que huela bien siempre.",
    boxColor: "#3e5239", // Salvia pino
    lidColor: "#243321",
    ribbonColor: "#edd382", // Champán
    image: "fotos/vela.jpeg",
    stationeryIcon: "📚",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 6,
    title: "Eyelash Curler",
    description: "Podrás cambiar el que ya tienes, no sé cuánto tiempo tiene el tuyo, pero así tienes un repuesto para cuando se te rompa.",
    boxColor: "#1c2d3f", // Azul medianoche
    lidColor: "#0f1822",
    ribbonColor: "#e6edf3", // Nieve plateada
    image: "fotos/eyelash.jpeg",
    stationeryIcon: "🎶",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 7,
    title: "Mini Panettone",
    description: "Un mini Panettone super rico con el que Cometilla ha posado super guapo. Que ricooooo.",
    boxColor: "#c02931", // Verde bosque
    lidColor: "#5f1010",
    ribbonColor: "#d6ec55", // Crema suave
    image: "fotos/panettone.jpeg",
    stationeryIcon: "🍬",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 8,
    title: "Cucumber Eye Pad",
    description: "CUCUMBEEEEER jajaja, creo que estos parches están guays, tienen pinta de fresquitos, así que ya me dirás que tal.",
    boxColor: "#ca3c8f", // Salvia pino
    lidColor: "#85346a",
    ribbonColor: "#edbb82", // Champán
    image: "fotos/cucumber.jpeg",
    stationeryIcon: "📚",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 9,
    title: "Bote Orégano",
    description: "No te parece super gracioso? Para la nena que le encanta el orégano, así tendrás un bote siempre a mano.",
    boxColor: "#39548f", // Verde bosque
    lidColor: "#212f5c",
    ribbonColor: "#a9e7e9", // Crema suave
    image: "fotos/oregano.jpeg",
    stationeryIcon: "🍬",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 10,
    title: "Muñeco de nieve de Lacasitos",
    description: "Otro capricho de dulce para la nena, tienen buenta pinta unos lacasitos ñaaaaaam.",
    boxColor: "#4d243e", // Ciruela
    lidColor: "#301526",
    ribbonColor: "#f3cad7", // Rosa dulce
    image: "fotos/olaf.jpeg",
    stationeryIcon: "🖌️",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 11,
    title: "Chicles hierbabuena",
    description: "La confiable. Para cuando nos huela el boquino a ajo. Siempre vienen bien.",
    boxColor: "#6b3a24", // Castaño
    lidColor: "#351c11",
    ribbonColor: "#f5f1bb", // Crema pastelera
    image: "fotos/chicles.jpeg",
    stationeryIcon: "🧁",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 12,
    title: "Charcoal Black Head Mask",
    description: "Me la puse yo en Lugones y nos lo pasamos muy bien, así que espero que te lo pases muy bien tú también mientras te lo pones.",
    boxColor: "#50438a", // Verde bosque
    lidColor: "#11154d",
    ribbonColor: "#5e99dd", // Crema suave
    image: "fotos/charcoal.jpeg",
    stationeryIcon: "🍬",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 13,
    title: "Choco Lolly Milk Chocolate",
    description: "Un poquito de chocolate que está super bueeeeno. ÑAAAAAAAAAAM.",
    boxColor: "#912b52", // Verde abeto
    lidColor: "#641e39",
    ribbonColor: "#e8cf8d", // Oro fino
    image: "fotos/choco1.jpeg",
    stationeryIcon: "📷",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 14,
    title: "Decoración navideña",
    description: "Para decorar un poco tu habitación o la mía, o tu casa o lo que tu quieras.",
    boxColor: "#5b3846", // Malva joya
    lidColor: "#351d27",
    ribbonColor: "#e7a1a1", // Blanco nieve
    image: "fotos/xmas.jpeg",
    stationeryIcon: "💎",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 15,
    title: "Choco Lolly Milk Chocolate",
    description: "Más chocolate de ese, espero que hoy te apetezca chocolateeeee.",
    boxColor: "#173727", // Verde árbol
    lidColor: "#0e2017",
    ribbonColor: "#9e2329", // Rojo lazo
    image: "fotos/choco2.jpeg",
    stationeryIcon: "🎄",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 16,
    title: "Turrones de chocolate",
    description: "Fiesta del chocolate, pero es que es navidad. ÑAAAAAAAAAAM.",
    boxColor: "#58141b", // Tinto reserva
    lidColor: "#24090c",
    ribbonColor: "#dfc578", // Oro brillante
    image: "fotos/turron1.jpeg",
    stationeryIcon: "🥂",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 17,
    title: "Choco Lolly Milk Chocolate",
    description: "Más chocolate jajajajajajajajja. FIESTAAAAAAAAAAAAAAAAAAAAAAA.",
    boxColor: "#5e3621", // Jengibre
    lidColor: "#311f15",
    ribbonColor: "#cce4d0", // Menta pastel
    image: "fotos/choco3.jpeg",
    stationeryIcon: "🍪",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 18,
    title: "Popitas",
    description: "Las mejores palomitas del mundo calidad - precio. Hace mucho que no las comemos.",
    boxColor: "#1f2a36", // Azul teatro
    lidColor: "#131c25",
    ribbonColor: "#dfa375", // Cobre suave
    image: "fotos/popitas.jpeg",
    stationeryIcon: "🎟️",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 19,
    title: "Choco Lolly Milk Chocolate",
    description: "CHOCO LOLLYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY",
    boxColor: "#7e2a42", // Rosa floral
    lidColor: "#3b1620",
    ribbonColor: "#faeedb", // Vainilla
    image: "fotos/choco4.jpeg",
    stationeryIcon: "💐",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 20,
    title: "Turrones de chocolate",
    description: "Más turrones de estos. Estaban buenos? Espero...",
    boxColor: "#2b4534", // Verde pino
    lidColor: "#16241a",
    ribbonColor: "#ebd596", // Oro cálido
    image: "fotos/turron2.jpeg",
    stationeryIcon: "🎲",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 21,
    title: "Choco Lolly Milk Chocolate",
    description: "Última dósis de Choco Lolly... se acabó la diversión :(",
    boxColor: "#573827", // Cuero de viaje
    lidColor: "#271a12",
    ribbonColor: "#9c263d", // Granate
    image: "fotos/choco5.jpeg",
    stationeryIcon: "🧭",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 22,
    title: "Smints de fresa",
    description: "Aquí tienes tu cajita de Smintssssss!!! Este es el sabor que ví que creo que más te gustaría.",
    boxColor: "#4a1c2d", // Arándano
    lidColor: "#250f17",
    ribbonColor: "#b2ccb5", // Salvia claro
    image: "fotos/smints.jpeg",
    stationeryIcon: "🧦",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 23,
    title: "Turrones de chocolate",
    description: "Última dósis de turrones... Que prefieres: Choco Lolly o Turrones??",
    boxColor: "#744222", // Caramelo
    lidColor: "#3b2212",
    ribbonColor: "#c4c0f0", // Nata
    image: "fotos/turron3.jpeg",
    stationeryIcon: "🎟️",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 24,
    title: "Decoración navideña",
    description: "Árbolito de decoración `para la tu habitación. Yupi.",
    boxColor: "#142d20", // Bosque de Nochebuena
    lidColor: "#0c1f15",
    ribbonColor: "#edd483", // Oro luminoso
    image: "fotos/arbol.jpeg",
    stationeryIcon: "🕯️",
    greeting: "El regalo de hoy es...",
  },
  {
    day: 25,
    title: "¡Feliz Navidad, mi vida!",
    description: "",
    boxColor: "#801217", // Rubí real navideño
    lidColor: "#410b0d",
    ribbonColor: "#f3d26f", // Oro imperial con brillo
    image: "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=800&q=80",
    stationeryIcon: "⭐",
    greeting: "El regalo de hoy es...",
  },
];

export default gifts;
