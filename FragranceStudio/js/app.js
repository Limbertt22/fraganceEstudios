const perfumes = [
    {
        id: "jpg-le-male",
        marca: "Jean Paul Gaultier",
        nombre: "Le Male",
        version: "Eau de Toilette",
        tipo: "jpg",
        notas: {
            salida: "Menta, lavanda, bergamota.",
            corazon: "Canela, comino, flor de azahar.",
            base: "Vainilla, haba tonka, sándalo."
        },
        precios: { "3ml": 160, "5ml": 250, "10ml": 460 },
        imagen: "https://ss701.liverpool.com.mx/xl/1073588910.jpg"
    },
    {
        id: "jpg-ultra-male",
        marca: "Jean Paul Gaultier",
        nombre: "Ultra Male",
        version: "Intense EDT",
        tipo: "jpg",
        notas: {
            salida: "Pera, lavanda, menta, limón.",
            corazon: "Canela, alcaravea, salvia.",
            base: "Vainilla negra, ámbar, pachulí."
        },
        precios: { "3ml": 180, "5ml": 280, "10ml": 520 },
        imagen: "https://m.media-amazon.com/images/I/513YhADeb9L._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: "jpg-le-parfum",
        marca: "Jean Paul Gaultier",
        nombre: "Le Male Le Parfum",
        version: "Eau de Parfum Intense",
        tipo: "jpg",
        notas: {
            salida: "Cardamomo.",
            corazon: "Lavanda, iris.",
            base: "Vainilla, notas orientales, maderas."
        },
        precios: { "3ml": 190, "5ml": 300, "10ml": 560 },
        imagen: "https://http2.mlstatic.com/D_NQ_NP_784608-MLU72564209022_112023-O.webp"
    },
    {
        id: "jpg-elixir",
        marca: "Jean Paul Gaultier",
        nombre: "Le Male Elixir",
        version: "Parfum",
        tipo: "jpg",
        notas: {
            salida: "Lavanda, menta.",
            corazon: "Vainilla, benjuí.",
            base: "Miel, haba tonka, tabaco."
        },
        precios: { "3ml": 210, "5ml": 320, "10ml": 600 },
        imagen: "https://cdn11.bigcommerce.com/s-2vt02okold/images/stencil/500x500/products/4114/7014/HJEAPGE__64423.1731099909.jpg?c=1"
    },
    {
        id: "jpg-le-beau",
        marca: "Jean Paul Gaultier",
        nombre: "Le Beau",
        version: "Eau de Toilette",
        tipo: "jpg",
        notas: {
            salida: "Bergamota.",
            corazon: "Coco tropical.",
            base: "Haba tonka cremosa."
        },
        precios: { "3ml": 170, "5ml": 260, "10ml": 480 },
        imagen: "https://cdn11.bigcommerce.com/s-2vt02okold/products/2846/images/5496/HJEAPGB__17918.1731099889.386.513.jpg?c=1"
    },
    {
        id: "swy-intensely",
        marca: "Emporio Armani",
        nombre: "Stronger With You",
        version: "Intensely",
        tipo: "disenador",
        notas: {
            salida: "Pimienta rosa, enebro.",
            corazon: "Caramelo tófe, canela, lavanda.",
            base: "Vainilla, haba tonka, gamuza."
        },
        precios: { "3ml": 180, "5ml": 280, "10ml": 520 },
        imagen: "https://nuestrasfragancias.com/wp-content/uploads/2022/12/Stronger-With-You-EDT-100ml-Armani-Caballero-e1729791400223.jpg"
    },
    {
        id: "invictus-classic",
        marca: "Paco Rabanne",
        nombre: "Invictus Classic",
        version: "Eau de Toilette",
        tipo: "disenador",
        notas: {
            salida: "Notas marinas, toronja.",
            corazon: "Laurel, jazmín.",
            base: "Ámbar gris, madera de gaiac."
        },
        precios: { "3ml": 170, "5ml": 260, "10ml": 480 },
        imagen: "https://www.perfumecenter.com.mx/cdn/shop/products/3349668515660_ebd287be-216e-4df7-92ea-565e87427363.jpg?v=1602239260"
    },
    {
        id: "rasasi-hawas-classic",
        marca: "Rasasi",
        nombre: "Hawas Classic",
        version: "Pour Homme",
        tipo: "rasasi",
        notas: {
            salida: "Manzana, bergamota, canela.",
            corazon: "Notas acuáticas, melón, violeta.",
            base: "Ámbar gris, almizcle, sándalo."
        },
        precios: { "3ml": 75, "5ml": 95, "10ml": 180 },
        imagen: "https://www.fahorro.com/media/catalog/product/6/1/614514331026.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=465&width=372&canvas=372:465"
    },
    {
        id: "rasasi-hawas-ice",
        marca: "Rasasi",
        nombre: "Hawas Ice",
        version: "New Edition",
        tipo: "rasasi",
        notas: {
            salida: "Manzana helada, menta, limón.",
            corazon: "Flor de azahar, cardamomo.",
            base: "Ámbar gris, maderas limpias."
        },
        precios: { "3ml": 80, "5ml": 100, "10ml": 190 },
        imagen: "https://m.media-amazon.com/images/I/71DfESbdC8L._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: "rasasi-hawas-fire",
        marca: "Rasasi",
        nombre: "Hawas Fire",
        version: "Special Edition",
        tipo: "rasasi",
        notas: {
            salida: "Azafrán, notas flameadas ardientes.",
            corazon: "Maderas oscuras, cuero.",
            base: "Ámbar denso, almizcle."
        },
        precios: { "3ml": 85, "5ml": 110, "10ml": 210 },
        imagen: "https://m.media-amazon.com/images/I/61xIwIOa-EL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: "rasasi-hawas-cobra",
        marca: "Rasasi",
        nombre: "Hawas Cobra",
        version: "Exotic Edition",
        tipo: "rasasi",
        notas: {
            salida: "Notas verdes, especias exóticas.",
            corazon: "Acordes salvajes, pachulí.",
            base: "Maderas de oriente."
        },
        precios: { "3ml": 85, "5ml": 110, "10ml": 210 },
        imagen: "https://stonefragrances.com/cdn/shop/files/hawas-kobra-qatar-e1757275265850.webp?v=1757966548&width=1445"
    },
    {
        id: "armaf-cdnim",
        marca: "Armaf",
        nombre: "Club de Nuit Intense",
        version: "Man EDT (Best Seller)",
        tipo: "arabe",
        notas: {
            salida: "Limón, piña, grosellas negras.",
            corazon: "Abedul, jazmín, rosa.",
            base: "Almizcle, ámbar gris, pachulí."
        },
        precios: { "3ml": 65, "5ml": 85, "10ml": 150 },
        imagen: "https://m.media-amazon.com/images/I/61ngiSkOnML._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: "armaf-milestone",
        marca: "Armaf",
        nombre: "Club de Nuit Milestone",
        version: "Metallic Edition",
        tipo: "arabe",
        notas: {
            salida: "Frutas marinas, sal marina.",
            corazon: "Mandarina, limón siciliano, iris.",
            base: "Almizcle, notas marinas."
        },
        precios: { "3ml": 70, "5ml": 90, "10ml": 160 },
        imagen: "https://ss701.liverpool.com.mx/xl/1170875661.jpg"
    },
    {
        id: "afnan-9pm",
        marca: "Afnan",
        nombre: "9PM",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Manzana, canela, lavanda.",
            corazon: "Flor de azahar, lirio.",
            base: "Vainilla rica, haba tonka, ámbar."
        },
        precios: { "3ml": 70, "5ml": 70, "10ml": 130 },
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnVyBxxocMFsD3PQ7VsVjU0zD7IQucbCoddg&s"
    },
    {
        id: "afnan-9am-dive",
        marca: "Afnan",
        nombre: "9AM Dive",
        version: "Fresh Blue",
        tipo: "arabe",
        notas: {
            salida: "Menta, limón, melón.",
            corazon: "Manzana verde, jengibre.",
            base: "Incienso, sándalo."
        },
        precios: { "3ml": 80, "5ml": 80, "10ml": 140 },
        imagen: "https://cdn.fragrancenet.com/images/photos/600x600/458011.jpg"
    },
    {
        id: "dumont-nitro-red",
        marca: "Dumont",
        nombre: "Nitro Red",
        version: "Viral Hit",
        tipo: "arabe",
        notas: {
            salida: "Sandía jugosa, notas oceánicas.",
            corazon: "Salvia aromática, lavanda.",
            base: "Almizcle blanco, maderas."
        },
        precios: { "3ml": 80, "5ml": 80, "10ml": 140 },
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUEGULYmm73JYsx_poFBCFYTSyvCIO7J9Ccw&s"
    },
    {
        id: "maison-glacier-bold",
        marca: "Maison Alhambra",
        nombre: "Glacier Bold",
        version: "Eau de Parfum",
        tipo: "glacier",
        notas: {
            salida: "Piña, Bergamota e Iris",
            corazon: "Madera de Coco y Ciprés",
            base: "Haba Tonka, Sándalo y Ámbar"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://www.nmperfumerias.cl/cdn/shop/products/maison-alhambra-glacier-bold-edp-100ml_1600x.jpg?v=1702047514"
    },
    {
        id: "maison-glacier-le-noir",
        marca: "Maison Alhambra",
        nombre: "Glacier Le Noir",
        version: "Eau de Parfum",
        tipo: "glacier",
        notas: {
            salida: "Cardamomo",
            corazon: "Lavanda e Iris",
            base: "Vainilla, Notas Orientales y Notas Amaderadas"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://fragra.de/cdn/shop/files/Maison_Alhambra_Glacier_Le_Noir_Eau_de_Parfum_30_ml.jpg?v=1752559826&width=1946"
    },
    {
        id: "maison-glacier-gold",
        marca: "Maison Alhambra",
        nombre: "Glacier Gold",
        version: "Eau de Parfum",
        tipo: "glacier",
        notas: {
            salida: "Menta, Bergamota, Lavanda y Cardamomo",
            corazon: "Flor de Naranjo, Canela y Comino",
            base: "Vainilla, Ámbar, Haba Tonka y Sándalo"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://fragra.de/cdn/shop/files/Maison_Alhambra_Glacier_Gold_Eau_de_Parfum_100ml.jpg?v=1764831806&width=1445"
    },
    {
        id: "maison-glacier-pour-homme",
        marca: "Maison Alhambra",
        nombre: "Glacier Pour Homme",
        version: "Eau de Parfum",
        tipo: "glacier",
        notas: {
            salida: "Lavanda, Menta, Bergamota y Cardamomo",
            corazon: "Flor de Naranjo, Canela y Alcaravea",
            base: "Vainilla, Haba Tonka, Sándalo y Ámbar"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://i5.walmartimages.com/asr/2cf73039-45e6-42ab-abf8-2759d2fb0fc9.cbb1522a80afb5768d740f51547d5ea3.jpeg"
    },
    {
        id: "maison-glacier-ultra",
        marca: "Maison Alhambra",
        nombre: "Glacier Ultra",
        version: "Eau de Parfum",
        tipo: "glacier",
        notas: {
            salida: "Pera, Lavanda, Bergamota y Menta",
            corazon: "Canela, Salvia y Alcaravea",
            base: "Vainilla Negra, Ámbar, Cedro y Pachulí"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://productosdelujo.cl/cdn/shop/files/GlacierUltraMaisonAlhambraEdp100MLUnisex_2048x.png?v=1715288704"
    },
    {
        id: "armaf-mandarin-sky",
        marca: "Armaf",
        nombre: "Odyssey Mandarin Sky",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Mandarina, Naranja, Salvia y Azafrán",
            corazon: "Caramelo, Haba Tonka y Tagetes",
            base: "Ambroxan, Cedro y Vetiver"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://cdn.notinoimg.com/detail_main_hq/armaf/6294015168020_02-o/armaf-odyssey-mandarin-sky-eau-de-parfum-for-men___241203.jpg"
    },
    {
        id: "armaf-odyssey-artisto",
        marca: "Armaf",
        nombre: "Odyssey Artisto",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Bergamota, Pomelo y Cardamomo",
            corazon: "Lavanda, Notas Aromáticas y Madera de Cedro",
            base: "Vetiver, Ámbar y Almizcle"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://fraganceroscolombia.com.co/wp-content/uploads/2025/05/Armaf-odyssey-artisto.jpeg"
    },
    {
        id: "armaf-odyssey-homme",
        marca: "Armaf",
        nombre: "Odyssey Homme",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Vainilla y Ámbar",
            corazon: "Iris, Especias y Notas Orientales",
            base: "Cuero, Jazmín y Vainilla"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://cdn.shopify.com/s/files/1/0259/7733/products/armaf-odyssey-homme_1024x1024.png?v=1591572014"
    },
    {
        id: "armaf-odyssey-white",
        marca: "Armaf",
        nombre: "Odyssey Homme White Edition",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Pimienta Rosa, Cardamomo y Menta",
            corazon: "Piña, Notas Acuáticas y Salvia",
            base: "Amberwood, Vainilla y Cedro"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://cdn.notinoimg.com/detail_main_hq/armaf/6294015163933_02-o/armaf-odyssey-homme-white-edition-eau-de-parfum-fur-herren___231108.jpg"
    },
    {
        id: "armaf-odyssey-revolution",
        marca: "Armaf",
        nombre: "Odyssey Revolution",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Bergamota, Mandarina y Lavanda",
            corazon: "Canela, Jazmín y Cardamomo",
            base: "Vainilla, Ámbar y Haba Tonka"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://armaf.com/cdn/shop/files/Untitleddesign_91.png?v=1749676913&width=1426"
    },
    {
        id: "armaf-mandarin-sky-elixir",
        marca: "Armaf",
        nombre: "Odyssey Mandarin Sky Elixir",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Mandarina, Naranja, Lavanda, Cardamomo y Pimienta Negra",
            corazon: "Caramelo, Haba Tonka, Pachulí e Incienso",
            base: "Vainilla y Vetiver"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://nuestrasfragancias.com/wp-content/uploads/2025/05/MANDARIN-SKY-ELIXIR.webp"
    },
    {
        id: "armaf-odyssey-aqua",
        marca: "Armaf",
        nombre: "Odyssey Aqua",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Naranja, Toronja y Artemisia",
            corazon: "Menta y Lavanda",
            base: "Ambroxan, Ciprés y Pachulí"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://armafusa.com/wp-content/uploads/2023/04/ARMAF-ODYSSEY-AQUA-3.4-Eau-De-Parfum-For-Men.jpg"
    },
    {
        id: "armaf-odyssey-mega",
        marca: "Armaf",
        nombre: "Odyssey Mega",
        version: "Eau de Parfum",
        tipo: "arabe",
        notas: {
            salida: "Bergamota, Naranja, Limón y Jengibre",
            corazon: "Piña, Bayas de Enebro, Salvia y Geranio",
            base: "Vetiver, Cedro, Almizcle y Haba Tonka"
        },
        precios: { "5ml": 70, "10ml": 100 },
        imagen: "https://i5.walmartimages.cl/asr/2d7ebfab-f9e5-46e4-9d67-749eca6ee000.2e809c97a34ae9fa7cd4cf477d132d89.jpeg?odnHeight=2000&odnWidth=2000&odnBg=ffffff"
    }
];

const selecciones = {};

function inicializarCatalogo() {
    perfumes.forEach(p => {
        const disponibles = Object.keys(p.precios);
        selecciones[p.id] = disponibles[0];
    });
    renderizarProductos(perfumes);
}

function renderizarProductos(lista) {
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = '';

    lista.forEach(p => {
        const tamActivo = selecciones[p.id];
        const precioActivo = p.precios[tamActivo];
        const mensajeWa = `¡Hola! Me interesa el decant de ${tamActivo} de ${p.marca} - ${p.nombre}.`;
        const linkWa = `https://wa.me/6621996836?text=${encodeURIComponent(mensajeWa)}`;

        const iniciales = p.marca.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

        const cardHtml = `
            <div class="product-card bg-white rounded-3xl border border-stone-200/80 p-5 flex flex-col justify-between transition-all duration-300">
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <span class="text-[10px] font-bold uppercase tracking-widest text-stone-400 block">${p.marca}</span>
                            <h3 class="text-base font-bold text-stone-900">${p.nombre}</h3>
                            <span class="inline-block bg-stone-100 text-stone-700 text-[9px] font-bold px-2 py-0.5 rounded mt-1 uppercase tracking-wide">${p.version}</span>
                        </div>
                    </div>

                    <div class="bg-stone-100 rounded-2xl h-40 flex items-center justify-center relative overflow-hidden mb-4 border border-stone-200/40">
                        ${p.imagen ?
            `<img src="${p.imagen}" alt="${p.nombre}" class="h-full w-full object-contain object-center">` :
            `<div class="flex flex-col items-center justify-center text-stone-400">
                                <div class="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-sm font-bold text-stone-600 mb-1">${iniciales}</div>
                                <span class="text-[10px] font-medium text-stone-400 tracking-wider">Fragrance Studio</span>
                            </div>`
        }
                    </div>

                    <div class="grid grid-cols-3 gap-1.5 mb-4">
                        ${Object.keys(p.precios).map(size => {
            const act = tamActivo === size;
            return `
                            <button onclick="cambiarTamaño('${p.id}', '${size}')"
                                class="py-2 rounded-lg text-center font-bold text-[11px] transition border ${act ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 text-stone-600 bg-white'}">
                                ${size.toUpperCase()}
                            </button>
                        `;
        }).join('')}
                    </div>

                    <div class="bg-stone-50 rounded-xl p-2.5 flex justify-between items-center mb-4 border border-stone-100">
                        <span class="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">Costo:</span>
                        <span class="text-base font-extrabold text-stone-950">$${precioActivo} MXN</span>
                    </div>

                    <div class="border-t border-stone-100 pt-2.5 text-[11px]">
                        <span class="font-bold text-stone-400 block mb-0.5 uppercase tracking-wide">Acordes:</span>
                        <p class="text-stone-600 leading-relaxed truncate hover:text-clip hover:overflow-visible hover:whitespace-normal">${p.notas.salida} ${p.notas.corazon}</p>
                    </div>
                </div>

                <div class="mt-4">
                    <a href="${linkWa}" target="_blank" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
                        <i class="fab fa-whatsapp text-sm"></i> Solicitar Decant
                    </a>
                </div>
            </div>
        `;

        contenedor.innerHTML += cardHtml;
    });
}

function cambiarTamaño(id, size) {
    selecciones[id] = size;
    const filtroActual = document.querySelector('.btn-filter.bg-stone-900').id.replace('cat-', '');
    filtrarCatalogo(filtroActual);
}

function filtrarCatalogo(categoria) {
    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.classList.remove('bg-stone-900', 'text-white', 'shadow-sm');
        btn.classList.add('bg-white', 'text-stone-600', 'border-stone-200');
    });
    document.getElementById(`cat-${categoria}`).classList.add('bg-stone-900', 'text-white', 'shadow-sm');

    if (categoria === 'todos') {
        renderizarProductos(perfumes);
    } else {
        const filtrados = perfumes.filter(p => p.tipo === categoria);
        renderizarProductos(filtrados);
    }
}

window.onload = inicializarCatalogo;
