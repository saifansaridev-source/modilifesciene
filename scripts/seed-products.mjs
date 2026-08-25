/**
 * seed-products.mjs
 * Uploads all 34 MODI LIFESCIENCE products to MongoDB Atlas + Cloudinary.
 * Run: node scripts/seed-products.mjs
 */
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const ProductSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    composition: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Tablets","Syrups & Suspensions","Injections","Capsules","Dry Syrup","Gel & Ointment","Oral Solution / Nano Shot"],
    },
    description:   { type: String, trim: true },
    packSize:      { type: String, trim: true },
    imageUrl:      { type: String, required: true },
    imagePublicId: { type: String, required: true },
    isFeatured:    { type: Boolean, default: false },
    sortOrder:     { type: Number, default: 0 },
  },
  { timestamps: true }
);
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const products = [
  { sortOrder:1,  name:"Dipzox Gel",            composition:"Diclofenac Diethylamine, Linseed Oil, Methyl Salicylate & Menthol Gel",                        category:"Gel & Ointment",            packSize:"30 gm",                           description:"Topical analgesic and anti-inflammatory gel for localized joint and muscle pain relief.",                                           imageFile:"dipzox-gel.jpg" },
  { sortOrder:2,  name:"Cypget Syrup",           composition:"Cyproheptadine HCl, Tricholine Citrate & Sorbitol Syrup",                                      category:"Syrups & Suspensions",      packSize:"200 ml",                          description:"Appetite stimulant and antihistamine syrup for underweight and allergic children.",                                                  imageFile:"cypget-syrup.jpg" },
  { sortOrder:3,  name:"Dipzox-AQ",             composition:"Diclofenac Sodium Injection IP (75 mg/ml) in Aqueous Base",                                    category:"Injections",                packSize:"10 x 1 ml Ampoules",             description:"Aqueous-base parenteral NSAID for acute post-operative and musculoskeletal pain management.",                                       imageFile:"dipzox-aq.jpg" },
  { sortOrder:4,  name:"GET-IT 200",             composition:"Itraconazole Capsules IP 200 mg",                                                              category:"Capsules",                  packSize:"10 x 10 Capsules",               description:"Broad-spectrum triazole antifungal capsules for systemic and dermatophytic fungal infections.",                                     imageFile:"get-it-200.jpg" },
  { sortOrder:5,  name:"Flukaget-150",           composition:"Fluconazole Tablets I.P. 150 mg",                                                             category:"Tablets",                   packSize:"1 x 2 Tablets",                  description:"Systemic triazole antifungal tablet for vaginal candidiasis and oral thrush.",                                                      imageFile:"flukaget-150.jpg" },
  { sortOrder:6,  name:"NIMUGET NEO",            composition:"Mefenamic Acid & Paracetamol Suspension",                                                     category:"Syrups & Suspensions",      packSize:"60 ml",                          description:"Pediatric analgesic and antipyretic suspension for fever and mild pain.",                                                           imageFile:"nimuget-neo.jpg" },
  { sortOrder:7,  name:"GET-D3 Nano Shot",       composition:"Cholecalciferol (Vitamin D3) 60,000 IU Oral Solution",                                        category:"Oral Solution / Nano Shot", packSize:"4 x 5 ml Nano Shot Bottles",     description:"High-potency weekly Vitamin D3 nano-shot for rapid correction of severe deficiency states.",                                       imageFile:"get-d3-nano-shot.jpg" },
  { sortOrder:8,  name:"Moxget-CV 625",          composition:"Amoxycillin, Potassium Clavulanate & Lactic Acid Bacillus Tablets",                           category:"Tablets",                   packSize:"1 x 10 Tablets",                 description:"Augmented penicillin antibiotic with probiotic for respiratory, ENT, and skin infections.",                                        imageFile:"moxget-cv-625.jpg" },
  { sortOrder:9,  name:"DIPZOX-MP",             composition:"Mefenamic Acid & Paracetamol Suspension",                                                     category:"Syrups & Suspensions",      packSize:"60 ml",                          description:"Pediatric antipyretic and analgesic suspension for fever, pain, and dysmenorrhoea.",                                                imageFile:"dipzox-mp.jpg" },
  { sortOrder:10, name:"DIPZOX-AP",             composition:"Aceclofenac & Paracetamol Tablets I.P.",                                                      category:"Tablets",                   packSize:"20 x 10 Tablets",                description:"Dual-action NSAID and analgesic tablets for acute musculoskeletal pain and post-operative discomfort.",                            imageFile:"dipzox-ap.jpg" },
  { sortOrder:11, name:"Kofget-DLS",            composition:"Levodropropizine & Chlorpheniramine Maleate Syrup",                                           category:"Syrups & Suspensions",      packSize:"100 ml",                         description:"Non-drowsy antitussive and antihistamine syrup for productive and allergic cough.",                                                 imageFile:"kofget-dls.jpg" },
  { sortOrder:12, name:"Caldiget-CD3",          composition:"Methylcobalamin, Benfotiamine, Alpha Lipoic Acid & Vitamin D3 Tablets",                       category:"Tablets",                   packSize:"10 x 1 x 10 Tablets",            description:"Advanced neuroprotective combination for diabetic neuropathy and nerve health management.",                                         imageFile:"caldiget-cd3.jpg" },
  { sortOrder:13, name:"FLUGETT",               composition:"Aceclofenac, Paracetamol, Cetirizine, Phenylephrine & Caffeine Tablets",                      category:"Tablets",                   packSize:"20 x 10 Tablets",                description:"Multi-action cold, flu, and pain management tablet for rapid symptomatic relief.",                                                  imageFile:"flugett-tablets.jpg" },
  { sortOrder:14, name:"Caldiget",              composition:"Calcium, Magnesium, Zinc & Vitamin D3 Tablets",                                               category:"Tablets",                   packSize:"10 x 15 Tablets",                description:"Complete bone and mineral nutrition tablet for osteoporosis prevention and joint health.",                                          imageFile:"caldiget-tablets.jpg" },
  { sortOrder:15, name:"Modfer FCM 500",        composition:"Ferric Carboxymaltose Injection 500 mg/10ml",                                                 category:"Injections",                packSize:"10 ml Single Dose Vial",         description:"High-dose IV iron replacement therapy for iron-deficiency anaemia when oral iron is inadequate.",                                  imageFile:"modfer-injection.jpg" },
  { sortOrder:16, name:"GET-D3 Chewable",       composition:"Cholecalciferol Chewable Tablets (Sugar Free) 1000 IU",                                       category:"Tablets",                   packSize:"10 x 1 x 4 Tablets",             description:"Daily chewable Vitamin D3 supplement for bone mineralisation and immune support.",                                                  imageFile:"get-d3-chewable-tablets.jpg" },
  { sortOrder:17, name:"Pododin-200",           composition:"Cefpodoxime Proxetil Tablets IP (200 mg)",                                                    category:"Tablets",                   packSize:"10 x 10 Tablets",                description:"Third-generation oral cephalosporin antibiotic for respiratory, urinary, and skin infections.",                                    imageFile:"pododin-200.jpg" },
  { sortOrder:18, name:"Kofget-BT",             composition:"Terbutaline Sulphate, Bromhexine HCl, Guaiphenesin & Menthol Syrup",                         category:"Syrups & Suspensions",      packSize:"100 ml",                         description:"Bronchodilator and mucolytic cough syrup for obstructive airway disease and productive cough.",                                    imageFile:"kofget-bt.jpg" },
  { sortOrder:19, name:"SUCRODIN",              composition:"Iron Sucrose Injection USP (For I.V. Use Only)",                                              category:"Injections",                packSize:"1 x 5 ml Vial",                  description:"Intravenous iron sucrose formulation for haemodialysis-associated iron deficiency anaemia.",                                        imageFile:"sucrodin-injection.jpg" },
  { sortOrder:20, name:"KOFGET-AM",             composition:"Ambroxol HCl, Guaiphenesin, Phenylephrine HCl & Cetirizine HCl Syrup",                       category:"Syrups & Suspensions",      packSize:"100 ml",                         description:"Comprehensive cold and cough syrup with mucolytic, decongestant, and antihistaminic action.",                                      imageFile:"kofget-am.jpg" },
  { sortOrder:21, name:"FLUGET",                composition:"Paracetamol, Phenylephrine HCl, Diphenhydramine HCl & Caffeine Tablets",                      category:"Tablets",                   packSize:"20 x 10 Tablets",                description:"Fast-acting cold and flu tablet combination for fever, congestion, and runny nose.",                                                 imageFile:"fluget-tablets.jpg" },
  { sortOrder:22, name:"Pododin-100 Dry Syrup", composition:"Cefpodoxime for Oral Suspension IP (Orange Flavour)",                                        category:"Dry Syrup",                 packSize:"30 ml (with Sterile Water)",      description:"Pediatric third-generation cephalosporin dry syrup for bacterial ENT and respiratory infections.",                                 imageFile:"pododin-100-dry-syrup.jpg" },
  { sortOrder:23, name:"CALDIGET Suspension",   composition:"Calcium Carbonate, Zinc Sulphate, Vitamin D3 & Magnesium Hydroxide Suspension",              category:"Syrups & Suspensions",      packSize:"200 ml",                         description:"Palatable calcium and micronutrient suspension for paediatric bone development and growth.",                                        imageFile:"caldiget-suspension.jpg" },
  { sortOrder:24, name:"MODFER-XT",             composition:"Ferrous Ascorbate & Folic Acid with Zinc Tablets",                                           category:"Tablets",                   packSize:"10 x 10 Tablets",                description:"Advanced haematinic formula pairing elemental iron with bio-available zinc and folic acid.",                                        imageFile:"modfer-xt-tablets.jpg" },
  { sortOrder:25, name:"DIPZOX-P",             composition:"Piroxicam Injection (For I.M. Use Only)",                                                     category:"Injections",                packSize:"10 x 2 ml Ampoules",             description:"Long-acting oxicam NSAID parenteral solution for severe inflammatory musculoskeletal disorders.",                                  imageFile:"dipzox-p-injection.jpg" },
  { sortOrder:26, name:"MODOGYL-PLUS",          composition:"Norfloxacin & Tinidazole Tablets",                                                            category:"Tablets",                   packSize:"10 x 10 Tablets",                description:"Broad-spectrum antibacterial and antiprotozoal combination for gastrointestinal and diarrheal infections.",                        imageFile:"modogyl-plus-tablets.jpg" },
  { sortOrder:27, name:"FLUGET Suspension",     composition:"Paracetamol, Chlorpheniramine Maleate & Phenylephrine HCl Suspension",                       category:"Syrups & Suspensions",      packSize:"60 ml",                          description:"Pediatric cold, fever, and nasal decongestant syrup for quick symptom relief.",                                                     imageFile:"fluget-suspension.jpg" },
  { sortOrder:28, name:"DIPZOX-AP Suspension",  composition:"Aceclofenac & Paracetamol Oral Suspension",                                                  category:"Syrups & Suspensions",      packSize:"60 ml",                          description:"Pediatric anti-inflammatory, analgesic, and antipyretic oral liquid formulation.",                                                  imageFile:"dipzox-ap-suspension.jpg" },
  { sortOrder:29, name:"Pododin-CV Dry Syrup",  composition:"Cefpodoxime & Potassium Clavulanate Oral Suspension (Orange Flavour)",                       category:"Dry Syrup",                 packSize:"3.6g / 30ml (with Sterile Water)", description:"Beta-lactamase resistant pediatric dry syrup antibiotic for complicated bacterial infections.",                                   imageFile:"pododin-cv-dry-syrup.jpg" },
  { sortOrder:30, name:"Caldiget-K2",           composition:"Calcium Citrate Malate, Calcitriol, Vitamin K2-7 & Zinc Oxide Soft Gelatin Capsules",        category:"Capsules",                  packSize:"10 x 10 Soft Gelatin Capsules",  description:"Advanced orthopedic softgel directing calcium to bones and preventing arterial calcification.",                                     imageFile:"caldiget-k2-capsules.jpg" },
  { sortOrder:31, name:"Abogab-M",              composition:"Methylcobalamin & Gabapentin Tablets",                                                        category:"Tablets",                   packSize:"10 x 10 Tablets",                description:"Neuropathic pain combination tablet pairing nerve-regenerating methylcobalamin with gabapentinoid pain modulation.",                 imageFile:"abogab-m-tablets.jpg" },
  { sortOrder:32, name:"Modfer Suspension",     composition:"Ferrous Ascorbate & Folic Acid Suspension IP",                                               category:"Syrups & Suspensions",      packSize:"200 ml",                         description:"Highly bioavailable iron-folate haematinic suspension for iron-deficiency anaemia management.",                                     imageFile:"modfer-suspension.jpg" },
  { sortOrder:33, name:"DIPZOX SP",            composition:"Aceclofenac, Paracetamol & Serratiopeptidase Tablets",                                       category:"Tablets",                   packSize:"10 x 10 Tablets",                description:"Triple-action anti-inflammatory, analgesic, and proteolytic enzyme tablet for post-surgical inflammation.",                        imageFile:"dipzox-sp-tablets.jpg" },
  { sortOrder:34, name:"UT-MOD Syrup",          composition:"An Ayurvedic Proprietary Medicine - Uterine Tonic (Sugar Free)",                            category:"Syrups & Suspensions",      packSize:"200 ml",                         description:"100% herbal sugar-free Ayurvedic uterine tonic for menstrual irregularities and female reproductive wellness.",                     imageFile:"ut-mod-syrup.jpg" },
];

