/* ===== Catálogo SSanta Store =====
   Todos os produtos na faixa de R$ 1.300 a R$ 2.100,
   distribuídos em 18 departamentos (todos os nichos).
*/

const CATEGORIES = [
  { id: 'celulares',   name: 'Celulares',            icon: '📱', color: '#e8f1ff', tag: 'Smartphones 5G' },
  { id: 'informatica', name: 'Informática',          icon: '💻', color: '#e7f5ff', tag: 'Notebooks e PCs' },
  { id: 'tv-video',    name: 'TV e Vídeo',           icon: '📺', color: '#efeaff', tag: '4K, QLED e OLED' },
  { id: 'audio',       name: 'Áudio',                icon: '🎧', color: '#fff0e6', tag: 'Fones e caixas' },
  { id: 'games',       name: 'Games',                icon: '🎮', color: '#e9f9ee', tag: 'Consoles e setups' },
  { id: 'eletro',      name: 'Eletrodomésticos',     icon: '🧊', color: '#eef7ff', tag: 'Casa inteligente' },
  { id: 'casa',        name: 'Casa e Cozinha',       icon: '🍳', color: '#fff6e5', tag: 'Decoração e utilidades' },
  { id: 'moda',        name: 'Moda e Acessórios',    icon: '👟', color: '#ffeef2', tag: 'Tênis e roupas' },
  { id: 'beleza',      name: 'Beleza e Perfumaria',  icon: '💄', color: '#fff0f6', tag: 'Perfumes e skincare' },
  { id: 'esportes',    name: 'Esportes e Lazer',     icon: '🚴', color: '#e6faf2', tag: 'Bike e fitness' },
  { id: 'automotivo',  name: 'Automotivo',           icon: '🚗', color: '#edf0f7', tag: 'Acessórios e tech' },
  { id: 'bebe',        name: 'Bebê e Criança',       icon: '🍼', color: '#fff4e8', tag: 'Enxoval e segurança' },
  { id: 'saude',       name: 'Saúde e Bem-estar',    icon: '🩺', color: '#e9fbfb', tag: 'Cuidados diários' },
  { id: 'ferramentas', name: 'Ferramentas',          icon: '🛠️', color: '#fff3e0', tag: 'Obra e jardim' },
  { id: 'pets',        name: 'Pets',                 icon: '🐶', color: '#f5efe8', tag: 'Cães e gatos' },
  { id: 'papelaria',   name: 'Livros e Papelaria',   icon: '📚', color: '#f0eefc', tag: 'Leitura e estudo' },
  { id: 'relogios',    name: 'Relógios e Joias',     icon: '⌚', color: '#eef3ff', tag: 'Smartwatches e prata' },
  { id: 'musica',      name: 'Música e Instrumentos',icon: '🎸', color: '#fff0e8', tag: 'Violão, teclado e estúdio' }
];

