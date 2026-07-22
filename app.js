const { createApp, ref, computed, reactive, onMounted } = Vue;

const HeaderComponent = {
    template: `
        <nav class="fixed top-0 left-0 w-full z-50" :class="scrolled ? 'bg-slate-900/95 backdrop-blur shadow-lg' : 'bg-transparent'">
            <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <a href="index.html" class="font-display text-3xl text-amber-500 no-underline tracking-wider">BAR<span class="text-emerald-500">a</span>BAR</a>
                <div class="hidden md:flex items-center gap-8">
                    <a v-for="link in links" :key="link.href" :href="link.href" class="nav-link" :class="{ active: isActive(link.href) }">{{ link.label }}</a>
                </div>
                <button @click="mobileOpen = !mobileOpen" class="md:hidden text-slate-300 bg-none border-none text-2xl cursor-pointer">☰</button>
            </div>
            <div v-show="mobileOpen" class="md:hidden bg-slate-800 border-t border-slate-700 px-6 py-4 flex flex-col gap-4">
                <a v-for="link in links" :key="link.href" :href="link.href" class="nav-link" :class="{ active: isActive(link.href) }" @click="mobileOpen = false">{{ link.label }}</a>
            </div>
        </nav>
    `,
    setup() {
        const scrolled = ref(false);
        const mobileOpen = ref(false);
        const links = [
            { href: 'index.html', label: 'Ana Sayfa' },
            { href: 'menu.html', label: 'Menü' },
            { href: 'events.html', label: 'Etkinlikler' },
            { href: 'gallery.html', label: 'Galeri' },
            { href: 'reservation.html', label: 'Rezervasyon' },
            { href: 'about.html', label: 'Hakkımızda' },
        ];
        onMounted(() => {
            window.addEventListener('scroll', () => { scrolled.value = window.scrollY > 50; });
        });
        const isActive = (href) => window.location.pathname.endsWith(href);
        return { scrolled, mobileOpen, links, isActive };
    }
};

const FooterComponent = {
    template: `
        <footer>
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h4 class="font-display text-2xl text-amber-500 mb-4">BAR<span class="text-emerald-500">a</span>BAR</h4>
                        <p class="text-slate-400 text-sm leading-relaxed">Şehrin en heyecanlı spor barı. Büyük maçlar, lezzetli yemekler ve eşsiz atmosfer.</p>
                    </div>
                    <div>
                        <h4 class="font-display text-xl text-amber-500 mb-4">İLETİŞİM</h4>
                        <p class="text-slate-400 text-sm">📍 İstiklal Cad. No:42, Beyoğlu/İstanbul</p>
                        <p class="text-slate-400 text-sm">📞 (212) 555 0 555</p>
                        <p class="text-slate-400 text-sm">✉️ info@barabar.com</p>
                    </div>
                    <div>
                        <h4 class="font-display text-xl text-amber-500 mb-4">TAKİP ET</h4>
                        <div class="flex gap-3">
                            <a href="#" class="social-icon" aria-label="Instagram">IG</a>
                            <a href="#" class="social-icon" aria-label="Twitter">X</a>
                            <a href="#" class="social-icon" aria-label="Facebook">FB</a>
                            <a href="#" class="social-icon" aria-label="YouTube">YT</a>
                        </div>
                    </div>
                </div>
                <div class="border-t border-slate-700 pt-6 text-center text-slate-500 text-sm">
                    <p>&copy; 2026 Bar a Bar. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    `
};

