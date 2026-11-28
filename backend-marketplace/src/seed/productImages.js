// Imágenes reales (sitios oficiales de cada marca) asignadas por nombre de producto
const PRODUCT_IMAGES = [
  [/ideapad|laptop/i, 'https://p1-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-e-series/21T0008EUS/lenovo-thinkpad.jpg'],
  [/m185/i, 'https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/2025-update-assets/m185-grey-top-angle-1.png'],
  [/g203/i, 'https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/refreshed-g203/2025-update/g203-mouse-top-angle-black-gallery-1.png'],
  [/kumara|redragon/i, 'https://redragonshop.com/cdn/shop/products/redragonk552.png?v=1762457824'],
  [/monitor/i, 'https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/767390fa-2041-4842-91d9-647f245d5f78/24MR400-B_gallery_01_3000x3000?io=transform:fill,width:1536'],
  [/wh-ch520|sony/i, 'https://sony.scene7.com/is/image/sonyglobalsolutions/wh-ch520_Primary_image?$S7Product$&fmt=png-alpha'],
  [/galaxy|smartphone/i, 'https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a155fzkgafb/gallery/africa-en-galaxy-a15-sm-a155-sm-a155fzkgafb-539432444?$1164_776_PNG$'],
  [/band|xiaomi|smartwatch/i, 'https://i02.appmifile.com/828_operatorx_operatorx_opx/26/09/2024/e4477095ab705aced7ac8236670d4fde.png'],
  [/ssd|kingston/i, 'https://cdn.shopify.com/s/files/1/0518/5073/9904/files/ktc-ssd-snv2s-etail-kf-1-1350x550.jpg?v=1662504354'],
  [/c920|webcam/i, 'https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/c920s/gallery/c920s-gallery-1.png'],
  [/flip 6|parlante/i, 'https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw5c7592a2/1_JBL_FLIP6_HERO_GREEN_29399_x1.png?sw=535&sh=535'],
  [/tune 720/i, 'https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwc615b0a2/01.JBL_Tune_720BT_ProductImage_Hero_Blue.png?sw=535&sh=535'],
  [/xbox|mando/i, 'https://cms-assets.xboxservices.com/assets/62/96/62965c6a-429c-47b1-b901-ff69a6081d43.jpg?n=Xbox-Wireless-Controller_Image-Hero-768_Black_1920x831_03.jpg']
];

const imageFor = (nombre) => {
  const match = PRODUCT_IMAGES.find(([regex]) => regex.test(nombre));
  return match ? match[1] : null;
};

module.exports = { imageFor };
