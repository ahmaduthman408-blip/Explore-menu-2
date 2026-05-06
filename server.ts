import dotenv from "dotenv";
dotenv.config({ path: '.env.local', override: true });
import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawSupabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseUrl = rawSupabaseUrl.replace(/\/rest\/v1\/?$/, '');
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl || 'https://dummy.supabase.co', supabaseKey || 'dummy');

const USE_SUPABASE = Boolean(supabaseUrl && supabaseKey);
console.log(`Supabase Integration: ${USE_SUPABASE ? 'ENABLED' : 'DISABLED'}`);

// Fallback memory DB
const dbFile = path.join(process.cwd(), 'db.json');
let db: any = { 
  products: [], 
  orders: [], 
  reviews: [], 
  customers: [], 
  settings: { 
    websiteName: 'EXPLORE MENU', 
    logo: '', 
    aboutStory: 'EXPLORE MENU delivers premium, affordable fragrances tailored to your personality and lifestyle.',
    admin: { password: 'Abu Nasir' } 
  } 
};
if (!USE_SUPABASE) {
  if (fs.existsSync(dbFile)) {
    try { db = JSON.parse(fs.readFileSync(dbFile, 'utf8')); } catch (e) {}
  }
}
function saveDb() {
  if (!USE_SUPABASE) fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API Routes
  app.get("/api/products", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (data) {
        data.forEach(d => { d.timerMinutes = d.timer_minutes; }); // backend map
      }
      return res.json(error ? [] : data);
    }
    res.json(db.products);
  });
  app.post("/api/products", async (req, res) => {
    if (USE_SUPABASE) {
      const payload = { ...req.body, timer_minutes: req.body.timerMinutes };
      delete payload.timerMinutes;
      const { data, error } = await supabase.from('products').insert([payload]).select().single();
      if (error) {
        console.error("Supabase insert error:", error);
        return res.status(500).json({ error: error.message, details: error.details, hint: error.hint });
      }
      if (data) data.timerMinutes = data.timer_minutes;
      return res.json(data);
    }
    const product = { id: Date.now().toString(), ...req.body };
    db.products.unshift(product);
    saveDb();
    res.json(product);
  });
  app.put("/api/products/:id", async (req, res) => {
    if (USE_SUPABASE) {
      const payload = { ...req.body, timer_minutes: req.body.timerMinutes };
      delete payload.timerMinutes;
      // Never attempt to update `id`
      delete payload.id;
      delete payload.created_at;
      const { data, error } = await supabase.from('products').update(payload).eq('id', req.params.id).select().single();
      if (error) return res.status(500).json({ error: error.message });
      if (data) data.timerMinutes = data.timer_minutes;
      return res.json(data);
    }
    const index = db.products.findIndex((p: any) => p.id === req.params.id);
    if (index !== -1) {
      db.products[index] = { ...db.products[index], ...req.body };
      saveDb();
      res.json(db.products[index]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });
  app.delete("/api/products/:id", async (req, res) => {
    if (USE_SUPABASE) {
      const { error } = await supabase.from('products').delete().eq('id', req.params.id);
      if (error) return res.status(500).json({ error: error.message });
      return res.json({ success: true });
    }
    db.products = db.products.filter((p: any) => p.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  app.get("/api/orders", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      return res.json(error ? [] : data);
    }
    res.json(db.orders);
  });
  app.post("/api/orders", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('orders').insert([req.body]).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.json(data);
    }
    const order = { id: Date.now().toString(), created_at: new Date().toISOString(), ...req.body };
    db.orders.unshift(order);
    saveDb();
    res.json(order);
  });
  app.put("/api/orders/:id", async (req, res) => {
    if (USE_SUPABASE) {
      const payload = { ...req.body };
      delete payload.id;
      delete payload.created_at;
      const { data, error } = await supabase.from('orders').update(payload).eq('id', req.params.id).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.json(data);
    }
    const index = db.orders.findIndex((p: any) => p.id === req.params.id);
    if (index !== -1) {
      db.orders[index] = { ...db.orders[index], ...req.body };
      saveDb();
      res.json(db.orders[index]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.get("/api/reviews", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
      return res.json(error ? [] : data);
    }
    res.json(db.reviews);
  });
  app.post("/api/reviews", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('reviews').insert([req.body]).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.json(data);
    }
    const review = { id: Date.now().toString(), created_at: new Date().toISOString(), ...req.body };
    db.reviews.unshift(review);
    saveDb();
    res.json(review);
  });
  app.delete("/api/reviews/:id", async (req, res) => {
    if (USE_SUPABASE) {
      const { error } = await supabase.from('reviews').delete().eq('id', req.params.id);
      if (error) return res.status(500).json({ error: error.message });
      return res.json({ success: true });
    }
    db.reviews = db.reviews.filter((r: any) => r.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  app.get("/api/customers", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('orders').select('email, customer_name, phone, created_at');
      if(data) {
         const uniqueMap = new Map();
         data.forEach(d => {
            if (!uniqueMap.has(d.email)) {
               uniqueMap.set(d.email, { id: d.email, ...d });
            }
         });
         return res.json(Array.from(uniqueMap.values()));
      }
      return res.json([]);
    }
    res.json(db.customers);
  });
  app.post("/api/customers", async (req, res) => {
    if (USE_SUPABASE) {
      return res.json({ success: true, ...req.body });
    }
    const customer = { id: Date.now().toString(), created_at: new Date().toISOString(), ...req.body };
    db.customers.unshift(customer);
    saveDb();
    res.json(customer);
  });

  app.get("/api/settings", async (req, res) => {
    if (USE_SUPABASE) {
      const { data, error } = await supabase.from('settings').select('*').eq('id', 'global-settings').single();
      if(data) {
         return res.json({
            websiteName: data.website_name, 
            logo: data.logo, 
            aboutStory: data.about_story,
            admin: { password: data.admin_password }
         });
      }
      return res.json({ websiteName: 'EXPLORE MENU', logo: '', aboutStory: '', admin: { password: 'Abu Nasir' }});
    }
    res.json(db.settings);
  });
  app.put("/api/settings", async (req, res) => {
    if (USE_SUPABASE) {
      const payload: any = {};
      if(req.body.websiteName !== undefined) payload.website_name = req.body.websiteName;
      if(req.body.logo !== undefined) payload.logo = req.body.logo;
      if(req.body.aboutStory !== undefined) payload.about_story = req.body.aboutStory;
      
      const { data, error } = await supabase.from('settings').update(payload).eq('id', 'global-settings').select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.json({
         websiteName: data.website_name, 
         logo: data.logo, 
         aboutStory: data.about_story,
         admin: { password: data.admin_password }
      });
    }
    db.settings = { ...db.settings, ...req.body };
    saveDb();
    res.json(db.settings);
  });
  
  app.put("/api/admin-password", async (req, res) => {
    const { password } = req.body;
    if (password) {
       if (USE_SUPABASE) {
         const { error } = await supabase.from('settings').update({ admin_password: password }).eq('id', 'global-settings');
         if (error) return res.status(500).json({ error: error.message });
         return res.json({ success: true });
       }
       db.admin.password = password;
       saveDb();
       res.json({ success: true });
    } else {
       res.status(400).json({ error: 'Password required' });
    }
  });

  app.post("/api/login", async (req, res) => {
    const { password } = req.body;
    let actualPassword = 'Abu Nasir';
    if(USE_SUPABASE) {
      const { data } = await supabase.from('settings').select('admin_password').eq('id', 'global-settings').single();
      if(data) actualPassword = data.admin_password;
    } else {
      actualPassword = db.admin?.password || actualPassword;
    }

    if (password === actualPassword) {
      res.json({ success: true, user: { id: 'admin', root: true } });
    } else {
      res.status(401).json({ error: 'Invalid password' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