async function uploadToCloudinary(localPath, publicId) {
  try {
    const res = await cloudinary.uploader.upload(localPath, {
      public_id: publicId,
      folder: "modilifescience/products",
      overwrite: true,
      resource_type: "image",
    });
    return { url: res.secure_url, publicId: res.public_id };
  } catch (err) {
    console.error(`  Cloudinary failed for ${publicId}:`, err.message);
    return null;
  }
}

async function main() {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) { console.error("MONGODB_URI missing"); process.exit(1); }

  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });
  console.log("Connected!\n");

  await Product.deleteMany({});
  console.log("Cleared existing products.\n");

  let ok = 0, fail = 0;

  for (const p of products) {
    const localImage = path.join(ROOT, "public", "images", "products", p.imageFile);
    const pubId = p.imageFile.replace(/\.(jpg|png)$/, "");
    process.stdout.write(`[${p.sortOrder}/34] ${p.name} ... `);

    let imageUrl = `/images/products/${p.imageFile}`;
    let imagePublicId = `local-${pubId}`;

    if (fs.existsSync(localImage)) {
      const up = await uploadToCloudinary(localImage, pubId);
      if (up) { imageUrl = up.url; imagePublicId = up.publicId; process.stdout.write("Cloudinary OK  "); }
      else { process.stdout.write("Cloudinary FAIL (local URL used)  "); }
    } else {
      process.stdout.write("Image file missing (local URL used)  ");
    }

    try {
      await Product.create({ name:p.name, composition:p.composition, category:p.category,
        description:p.description, packSize:p.packSize, imageUrl, imagePublicId,
        isFeatured:true, sortOrder:p.sortOrder });
      console.log("MongoDB OK");
      ok++;
    } catch (err) {
      console.log("MongoDB FAIL:", err.message);
      fail++;
    }
  }

  console.log(`\nDone: ${ok} uploaded, ${fail} failed.`);
  await mongoose.disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