/* Formato: [categoria, nome, preço, ícone, descrição, especificações, selo] */
const RAW_PRODUCTS = [
  // ===== CELULARES =====
  ['celulares', 'Smartphone Samsung Galaxy A55 5G 256GB', 1899, '📱', 'Tela Super AMOLED 6.6" 120Hz, câmera tripla de 50MP com OIS, bateria de 5000mAh e resistência IP67.', ['256GB', '5G', '120Hz', 'IP67'], 'mais'],
  ['celulares', 'Smartphone Motorola Moto G84 5G 256GB', 1499, '📱', 'Tela pOLED 6.5" 120Hz, câmera de 50MP com estabilização, 8GB RAM e TurboPower 33W.', ['256GB', '8GB RAM', '5G', 'pOLED'], 'oferta'],
  ['celulares', 'Smartphone Xiaomi Redmi Note 13 Pro+ 256GB', 1799, '📱', 'Tela AMOLED curva 120Hz, câmera de 200MP, carregamento turbo 120W e proteção IP68.', ['200MP', '120W', 'IP68', '256GB'], 'frete'],
  ['celulares', 'Smartphone Samsung Galaxy S23 FE 128GB', 2099, '📱', 'Câmera de 50MP com Nightography, processador Exynos, tela Dynamic AMOLED 2X e Galaxy AI.', ['128GB', '50MP', 'AMOLED 2X'], 'mais'],
  ['celulares', 'Smartphone Poco X6 Pro 5G 256GB', 1699, '📱', 'Performance com Dimensity 8300-Ultra, tela 1.5K 120Hz e bateria de 5000mAh com 67W.', ['256GB', '67W', '120Hz'], 'oferta'],

  // ===== INFORMÁTICA =====
  ['informatica', 'Notebook Lenovo IdeaPad 3i Intel Core i5 8GB 512GB SSD', 1999, '💻', 'Ideal para trabalho e estudo: Core i5 de 12ª geração, 8GB RAM, SSD 512GB e tela Full HD 15,6".', ['i5 12ª ger', '8GB RAM', 'SSD 512GB'], 'mais'],
  ['informatica', 'Notebook Acer Aspire 5 Intel Core i5 16GB 512GB SSD', 2099, '💻', '16GB de memória RAM, tela IPS Full HD, Wi-Fi 6 e bateria de longa duração para o dia todo.', ['16GB RAM', 'SSD 512GB', 'Wi-Fi 6'], 'frete'],
  ['informatica', 'Notebook Positivo Vision 15 Intel Core i5 8GB 256GB SSD', 1399, '💻', 'Leve e acessível para produtividade, com Windows 11, tela 15,6" e SSD rápido.', ['i5', '8GB RAM', 'Windows 11'], 'oferta'],
  ['informatica', 'Notebook ASUS Vivobook 15 AMD Ryzen 5 8GB 512GB SSD', 1849, '💻', 'Ryzen 5 com gráficos Radeon Vega, tela antirreflexo e design fino e leve.', ['Ryzen 5', 'SSD 512GB', '15,6"'], 'frete'],
  ['informatica', 'Monitor Gamer LG UltraGear 27" Full HD 165Hz IPS', 1499, '🖥️', 'Painel IPS 165Hz, 1ms, AMD FreeSync Premium e ajuste de altura para longas sessões.', ['27"', '165Hz', '1ms', 'IPS'], 'oferta'],

  // ===== TV E VÍDEO =====
  ['tv-video', 'Smart TV Samsung 50" Crystal UHD 4K DU8000', 2099, '📺', '4K com Crystal Processor, Gaming Hub, Alexa integrada e design AirSlim.', ['50"', '4K UHD', 'Gaming Hub'], 'mais'],
  ['tv-video', 'Smart TV LG 50" 4K UHD ThinQ AI webOS', 1899, '📺', 'Processador α5 AI, webOS com apps de streaming, HDR10 Pro e controle por voz.', ['50"', '4K', 'webOS'], 'frete'],
  ['tv-video', 'Smart TV TCL 55" QLED 4K Google TV', 1999, '📺', 'Cores QLED vibrantes, Dolby Vision/Atmos e Google TV com Chromecast embutido.', ['55"', 'QLED', 'Google TV'], 'oferta'],
  ['tv-video', 'Smart TV Hisense 55" 4K UHD VIDAA', 1699, '📺', 'Tela 4K com Dolby Vision, modo jogo de baixa latência e controle de voz integrado.', ['55"', '4K', 'Dolby Vision'], 'frete'],
  ['tv-video', 'Smart TV Philips 43" 4K Ambilight', 1799, '📺', 'Iluminação Ambilight nas laterais, Android TV e som Dolby Atmos para imersão.', ['43"', 'Ambilight', 'Android TV'], 'mais'],

  // ===== ÁUDIO =====
  ['audio', 'Fone Bluetooth JBL Tune 770NC com Noise Cancelling', 1399, '🎧', 'Cancelamento ativo de ruído, até 70h de bateria, som JBL Pure Bass e conexão multiponto.', ['ANC', '70h', 'Multiponto'], 'mais'],
  ['audio', 'Fone Sony WH-CH720N Bluetooth ANC', 1499, '🎧', 'Leve (192g), cancelamento de ruído com Processador V1 e 35h de bateria com carga rápida.', ['ANC', '35h', '192g'], 'frete'],
  ['audio', 'Caixa de Som JBL Charge 5 Portátil à Prova d\'Água', 1399, '🔊', 'Som potente com PartyBoost, bateria de 20h, IP67 e função powerbank para celular.', ['IP67', '20h', 'Powerbank'], 'oferta'],
  ['audio', 'Caixas de Som Edifier R1280DB Bluetooth 42W RMS', 1599, '🔊', 'Som de estúdio em madeira, entrada Bluetooth/optical/coaxial e controle remoto.', ['42W RMS', 'Bluetooth', 'Madeira'], 'frete'],
  ['audio', 'Caixa de Som Marshall Acton III Bluetooth', 2099, '🔊', 'Design clássico, som equilibrado com ajuste de graves/agudos e conexão Bluetooth 5.2.', ['Bluetooth 5.2', 'Clássica', 'Estéreo'], 'mais'],

  // ===== GAMES =====
  ['games', 'Console PlayStation 4 Slim 1TB + Controle DualShock 4', 1999, '🎮', 'Mais de 4.000 jogos, 1TB de armazenamento e conexão com PlayStation Network.', ['1TB', 'DualShock 4', 'PSN'], 'mais'],
  ['games', 'Console Xbox Series S 512GB', 1899, '🎮', 'Next-gen em 1440p até 120fps, SSD ultrarrápido e OK de assinatura para testar.', ['512GB SSD', '120fps', '1440p'], 'oferta'],
  ['games', 'Console Nintendo Switch Lite', 1399, '🎮', 'Portátil com todos os jogos Switch, tela 5,5" HD e bateria de até 7 horas.', ['Portátil', '5,5" HD', '7h'], 'frete'],
  ['games', 'Volante Logitech G29 Driving Force para PS5/PC', 1899, '🏎️', 'Force Feedback realista, pedais metálicos e compatível com PS5, PS4 e PC.', ['Force Feedback', 'Pedais metálicos'], 'mais'],
  ['games', 'Cadeira Gamer ThunderX3 TGC12 Ergonomica', 1499, '🪑', 'Encosto reclinável até 180°, apoio lombar, braços 4D e revestimento em PU.', ['Reclinável 180°', 'Braços 4D'], 'oferta'],

  // ===== ELETRODOMÉSTICOS =====
  ['eletro', 'Fritadeira Air Fryer Mondial Family 5L Digital', 1399, '🍟', 'Prepara sem óleo com 8 programas, painel digital, cesto antiaderente e timer.', ['5L', 'Digital', '8 programas'], 'mais'],
  ['eletro', 'Geladeira Frost Free Brastemp 375L Inverse', 2099, '🧊', 'Compartimento inferior, freezer com Frost Free, prateleiras ajustáveis e dispenser.', ['375L', 'Frost Free', 'Inverse'], 'frete'],
  ['eletro', 'Lavadora de Roupas Consul 12kg Ciclo Tira Manchas', 1899, '🧺', '12kg de capacidade, múltiplos ciclos, dosagem automática e tampa com fechamento suave.', ['12kg', 'Tira Manchas'], 'mais'],
  ['eletro', 'Micro-ondas Electrolux 30L com Grill', 1499, '🍲', '30L com função grill, painel touch, descongelamento rápido e bloqueio infantil.', ['30L', 'Grill', 'Touch'], 'oferta'],
  ['eletro', 'Cafeteira Nespresso Essenza Mini com Aeroccino', 1399, '☕', 'Espresso intenso em 30 segundos, vaporizador de leite e desligamento automático.', ['Aeroccino', 'Espresso', 'Compacta'], 'frete'],

  // ===== CASA E COZINHA =====
  ['casa', 'Jogo de Panelas Tramontina Pro Line 5 Peças Inox', 1599, '🍳', 'Aço inox triplo fundo, cabos anatômicos, compatível com indução e lava-louças.', ['5 peças', 'Indução', 'Inox'], 'mais'],
  ['casa', 'Jogo de Cama Queen 4 Peças Algodão 400 Fios', 1399, '🛏️', 'Toque macio em algodão egípcio, elástico profundo e acabamento premium.', ['Queen', '400 fios', '4 peças'], 'frete'],
  ['casa', 'Aspirador Robô Inteligente com Mapeamento a Laser', 1699, '🤖', 'Mapeamento LiDAR, aspira e passa pano, controle por app e retorno automático à base.', ['LiDAR', 'App', 'Aspira e lava'], 'oferta'],
  ['casa', 'Conjunto de Sofá 3 Lugares Veludo com Reclinável', 2099, '🛋️', 'Estrutura em madeira maciça, veludo premium e assentos reclináveis para máximo conforto.', ['3 lugares', 'Veludo', 'Reclinável'], 'mais'],
  ['casa', 'Luminária de Mesa LED Inteligente RGB com Alexa', 1399, '💡', '16 milhões de cores, sincroniza com música e é controlada por voz ou aplicativo.', ['RGB', 'Alexa', 'LED'], 'frete'],

  // ===== MODA E ACESSÓRIOS =====
  ['moda', 'Tênis Nike Air Max 270 Masculino Original', 1599, '👟', 'Amortecimento Air Max visível, cabedal em mesh respirável e sola de borracha.', ['Air Max', 'Original', 'Mesh'], 'mais'],
  ['moda', 'Tênis Adidas Ultraboost Light Feminino', 1799, '👟', 'Entressola Boost Light de alta resposta, cabedal Primeknit e aderência Continental.', ['Boost Light', 'Primeknit'], 'oferta'],
  ['moda', 'Jaqueta Corta-Vento Impermeável Unissex', 1399, '🧥', 'Tecido repelente à água, costuras seladas, capuz removível e bolso interno.', ['Impermeável', 'Unissex'], 'frete'],
  ['moda', 'Mochila Executiva Samsonite Anti-furto 15,6"', 1499, '🎒', 'Compartimento acolchoado para notebook, porta USB e tecido resistente à água.', ['15,6"', 'Anti-furto', 'USB'], 'mais'],
  ['moda', 'Óculos de Sol Ray-Ban Wayfarer Clássico', 1899, '🕶️', 'Lentes com proteção UV400, armação icônica em acetato e estojo original.', ['UV400', 'Acetato', 'Original'], 'frete'],

  // ===== BELEZA E PERFUMARIA =====
  ['beleza', 'Perfume Importado Eau de Parfum 100ml Masculino', 1599, '🧴', 'Fragrância amadeirada e especiada com notas de bergamota, cedro e âmbar, alta fixação.', ['100ml', 'Eau de Parfum'], 'mais'],
  ['beleza', 'Perfume Importado Floral 100ml Feminino', 1699, '🌸', 'Notas de jasmim, rosa e baunilha com duração de até 12 horas na pele.', ['100ml', 'Floral', '12h'], 'oferta'],
  ['beleza', 'Kit Skincare Completo 5 Passos com Vitamina C', 1399, '🧼', 'Limpeza, tônico, sérum de vitamina C, hidratante e protetor solar FPS 50.', ['5 itens', 'Vitamina C', 'FPS 50'], 'frete'],
  ['beleza', 'Secador de Cabelo Profissional Íons 2200W', 1499, '💨', 'Tecnologia iônica que reduz frizz, 3 velocidades e difusor incluso.', ['2200W', 'Iônico', 'Difusor'], 'mais'],
  ['beleza', 'Kit Maquiagem Profissional 24 Peças com Estojo', 1399, '💄', 'Paleta de sombras, bases, pincéis e iluminador em estojo organizador portátil.', ['24 peças', 'Estojo'], 'oferta'],

  // ===== ESPORTES E LAZER =====
  ['esportes', 'Bicicleta Aro 29 Mountain Bike 21 Marchas', 1899, '🚴', 'Quadro de alumínio, suspensão dianteira, freios a disco e 21 marchas para trilhas.', ['Aro 29', '21 marchas', 'Disco'], 'mais'],
  ['esportes', 'Esteira Elétrica Dobrável com Inclinação 12%', 2099, '🏃', 'Motor 2.5 HP, display LCD, 12 níveis de inclinação e estrutura dobrável.', ['2.5 HP', '12% inclinação'], 'frete'],
  ['esportes', 'Kit Halteres Ajustáveis 2 x 15kg', 1599, '🏋️', 'Pesos ajustáveis em disco, revestimento emborrachado e trava de segurança.', ['2 x 15kg', 'Ajustável'], 'oferta'],
  ['esportes', 'Tênis de Corrida Amortecimento Pro', 1399, '👟', 'Entressola de espuma responsiva, cabedal ventilado e drop de 8mm.', ['Amortecimento', '8mm drop'], 'frete'],
  ['esportes', 'Bicicleta Spinning Indoor com Volante 13kg', 1799, '🚲', 'Volante inercial de 13kg, ajuste de resistência, apoio para garrafa e display.', ['Volante 13kg', 'Indoor'], 'mais'],

  // ===== AUTOMOTIVO =====
  ['automotivo', 'Central Multimídia Android 9" CarPlay e Android Auto', 1699, '🚗', 'Tela HD 9", navegação GPS, Bluetooth, câmera de ré e espelhamento sem fio.', ['9"', 'CarPlay', 'Android Auto'], 'mais'],
  ['automotivo', 'Kit 4 Câmeras de Ré e Frontal com Monitor 7"', 1399, '📷', 'Visão 360° com sensores de estacionamento e monitor de 7 polegadas.', ['4 câmeras', 'Monitor 7"'], 'oferta'],
  ['automotivo', 'Aspirador de Pó Portátil Automotivo 12000Pa', 1399, '🧹', 'Sucção potente sem fio, bateria recarregável e bicos para cantos e estofados.', ['12000Pa', 'Sem fio'], 'frete'],
  ['automotivo', 'Alarme Automotivo Comando à Distância com Imobilizador', 1499, '🔐', 'Sensores de impacto, bloqueio de partida e alcance de até 100 metros.', ['Imobilizador', '100m'], 'mais'],
  ['automotivo', 'Jogo de Tapetes Emborrachados Personalizados', 1399, '🛣️', 'Material impermeável, antiderapante e corte sob medida para o seu modelo de carro.', ['Sob medida', 'Impermeável'], 'frete'],

  // ===== BEBÊ E CRIANÇA =====
  ['bebe', 'Carrinho de Bebê Travesseiro com Dobramento Rápido', 1799, '👶', 'Reclinável em 3 posições, capa de sol UV50+, cesto amplo e freio de mão.', ['UV50+', 'Reclinável', 'Dobrável'], 'mais'],
  ['bebe', 'Cadeirinha Automotiva ISOFIX para Crianças 0 a 36kg', 1699, '🚼', 'Fixação ISOFIX, proteção lateral reforçada e tecido removível para lavagem.', ['ISOFIX', '0 a 36kg'], 'oferta'],
  ['bebe', 'Berço de Bebê Madeira com Gradinha e Colchão', 1899, '🛏️', 'Madeira de eucalipto tratado, altura regulável e colchão antialérgico incluso.', ['Madeira', 'Colchão incluso'], 'frete'],
  ['bebe', 'Monitor de Bebê com Câmera HD e Visão Noturna', 1399, '📹', 'Vídeo HD 5", visão noturna, áudio bidirecional e sensor de temperatura.', ['HD', 'Visão noturna'], 'mais'],
  ['bebe', 'Kit Enxoval Bebê 18 Peças Algodão Orgânico', 1399, '🧸', 'Bodies, macacões, toalhas e mantas em algodão orgânico hipoalergênico.', ['18 peças', 'Algodão orgânico'], 'frete'],

  // ===== SAÚDE E BEM-ESTAR =====
  ['saude', 'Tensiômetro Digital de Braço com Memória 120 Leituras', 1399, '🩺', 'Medição precisa, detecção de arritmia, manguito ajustável e display grande.', ['120 memórias', 'Arritmia'], 'mais'],
  ['saude', 'Purificador de Ar com Filtro HEPA para até 40m²', 1799, '🌬️', 'Remove 99,97% das partículas, modo silencioso noturno e sensor de qualidade do ar.', ['HEPA', '40m²', 'Silencioso'], 'oferta'],
  ['saude', 'Massageador de Costas e Pescoço com Aquecimento', 1499, '💆', 'Nós de massagem 3D, função de calor e controle remoto com 3 intensidades.', ['3D', 'Aquecimento'], 'frete'],
  ['saude', 'Balança Digital Inteligente com Composição Corporal', 1399, '⚖️', 'Mede peso, IMC, gordura e massa muscular com sincronização por Bluetooth.', ['Bluetooth', 'IMC', '12 métricas'], 'mais'],
  ['saude', 'Kit Primeiros Socorros Completo para Casa e Viagem', 1399, '🩹', 'Curativos, antissépticos, instrumentos e estojo organizador resistente.', ['Completo', 'Estojo rígido'], 'frete'],

  // ===== FERRAMENTAS =====
  ['ferramentas', 'Furadeira de Impacto Bosch 650W com Maleta', 1499, '🛠️', '650W, 13mm, velocidade variável e reversão, ideal para concreto, madeira e metal.', ['650W', '13mm', 'Maleta'], 'mais'],
  ['ferramentas', 'Parafusadeira e Furadeira Makita a Bateria 18V', 1899, '🔧', 'Torque de 35Nm, 2 velocidades, bateria 18V e carregador rápido inclusos.', ['18V', '35Nm', '2 baterias'], 'oferta'],
  ['ferramentas', 'Jogo de Chaves Combinadas Cr-V 26 Peças', 1399, '🔩', 'Aço cromo-vanádio forjado, tamanhos 6mm a 32mm e estojo organizador.', ['26 peças', 'Cr-V'], 'frete'],
  ['ferramentas', 'Escada de Alumínio 6 Degraus com Plataforma', 1599, '🪜', 'Estrutura reforçada, pés antiderrapantes e plataforma superior ampla.', ['6 degraus', 'Alumínio'], 'mais'],
  ['ferramentas', 'Cortador de Grama Elétrico 1200W com Rodas', 1799, '🌿', 'Lâmina de 30cm, altura ajustável em 5 níveis e saco coletor de 25L.', ['1200W', '30cm', '25L'], 'frete'],

  // ===== PETS =====
  ['pets', 'Cama Pet Ortopédica Memória para Cães Grandes', 1499, '🐶', 'Espuma ortopédica que alivia articulações, capa removível e base antiderrapante.', ['Ortopédica', 'Capa removível'], 'mais'],
  ['pets', 'Caixa de Areia Automática para Gatos com Sensor', 1899, '🐱', 'Limpeza automática após o uso, sensor de presença e controle por aplicativo.', ['Automática', 'App', 'Sensor'], 'oferta'],
  ['pets', 'Ração Premium Cães Adultos 15kg + Kit Petiscos', 1399, '🦴', 'Nutrição balanceada com ômega 3 e 6, sem corantes, acompanha petiscos.', ['15kg', 'Premium'], 'frete'],
  ['pets', 'Transportadora Rígida para Pets com Rodinhas', 1399, '🧳', 'Abertura frontal, ventilação lateral, alça retrátil e rodinhas 360°.', ['Rodinhas', 'Abertura frontal'], 'mais'],
  ['pets', 'Fonte de Água para Pets com Filtro e Bomba Silenciosa', 1399, '💧', 'Fluxo contínuo que estimula a hidratação, filtro de carvão e bomba silenciosa.', ['Filtro', 'Silenciosa'], 'frete'],

  // ===== LIVROS E PAPELARIA =====
  ['papelaria', 'E-reader Kindle Paperwhite 16GB à Prova d\'Água', 1599, '📖', 'Tela de 6,8" com luz ajustável, 16GB, IPX8 e bateria que dura semanas.', ['16GB', 'IPX8', '6,8"'], 'mais'],
  ['papelaria', 'Impressora Multifuncional Wi-Fi com Tanque de Tinta', 1899, '🖨️', 'Imprime, copia e digitaliza, conexão Wi-Fi e tanque de tinta de alto rendimento.', ['Wi-Fi', 'Tanque de tinta'], 'oferta'],
  ['papelaria', 'Coleção Literatura Brasileira 12 Volumes Capa Dura', 1399, '📚', 'Clássicos de Machado de Assis, Clarice Lispector, Guimarães Rosa e mais.', ['12 volumes', 'Capa dura'], 'frete'],
  ['papelaria', 'Caderno Moleskine + Caneta Pilot + Estojo Executivo', 1399, '✒️', 'Kit para anotações e presente: caderno capa dura, caneta e estojo.', ['Kit presente', 'Capa dura'], 'mais'],
  ['papelaria', 'Tablet 10" Android 128GB com Caneta e Teclado', 2099, '📝', 'Tela Full HD 10", 128GB, caneta digital e teclado destacável para produtividade.', ['10"', '128GB', 'Caneta + teclado'], 'oferta'],

  // ===== RELÓGIOS E JOIAS =====
  ['relogios', 'Smartwatch Samsung Galaxy Watch6 44mm Bluetooth', 2099, '⌚', 'Monitoramento de saúde, sono e treinos, GPS, tela AMOLED e resistência 5ATM.', ['44mm', '5ATM', 'AMOLED'], 'mais'],
  ['relogios', 'Smartwatch Amazfit GTR 4 GPS 14 Dias de Bateria', 1399, '⌚', 'GPS duplo banda, mais de 150 modos esportivos e bateria de até 14 dias.', ['14 dias', 'GPS', '150+ modos'], 'oferta'],
  ['relogios', 'Relógio Casio G-Shock Resistente a Impactos', 1499, '⌚', 'Resistente a choques e água 200m, cronógrafo e iluminação LED.', ['200m', 'Anti-impacto'], 'frete'],
  ['relogios', 'Relógio Automático Orient Prata Masculino', 1799, '⌚', 'Movimento automático com reserva de 40h, caixa em aço inox e vidro mineral.', ['Automático', 'Aço inox'], 'mais'],
  ['relogios', 'Colar e Brincos Prata 925 com Zircônia', 1399, '💎', 'Joia em prata esterlina 925 com pedras de zircônia e acabamento polido.', ['Prata 925', 'Zircônia'], 'frete'],

  // ===== MÚSICA E INSTRUMENTOS =====
  ['musica', 'Violão Acústico Yamaha F310 com Capa e Palheta', 1399, '🎸', 'Tampo em spruce, corpo dreadnought, som equilibrado e ideal para iniciantes e avançados.', ['Yamaha', 'Dreadnought', 'Capa'], 'mais'],
  ['musica', 'Teclado Digital Casio 61 Teclas com Adaptação', 1599, '🎹', '61 teclas sensíveis ao toque, 600 timbres, acompanhamento automático e USB.', ['61 teclas', '600 timbres'], 'oferta'],
  ['musica', 'Guitarra Elétrica Tagima TG-510 com Amostrador', 1799, '🎸', 'Corpo em basswood, captadores single coil, braço em maple e acabamento clássico.', ['Tagima', 'Single coil', 'Maple'], 'frete'],
  ['musica', 'Microfone de Estúdio Condensador USB com Tripé', 1399, '🎙️', 'Captação cardióide, conexão USB plug-and-play e kit com pop filter e tripé.', ['USB', 'Cardióide', 'Pop filter'], 'mais'],
  ['musica', 'Interface de Áudio 2 Canais 24-bit com Fones', 1499, '🎛️', 'Preamplificadores de baixo ruído, entrada XLR/P10, monitoramento e latência mínima.', ['2 canais', '24-bit', 'XLR'], 'frete']
];

const BADGE_MAP = {
  oferta: { label: 'Oferta', cls: 'badge-oferta' },
  mais:   { label: 'Mais vendido', cls: 'badge-mais' },
  frete:  { label: 'Frete grátis', cls: 'badge-frete' }
};

const PRODUCTS = RAW_PRODUCTS.map((row, index) => {
  const [category, name, price, icon, description, specs, badge] = row;
  const cat = CATEGORIES.find(c => c.id === category);
  const oldPrice = Math.round((price * (1.10 + (index % 4) * 0.04)) / 10) * 10 - 0.01;
  return {
    id: 'P' + String(index + 1).padStart(3, '0'),
    image: 'assets/P' + String(index + 1).padStart(3, '0') + '.jpg',
    category,
    categoryName: cat.name,
    categoryIcon: cat.icon,
    categoryColor: cat.color,
    name,
    price,
    oldPrice,
    icon,
    description,
    specs,
    badge: BADGE_MAP[badge] || BADGE_MAP.mais,
    rating: (4.4 + (index % 6) * 0.1).toFixed(1),
    reviews: 18 + (index * 7) % 340
  };
});