const menuData = [
    { category: 'Biralar', items: [
        { name: 'Efes Malt', desc: 'Soğuk servis, 50cl', price: '120₺' },
        { name: 'Tuborg Gold', desc: 'Soğuk servis, 50cl', price: '110₺' },
        { name: 'Bomonti', desc: 'Soğuk servis, 50cl', price: '130₺' },
        { name: 'Miller', desc: 'İthal, 33cl', price: '150₺' },
        { name: 'Guinness', desc: 'İthal stout, 33cl', price: '180₺' },
        { name: 'Kök Bira', desc: 'Alkolsüz, 33cl', price: '90₺' },
    ]},
    { category: 'Kokteyller', items: [
        { name: 'Bar a Bar Special', desc: 'Votka, çilek, nane, limon', price: '250₺' },
        { name: 'Moscow Mule', desc: 'Votka, zencefil, limon', price: '220₺' },
        { name: 'Margarita', desc: 'Tekila, lime, triple sec', price: '230₺' },
        { name: 'Old Fashioned', desc: 'Burbon, şeker, bitter', price: '260₺' },
        { name: 'Mojito', desc: 'Rom, nane, lime, soda', price: '210₺' },
    ]},
    { category: 'Shotlar', items: [
        { name: 'Jägermeister', desc: '4cl', price: '100₺' },
        { name: 'Tequila', desc: '4cl, limon & tuz ile', price: '90₺' },
        { name: 'Fireball', desc: '4cl, tatlı baharatlı', price: '110₺' },
        { name: 'Votka', desc: '4cl, soğuk servis', price: '80₺' },
    ]},
    { category: 'Atıştırmalıklar', items: [
        { name: 'Patates Kızartması', desc: 'Ketçap & mayonez ile', price: '85₺' },
        { name: 'Soğan Halkası', desc: 'Çıtır kaplamalı, ranch sos', price: '95₺' },
        { name: 'Tavuk Kanat', desc: 'Barbekü soslu, 8 adet', price: '145₺' },
        { name: 'Nachos', desc: 'Cheddar, jalapeño, salsa', price: '120₺' },
        { name: 'Kıymalı Pizza', desc: 'İnce hamur, 33cm', price: '175₺' },
    ]},
    { category: 'Ana Yemekler', items: [
        { name: 'Barbekü Burger', desc: '300gr köfte, patates ile', price: '210₺' },
        { name: 'Cheeseburger', desc: '200gr köfte, cheddar, patates', price: '185₺' },
        { name: 'Tavuk Wrap', desc: 'Izgara tavuk, sebze, tortilla', price: '155₺' },
        { name: 'Bonfile', desc: '200gr, yanında sebze ile', price: '320₺' },
    ]},
];

const eventData = [
    { title: 'Şampiyonlar Ligi Finali', desc: 'Dev ekranda dev final!', date: '31 Mayıs 2026', tag: 'live', time: '21:45' },
    { title: 'Premier League: Arsenal vs Chelsea', desc: 'London derbisi', date: '3 Haziran 2026', tag: 'upcoming', time: '22:00' },
    { title: 'Euroleague Final Four', desc: 'Basketbol zirvesi', date: '7 Haziran 2026', tag: 'upcoming', time: '20:30' },
    { title: 'UFC 320', desc: 'Ana kart dövüşleri', date: '14 Haziran 2026', tag: 'upcoming', time: '23:00' },
    { title: 'Canlı Müzik: Rock Night', desc: 'Yerel rock grupları sahne alıyor', date: '20 Haziran 2026', tag: 'upcoming', time: '21:00' },
    { title: 'Super Bowl LVII', desc: 'Amerikan futbolu şöleni', date: 'Eylül 2026', tag: 'upcoming', time: '02:00' },
];

const galleryData = [
    { src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80', title: 'Bar Tezgahı' },
    { src: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=600&q=80', title: 'Maç Gecesi' },
    { src: 'https://images.unsplash.com/photo-1572116469696-31de0a17cc34?w=600&q=80', title: 'Kokteyl Saati' },
    { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80', title: 'Canlı Müzik' },
    { src: 'https://images.unsplash.com/photo-1559304822-5f8cb55f33c1?w=600&q=80', title: 'Özel Etkinlik' },
    { src: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80', title: 'Spor Yayını' },
    { src: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&q=80', title: 'Bahçe Bölümü' },
    { src: 'https://images.unsplash.com/photo-1519122295308-bdb2e5d9c585?w=600&q=80', title: 'Havadar İç Mekan' },
    { src: 'https://images.unsplash.com/photo-1549638441-b787c2b166f1?w=600&q=80', title: 'Bira Çeşitleri' },
];
