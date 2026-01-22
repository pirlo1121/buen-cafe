export const variedades = [
    {
        nombre: "Arábica",
        icono: "🌿",
        porcentaje: "60-70%",
        desc: "El rey del café, representa el 60-70% de la producción mundial. Cultivado entre 900-2000 metros de altura, ofrece sabores complejos con mayor acidez y menor amargor. Contiene aproximadamente 1.2% de cafeína.",
        notas: ["Frutal", "Floral", "Acidez media"],
        origen: "Etiopía"
    },
    {
        nombre: "Robusta",
        icono: "💪",
        porcentaje: "30-40%",
        desc: "Fuerte y resistente, crece a menor altura (0-800m) y tiene aproximadamente 2.2% de cafeína (casi el doble que Arábica). Produce una crema espesa ideal para espressos intensos y blends comerciales.",
        notas: ["Nuez", "Chocolate", "Cuerpo intenso"],
        origen: "África Central"
    },
    {
        nombre: "Libérica",
        icono: "🌺",
        porcentaje: "<1%",
        desc: "Una rareza exótica que representa menos del 1% del mercado mundial. Tiene granos más grandes y un perfil de sabor único con notas ahumadas y florales. Popular principalmente en Filipinas y Malasia.",
        notas: ["Ahumado", "Floral", "Afrutado"],
        origen: "Liberia"
    }
];

export const metodos = [
    {
        nombre: "V60",
        tiempo: "2:30-3:00 min",
        tipo: "Goteo / Pour Over",
        ratio: "1:15 (café:agua)",
        temp: "92-96°C",
        molienda: "Media-fina",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Prensa Francesa",
        tiempo: "4:00 min",
        tipo: "Inmersión",
        ratio: "1:12 (café:agua)",
        temp: "93-96°C",
        molienda: "Gruesa",
        img: "https://images.unsplash.com/photo-1572286258217-40142c1c6a70?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Chemex",
        tiempo: "4:00-5:00 min",
        tipo: "Goteo filtrado",
        ratio: "1:16 (café:agua)",
        temp: "92-96°C",
        molienda: "Media-gruesa",
        img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "AeroPress",
        tiempo: "1:30-2:00 min",
        tipo: "Presión / Inmersión",
        ratio: "1:12 (café:agua)",
        temp: "80-85°C",
        molienda: "Fina-media",
        img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"
    },
];

export const recetas = [
    {
        nombre: "Cappuccino Clásico",
        desc: "El equilibrio perfecto entre espresso, leche vaporizada y microespuma. Nacido en Italia, es el desayuno favorito de millones.",
        ingredientes: ["1 shot de Espresso (30ml)", "60ml Leche vaporizada", "60ml Microespuma de leche", "Cacao en polvo (opcional)"],
        pasos: "Prepara un espresso en una taza precalentada. Vaporiza la leche hasta obtener una textura aterciopelada (60-65°C). Vierte la leche formando un círculo y finaliza con la espuma. Decora con cacao.",
        tiempo: "5 min",
        dificultad: "Media",
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Cold Brew",
        desc: "Extracción en frío durante 12-24 horas. Resultado: un café dulce, suave y con un 65% menos de acidez que el café caliente.",
        ingredientes: ["100g Café molienda gruesa", "1L Agua fría filtrada", "Hielo para servir", "Leche o sirope (opcional)"],
        pasos: "Mezcla el café con agua fría en un recipiente de vidrio. Tapa y refrigera 12-24 horas. Filtra con un colador fino o filtro de papel. Sirve sobre hielo, puede diluirse 1:1 con agua.",
        tiempo: "12-24h",
        dificultad: "Fácil",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Irish Coffee",
        desc: "Un cóctel caliente creado en 1943 en Irlanda para calentar a los viajeros. Combina whisky, café y crema flotante.",
        ingredientes: ["40ml Whisky Irlandés", "80ml Café caliente recién hecho", "1 cda Azúcar moreno", "30ml Nata ligeramente batida"],
        pasos: "Calienta una copa de cristal. Añade el azúcar y el café caliente, revuelve hasta disolver. Incorpora el whisky. Vierte la nata sobre el dorso de una cuchara para que flote.",
        tiempo: "5 min",
        dificultad: "Media",
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Affogato",
        desc: "El postre italiano más simple: espresso caliente sobre helado de vainilla. El contraste térmico crea magia en cada cucharada.",
        ingredientes: ["1 bola grande de helado de vainilla", "1 shot doble de Espresso caliente (60ml)", "Galleta o amaretto (opcional)"],
        pasos: "Coloca el helado en un vaso o copa fría. Prepara el espresso directamente sobre el helado. Sirve inmediatamente con cuchara y disfruta del contraste.",
        tiempo: "2 min",
        dificultad: "Fácil",
        img: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&q=80&w=600"
    },
    {
        nombre: "Flat White",
        desc: "Originario de Australia/Nueva Zelanda. Destaca el sabor intenso del espresso con menos leche y microespuma muy fina.",
        ingredientes: ["2 shots de Espresso Ristretto (40ml)", "100-120ml Leche vaporizada (microespuma)", "Sin espuma adicional"],
        pasos: "Prepara un espresso doble ristretto (extracción corta). Vaporiza la leche hasta 60°C creando microespuma muy fina y brillante. Vierte integrando completamente con el café.",
        tiempo: "4 min",
        dificultad: "Alta",
        img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=600"
    }
];

export const historia = {
    titulo: "La Leyenda de Kaldi",
    texto: "Cuenta la leyenda que un pastor etíope llamado Kaldi descubrió el café alrededor del siglo IX cuando notó que sus cabras se volvían más energéticas después de comer las cerezas rojas de un arbusto. Curioso, probó las bayas él mismo y experimentó una nueva vitalidad. Así nació la primera infusión de café del mundo."
};
