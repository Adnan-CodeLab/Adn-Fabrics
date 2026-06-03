// ===== Config =====
const WHATSAPP = "923001234567";
const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// ===== Translations =====
const T = {
  en: {
    "brand.suffix":"Fabrics",
    "nav.about":"About","nav.categories":"Categories","nav.catalog":"Shades","nav.how":"How to Order","nav.gallery":"Gallery","nav.contact":"Contact","nav.whatsapp":"💬 WhatsApp",
    "hero.badge":"✦ Wholesale & Retail Supplier","hero.title1":"Premium","hero.title2":"Embroidery","hero.title3":"Fabrics","hero.title4":"& Matching Shades",
    "hero.sub":"Tissue, Organza, Base Fabrics and Matching Dupatta Materials — curated for boutiques, designers and embroidery houses.",
    "hero.cta1":"💬 WhatsApp Inquiry","hero.cta2":"View Shades",
    "hero.stat1n":"500+","hero.stat1l":"Shades available","hero.stat2n":"5","hero.stat2l":"Fabric categories","hero.stat3n":"1000+","hero.stat3l":"Happy clients",
    "about.eyebrow":"About ADN","about.title":"Crafting the finest fabric experience",
    "about.sub":"ADN Embroidery Fabrics is a trusted supplier of embroidery base fabrics and matching materials. We serve boutiques, designers and fabric retailers with a curated catalog.",
    "about.f1t":"Curated Catalog","about.f1d":"Hand-picked fabrics in 500+ premium shades, refreshed every season.",
    "about.f2t":"Verified Quality","about.f2d":"Every roll inspected for finish, weight and colour-fastness.",
    "about.f3t":"Made for Artisans","about.f3d":"Designed to work beautifully with hand and machine embroidery.",
    "cat.eyebrow":"Categories","cat.title":"Explore our fabric collection","cat.sub":"Five carefully curated families — each available in our full shade library.",
    "cat.view":"View Available Shades →",
    "cat.Base.name":"Base Fabrics","cat.Base.desc":"Premium base fabrics ideal for embroidery — soft, durable and finely woven.",
    "cat.Tissue.name":"Tissue Fabrics","cat.Tissue.desc":"Lustrous tissue fabrics with a refined sheen for festive collections.",
    "cat.Organza.name":"Organza Fabrics","cat.Organza.desc":"Sheer, light-catching organza for layered embroidery and dupattas.",
    "cat.Dupatta.name":"Dupatta Fabrics","cat.Dupatta.desc":"Statement dupatta materials with elegant drape and finish.",
    "cat.Matching.name":"Matching Materials","cat.Matching.desc":"Precision-matched threads, linings and trims for every shade.",
    "type.All":"All","type.Base":"Base","type.Tissue":"Tissue","type.Organza":"Organza","type.Dupatta":"Dupatta","type.Matching":"Matching",
    "catalog.eyebrow":"Shade Catalog","catalog.title":"Browse our shade library","catalog.sub":"Search by code or name, filter by fabric type, and inquire directly on WhatsApp.",
    "catalog.search":"Search by shade code (e.g. T-101) or name...","catalog.none":"No shades found. Try a different search.",
    "catalog.mto":"Made to order","catalog.fabric":"Fabric","catalog.inquire":"💬 Inquire on WhatsApp",
    "catalog.instock":"In stock","catalog.wamsg":"Hi! I'd like to inquire about shade",
    "how.eyebrow":"How it works","how.title":"Order in 4 simple steps","how.sub":"Designed for busy boutiques and designers — fast, personal and reliable.",
    "how.s1t":"Select shade code","how.s1d":"Browse the catalog and note your favourite shade codes.",
    "how.s2t":"Send on WhatsApp","how.s2d":"Share the codes with us via the WhatsApp inquiry button.",
    "how.s3t":"Receive quotation","how.s3d":"Get a tailored quote with availability and pricing.",
    "how.s4t":"Confirm order","how.s4d":"Confirm & we dispatch your fabrics to your doorstep.",
    "gallery.eyebrow":"Gallery","gallery.title":"A closer look at the craft","gallery.sub":"Fabric closeups, tissue samples, organza textures and shade cards.",
    "why.eyebrow":"Why choose ADN","why.title":"A premium partner for your craft",
    "why.r1t":"Wide range of shades","why.r1d":"500+ shades across 5 categories.",
    "why.r2t":"Quality you can trust","why.r2d":"Inspected, colour-fast & finely finished.",
    "why.r3t":"Matching materials","why.r3d":"Threads & linings to match every shade.",
    "why.r4t":"Fast WhatsApp support","why.r4d":"Replies within minutes, every working day.",
    "why.r5t":"Trusted by businesses","why.r5d":"Boutiques, designers & embroidery shops.",
    "why.r6t":"Reliable dispatch","why.r6d":"Carefully packed and shipped nationwide.",
    "contact.eyebrow":"Get in touch","contact.title":"Visit, call or message us","contact.sub":"We're happy to help with samples, quotations and custom requirements.",
    "contact.phone":"Phone","contact.wa":"WhatsApp","contact.email":"Email","contact.addr":"Shop Address","contact.addrv":"Fabric Market, Main Bazaar, Karachi, Pakistan",
    "footer.tag":"Wholesale & retail supplier of embroidery base fabrics, tissue, organza and matching dupatta materials.",
    "footer.quick":"Quick Links","footer.contact":"Contact","footer.wa":"💬 Chat on WhatsApp","footer.rights":"All rights reserved.",
    "wa.default":"Hello ADN Embroidery Fabrics, I'd like to inquire about your fabrics.",
    "wa.short":"Hi! I'd like to inquire about fabrics.",
  },
  ur: {
    "brand.suffix":"فیبرکس",
    "nav.about":"ہمارے بارے میں","nav.categories":"اقسام","nav.catalog":"شیڈز","nav.how":"آرڈر کیسے کریں","nav.gallery":"گیلری","nav.contact":"رابطہ","nav.whatsapp":"💬 واٹس ایپ",
    "hero.badge":"✦ ہول سیل اور ریٹیل سپلائر","hero.title1":"پریمیم","hero.title2":"ایمبرائیڈری","hero.title3":"فیبرکس","hero.title4":"اور میچنگ شیڈز",
    "hero.sub":"ٹشو، آرگنزا، بیس فیبرک اور میچنگ دوپٹہ میٹریل — بوتیک، ڈیزائنرز اور کڑھائی کے کاریگروں کے لیے منتخب۔",
    "hero.cta1":"💬 واٹس ایپ پر رابطہ","hero.cta2":"شیڈز دیکھیں",
    "hero.stat1n":"+۵۰۰","hero.stat1l":"دستیاب شیڈز","hero.stat2n":"۵","hero.stat2l":"فیبرک اقسام","hero.stat3n":"+۱۰۰۰","hero.stat3l":"خوش گاہک",
    "about.eyebrow":"اے ڈی این کے بارے میں","about.title":"بہترین فیبرک کا تجربہ پیش کرتے ہیں",
    "about.sub":"اے ڈی این ایمبرائیڈری فیبرکس کڑھائی کے بیس فیبرک اور میچنگ میٹریل کا قابلِ اعتماد سپلائر ہے۔ ہم بوتیک، ڈیزائنرز اور فیبرک ریٹیلرز کو منتخب کیٹلاگ پیش کرتے ہیں۔",
    "about.f1t":"منتخب کیٹلاگ","about.f1d":"ہر سیزن میں تازہ ہونے والے +۵۰۰ پریمیم شیڈز۔",
    "about.f2t":"تصدیق شدہ معیار","about.f2d":"ہر تھان فنش، وزن اور رنگ کی پختگی کے لیے چیک کیا جاتا ہے۔",
    "about.f3t":"کاریگروں کے لیے","about.f3d":"ہاتھ اور مشین دونوں کی کڑھائی کے لیے موزوں۔",
    "cat.eyebrow":"اقسام","cat.title":"ہمارا فیبرک کلیکشن دیکھیں","cat.sub":"پانچ منتخب اقسام — ہر ایک ہماری مکمل شیڈ لائبریری میں دستیاب۔",
    "cat.view":"← دستیاب شیڈز دیکھیں",
    "cat.Base.name":"بیس فیبرک","cat.Base.desc":"کڑھائی کے لیے بہترین — نرم، مضبوط اور باریک بنا ہوا فیبرک۔",
    "cat.Tissue.name":"ٹشو فیبرک","cat.Tissue.desc":"شاندار چمک کے ساتھ ٹشو فیبرک، تہواروں کے لیے بہترین۔",
    "cat.Organza.name":"آرگنزا فیبرک","cat.Organza.desc":"روشنی میں چمکتا ہلکا آرگنزا، کڑھائی اور دوپٹوں کے لیے۔",
    "cat.Dupatta.name":"دوپٹہ فیبرک","cat.Dupatta.desc":"نمایاں دوپٹہ میٹریل، خوبصورت گرنے اور فنش کے ساتھ۔",
    "cat.Matching.name":"میچنگ میٹریل","cat.Matching.desc":"ہر شیڈ کے لیے میچنگ دھاگے، استر اور ٹرمز۔",
    "type.All":"تمام","type.Base":"بیس","type.Tissue":"ٹشو","type.Organza":"آرگنزا","type.Dupatta":"دوپٹہ","type.Matching":"میچنگ",
    "catalog.eyebrow":"شیڈ کیٹلاگ","catalog.title":"ہماری شیڈ لائبریری دیکھیں","catalog.sub":"کوڈ یا نام سے تلاش کریں، فیبرک کی قسم منتخب کریں، اور واٹس ایپ پر رابطہ کریں۔",
    "catalog.search":"شیڈ کوڈ (مثلاً T-101) یا نام سے تلاش کریں...","catalog.none":"کوئی شیڈ نہیں ملا۔ کوئی اور تلاش کریں۔",
    "catalog.mto":"آرڈر پر تیار","catalog.fabric":"فیبرک","catalog.inquire":"💬 واٹس ایپ پر رابطہ",
    "catalog.instock":"دستیاب","catalog.wamsg":"السلام علیکم! میں اس شیڈ کے بارے میں معلومات چاہتا ہوں",
    "how.eyebrow":"طریقۂ کار","how.title":"صرف ۴ آسان مراحل میں آرڈر کریں","how.sub":"مصروف بوتیک اور ڈیزائنرز کے لیے — تیز، ذاتی اور قابلِ اعتماد۔",
    "how.s1t":"شیڈ کوڈ منتخب کریں","how.s1d":"کیٹلاگ دیکھیں اور پسندیدہ شیڈ کوڈز نوٹ کریں۔",
    "how.s2t":"واٹس ایپ پر بھیجیں","how.s2d":"واٹس ایپ بٹن کے ذریعے کوڈز ہمیں بھیجیں۔",
    "how.s3t":"قیمت حاصل کریں","how.s3d":"دستیابی اور قیمت کے ساتھ تیار شدہ کوٹیشن حاصل کریں۔",
    "how.s4t":"آرڈر کی تصدیق","how.s4d":"تصدیق کریں اور ہم آپ کے دروازے تک فیبرک پہنچائیں گے۔",
    "gallery.eyebrow":"گیلری","gallery.title":"کاریگری کا قریبی نظارہ","gallery.sub":"فیبرک کی قریبی تصاویر، ٹشو نمونے، آرگنزا اور شیڈ کارڈز۔",
    "why.eyebrow":"اے ڈی این کیوں؟","why.title":"آپ کی کاریگری کے لیے پریمیم پارٹنر",
    "why.r1t":"شیڈز کی وسیع رینج","why.r1d":"۵ اقسام میں +۵۰۰ شیڈز۔",
    "why.r2t":"قابلِ اعتماد معیار","why.r2d":"چیک شدہ، رنگ پختہ اور بہترین فنش۔",
    "why.r3t":"میچنگ میٹریل","why.r3d":"ہر شیڈ کے لیے میچنگ دھاگے اور استر۔",
    "why.r4t":"تیز واٹس ایپ سپورٹ","why.r4d":"ہر کام کے دن منٹوں میں جواب۔",
    "why.r5t":"کاروبار کا اعتماد","why.r5d":"بوتیک، ڈیزائنرز اور کڑھائی کی دکانیں۔",
    "why.r6t":"قابلِ اعتماد ترسیل","why.r6d":"احتیاط سے پیک اور ملک بھر میں ترسیل۔",
    "contact.eyebrow":"ہم سے رابطہ کریں","contact.title":"ملیں، کال کریں یا پیغام بھیجیں","contact.sub":"نمونوں، قیمتوں اور خاص ضروریات کے لیے ہم آپ کی خدمت میں حاضر ہیں۔",
    "contact.phone":"فون","contact.wa":"واٹس ایپ","contact.email":"ای میل","contact.addr":"دکان کا پتہ","contact.addrv":"فیبرک مارکیٹ، مین بازار، کراچی، پاکستان",
    "footer.tag":"کڑھائی کے بیس فیبرک، ٹشو، آرگنزا اور میچنگ دوپٹہ میٹریل کا ہول سیل اور ریٹیل سپلائر۔",
    "footer.quick":"فوری لنکس","footer.contact":"رابطہ","footer.wa":"💬 واٹس ایپ پر بات کریں","footer.rights":"جملہ حقوق محفوظ ہیں۔",
    "wa.default":"السلام علیکم اے ڈی این ایمبرائیڈری فیبرکس، میں آپ کے فیبرک کے بارے میں معلومات چاہتا ہوں۔",
    "wa.short":"السلام علیکم! میں فیبرک کے بارے میں معلومات چاہتا ہوں۔",
  }
};

