# Deployment Guide: Grupo Ambiental Sur

This guide explains how to deploy your Vite React application to the web using **Vercel** for hosting, **GitHub** for source control, and **Cloudflare** or **DonWeb** for DNS management.

---

## Step 1: Push Code to GitHub

Since Vercel automatically deploys every change you push to your repository, it is best to put your code on GitHub first.

1. Create a new repository on GitHub named `grupoambientalsur` (either public or private).
2. Initialize and push your local directory to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit with adapted grupoambientalsur website"
   git branch -M main
   git remote add origin https://github.com/yourusername/grupoambientalsur.git
   git push -u origin main
   ```

---

## Step 2: Deploy on Vercel

Vercel is the recommended hosting provider for this tech stack (React 19, Vite 7, TypeScript).

1. Go to [Vercel](https://vercel.com/) and sign up or log in using your GitHub account.
2. Click **Add New** → **Project**.
3. Import the `grupoambientalsur` repository you just created.
4. In the **Configure Project** step:
   - **Framework Preset**: Vite (automatically detected).
   - **Build and Output Settings**: Keep defaults (Build command: `tsc -b && vite build`, Output directory: `dist`).
   - **Environment Variables**: Add the variables from your `.env` file:
     - `VITE_SITE_NAME`: `Grupo Ambiental Sur`
     - `VITE_SITE_URL`: `https://www.grupoambientalsur.com.ar`
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`
     - `VITE_WHATSAPP_NUMBER`
     - `VITE_CONTACT_EMAIL`
5. Click **Deploy**. Vercel will build the project and provide a default `.vercel.app` subdomain (e.g., `grupoambientalsur.vercel.app`).

---

## Step 3: Configure Custom Domains (DonWeb & Cloudflare)

Since your domains (`grupoambientalsur.com` and `grupoambientalsur.com.ar`) are registered in **DonWeb**, you have two ways to configure the DNS:

### Option A: Cloudflare DNS (Highly Recommended)
Using Cloudflare as your DNS manager improves speed, security, and provides free SSL.

#### 1. Add Domain to Cloudflare
- Create a free account on [Cloudflare](https://www.cloudflare.com/).
- Click **Add a Site** and enter `grupoambientalsur.com.ar` (and/or `grupoambientalsur.com`).
- Cloudflare will scan your existing DNS records and then give you two Nameservers (e.g., `alice.ns.cloudflare.com` and `bob.ns.cloudflare.com`).

#### 2. Update Nameservers in DonWeb
- Log in to your **DonWeb** dashboard.
- Go to your domains management panel and choose to delegate DNS/Nameservers.
- Replace the current Nameservers with the ones provided by Cloudflare.
- *Note: Nameserver propagation can take up to 24 hours (usually takes 1-2 hours).*

#### 3. Connect Domains to Vercel
- Go to your project settings in Vercel: **Settings** → **Domains**.
- Add `www.grupoambientalsur.com.ar` (it will suggest redirecting `grupoambientalsur.com.ar` to it, accept this option).
- Vercel will provide the required DNS records. They will look like this:
  - For the **apex domain** (`grupoambientalsur.com.ar`): An **A Record** pointing to Vercel's IP: `76.76.21.21`.
  - For the **subdomain** (`www.grupoambientalsur.com.ar`): A **CNAME Record** pointing to `cname.vercel-dns.com`.

#### 4. Add DNS Records in Cloudflare
- Go to your Cloudflare dashboard under your domain → **DNS** → **Records**.
- Add the records provided by Vercel:
  - **A Record**: Name: `@`, IPv4 Address: `76.76.21.21`, Proxy Status: **DNS Only** (turn off proxy cloud icon for SSL resolution).
  - **CNAME Record**: Name: `www`, Target: `cname.vercel-dns.com`, Proxy Status: **DNS Only** (turn off proxy cloud icon).

---

### Option B: DonWeb Direct DNS (Simple but basic)
If you do not want to use Cloudflare, you can configure the DNS records directly inside DonWeb.

1. Go to your Vercel project **Settings** → **Domains**.
2. Add your domains (e.g. `www.grupoambientalsur.com.ar`).
3. Log in to **DonWeb**, go to **DNS Zone Manager** (or *Zona DNS*) for your domain.
4. Add/edit the following records:
   - **A Record**: Hostname: `@` (or empty), Value: `76.76.21.21`
   - **CNAME Record**: Hostname: `www`, Value: `cname.vercel-dns.com`

---

## Step 4: Verification
Once the DNS records propagate:
- Vercel will automatically generate SSL certificates for both domains.
- Your site will be online at `https://www.grupoambientalsur.com.ar`!
