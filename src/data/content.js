// ALL EDITABLE CONTENT LIVES HERE. Replace placeholders with the owner's real details.
export const brand = {
  name: 'Le Fressa & Choco',
  instagram: 'https://www.instagram.com/fressanchoco/',
  handle: '@fressanchoco',
  address: '[Cafe address — to be provided]',
  mapsUrl: '',            // paste Google Maps link
  phone: '[Contact number — to be provided]',
  phoneRaw: '',           // e.g. +91XXXXXXXXXX
  whatsapp: '',           // digits only with country code, e.g. 91XXXXXXXXXX
  email: '',
  hours: [['Monday – Friday', '[Opening hours]'], ['Saturday – Sunday', '[Opening hours]']],
}
export const waLink = brand.whatsapp ? `https://wa.me/${brand.whatsapp}` : '#contact'
export const mapLink = brand.mapsUrl || '#contact'
// Demo products — NOT the official menu. Names, copy and prices are placeholders.
export const desserts = [
  { id: 1, name: 'Classic Chocolate Bowl', desc: 'Soft cake crumble, glossy chocolate and a creamy scoop.', price: 'Price TBD', scoop: '#9b6b53', bg: '#FFD6E9' },
  { id: 2, name: 'Brownie Overload', desc: 'Rich brownie pieces stacked high, sealed under melted chocolate.', price: 'Price TBD', scoop: '#6b3a28', bg: '#FFE3F0' },
  { id: 3, name: 'Choco Crunch Bowl', desc: 'Crisp chocolate chunks over a smooth, cold centre.', price: 'Price TBD', scoop: '#c99a7a', bg: '#FFF0F6' },
  { id: 4, name: 'Ice Cream Chocolate Bowl', desc: 'A cloud of ice cream with a slow chocolate pour.', price: 'Price TBD', scoop: '#f3dccb', bg: '#FFD6E9' },
  { id: 5, name: 'Signature Fressa Bowl', desc: 'Our house favourite, built the way we like it best.', price: 'Price TBD', scoop: '#f7a8cf', bg: '#FFE3F0' },
]
export const prepSteps = [
  ['An empty pink bowl', 'Every bowl starts as a blank canvas.', 0],
  ['Melted chocolate', 'A slow pour of glossy, warm chocolate.', .06],
  ['Brownie crumble', 'Fresh brownie pieces tumble in.', .27],
  ['A scoop of joy', 'One generous scoop lands on top.', .5],
  ['The chocolate pour', 'Sauce runs over, down, and everywhere it should.', .74],
  ['Ready to smile', 'Made with love. Served with chocolate.', .94],
]
export const gallery = [
  { cls: 'col-span-2 row-span-2', bg: '#F58BC1', fg: '#35120F', big: 'Freshly Crafted.', small: 'Made to make you smile.' },
  { cls: '', bg: '#35120F', fg: '#FFD6E9', big: 'Cake Bowls', small: '' },
  { cls: 'row-span-2', bg: '#FFD6E9', fg: '#35120F', big: 'Every bowl has a story.', small: 'and we are ready to share ours.' },
  { cls: '', bg: '#FFF8F2', fg: '#5B281C', big: 'Desserts', small: '' },
  { cls: 'col-span-2', bg: '#5B281C', fg: '#FFF0F6', big: 'Less noise. More chocolate.', small: '' },
  { cls: '', bg: '#F58BC1', fg: '#FFF0F6', big: '& more', small: '' },
  { cls: '', bg: '#FFF0F6', fg: '#35120F', big: 'One spoon.', small: 'Endless happiness.' },
]
