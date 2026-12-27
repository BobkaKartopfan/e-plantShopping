// A plant can belong to more than one category.
const plants = [
  {
    id: 'snake', name: 'Snake Plant', cost: '$15',
    image: './images/snake.jpg',
    description: 'A slow grower with upright leaves. Let the soil dry between waterings.',
  },
  {
    id: 'spider', name: 'Spider Plant', cost: '$12',
    image: './images/spider.jpg',
    description: 'Striped leaves arch over the pot and send out tiny new plants.',
  },
  {
    id: 'peace', name: 'Peace Lily', cost: '$18',
    image: './images/peace.jpg',
    description: 'White blooms stand out against a fan of deep green leaves.',
  },
  {
    id: 'fern', name: 'Boston Fern', cost: '$20',
    image: './images/fern.jpg',
    description: 'Soft, arching fronds spill over the pot. Give this fern a humid spot.',
  },
  {
    id: 'rubber', name: 'Rubber Plant', cost: '$17',
    image: './images/rubber.jpg',
    description: 'Broad leaves grow along a single upright stem. Give it a spot near a bright window.',
  },
  {
    id: 'aloe', name: 'Aloe Vera', cost: '$14',
    image: './images/aloe.jpg',
    description: 'A sculptural succulent with thick leaves and a love of sunshine.',
  },
  {
    id: 'lavender', name: 'Lavender', cost: '$20',
    image: './images/lavender.jpg',
    description: 'Purple flower spikes rise above fragrant silver-green foliage.',
  },
  {
    id: 'jasmine', name: 'Jasmine', cost: '$18',
    image: './images/jasmine.jpg',
    description: 'Small white flowers fill a sunny room with a sweet fragrance.',
  },
  {
    id: 'rosemary', name: 'Rosemary', cost: '$15',
    image: './images/rosemary.jpg',
    description: 'An evergreen herb with aromatic, needle-like leaves.',
  },
  {
    id: 'mint', name: 'Mint', cost: '$12',
    image: './images/mint.jpg',
    description: 'Fresh, crinkled leaves are perfect for a pot on the kitchen sill.',
  },
  {
    id: 'balm', name: 'Lemon Balm', cost: '$14',
    image: './images/balm.jpg',
    description: 'Brush the soft green leaves to release a bright citrus scent.',
  },
  {
    id: 'hyacinth', name: 'Hyacinth', cost: '$22',
    image: './images/hyacinth.jpg',
    description: 'Tall clusters of pink flowers have a sweet spring fragrance.',
  },
  {
    id: 'oregano', name: 'Oregano', cost: '$10',
    image: './images/oregano.jpg',
    description: 'A compact herb with small, rounded leaves and a peppery aroma.',
  },
  {
    id: 'marigold', name: 'Marigold', cost: '$8',
    image: './images/marigold.jpg',
    description: 'Ruffled orange flowers bring bold color to sunny windows.',
  },
  {
    id: 'geranium', name: 'Geraniums', cost: '$20',
    image: './images/geranium.jpg',
    description: 'Vivid red flower clusters sit above softly scalloped leaves.',
  },
  {
    id: 'basil', name: 'Basil', cost: '$9',
    image: './images/basil.jpg',
    description: 'A fragrant kitchen favorite with tender, bright green leaves.',
  },
  {
    id: 'catnip', name: 'Catnip', cost: '$13',
    image: './images/catnip.jpg',
    description: 'A bushy member of the mint family with soft, toothed foliage.',
  },
  {
    id: 'echinacea', name: 'Echinacea', cost: '$16',
    image: './images/echinacea.jpg',
    description: 'Pink petals surround a coppery cone on each tall flower.',
  },
  {
    id: 'peppermint', name: 'Peppermint', cost: '$13',
    image: './images/peppermint.jpg',
    description: 'Pick a few leaves for mint tea or leave the stems to trail over the pot.',
  },
  {
    id: 'chamomile', name: 'Chamomile', cost: '$15',
    image: './images/chamomile.jpg',
    description: 'Small, daisy-like flowers bloom above feathery foliage.',
  },
  {
    id: 'calendula', name: 'Calendula', cost: '$12',
    image: './images/calendula.jpg',
    description: 'Bright golden petals open in the morning sun.',
  },
  {
    id: 'zz', name: 'ZZ Plant', cost: '$25',
    image: './images/zz.jpg',
    description: 'Glossy leaflets on arching stems thrive with infrequent watering.',
  },
  {
    id: 'pothos', name: 'Pothos', cost: '$10',
    image: './images/pothos.jpg',
    description: 'Long vines with heart-shaped leaves. Try growing it on a shelf.',
  },
  {
    id: 'cast-iron', name: 'Cast Iron Plant', cost: '$20',
    image: './images/cast-iron.jpg',
    description: 'Long, dark green leaves grow well in a shady room.',
  },
  {
    id: 'succulents', name: 'Succulents', cost: '$18',
    image: './images/succulents.jpg',
    description: 'Compact rosettes store water in their plump, colorful leaves.',
  },
  {
    id: 'aglaonema', name: 'Aglaonema', cost: '$22',
    image: './images/aglaonema.jpg',
    description: 'Patterned leaves bring some color to a spot away from direct sun.',
  },
]

export const plantById = Object.fromEntries(plants.map(plant => [plant.id, plant]))
