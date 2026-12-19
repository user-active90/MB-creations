# MB Creations — skincare e-commerce

A Next.js App Router starter store with MongoDB Atlas, Cloudinary uploads, admin authentication, product CRUD, cart, checkout/order creation, inventory decrement, and order status management.

## Modules
1. Customer storefront and searchable product catalog.
2. Product detail and inventory-aware add-to-cart.
3. Cart and customer checkout (cash/manual confirmation workflow).
4. Admin dashboard: product CRUD, Cloudinary image upload, order management, sales/order summary.

## Requirements
- Node.js 20.9 or newer (includes npm)
- MongoDB Atlas cluster and database user
- Cloudinary account
- GitHub and Vercel accounts for deployment

## Local setup
1. Install Node.js LTS from https://nodejs.org/ and restart VS Code/PowerShell.
2. In this folder run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and fill in all values. Do not commit `.env.local`.
4. Use a strong unique `ADMIN_PASSWORD` and a random `AUTH_SECRET` (32+ characters). For a bcrypt password hash, run `node -e "require('bcryptjs').hash('YOUR_PASSWORD',12).then(console.log)"` and put the resulting hash in `ADMIN_PASSWORD`.
5. Run `npm run dev` and open http://localhost:3000.
6. Open http://localhost:3000/admin/login to manage the store.

## MongoDB Atlas
Create a free cluster, create a database user, allow your development IP in Network Access, and copy the Node.js connection string. Replace the username/password placeholders and use database name `mbcreations`.

## Cloudinary
In Cloudinary Dashboard, copy Cloud Name, API Key, and API Secret into `.env.local`. Product uploads are restricted to authenticated admins and 5 MB image files.

## Deploy to Vercel
1. Push this project to a new GitHub repository.
2. Import that repository in Vercel.
3. Add every variable from `.env.example` in Vercel → Project → Settings → Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to your production URL.
4. Deploy. Redeploy after changing environment variables.

## Notes before production
- Checkout currently creates an order with customer contact details and supports manual/COD confirmation; no payment gateway is integrated.
- Add rate limiting, email/SMS notifications, privacy/terms/return pages, and an audited admin-user system before a high-volume production launch.
- For a real production checkout, consider using MongoDB transactions for stock reservation and order creation (requires a replica set, as Atlas provides).
- Keep secrets only in environment variables. Never expose Cloudinary API secret or MongoDB URI in client code.

## Seed the 50-product MBCreations catalogue

1. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
2. Make sure your MongoDB Atlas network access allows your current IP address.
3. In the project root, run `npm install`.
4. Run `npm run seed:products`.

The seed script creates or updates 50 sample catalogue records in MongoDB and uploads their sample product photos to the `mbcreations/products` folder in Cloudinary. Running it again updates the same 50 records by slug rather than creating duplicates. Existing stock counts are preserved.

The catalogue names, descriptions, and PKR prices are demo content. They are not evidence that products are manufactured, tested, or approved for sale. SPF claims and ingredient lists must be checked against the actual finished product and valid testing before publishing them commercially.

## Shopping bag

The site has a slide-out shopping bag. Use the Bag button in the header to open it; adding a product opens it automatically. Cart contents are stored in the visitor's browser local storage and the checkout page submits an order to the existing `/api/orders` endpoint.
