// Development fallback store when MONGODB_URI is not configured in .env yet
let devProducts = [
  {
    _id: "prod-1",
    id: "prod-1",
    name: "Dipzox Gel",
    composition: "Diclofenac Diethylamine, Linseed oil, Methyl Salicylate & Menthol Gel",
    category: "Gel & Ointment",
    packSize: "30 gm",
    description: "Fast-acting topical gel formulation with deep-penetrating anti-inflammatory and analgesic action for joint and muscular pain relief.",
    imageUrl: "/images/products/dipzox-gel.jpg",
    imagePublicId: "local-dipzox-gel",
    isFeatured: true,
    sortOrder: 1,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-2",
    id: "prod-2",
    name: "Cypget Syrup",
    composition: "Cyproheptadine Hcl, Tricholine Citrate & Sorbitol Syrup",
    category: "Syrups & Suspensions",
    packSize: "200 ml",
    description: "Palatable appetite stimulant and hepato-protective oral syrup formulated for healthy digestion and nutritional absorption.",
    imageUrl: "/images/products/cypget-syrup.jpg",
    imagePublicId: "local-cypget-syrup",
    isFeatured: true,
    sortOrder: 2,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-3",
    id: "prod-3",
    name: "Dipzox-AQ",
    composition: "Diclofenac Sodium Injection IP (75 mg/ml)",
    category: "Injections",
    packSize: "10 x 1 ml",
    description: "Sterile aqueous base parenteral formulation for intramuscular and intravenous infusion offering rapid analgesic relief.",
    imageUrl: "/images/products/dipzox-aq.jpg",
    imagePublicId: "local-dipzox-aq",
    isFeatured: true,
    sortOrder: 3,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-4",
    id: "prod-4",
    name: "GET-IT 200",
    composition: "Itraconazole Capsules IP 200 mg",
    category: "Capsules",
    packSize: "10 x 10 Capsules",
    description: "Broad-spectrum systemic antifungal capsule formulated with micro-pellet technology for superior bioavailability and fungal clearance.",
    imageUrl: "/images/products/get-it-200.jpg",
    imagePublicId: "local-get-it-200",
    isFeatured: true,
    sortOrder: 4,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-5",
    id: "prod-5",
    name: "Flukaget-150",
    composition: "Fluconazole Tablets I.P. 150 mg",
    category: "Tablets",
    packSize: "1 x 2 Tablets",
    description: "High-efficacy triazole antifungal solid oral dosage form indicated for superficial and systemic fungal infections.",
    imageUrl: "/images/products/flukaget-150.jpg",
    imagePublicId: "local-flukaget-150",
    isFeatured: true,
    sortOrder: 5,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-6",
    id: "prod-6",
    name: "NIMUGET NEO",
    composition: "Mefenamic Acid & Paracetamol Suspension",
    category: "Syrups & Suspensions",
    packSize: "60 ml",
    description: "Pediatric analgesic and antipyretic oral suspension indicated for acute fever and inflammatory pain conditions.",
    imageUrl: "/images/products/nimuget-neo.jpg",
    imagePublicId: "local-nimuget-neo",
    isFeatured: true,
    sortOrder: 6,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-7",
    id: "prod-7",
    name: "GET-D3 Nano Shot",
    composition: "Cholecalciferol (Vitamin D3) 60,000 IU Oral Solution — Butterscotch Flavour (Sugar Free)",
    category: "Oral Solution / Nano Shot",
    packSize: "4 mini bottles of 5ml each",
    description: "High potency Vitamin D3 nano emulsion technology ensuring rapid systemic absorption and pleasant butterscotch flavor.",
    imageUrl: "/images/products/get-d3-nano-shot.jpg",
    imagePublicId: "local-get-d3-nano-shot",
    isFeatured: true,
    sortOrder: 7,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-8",
    id: "prod-8",
    name: "Moxget-CV 625",
    composition: "Amoxycillin, Potassium Clavulanate & Lactic Acid Bacillus Tablets",
    category: "Tablets",
    packSize: "1 x 10 Tablets",
    description: "Potent broad-spectrum antibacterial formulation enhanced with probiotic Lactic Acid Bacillus to prevent antibiotic-associated dysbiosis.",
    imageUrl: "/images/products/moxget-cv-625.jpg",
    imagePublicId: "local-moxget-cv-625",
    isFeatured: true,
    sortOrder: 8,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-9",
    id: "prod-9",
    name: "DIPZOX-MP",
    composition: "Mefenamic Acid & Paracetamol Suspension",
    category: "Syrups & Suspensions",
    packSize: "60 ml",
    description: "Fast-acting pediatric dual-action suspension formulated for quick temperature reduction and effective relief from childhood pain.",
    imageUrl: "/images/products/dipzox-mp.jpg",
    imagePublicId: "local-dipzox-mp",
    isFeatured: true,
    sortOrder: 9,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-10",
    id: "prod-10",
    name: "DIPZOX-AP",
    composition: "Aceclofenac & Paracetamol Tablets I.P.",
    category: "Tablets",
    packSize: "20 x 10 Tablets",
    description: "Standardized dual NSAID combination solid oral dosage providing sustained anti-inflammatory and pain-relieving action.",
    imageUrl: "/images/products/dipzox-ap.jpg",
    imagePublicId: "local-dipzox-ap",
    isFeatured: true,
    sortOrder: 10,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-11",
    id: "prod-11",
    name: "Kofget-DLS",
    composition: "Levodropropizine & Chlorpheniramine Maleate Syrup",
    category: "Syrups & Suspensions",
    packSize: "100 ml",
    description: "Peripheral antitussive and antihistaminic oral syrup for effective non-sedating relief from dry and irritating cough.",
    imageUrl: "/images/products/kofget-dls.jpg",
    imagePublicId: "local-kofget-dls",
    isFeatured: true,
    sortOrder: 11,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-12",
    id: "prod-12",
    name: "Caldiget-CD3",
    composition: "Methylcobalamin, Benfotiamine, Alpha Lipoic Acid, Folic Acid, Chromium Polynicotinate, Inositol, Pyridoxine Hydrochloride, Vitamin D3 & Calcium Carbonate Tablets",
    category: "Tablets",
    packSize: "10 x 1 x 10 Tablets",
    description: "Comprehensive neurotropic and bone mineralization complex formulated for diabetic neuropathy and comprehensive nerve-bone support.",
    imageUrl: "/images/products/caldiget-cd3.jpg",
    imagePublicId: "local-caldiget-cd3",
    isFeatured: true,
    sortOrder: 12,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-13",
    id: "prod-13",
    name: "FLUGETT",
    composition: "Aceclofenac, Paracetamol, Cetirizine HCl, Phenylephrine Hcl, & Caffeine Tablets",
    category: "Tablets",
    packSize: "20 x 10 Tablets",
    description: "Multi-symptom cold, sinusitis, and flu formulation offering decongestant, antihistaminic, and analgesic-antipyretic relief.",
    imageUrl: "/images/products/flugett-tablets.jpg",
    imagePublicId: "local-flugett-tablets",
    isFeatured: true,
    sortOrder: 13,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-14",
    id: "prod-14",
    name: "Caldiget",
    composition: "Calcium, Magnesium, Zinc & Vitamin D3 Tablets",
    category: "Tablets",
    packSize: "10 x 15 Tablets",
    description: "Essential synergistic mineral and cholecalciferol formulation supporting bone density, joint flexibility, and osteocare health.",
    imageUrl: "/images/products/caldiget-tablets.jpg",
    imagePublicId: "local-caldiget-tablets",
    isFeatured: true,
    sortOrder: 14,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-15",
    id: "prod-15",
    name: "Modfer FCM 500",
    composition: "Ferric Carboxymaltose Injection (500 mg/10ml)",
    category: "Injections",
    packSize: "10 ml Single Dose Vial",
    description: "High-dose intravenous iron complex designed for rapid restoration of hemoglobin and body iron stores in iron deficiency anemia.",
    imageUrl: "/images/products/modfer-injection.jpg",
    imagePublicId: "local-modfer-injection",
    isFeatured: true,
    sortOrder: 15,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-16",
    id: "prod-16",
    name: "GET-D3 Chewable",
    composition: "Cholecalciferol Chewable Tablets (Sugar Free)",
    category: "Tablets",
    packSize: "10 x 1 x 4 Tablets",
    description: "Tasty sugar-free orange-flavored cholecalciferol chewable formulation for convenient once-weekly Vitamin D3 repletion.",
    imageUrl: "/images/products/get-d3-chewable-tablets.jpg",
    imagePublicId: "local-get-d3-chewable-tablets",
    isFeatured: true,
    sortOrder: 16,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-17",
    id: "prod-17",
    name: "Pododin-200",
    composition: "Cefpodoxime Proxetil Tablets IP (200 mg)",
    category: "Tablets",
    packSize: "10 x 10 Tablets",
    description: "Third-generation cephalosporin broad-spectrum oral antibiotic with excellent tissue penetration and high bacterial eradication rate.",
    imageUrl: "/images/products/pododin-200.jpg",
    imagePublicId: "local-pododin-200",
    isFeatured: true,
    sortOrder: 17,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-18",
    id: "prod-18",
    name: "Kofget-BT",
    composition: "Terbutaline Sulphate, Bromhexine Hydrochloride, Guaiphenesin & Menthol Syrup",
    category: "Syrups & Suspensions",
    packSize: "100 ml",
    description: "Quad-action bronchodilator, mucolytic, and expectorant formula indicated for productive wet cough, bronchitis, and chest congestion.",
    imageUrl: "/images/products/kofget-bt.jpg",
    imagePublicId: "local-kofget-bt",
    isFeatured: true,
    sortOrder: 18,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-19",
    id: "prod-19",
    name: "SUCRODIN",
    composition: "Iron Sucrose Injection USP (For I.V. Use Only)",
    category: "Injections",
    packSize: "1 x 5 ml",
    description: "Elemental iron replenishment intravenous formulation for rapid management of severe iron deficiency anemia.",
    imageUrl: "/images/products/sucrodin-injection.jpg",
    imagePublicId: "local-sucrodin-injection",
    isFeatured: true,
    sortOrder: 19,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-20",
    id: "prod-20",
    name: "KOFGET-AM",
    composition: "Ambroxol Hydrochloride, Guaiphenesin, Phenylephrine Hydrochloride and Cetirizine Di-Hydrochloride Syrup",
    category: "Syrups & Suspensions",
    packSize: "100 ml",
    description: "Complete combination antitussive, mucolytic, and expectorant syrup for relieving allergic cough, congestion, and respiratory tract irritation.",
    imageUrl: "/images/products/kofget-am.jpg",
    imagePublicId: "local-kofget-am",
    isFeatured: true,
    sortOrder: 20,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-21",
    id: "prod-21",
    name: "FLUGET",
    composition: "Paracetamol, Phenylephrine Hydrochloride, Diphenhydramine Hydrochloride & Caffeine Tablets",
    category: "Tablets",
    packSize: "20 x 10 Tablets",
    description: "Multi-action night & day cold formula providing prompt relief from headache, nasal congestion, runny nose, and body aches.",
    imageUrl: "/images/products/fluget-tablets.jpg",
    imagePublicId: "local-fluget-tablets",
    isFeatured: true,
    sortOrder: 21,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-22",
    id: "prod-22",
    name: "Pododin-100 Dry Syrup",
    composition: "Cefpodoxime for Oral Suspension IP (with Sterile Water) — Orange Flavour",
    category: "Dry Syrup",
    packSize: "15g / 30ml (with Sterile Water)",
    description: "Pediatric reconstitutable dry suspension antibiotic offering potent action against respiratory, ENT, and pediatric bacterial infections.",
    imageUrl: "/images/products/pododin-100-dry-syrup.jpg",
    imagePublicId: "local-pododin-100-dry-syrup",
    isFeatured: true,
    sortOrder: 22,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-23",
    id: "prod-23",
    name: "CALDIGET Suspension",
    composition: "Calcium Carbonate, Zinc, Vitamin D3 & Magnesium Suspension",
    category: "Syrups & Suspensions",
    packSize: "200 ml",
    description: "Highly absorbable liquid calcium suspension enriched with essential trace minerals for childhood growth and bone remodeling.",
    imageUrl: "/images/products/caldiget-suspension.jpg",
    imagePublicId: "local-caldiget-suspension",
    isFeatured: true,
    sortOrder: 23,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-24",
    id: "prod-24",
    name: "MODFER-XT",
    composition: "Ferrous Ascorbate & Folic Acid with Zinc Tablets",
    category: "Tablets",
    packSize: "10 x 10 Tablets",
    description: "Advanced haematinic formula pairing elemental iron with bio-available zinc and folic acid for pregnancy and nutritional anemia management.",
    imageUrl: "/images/products/modfer-xt-tablets.jpg",
    imagePublicId: "local-modfer-xt-tablets",
    isFeatured: true,
    sortOrder: 24,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-25",
    id: "prod-25",
    name: "DIPZOX-P",
    composition: "Piroxicam Injection (For I.M. Use Only)",
    category: "Injections",
    packSize: "10 x 2 ml Ampoules",
    description: "Long-acting potent oxicam non-steroidal anti-inflammatory parenteral solution for severe inflammatory musculoskeletal disorders.",
    imageUrl: "/images/products/dipzox-p-injection.jpg",
    imagePublicId: "local-dipzox-p-injection",
    isFeatured: true,
    sortOrder: 25,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-26",
    id: "prod-26",
    name: "MODOGYL-PLUS",
    composition: "Norfloxacin & Tinidazole Tablets",
    category: "Tablets",
    packSize: "10 x 10 Tablets",
    description: "Broad-spectrum antibacterial and antiprotozoal fixed-dose combination for effective management of gastrointestinal and diarrheal infections.",
    imageUrl: "/images/products/modogyl-plus-tablets.jpg",
    imagePublicId: "local-modogyl-plus-tablets",
    isFeatured: true,
    sortOrder: 26,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-27",
    id: "prod-27",
    name: "FLUGET Suspension",
    composition: "Paracetamol, Chlorpheniramine Maleate & Phenylephrine HCl Suspension",
    category: "Syrups & Suspensions",
    packSize: "60 ml",
    description: "Pediatric cold, fever, and nasal decongestant syrup designed for quick symptom relief and peaceful sleep in children.",
    imageUrl: "/images/products/fluget-suspension.jpg",
    imagePublicId: "local-fluget-suspension",
    isFeatured: true,
    sortOrder: 27,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-28",
    id: "prod-28",
    name: "DIPZOX-AP Suspension",
    composition: "Aceclofenac & Paracetamol Oral Suspension",
    category: "Syrups & Suspensions",
    packSize: "60 ml",
    description: "Pediatric palatable anti-inflammatory, analgesic, and antipyretic oral liquid formulation.",
    imageUrl: "/images/products/dipzox-ap-suspension.jpg",
    imagePublicId: "local-dipzox-ap-suspension",
    isFeatured: true,
    sortOrder: 28,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-29",
    id: "prod-29",
    name: "Pododin-CV Dry Syrup",
    composition: "Cefpodoxime & Potassium Clavulanate Oral Suspension (with Sterile Water) — Orange Flavour",
    category: "Dry Syrup",
    packSize: "3.6g / 30ml (with Sterile Water)",
    description: "High-grade beta-lactamase resistant pediatric dry syrup antibiotic formulation for complicated bacterial infections.",
    imageUrl: "/images/products/pododin-cv-dry-syrup.jpg",
    imagePublicId: "local-pododin-cv-dry-syrup",
    isFeatured: true,
    sortOrder: 29,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-30",
    id: "prod-30",
    name: "Caldiget-K2",
    composition: "Calcium Citrate Malate, Calcitriol, Vitamin K27 & Zinc Oxide Soft Gelatin Capsules",
    category: "Capsules",
    packSize: "10 x 10 Soft Gelatin Capsules",
    description: "Advanced orthopedic softgel formulation engineered to guide calcium directly to bones while preventing arterial calcification.",
    imageUrl: "/images/products/caldiget-k2-capsules.jpg",
    imagePublicId: "local-caldiget-k2-capsules",
    isFeatured: true,
    sortOrder: 30,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-31",
    id: "prod-31",
    name: "Abogab-M",
    composition: "Methylcobalamin & Gabapentin Tablets",
    category: "Tablets",
    packSize: "10 x 10 Tablets",
    description: "Neuropathic pain and peripheral neuropathy combination tablet pairing nerve-regenerating methylcobalamin with gabapentinoid pain modulation.",
    imageUrl: "/images/products/abogab-m-tablets.jpg",
    imagePublicId: "local-abogab-m-tablets",
    isFeatured: true,
    sortOrder: 31,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-32",
    id: "prod-32",
    name: "Modfer Suspension",
    composition: "Ferrous Ascorbate & Folic Acid Suspension IP",
    category: "Syrups & Suspensions",
    packSize: "200 ml",
    description: "Highly bioavailable iron-folate haematinic syrup formulated for iron-deficiency anaemia management in adults and children.",
    imageUrl: "/images/products/modfer-suspension.jpg",
    imagePublicId: "local-modfer-suspension",
    isFeatured: true,
    sortOrder: 32,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-33",
    id: "prod-33",
    name: "DIPZOX SP",
    composition: "Aceclofenac, Paracetamol & Serratiopeptidase Tablets",
    category: "Tablets",
    packSize: "10 x 10 Tablets",
    description: "Triple-action anti-inflammatory, analgesic, and proteolytic enzyme tablet for post-surgical inflammation, musculoskeletal pain and oedema.",
    imageUrl: "/images/products/dipzox-sp-tablets.jpg",
    imagePublicId: "local-dipzox-sp-tablets",
    isFeatured: true,
    sortOrder: 33,
    createdAt: new Date().toISOString()
  },
  {
    _id: "prod-34",
    id: "prod-34",
    name: "UT-MOD Syrup",
    composition: "An Ayurvedic Proprietary Medicine — Uterine Tonic (Sugar Free)",
    category: "Syrups & Suspensions",
    packSize: "200 ml",
    description: "100% herbal, sugar-free Ayurvedic uterine tonic for menstrual irregularities, leucorrhoea, and female reproductive wellness.",
    imageUrl: "/images/products/ut-mod-syrup.jpg",
    imagePublicId: "local-ut-mod-syrup",
    isFeatured: true,
    sortOrder: 34,
    createdAt: new Date().toISOString()
  }
];

export function getDevProducts() {
  return [...devProducts];
}

export function addDevProduct(product) {
  const newProduct = {
    ...product,
    _id: product._id || `dev-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString()
  };
  devProducts.unshift(newProduct);
  return newProduct;
}

export function updateDevProduct(id, updates) {
  const index = devProducts.findIndex(p => p._id === id || p.id === id);
  if (index !== -1) {
    devProducts[index] = { ...devProducts[index], ...updates, updatedAt: new Date().toISOString() };
    return devProducts[index];
  }
  return null;
}

export function deleteDevProduct(id) {
  const index = devProducts.findIndex(p => p._id === id || p.id === id);
  if (index !== -1) {
    const deleted = devProducts.splice(index, 1);
    return deleted[0];
  }
  return null;
}
