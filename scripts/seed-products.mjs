import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { readFileSync, existsSync } from 'node:fs';

// Load .env.local without requiring an additional dotenv dependency.
if (existsSync('.env.local')) {
  const envText = readFileSync('.env.local', 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}

const { MONGODB_URI, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
if (!MONGODB_URI) throw new Error('MONGODB_URI is missing from .env.local');
if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  throw new Error('Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local');
}
cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET });

const photos = {
  'Face Wash': 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000&q=85',
  Serum: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=1000&q=85',
  Moisturizer: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000&q=85',
  Sunscreen: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1000&q=85',
  Toner: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1000&q=85',
  'Face Mask': 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1000&q=85',
  'Eye & Lip Care': 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1000&q=85',
  'Body Care': 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000&q=85',
};

// These are sample catalogue concepts and suggested PKR prices, not verified manufactured products.
const catalogue = [
  ['Vitamin C Brightening Face Wash','Face Wash',1250,'A gentle daily cleanser concept that removes everyday surface impurities and leaves skin feeling fresh.','Vitamin C derivative, glycerin'],
  ['Aloe Vera Gentle Cleanser','Face Wash',1100,'A mild-feeling cleanser concept for a simple morning or evening routine.','Aloe vera, glycerin'],
  ['Tea Tree Clarifying Face Wash','Face Wash',1350,'A refreshing cleanser concept for skin that prefers a clean, non-heavy finish.','Tea tree extract, panthenol'],
  ['Hydrating Hyaluronic Cleanser','Face Wash',1450,'A comfortable cleanser concept designed to leave skin feeling soft after rinsing.','Hyaluronic acid, glycerin'],
  ['Charcoal Deep Cleansing Face Wash','Face Wash',1300,'A daily cleansing concept that helps lift away surface dirt and excess oil.','Activated charcoal, glycerin'],
  ['Rose Water Daily Cleanser','Face Wash',1150,'A soft daily cleanser concept with a fresh rose-inspired skincare feel.','Rose water, panthenol'],
  ['Salicylic Acid Face Wash','Face Wash',1500,'A targeted cleanser concept for an oily-skin routine. Introduce exfoliating ingredients gradually.','Salicylic acid, glycerin'],
  ['Vitamin C Glow Serum','Serum',2200,'A lightweight serum concept for a bright-looking, radiant skincare routine.','Vitamin C derivative, hyaluronic acid'],
  ['Niacinamide 10% Serum','Serum',1950,'A lightweight serum concept for the look of balanced, refined skin.','Niacinamide, zinc PCA'],
  ['Hyaluronic Acid Hydration Serum','Serum',2100,'A hydrating serum concept that layers easily under moisturizer.','Hyaluronic acid, glycerin'],
  ['Retinol Night Care Serum','Serum',2500,'An evening serum concept. Retinoids can irritate skin; start slowly and use daytime sunscreen.','Retinol, squalane'],
  ['Salicylic Acid Blemish Serum','Serum',2250,'An exfoliating serum concept for blemish-prone routines. Patch test and avoid combining too many actives.','Salicylic acid, panthenol'],
  ['Peptide Firming Serum','Serum',2750,'A silky serum concept for a smooth, cared-for appearance.','Peptides, glycerin'],
  ['Centella Calming Serum','Serum',2300,'A soothing serum concept for a simple, comfort-focused routine.','Centella asiatica, panthenol'],
  ['Aqua Boost Gel Moisturizer','Moisturizer',1850,'A lightweight gel moisturizer concept for a fresh, hydrated skin feel.','Glycerin, hyaluronic acid'],
  ['Vitamin E Daily Face Cream','Moisturizer',1650,'A daily face cream concept that helps skin feel soft and moisturized.','Vitamin E, shea butter'],
  ['Aloe Vera Hydrating Cream','Moisturizer',1450,'A comfortable moisturizer concept with an aloe-inspired skincare feel.','Aloe vera, glycerin'],
  ['Ceramide Barrier Care Cream','Moisturizer',2250,'A rich moisturizer concept designed to support a comfortable-feeling skin barrier.','Ceramides, cholesterol'],
  ['Night Renewal Moisturizer','Moisturizer',2100,'A nourishing night cream concept for an evening self-care routine.','Squalane, panthenol'],
  ['Oil-Free Matte Moisturizer','Moisturizer',1750,'A light moisturizer concept with a less-shiny finish.','Glycerin, niacinamide'],
  ['Rose Glow Face Cream','Moisturizer',1800,'A soft daily cream concept with a rose-inspired sensorial profile.','Rose extract, vitamin E'],
  ['Sun Shield SPF 50+','Sunscreen',2100,'A daily sunscreen product concept. Only display an SPF rating after validated laboratory testing and regulatory review.','UV filters to be confirmed by manufacturer'],
  ['Invisible Matte Sunscreen SPF 50','Sunscreen',2250,'A lightweight matte sunscreen concept. SPF and broad-spectrum claims require validated testing.','UV filters to be confirmed by manufacturer'],
  ['Aqua Gel Sunscreen SPF 50+','Sunscreen',2350,'A gel-texture sunscreen concept for a lightweight daily feel. SPF claims require laboratory validation.','UV filters to be confirmed by manufacturer'],
  ['Daily Hydrating Sunscreen SPF 40','Sunscreen',1950,'A moisturizing sunscreen concept. Do not publish an SPF number without verified test results.','UV filters to be confirmed by manufacturer'],
  ['Mineral Defense Sunscreen SPF 50','Sunscreen',2500,'A mineral sunscreen concept. SPF and UVA protection must be confirmed by validated testing.','Zinc oxide / titanium dioxide to be confirmed'],
  ['Rose Water Refreshing Toner','Toner',1100,'A refreshing toner concept to use after cleansing.','Rose water, glycerin'],
  ['Green Tea Balancing Toner','Toner',1350,'A light toner concept for a fresh-feeling skincare routine.','Green tea extract, panthenol'],
  ['Niacinamide Pore Care Toner','Toner',1550,'A balancing toner concept for the look of smoother, more refined skin.','Niacinamide, glycerin'],
  ['Hyaluronic Hydrating Toner','Toner',1600,'A moisture-focused toner concept that layers under serum and cream.','Hyaluronic acid, glycerin'],
  ['Aloe Refresh Face Mist','Toner',1200,'A fine-mist concept for a quick refreshing step during the day.','Aloe vera, panthenol'],
  ['Detox Clay Face Mask','Face Mask',1650,'A wash-off clay mask concept for an occasional self-care routine.','Kaolin clay, glycerin'],
  ['Vitamin C Glow Mask','Face Mask',1750,'A creamy mask concept for a refreshed-looking complexion.','Vitamin C derivative, kaolin'],
  ['Charcoal Deep Clean Mask','Face Mask',1600,'A rinse-off charcoal mask concept for an occasional deep-clean feel.','Charcoal, kaolin'],
  ['Gentle Rice Face Scrub','Face Mask',1350,'A gentle physical exfoliator concept. Use lightly and avoid scrubbing irritated skin.','Rice powder, glycerin'],
  ['Hydrating Overnight Mask','Face Mask',2000,'A leave-on mask concept for a moisture-focused night routine.','Hyaluronic acid, squalane'],
  ['Oatmeal Soothing Mask','Face Mask',1500,'A comfort-focused wash-off mask concept for a calm self-care moment.','Colloidal oatmeal, glycerin'],
  ['Caffeine Under Eye Serum','Eye & Lip Care',1850,'A lightweight eye serum concept for a refreshed-looking under-eye area.','Caffeine, hyaluronic acid'],
  ['Peptide Eye Care Cream','Eye & Lip Care',2100,'A moisturizing eye cream concept for delicate-feeling skin around the eyes.','Peptides, squalane'],
  ['Vitamin E Lip Treatment','Eye & Lip Care',850,'A nourishing lip treatment concept for a soft, conditioned feel.','Vitamin E, shea butter'],
  ['Rose Hydrating Lip Balm','Eye & Lip Care',750,'A daily lip balm concept with a soft rose-inspired finish.','Shea butter, castor oil'],
  ['Overnight Lip Sleeping Mask','Eye & Lip Care',1200,'A rich overnight lip mask concept for a moisturized feel by morning.','Squalane, shea butter'],
  ['Shea Butter Body Lotion','Body Care',1750,'A daily body lotion concept that leaves skin feeling soft and comfortable.','Shea butter, glycerin'],
  ['Vitamin C Body Lotion','Body Care',1950,'A lightweight body lotion concept for a smooth, cared-for skin feel.','Vitamin C derivative, vitamin E'],
  ['Cocoa Butter Body Cream','Body Care',1850,'A rich body cream concept for dry-feeling areas.','Cocoa butter, shea butter'],
  ['Coffee Body Scrub','Body Care',1500,'A rinse-off body scrub concept for occasional exfoliation. Use gently.','Coffee grounds, sunflower oil'],
  ['Aloe Vera Body Gel','Body Care',1400,'A cooling-feel body gel concept for a light layer of moisture.','Aloe vera, glycerin'],
  ['Nourishing Hand Cream','Body Care',950,'A handbag-friendly hand cream concept for everyday moisture.','Glycerin, shea butter'],
  ['Gentle Body Wash','Body Care',1250,'A daily body wash concept for a fresh, comfortable shower routine.','Mild surfactants, glycerin'],
  ['Hydrating Body Butter','Body Care',2100,'A rich body butter concept for a soft, moisturized skin feel.','Shea butter, cocoa butter'],
];

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true },
  description: { type: String, required: true }, price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true }, image: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 }, featured: { type: Boolean, default: false }, ingredients: { type: String, default: '' }
}, { timestamps: true });
const Product = mongoose.models.Product || mongoose.model('Product', schema);

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

try {
  await mongoose.connect(MONGODB_URI);
  console.log(`Preparing ${catalogue.length} MBCreations products...`);
  let uploaded = 0;
  for (let i = 0; i < catalogue.length; i++) {
    const [name, category, price, description, ingredients] = catalogue[i];
    const slug = slugify(name);
    const existing = await Product.findOne({ slug });
    let image = existing?.image;
    if (!image || image.includes('images.unsplash.com')) {
      const result = await cloudinary.uploader.upload(photos[category], {
        folder: 'mbcreations/products',
        public_id: `mbc-${String(i + 1).padStart(2, '0')}-${slug}`,
        overwrite: true,
        transformation: [{ width: 1000, height: 1000, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
      });
      image = result.secure_url;
      uploaded++;
    }
    await Product.findOneAndUpdate(
      { slug },
      { $set: { name: `MBCreations ${name}`, slug, description, price, category, image, stock: existing?.stock ?? 30, featured: i < 8, ingredients } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log(`[${i + 1}/${catalogue.length}] Saved ${name}`);
  }
  console.log(`\nDone! ${catalogue.length} products are in MongoDB. ${uploaded} product images uploaded to Cloudinary.`);
} catch (error) {
  console.error('Seed failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