let LANG = "en";
const t = (k) => (T[LANG] && T[LANG][k]) || T.en[k] || k;

// ===== Data =====
const FABRIC_TYPES = ["Base","Tissue","Organza","Dupatta","Matching"];
const palette = [
  ["Royal Aubergine","#612E51"],["Imperial Gold","#E9B020"],["Ivory Mist","#F5EFE3"],
  ["Champagne","#D9C18F"],["Rose Blush","#C97B86"],["Antique Rose","#9E4B5A"],
  ["Emerald Silk","#1F6B4E"],["Pistachio","#A9C8A0"],["Ocean Teal","#256D7B"],
  ["Sky Pearl","#BFD7E0"],["Midnight Plum","#3A1B33"],["Sandstone","#C9A98A"],
  ["Saffron","#E08A1E"],["Coral Sunset","#E27D60"],["Onyx","#1A1A1A"],
  ["Pearl White","#FBFAF6"],["Mulberry","#7A2E4A"],["Lavender Haze","#B89BC9"],
  ["Bronze","#8C6A3F"],["Olive Sage","#7A8450"],
];
const paletteUr = [
  "شاہی ارغوانی","شاہی سنہری","ہاتھی دانت","شیمپین","گلابی","قدیم گلاب",
  "زمردی ریشم","پستہ","سمندری","آسمانی موتی","نیم شب آلوبخارا","ریتلا",
  "زعفرانی","مرجانی غروب","سیاہ","موتی سفید","شہتوت","لیوینڈر",
  "کانسی","زیتونی"
];
const prefix = {Base:"B",Tissue:"T",Organza:"O",Dupatta:"D",Matching:"M"};
const SHADES = Array.from({length:32},(_,i)=>{
  const [name,color] = palette[i%palette.length];
  const type = FABRIC_TYPES[i%FABRIC_TYPES.length];
  return {code:`${prefix[type]}-${101+i}`,name,nameUr:paletteUr[i%paletteUr.length],type,color,available:i%9!==0};
});

