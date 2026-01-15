const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const User = require('./models/User'); 
const Product = require('./models/Product'); 
const app = express();

// ============================================================
// ⚠️ ÖNEMLİ: RENDER İÇİN PORT AYARI
// ============================================================
// Render kendi portunu atar, yoksa 3000'i kullanır.
const PORT = process.env.PORT || 3000;

// ============================================================
// ☁️ MONGODB ATLAS BAĞLANTISI
// ============================================================
// Şifren: sifre123 (Eğer değiştirdiysen burayı düzeltmeyi unutma)
const dbURL = "mongodb+srv://akilliyusuf29:sifre123@swalex.st64u.mongodb.net/GamingStoreDB?retryWrites=true&w=majority&appName=swalex";

mongoose.connect(dbURL)
    .then(() => console.log('>> ☁️  MongoDB Atlas (Bulut) Bağlantısı BAŞARILI ☁️'))
    .catch((err) => console.log('>> 💥 Bağlantı HATASI:', err));
// ============================================================

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- SAYFA ROTALARI ---
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));
app.get('/index.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));
app.get('/about.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'about.html')));
app.get('/contact.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'contact.html')));
app.get('/products.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'products.html')));
app.get('/login.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/register.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'register.html')));
app.get('/admin.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'admin.html')));
app.get('/edit-product.html', (req, res) => res.sendFile(path.join(__dirname, 'views', 'edit-product.html')));

// --- GİRİŞ İŞLEMİ ---
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username, password });
        if (user) {
            // Admin ise panele, değilse ürünlere
            if (user.role === 'admin') res.redirect('/admin.html');
            else res.redirect('/products.html');
        } else { 
            res.redirect('/login.html'); 
        }
    } catch (error) { res.send("Hata: " + error.message); }
});

// --- KAYIT İŞLEMİ (OTOMATİK ADMİN) ---
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) { 
            res.send("Bu kullanıcı adı zaten alınmış."); 
        } else {
            // Kullanıcı adı "admin" ise rolü otomatik admin yap
            const role = (username === 'admin') ? 'admin' : 'user';
            
            await User.create({ username, password, role: role });
            res.redirect('/login.html');
        }
    } catch (error) { res.send("Hata: " + error.message); }
});

// --- ADMİN: ÜRÜN EKLEME ---
app.post('/admin/add-product', async (req, res) => {
    const { name, price, image, description, category } = req.body;
    try {
        await Product.create({ name, price, image, description, category });
        res.redirect('/admin.html');
    } catch (error) { res.send("Hata: " + error.message); }
});

// --- API: ÜRÜNLERİ LİSTELE ---
app.get('/api/products', async (req, res) => {
    try {
        const category = req.query.category;
        let products;
        if (category && category !== 'all') {
            products = await Product.find({ category: category });
        } else {
            products = await Product.find();
        }
        res.json(products);
    } catch (error) { res.status(500).json({ message: error.message }); }
});

// --- API: TEK ÜRÜN GETİR ---
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (error) { res.status(404).json({ error: "Ürün bulunamadı" }); }
});

// --- ADMİN: GÜNCELLEME ---
app.post('/admin/update/:id', async (req, res) => {
    try {
        const { name, price, category, image, description } = req.body;
        await Product.findByIdAndUpdate(req.params.id, { name, price, category, image, description });
        res.redirect('/admin.html');
    } catch (error) { res.send("Hata: " + error.message); }
});

// --- ADMİN: SİLME ---
app.delete('/admin/delete/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
});

// Sunucuyu Başlat
app.listen(PORT, () => {
    console.log(`Server çalışıyor: Port ${PORT}`);
});