export const printers = [
  {
    id: 'bambu-x1c',
    brand: 'Bambu Lab',
    model: 'X1 Carbon',
    type: 'CoreXY',
    price: 28999,
    currency: 'Kč',
    buildVolume: { x: 256, y: 256, z: 256 },
    printSpeed: 500,
    enclosure: true,
    autoBedLeveling: true,
    wifi: true,
    pros: ['Vysoká rychlost', 'AI funkce'],
    cons: ['Vyšší cena'],
    officialLink: 'https://bambulab.com/cs/x1-carbon'
  },
  {
    id: 'prusa-mk4',
    brand: 'Prusa',
    model: 'MK4',
    type: 'Bedslinger',
    price: 19990,
    currency: 'Kč',
    buildVolume: { x: 250, y: 210, z: 220 },
    printSpeed: 200,
    enclosure: false,
    autoBedLeveling: true,
    wifi: true,
    pros: ['Spolehlivost', 'Open-source'],
    cons: ['Pomalejší'],
    officialLink: 'https://www.prusa3d.com/cs/product/original-prusa-mk4-2/'
  }
];

export default printers;