const CAT_IMGS = {
  Base:"https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=800",
  Tissue:"https://images.unsplash.com/photo-1606293459339-aa5d34a7b0e1?w=800",
  Organza:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
  Dupatta:"https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800",
  Matching:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800",
};

const GALLERY = [
  "https://images.unsplash.com/photo-1591367060044-72be36ec48cd?w=1200",
  "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800",
  "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=800",
  "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
  "https://images.unsplash.com/photo-1606293459339-aa5d34a7b0e1?w=800",
  "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800",
];

// ===== State =====
let activeType = "All";
let query = "";

// ===== i18n apply =====
function applyI18n(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ur" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", LANG==="ur");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  // Lang switch active state
  document.querySelectorAll("#langSwitch button").forEach(b => {
    b.classList.toggle("active", b.dataset.setLang === LANG);
  });
  // WA links
  setHref("navWa", t("wa.short"));
  setHref("heroWa", t("wa.short"));
  setHref("contactWa", t("wa.short"));
  setHref("footerWa", t("wa.short"));
  setHref("footerSocialWa", t("wa.short"));
  setHref("fab", t("wa.default"));
  // Re-render dynamic sections
  renderCategories();
  renderChips();
  render();
}

const setHref = (id,msg) => { const el = document.getElementById(id); if(el) el.href = wa(msg); };

