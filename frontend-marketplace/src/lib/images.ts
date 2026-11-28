// Imágenes reales (sitios oficiales de cada marca) para el hero y las categorías
export const IMAGES = {
  laptop: 'https://p1-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-e-series/21T0008EUS/lenovo-thinkpad.jpg',
  phone: 'https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a155fzkgafb/gallery/africa-en-galaxy-a15-sm-a155-sm-a155fzkgafb-539432444?$1164_776_PNG$',
  headphones: 'https://sony.scene7.com/is/image/sonyglobalsolutions/wh-ch520_Primary_image?$S7Product$&fmt=png-alpha',
  watch: 'https://i02.appmifile.com/828_operatorx_operatorx_opx/26/09/2024/e4477095ab705aced7ac8236670d4fde.png',
  mouse: 'https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/2025-update-assets/m185-grey-top-angle-1.png',
  controller: 'https://cms-assets.xboxservices.com/assets/62/96/62965c6a-429c-47b1-b901-ff69a6081d43.jpg?n=Xbox-Wireless-Controller_Image-Hero-768_Black_1920x831_03.jpg',
  speaker: 'https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw5c7592a2/1_JBL_FLIP6_HERO_GREEN_29399_x1.png?sw=535&sh=535',
  jblHeadphones: 'https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwc615b0a2/01.JBL_Tune_720BT_ProductImage_Hero_Blue.png?sw=535&sh=535',
};

export function categoryImage(name?: string | null): string | null {
  const n = (name || '').toLowerCase();
  if (n.includes('laptop')) return IMAGES.laptop;
  if (n.includes('audio')) return IMAGES.headphones;
  if (n.includes('wear')) return IMAGES.watch;
  if (n.includes('acces')) return IMAGES.mouse;
  if (n.includes('gam')) return IMAGES.controller;
  if (n.includes('celu') || n.includes('phone')) return IMAGES.phone;
  return null;
}
