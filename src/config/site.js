// Primary navigation: anchors match the target page architecture in .superdesign/design-system.md.
export const NAV_LINKS = [
  ['Residences', '#residences'],
  ['Lifestyle', '#lifestyle'],
  ['Investment', '#investment'],
  ['Contact', '#contact'],
]

// TODO(client): replace with the real sales number in international format, digits only (e.g. '3556XXXXXXXX').
export const WHATSAPP_NUMBER = ''
export const WHATSAPP_MESSAGE = 'Hello, I would like to learn more about The Ionis Grand residences.'
export const whatsappHref = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