// ===== Categories =====
function renderCategories(){
  const grid = document.getElementById("catGrid");
  grid.innerHTML = FABRIC_TYPES.map(type => `
    <article class="cat" data-type="${type}">
      <div class="cat-img"><img src="${CAT_IMGS[type]}" alt="${t('cat.'+type+'.name')}" loading="lazy"/><span class="cat-tag">${t('type.'+type)}</span></div>
      <div class="cat-body">
        <h3>${t('cat.'+type+'.name')}</h3>
        <p>${t('cat.'+type+'.desc')}</p>
        <a class="cat-link" href="#catalog">${t('cat.view')}</a>
      </div>
    </article>
  `).join("");
}

// ===== Gallery =====
document.getElementById("gallery-grid").innerHTML =
  GALLERY.map(src=>`<div><img src="${src}" alt="Fabric gallery" loading="lazy"/></div>`).join("");

// ===== Chips =====
function renderChips(){
  const wrap = document.getElementById("chips");
  wrap.innerHTML = ["All",...FABRIC_TYPES].map(x =>
    `<button class="chip${x===activeType?' active':''}" data-t="${x}">${t('type.'+x)}</button>`
  ).join("");
}

// ===== Catalog =====
function render(){
  const grid = document.getElementById("shadeGrid");
  const list = SHADES.filter(s =>
    (activeType==="All" || s.type===activeType) &&
    (!query || s.code.toLowerCase().includes(query) || s.name.toLowerCase().includes(query) || (s.nameUr||"").includes(query))
  );
  document.getElementById("empty").classList.toggle("hidden", list.length!==0);
  grid.innerHTML = list.map(s => {
    const dispName = LANG==="ur" ? s.nameUr : s.name;
    const msg = `${t('catalog.wamsg')} ${s.code} — ${dispName} (${t('type.'+s.type)}).`;
    return `
    <article class="shade">
      <div class="swatch" style="background:${s.color}">
        <span class="code">${s.code}</span>
        ${!s.available?`<span class="made">${t('catalog.mto')}</span>`:''}
      </div>
      <div class="shade-body">
        <div class="shade-head">
          <div>
            <h3>${dispName}</h3>
            <div class="type">${t('type.'+s.type)} ${t('catalog.fabric')}</div>
          </div>
          <span class="dot ${s.available?'ok':'no'}" title="${s.available?t('catalog.instock'):t('catalog.mto')}"></span>
        </div>
        <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${wa(msg)}">
          ${t('catalog.inquire')}
        </a>
      </div>
    </article>`;
  }).join("");
}

// ===== Events =====
document.getElementById("catGrid").addEventListener("click", e => {
  const card = e.target.closest(".cat"); if(!card) return;
  setActiveType(card.dataset.type);
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
});
document.getElementById("chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if(!b) return;
  setActiveType(b.dataset.t);
});
function setActiveType(x){ activeType = x; renderChips(); render(); }
document.getElementById("searchInput").addEventListener("input", e => {
  query = e.target.value.trim().toLowerCase(); render();
});

// ===== Language switch =====
function setLang(l){
  LANG = l;
  try { localStorage.setItem("adn-lang", l); } catch {}
  applyI18n();
}
document.getElementById("langSwitch").addEventListener("click", e => {
  const b = e.target.closest("button[data-set-lang]"); if(!b) return;
  setLang(b.dataset.setLang);
});

// ===== First-visit modal =====
const modal = document.getElementById("langModal");
modal.addEventListener("click", e => {
  const b = e.target.closest("button[data-lang]"); if(!b) return;
  setLang(b.dataset.lang);
  modal.hidden = true;
});

(function init(){
  let saved = null;
  try { saved = localStorage.getItem("adn-lang"); } catch {}
  if (saved === "en" || saved === "ur") {
    LANG = saved;
    modal.hidden = true;
  } else {
    modal.hidden = false;
  }
  applyI18n();
  document.getElementById("yr").textContent = new Date().getFullYear();
})();
