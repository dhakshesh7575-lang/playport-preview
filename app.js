const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ===== SVG ICON MAP (Lucide-style) ===== */
const svgIcons = {
  droplets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>',
  shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 20 0"/><line x1="12" x2="12.01" y1="20" y2="20"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 20 2 20 2s-3 4.5-5 10.2A7 7 0 0 1 11 20"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  lightbulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  grid3x3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>',
  maximize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  snowflake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
};

function getIcon(key) { return svgIcons[key] || ''; }

/* ===== LOADER ===== */
(() => {
  const fill = $('#loaderFill');
  const enterBtn = $('#enterBtn');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) { progress = 100; clearInterval(interval); }
    fill.style.width = progress + '%';
  }, 200);

  enterBtn.addEventListener('click', () => {
    const loader = $('#loader');
    loader.classList.add('exit');
    setTimeout(() => loader.classList.add('done'), 600);
  });
})();

/* ===== PARTICLES ===== */
(() => {
  const container = $('#particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = (Math.random() * 5) + 's';
    p.style.width = p.style.height = (Math.random() * 3 + 2) + 'px';
    if (Math.random() > 0.5) p.style.background = '#00D4B8';
    container.appendChild(p);
  }
})();

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 60;
  const tick = () => {
    current += step;
    if (current >= target) { el.textContent = target.toLocaleString() + suffix; return; }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    requestAnimationFrame(tick);
  };
  tick();
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter($('#counterVenues'), 430, '+');
      animateCounter($('#counterPlayers'), 50000, '+');
      animateCounter($('#counterGames'), 12400, '+');
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
counterObserver.observe($('#hero'));

/* ===== SPORTS GRID (dynamic) ===== */
const sports = [
  { icon: '⚽', name: 'Football', count: '128 turfs', color: '#7C5CFF' },
  { icon: '🏏', name: 'Cricket', count: '64 nets', color: '#00E5A0' },
  { icon: '🏸', name: 'Badminton', count: '92 courts', color: '#FFB800' },
  { icon: '🎾', name: 'Tennis', count: '38 courts', color: '#FF6B9D' },
  { icon: '🏊', name: 'Swimming', count: '21 pools', color: '#00B4D8' },
  { icon: '🏀', name: 'Basketball', count: '45 courts', color: '#FF6B35' },
  { icon: '🏐', name: 'Volleyball', count: '29 grounds', color: '#E040FB' },
  { icon: '🥏', name: 'Pickleball', count: '35 courts', color: '#76FF03' },
];
const sportGrid = $('#sportGrid');
sports.forEach(s => {
  const tile = document.createElement('a');
  tile.href = '#venues';
  tile.className = 'sport-tile';
  tile.innerHTML = `
    <div class="sport-tile__glow" style="background:${s.color}"></div>
    <div class="sport-tile__icon">${s.icon}</div>
    <h4>${s.name}</h4>
    <p>${s.count}</p>
  `;
  sportGrid.appendChild(tile);
});

/* ===== VENUES (dynamic) ===== */
const venues = [
  {
    name: "Striker's Arena Turf",
    location: 'Koramangala · 1.2 km',
    rating: '4.8',
    price: '₹1,200/hr',
    slots: '2 slots open',
    img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=900&auto=format&fit=crop',
    alt: 'Floodlit football turf at night'
  },
  {
    name: 'Cover Drive Cricket Nets',
    location: 'HSR Layout · 2.8 km',
    rating: '4.6',
    price: '₹600/hr',
    slots: '3 slots open',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=900&auto=format&fit=crop',
    alt: 'Cricket nets during practice'
  },
  {
    name: 'Smash Zone Badminton',
    location: 'Indiranagar · 3.4 km',
    rating: '4.9',
    price: '₹350/hr',
    slots: '1 slot open',
    img: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=900&auto=format&fit=crop',
    alt: 'Indoor badminton court'
  }
];
const venueGrid = $('#venueGrid');
venues.forEach(v => {
  const card = document.createElement('article');
  card.className = 'venue-card';
  card.innerHTML = `
    <div class="venue-card__img">
      <img src="${v.img}" alt="${v.alt}" loading="lazy" />
      <span class="venue-card__badge">${v.slots}</span>
    </div>
    <div class="venue-card__body">
      <h4>${v.name}</h4>
      <p class="venue-card__meta">${v.location} · ★ ${v.rating}</p>
      <div class="venue-card__footer">
        <span class="venue-card__price">${v.price}</span>
        <button class="btn btn--glow btn--sm book-btn">Book Now</button>
      </div>
    </div>
  `;
  venueGrid.appendChild(card);
});

/* ===== VENUE DETAIL DATA ===== */
const venueDetails = [
  {
    name: "Striker's Arena Turf",
    rating: 4.8,
    reviewCount: 214,
    location: 'Koramangala, Bengaluru',
    distance: '1.2 km',
    pricePerHour: 1200,
    openTill: '11 PM',
    slotsLeft: 2,
    images: [
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&h=600&fit=crop',
    ],
    description: "Striker's Arena is Bengaluru's premier 5-a-side and 7-a-side football turf located in Koramangala. Featuring international-standard natural grass, professional floodlighting, and top-notch amenities, it's the go-to destination for recreational and competitive players alike.",
    chips: [
      { icon: 'users', label: '5v5 & 7v7' },
      { icon: 'leaf', label: 'Natural Grass' },
      { icon: 'lightbulb', label: 'Floodlights' },
      { icon: 'car', label: 'Parking' },
    ],
    amenities: [
      { icon: 'droplets', label: 'Drinking Water', available: true },
      { icon: 'shirt', label: 'Changing Room', available: true },
      { icon: 'car', label: 'Parking', available: true },
      { icon: 'coffee', label: 'Cafeteria', available: true },
      { icon: 'wifi', label: 'Free WiFi', available: true },
      { icon: 'zap', label: 'Floodlights', available: true },
      { icon: 'cross', label: 'First Aid', available: true },
      { icon: 'camera', label: 'CCTV', available: true },
      { icon: 'lock', label: 'Lockers', available: false },
    ],
    reviews: [
      { author: 'Rahul Sharma', rating: 5, date: '2 days ago', comment: 'Excellent turf quality! The natural grass is well-maintained and the floodlights make evening games a breeze. Staff is friendly and the booking process was smooth.' },
      { author: 'Priya Menon', rating: 4, date: '1 week ago', comment: 'Great place for weekend football. Parking can be a bit tight during peak hours but overall a fantastic venue. The cafeteria has decent options too.' },
      { author: 'Arjun Patel', rating: 5, date: '2 weeks ago', comment: 'Best turf in Koramangala hands down. We book here every Saturday and the experience is consistently great. Highly recommend for serious players.' },
    ],
    surface: 'Natural Grass',
    surfaceIcon: 'leaf',
    size: '100 x 50m',
    sizeIcon: 'maximize',
    capacity: '14 Players',
    capacityIcon: 'users',
    address: '12, 1st Cross Road, 5th Block, Koramangala, Bengaluru, Karnataka 560034',
    rules: ['No metal studs', 'No smoking', 'No food on field', 'Max 1hr booking', 'ID required'],
  },
  {
    name: 'Cover Drive Cricket Nets',
    rating: 4.6,
    reviewCount: 158,
    location: 'HSR Layout, Bengaluru',
    distance: '2.8 km',
    pricePerHour: 600,
    openTill: '10 PM',
    slotsLeft: 3,
    images: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593766788306-28561086694e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=600&fit=crop',
    ],
    description: 'Cover Drive Cricket Nets offers professional-grade bowling machines, well-maintained pitches, and a state-of-the-art batting cage experience. Whether you want to sharpen your technique or just enjoy a casual batting session with friends, this is the spot.',
    chips: [
      { icon: 'target', label: 'Bowling Machine' },
      { icon: 'grid3x3', label: '4 Nets' },
      { icon: 'lightbulb', label: 'Floodlights' },
      { icon: 'video', label: 'Video Analysis' },
    ],
    amenities: [
      { icon: 'droplets', label: 'Drinking Water', available: true },
      { icon: 'shirt', label: 'Changing Room', available: true },
      { icon: 'car', label: 'Parking', available: true },
      { icon: 'coffee', label: 'Cafeteria', available: false },
      { icon: 'wifi', label: 'Free WiFi', available: true },
      { icon: 'zap', label: 'Floodlights', available: true },
      { icon: 'cross', label: 'First Aid', available: true },
      { icon: 'camera', label: 'CCTV', available: true },
      { icon: 'lock', label: 'Lockers', available: true },
    ],
    reviews: [
      { author: 'Vikram Rajan', rating: 5, date: '3 days ago', comment: 'The bowling machines are top-notch. Speeds range from 60 to 150 kmph, so perfect for all levels. The video analysis feature helped me fix my backlift.' },
      { author: 'Deepa Nair', rating: 4, date: '5 days ago', comment: 'Good nets and clean facility. Would love it if they added a cafeteria. The staff is very helpful and accommodating with timing adjustments.' },
      { author: 'Karthik Srinivas', rating: 5, date: '1 week ago', comment: 'Been coming here for 6 months now. Consistently great experience. The pitch quality is maintained really well and the lighting is excellent for evening sessions.' },
    ],
    surface: 'Synthetic Pitch',
    surfaceIcon: 'layers',
    size: '20 x 3m per net',
    sizeIcon: 'maximize',
    capacity: '4 per net',
    capacityIcon: 'users',
    address: '24, 14th Main Road, HSR Layout Sector 4, Bengaluru, Karnataka 560102',
    rules: ['Helmet mandatory', 'No tape-ball', 'Own equipment encouraged', 'Max 1hr session', 'No coaching without permit'],
  },
  {
    name: 'Smash Zone Badminton',
    rating: 4.9,
    reviewCount: 342,
    location: 'Indiranagar, Bengaluru',
    distance: '3.4 km',
    pricePerHour: 350,
    openTill: '11 PM',
    slotsLeft: 1,
    images: [
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1613918431703-aa50889e3be0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599391398131-cd12dfc6c24e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1613918431703-aa50889e3be0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599391398131-cd12dfc6c24e?w=800&h=600&fit=crop',
    ],
    description: "Smash Zone is Indiranagar's favourite indoor badminton facility with 6 international-standard wooden-floored courts. The venue features perfect lighting, climate control, and a pro shop. It's ideal for casual rallies and competitive league play alike.",
    chips: [
      { icon: 'grid3x3', label: '6 Courts' },
      { icon: 'layers', label: 'Wooden Floor' },
      { icon: 'snowflake', label: 'AC Indoor' },
      { icon: 'store', label: 'Pro Shop' },
    ],
    amenities: [
      { icon: 'droplets', label: 'Drinking Water', available: true },
      { icon: 'shirt', label: 'Changing Room', available: true },
      { icon: 'car', label: 'Parking', available: true },
      { icon: 'coffee', label: 'Cafeteria', available: true },
      { icon: 'wifi', label: 'Free WiFi', available: true },
      { icon: 'zap', label: 'Floodlights', available: true },
      { icon: 'cross', label: 'First Aid', available: true },
      { icon: 'camera', label: 'CCTV', available: true },
      { icon: 'lock', label: 'Lockers', available: true },
    ],
    reviews: [
      { author: 'Ananya Das', rating: 5, date: '1 day ago', comment: 'Best badminton facility in Bangalore, period. The wooden courts are maintained beautifully and the AC keeps it comfortable even during summer. Worth every rupee.' },
      { author: 'Rohit Mehta', rating: 5, date: '4 days ago', comment: 'The pro shop is a great addition — got my racket restrung while I played. Courts are never overcrowded and the staff manages scheduling perfectly.' },
      { author: 'Sneha Kulkarni', rating: 4, date: '1 week ago', comment: 'Love the facility. Only giving 4 stars because weekend slots fill up really fast. Book at least 2 days in advance. Otherwise absolutely fantastic venue.' },
    ],
    surface: 'Wooden Floor',
    surfaceIcon: 'layers',
    size: '13.4 x 6.1m',
    sizeIcon: 'maximize',
    capacity: '4 per court',
    capacityIcon: 'users',
    address: '89, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    rules: ['Non-marking shoes only', 'No food on court', 'Rackets available for rent', 'Max 1hr booking', 'No outside shuttles'],
  },
];

/* ===== VENUE MODAL LOGIC ===== */
let activeVenueIndex = -1;
let activeTab = 'overview';
let selectedSlots = new Set();
let selectedDate = 0;

function openVenueModal(index) {
  activeVenueIndex = index;
  activeTab = 'overview';
  selectedSlots = new Set();
  selectedDate = 0;
  const venue = venueDetails[index];
  const modal = $('#venueModal');

  renderCarousel(venue);
  renderVenueInfo(venue);
  renderChips(venue);
  renderTabContent(venue);
  renderBottomBar(venue);
  updateActiveTabBtn();

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeVenueModal() {
  const modal = $('#venueModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeVenueIndex = -1;
}

function renderCarousel(venue) {
  const track = $('#venueCarouselTrack');
  const counter = $('#venueCarouselCounter');
  const carousel = $('#venueCarousel');

  track.innerHTML = venue.images.map((src, i) =>
    `<div class="venue-modal__carousel-slide"><img src="${src}" alt="${venue.name} photo ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}" /></div>`
  ).join('');
  counter.textContent = `1 / ${venue.images.length}`;

  let dotsEl = carousel.querySelector('.venue-modal__carousel-dots');
  if (!dotsEl) {
    dotsEl = document.createElement('div');
    dotsEl.className = 'venue-modal__carousel-dots';
    carousel.appendChild(dotsEl);
  }
  dotsEl.innerHTML = venue.images.map((_, i) =>
    `<button class="venue-modal__carousel-dot${i === 0 ? ' active' : ''}" data-slide="${i}" aria-label="Photo ${i + 1}"></button>`
  ).join('');

  track.scrollLeft = 0;

  function updateDots(activeIdx) {
    dotsEl.querySelectorAll('.venue-modal__carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIdx);
    });
  }

  track.onscroll = () => {
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    counter.textContent = `${idx + 1} / ${venue.images.length}`;
    updateDots(idx);
  };

  dotsEl.addEventListener('click', e => {
    const dot = e.target.closest('.venue-modal__carousel-dot');
    if (!dot) return;
    const slideIdx = parseInt(dot.dataset.slide);
    track.scrollTo({ left: slideIdx * track.clientWidth, behavior: 'smooth' });
  });
}

function renderVenueInfo(venue) {
  const info = $('#venueModalInfo');
  info.innerHTML = `
    <h1 class="venue-modal__name">${venue.name}</h1>
    <div class="venue-modal__rating">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#C6FF3D" stroke="#C6FF3D" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      <span class="venue-modal__rating-score">${venue.rating}</span>
      <span class="venue-modal__rating-count">(${venue.reviewCount})</span>
    </div>
    <div class="venue-modal__location">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      ${venue.location} &middot; ${venue.distance}
    </div>
    <div class="venue-modal__price-row">
      <span class="venue-modal__price">₹${venue.pricePerHour.toLocaleString()}<span>/hr</span></span>
      <span class="venue-modal__open-status">
        <span class="venue-modal__pulse"></span>
        Open till ${venue.openTill}
      </span>
    </div>
  `;
}

function renderChips(venue) {
  const container = $('#venueModalChips');
  container.innerHTML = venue.chips.map(c =>
    `<div class="venue-modal__chip"><span class="venue-modal__chip-icon">${getIcon(c.icon)}</span> ${c.label}</div>`
  ).join('') + `<button class="venue-modal__chip venue-modal__chip--seeall"><span>See all</span><span class="venue-modal__chip-icon">${getIcon('chevronRight')}</span></button>`;
}

function updateActiveTabBtn() {
  $$('.venue-modal__tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === activeTab);
  });
}

function renderTabContent(venue) {
  const container = $('#venueTabContent');
  if (activeTab === 'overview') {
    const facts = [
      { icon: venue.surfaceIcon || 'leaf', label: 'Surface', value: venue.surface },
      { icon: venue.sizeIcon || 'maximize', label: 'Size', value: venue.size },
      { icon: venue.capacityIcon || 'users', label: 'Capacity', value: venue.capacity },
    ];
    container.innerHTML = `
      <h2 class="vm-overview__about-title">About</h2>
      <p class="vm-overview__about-text">${venue.description}</p>
      <div class="vm-overview__facts">
        ${facts.map(f => `
          <div class="vm-overview__fact">
            <div class="vm-overview__fact-icon">${getIcon(f.icon)}</div>
            <div class="vm-overview__fact-label">${f.label}</div>
            <div class="vm-overview__fact-value">${f.value}</div>
          </div>
        `).join('')}
      </div>
      <h2 class="vm-overview__rules-title">Venue Rules</h2>
      <div class="vm-overview__rules">
        ${venue.rules.map(r => `<span class="vm-overview__rule">${r}</span>`).join('')}
      </div>
    `;
  } else if (activeTab === 'amenities') {
    container.innerHTML = `
      <div class="vm-amenities">
        ${venue.amenities.map(a => `
          <div class="vm-amenity${a.available ? '' : ' vm-amenity--unavailable'}">
            <div class="vm-amenity__icon-wrap">${getIcon(a.icon)}</div>
            <span class="vm-amenity__label">${a.label}</span>
            ${a.available ? '' : '<span class="vm-amenity__unavail">Unavailable</span>'}
          </div>
        `).join('')}
      </div>
    `;
  } else if (activeTab === 'slots') {
    renderSlotsTab(venue);
  } else if (activeTab === 'reviews') {
    renderReviewsTab(venue);
  } else if (activeTab === 'location') {
    renderLocationTab(venue);
  }
}

function renderSlotsTab(venue) {
  const container = $('#venueTabContent');
  const times = ['6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'];
  const bookedIndices = new Set([2, 5, 8, 13]);
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    dates.push({
      date: d.getDate(),
      dayName: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    });
  }
  const selectedCount = selectedSlots.size;
  container.innerHTML = `
    <div class="vm-slots__dates">
      ${dates.map((d, i) => `
        <button class="vm-slots__date-btn${i === selectedDate ? ' active' : ''}" data-date-idx="${i}">
          <span class="vm-slots__date-day">${d.dayName}</span>
          <span class="vm-slots__date-num">${d.date}</span>
          <span class="vm-slots__date-month">${d.month}</span>
        </button>
      `).join('')}
    </div>
    ${selectedCount > 0 ? `<div class="vm-slots__summary">${selectedCount} slot${selectedCount > 1 ? 's' : ''} selected &middot; ₹${selectedCount * venue.pricePerHour}</div>` : ''}
    <div class="vm-slots__grid">
      ${times.map((time, i) => {
        const isBooked = bookedIndices.has(i);
        const isSelected = selectedSlots.has(i);
        return `<button class="vm-slot-btn${isBooked ? ' booked' : ''}${isSelected ? ' selected' : ''}" data-slot-idx="${i}"${isBooked ? ' disabled' : ''}>${time}</button>`;
      }).join('')}
    </div>
    <div class="vm-slots__legend">
      <div class="vm-slots__legend-item"><span class="vm-slots__legend-dot vm-slots__legend-dot--available"></span>Available</div>
      <div class="vm-slots__legend-item"><span class="vm-slots__legend-dot vm-slots__legend-dot--selected"></span>Selected</div>
      <div class="vm-slots__legend-item"><span class="vm-slots__legend-dot vm-slots__legend-dot--booked"></span>Booked</div>
    </div>
  `;
}

function renderReviewsTab(venue) {
  const container = $('#venueTabContent');
  const breakdown = [
    { stars: 5, count: Math.round(venue.reviewCount * 0.6) },
    { stars: 4, count: Math.round(venue.reviewCount * 0.25) },
    { stars: 3, count: Math.round(venue.reviewCount * 0.1) },
    { stars: 2, count: Math.round(venue.reviewCount * 0.03) },
    { stars: 1, count: Math.round(venue.reviewCount * 0.02) },
  ];
  container.innerHTML = `
    <div class="vm-reviews__summary">
      <div class="vm-reviews__score-block">
        <div class="vm-reviews__score-num">${venue.rating}</div>
        <div class="vm-reviews__stars">
          ${Array.from({ length: 5 }, (_, i) =>
            `<span class="vm-reviews__star${i < Math.round(venue.rating) ? '' : ' vm-reviews__star--empty'}">★</span>`
          ).join('')}
        </div>
        <div class="vm-reviews__count-label">${venue.reviewCount} reviews</div>
      </div>
      <div class="vm-reviews__bars">
        ${breakdown.map(b => `
          <div class="vm-reviews__bar-row">
            <span class="vm-reviews__bar-label">${b.stars}</span>
            <span class="vm-reviews__bar-star-icon">★</span>
            <div class="vm-reviews__bar-track"><div class="vm-reviews__bar-fill" style="width:${venue.reviewCount > 0 ? (b.count / venue.reviewCount * 100) : 0}%"></div></div>
            <span class="vm-reviews__bar-count">${b.count}</span>
          </div>
        `).join('')}
      </div>
    </div>
    <div>
      ${venue.reviews.map(r => `
        <div class="vm-review-card">
          <div class="vm-review-card__header">
            <div class="vm-review-card__avatar">${r.author.charAt(0)}</div>
            <div class="vm-review-card__meta">
              <div class="vm-review-card__author">${r.author}</div>
              <div class="vm-review-card__date">${r.date}</div>
            </div>
            <div class="vm-review-card__stars">
              ${Array.from({ length: 5 }, (_, i) =>
                `<span class="vm-reviews__star${i < r.rating ? '' : ' vm-reviews__star--empty'}">★</span>`
              ).join('')}
            </div>
          </div>
          <div class="vm-review-card__comment">${r.comment}</div>
        </div>
      `).join('')}
    </div>
    <button class="vm-reviews__view-all">View All ${venue.reviewCount} Reviews</button>
  `;
}

function renderLocationTab(venue) {
  const container = $('#venueTabContent');
  container.innerHTML = `
    <div class="vm-location__map">
      <div class="vm-location__map-grid">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="vmGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${getComputedStyle(document.documentElement).getPropertyValue('--lime').trim()}" stroke-width="0.5"/>
          </pattern></defs>
          <rect width="100%" height="100%" fill="url(#vmGrid)"/>
        </svg>
      </div>
      <div class="vm-location__map-center">
        <div class="vm-location__map-pin">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div class="vm-location__map-name">${venue.name}</div>
        <div class="vm-location__map-hint">Tap to open in Maps</div>
      </div>
    </div>
    <div class="vm-location__address-card">
      <div class="vm-location__addr-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
      <div class="vm-location__addr-text">
        <div class="vm-location__addr-name">${venue.name}</div>
        <div class="vm-location__addr-line">${venue.address}</div>
      </div>
      <button class="vm-location__copy-btn" data-addr="${venue.address}" aria-label="Copy address">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
      </button>
    </div>
    <button class="vm-location__directions">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      Get Directions
    </button>
  `;
}

function renderBottomBar(venue) {
  const bar = $('#venueBottomBar');
  bar.innerHTML = `
    <div class="venue-modal__bottom-bar-inner">
      <div>
        <div class="venue-modal__bb-price">₹${venue.pricePerHour.toLocaleString()}<span>/hr</span></div>
        <div class="venue-modal__bb-slots">${venue.slotsLeft} slots left today</div>
      </div>
      <button class="venue-modal__bb-cta">Check Availability</button>
    </div>
  `;
}

/* Event Delegation for Modal */
document.addEventListener('click', e => {
  // Open venue modal on card click
  const card = e.target.closest('.venue-card');
  if (card) {
    const cards = [...$('#venueGrid').children];
    const idx = cards.indexOf(card);
    if (idx !== -1) openVenueModal(idx);
    return;
  }

  // Close modal
  if (e.target.closest('#venueModalBack')) { closeVenueModal(); return; }

  // Tab switch
  const tabBtn = e.target.closest('.venue-modal__tab');
  if (tabBtn) {
    activeTab = tabBtn.dataset.tab;
    updateActiveTabBtn();
    renderTabContent(venueDetails[activeVenueIndex]);
    return;
  }

  // Slot toggle
  const slotBtn = e.target.closest('.vm-slot-btn:not(.booked)');
  if (slotBtn) {
    const idx = parseInt(slotBtn.dataset.slotIdx);
    if (selectedSlots.has(idx)) selectedSlots.delete(idx);
    else selectedSlots.add(idx);
    renderSlotsTab(venueDetails[activeVenueIndex]);
    return;
  }

  // Date switch
  const dateBtn = e.target.closest('.vm-slots__date-btn');
  if (dateBtn) {
    selectedDate = parseInt(dateBtn.dataset.dateIdx);
    selectedSlots = new Set();
    renderSlotsTab(venueDetails[activeVenueIndex]);
    return;
  }

  // Copy address
  const copyBtn = e.target.closest('.vm-location__copy-btn');
  if (copyBtn) {
    const addr = copyBtn.dataset.addr;
    navigator.clipboard.writeText(addr).then(() => {
      copyBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C6FF3D" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
      setTimeout(() => {
        copyBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
      }, 2000);
    }).catch(() => {});
    return;
  }

  // Fav toggle
  if (e.target.closest('#venueModalFav')) {
    const btn = $('#venueModalFav');
    const svg = btn.querySelector('svg');
    const isFilled = svg.getAttribute('fill') !== 'none';
    svg.setAttribute('fill', isFilled ? 'none' : '#FF6B9D');
    svg.setAttribute('stroke', isFilled ? 'currentColor' : '#FF6B9D');
    return;
  }
});

// Escape key to close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && activeVenueIndex !== -1) closeVenueModal();
});

// Header scroll effect inside modal
$('#venueModalInner').addEventListener('scroll', () => {
  const header = $('#venueModalHeader');
  header.classList.toggle('scrolled', $('#venueModalInner').scrollTop > 200);
});

/* ===== BOOK BUTTON FEEDBACK ===== */
document.addEventListener('click', e => {
  const btn = e.target.closest('.book-btn');
  if (!btn) return;
  const card = btn.closest('.venue-card');
  if (card) return; // Let the card click handler open the modal instead
  const old = btn.textContent;
  btn.textContent = 'Booked!';
  btn.style.pointerEvents = 'none';
  setTimeout(() => { btn.textContent = old; btn.style.pointerEvents = ''; }, 1800);
});

/* ===== SLOT WIDGET ===== */
const slotsEl = $('#slots');
let filled = 8;
const avatars = ['🧑','👩','🧔','👱‍♀️','🧑‍🦰','👨','🧕','👩‍🦱','🧍','🤸'];

function renderSlots(animateIndex = -1) {
  slotsEl.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const d = document.createElement('div');
    d.className = 'slot ' + (i < filled ? 'filled' : 'empty');
    if (i < filled) {
      if (i === animateIndex) {
        const fly = document.createElement('span');
        fly.className = 'fly';
        fly.textContent = avatars[i % avatars.length];
        d.appendChild(fly);
      } else {
        d.textContent = avatars[i % avatars.length];
      }
    } else {
      d.textContent = '+';
    }
    slotsEl.appendChild(d);
  }
  $('#slotBadge').textContent = `${filled}/10 filled`;
}
renderSlots();

$('#fillSlot').addEventListener('click', () => {
  if (filled < 10) {
    filled++;
    renderSlots(filled - 1);
    if (filled === 10) confetti();
  }
});
$('#resetSlots').addEventListener('click', () => { filled = 8; renderSlots(); });

/* ===== BOOKING PAGE ===== */
let bookingAddons = new Set();
let bookingPayMethod = 'upi';
let bookingSplitEnabled = false;
let bookingSplitCount = 2;
let bookingCoupon = '';
let bookingCouponApplied = false;
let bookingOTPVerified = false;

const courtNames = [
  'Court A — 5-a-side',
  'Court B — 7-a-side',
  'Net 1 — Premium',
  'Court 1 — Indoor',
];

const addonsList = [
  { id: 'water', name: 'Water Bottles (6)', desc: 'Chilled 500ml bottles', price: 120 },
  { id: 'bibs', name: 'Team Bibs', desc: '2 sets of colored bibs', price: 80 },
  { id: 'equipment', name: 'Equipment Rental', desc: 'Balls, rackets, shoes', price: 200 },
  { id: 'coaching', name: 'Coaching Session', desc: '30 min with certified coach', price: 500 },
];

function getBookingTotal(venue) {
  const slotCount = selectedSlots.size;
  const basePricePerSlot = venue.pricePerHour;
  const peakSlots = [...selectedSlots].filter(i => i >= 11).length;
  const regularSlots = slotCount - peakSlots;
  const peakSurcharge = Math.round(basePricePerSlot * 0.2);

  let subtotal = regularSlots * basePricePerSlot + peakSlots * (basePricePerSlot + peakSurcharge);
  let addonsTotal = 0;
  bookingAddons.forEach(id => {
    const addon = addonsList.find(a => a.id === id);
    if (addon) addonsTotal += addon.price;
  });

  let discount = 0;
  if (bookingCouponApplied) discount = Math.round(subtotal * 0.1);

  const total = subtotal + addonsTotal - discount;
  return { slotCount, basePricePerSlot, peakSlots, regularSlots, peakSurcharge, subtotal, addonsTotal, discount, total };
}

function openBookingPage() {
  if (activeVenueIndex === -1 || selectedSlots.size === 0) return;
  bookingAddons = new Set();
  bookingPayMethod = 'upi';
  bookingSplitEnabled = false;
  bookingSplitCount = 2;
  bookingCoupon = '';
  bookingCouponApplied = false;
  bookingOTPVerified = false;
  const page = $('#bookingPage');
  page.classList.add('open');
  $('#bpConfirmBar').classList.add('visible');
  document.body.style.overflow = 'hidden';
  renderBookingContent();
}

function closeBookingPage() {
  const page = $('#bookingPage');
  page.classList.remove('open');
  $('#bpConfirmBar').classList.remove('visible');
  document.body.style.overflow = '';
}

function renderBookingContent() {
  const venue = venueDetails[activeVenueIndex];
  const pricing = getBookingTotal(venue);
  const container = $('#bookingPageContent');

  const times = ['6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'];
  const slotArr = [...selectedSlots].sort((a, b) => a - b);
  const startTime = times[slotArr[0]];
  const endIdx = slotArr[slotArr.length - 1] + 1;
  const endTime = endIdx < times.length ? times[endIdx] : '11:00 PM';
  const totalHours = slotArr.length;

  const today = new Date();
  const bookDate = new Date(today);
  bookDate.setDate(bookDate.getDate() + selectedDate);
  const dateStr = bookDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  const courtName = courtNames[activeVenueIndex] || 'Court A';
  const perPerson = bookingSplitEnabled ? Math.ceil(pricing.total / bookingSplitCount) : pricing.total;

  container.innerHTML = `
    <div class="bp-header">
      <button class="bp-header__back" id="bpBack">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      </button>
      <div class="bp-header__title">Booking Summary</div>
    </div>

    <!-- Venue & Court -->
    <div class="bp-section">
      <div class="bp-venue-card">
        <img class="bp-venue-card__img" src="${venue.images[0]}" alt="${venue.name}" />
        <div>
          <div class="bp-venue-card__name">${venue.name}</div>
          <div class="bp-venue-card__court">${courtName}</div>
          <div class="bp-venue-card__loc">${venue.location}</div>
        </div>
      </div>
    </div>

    <!-- Date & Time -->
    <div class="bp-section">
      <div class="bp-section__title">Date & Time</div>
      <div class="bp-datetime">
        <div class="bp-datetime__item">
          <div class="bp-datetime__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <div>
            <div class="bp-datetime__label">Date</div>
            <div class="bp-datetime__value">${dateStr}</div>
          </div>
        </div>
        <div class="bp-datetime__item">
          <div class="bp-datetime__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <div class="bp-datetime__label">Time</div>
            <div class="bp-datetime__value">${startTime} — ${endTime} (${totalHours}hr)</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Price Breakdown -->
    <div class="bp-section">
      <div class="bp-section__title">Price Breakdown</div>
      <div class="bp-price-rows">
        ${pricing.regularSlots > 0 ? `<div class="bp-price-row"><span class="bp-price-row__label">${pricing.regularSlots} slot${pricing.regularSlots > 1 ? 's' : ''} × ₹${pricing.basePricePerSlot.toLocaleString()}</span><span class="bp-price-row__value">₹${(pricing.regularSlots * pricing.basePricePerSlot).toLocaleString()}</span></div>` : ''}
        ${pricing.peakSlots > 0 ? `<div class="bp-price-row bp-price-row--peak"><span class="bp-price-row__label">${pricing.peakSlots} peak slot${pricing.peakSlots > 1 ? 's' : ''} × ₹${(pricing.basePricePerSlot + pricing.peakSurcharge).toLocaleString()} (₹${pricing.peakSurcharge} surge)</span><span class="bp-price-row__value">₹${(pricing.peakSlots * (pricing.basePricePerSlot + pricing.peakSurcharge)).toLocaleString()}</span></div>` : ''}
        ${pricing.addonsTotal > 0 ? `<div class="bp-price-row"><span class="bp-price-row__label">Add-ons</span><span class="bp-price-row__value">₹${pricing.addonsTotal.toLocaleString()}</span></div>` : ''}
        ${pricing.discount > 0 ? `<div class="bp-price-row bp-price-row--discount"><span class="bp-price-row__label">Coupon discount (10%)</span><span class="bp-price-row__value">-₹${pricing.discount.toLocaleString()}</span></div>` : ''}
        <div class="bp-price-row bp-price-row--total">
          <span class="bp-price-row__label">Total</span>
          <span class="bp-price-row__value">₹${pricing.total.toLocaleString()}</span>
        </div>
      </div>
    </div>

    <!-- User Information -->
    <div class="bp-section">
      <div class="bp-section__title">Your Details</div>
      <div class="bp-input-group">
        <div class="bp-input-row">
          <input class="bp-input" id="bpName" type="text" placeholder="Full Name" />
        </div>
        <div class="bp-otp-row">
          <input class="bp-input" id="bpPhone" type="tel" placeholder="Phone Number" style="flex:1" />
          <button class="bp-otp-btn${bookingOTPVerified ? ' verified' : ''}" id="bpOtpBtn">${bookingOTPVerified ? '✓ Verified' : 'Send OTP'}</button>
        </div>
        ${bookingOTPVerified ? '' : `<input class="bp-input" id="bpOtp" type="text" placeholder="Enter OTP" style="display:none" />`}
      </div>
    </div>

    <!-- Split Bill -->
    <div class="bp-section">
      <div class="bp-section__title">Split Payment</div>
      <div class="bp-split">
        <div class="bp-split__left">
          <div class="bp-split__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div>
            <div class="bp-split__label">Split the bill</div>
            <div class="bp-split__sub">Invite friends to pay their share</div>
          </div>
        </div>
        <button class="bp-split__toggle${bookingSplitEnabled ? ' active' : ''}" id="bpSplitToggle"></button>
      </div>
      ${bookingSplitEnabled ? `
        <div class="bp-split__players" style="margin-top:10px;">
          <div class="bp-split__player-count">
            <button id="bpSplitMinus">−</button>
            <span>${bookingSplitCount}</span>
            <button id="bpSplitPlus">+</button>
          </div>
          <div class="bp-split__per-person">₹${perPerson.toLocaleString()} per person</div>
        </div>
      ` : ''}
    </div>

    <!-- Add-ons -->
    <div class="bp-section">
      <div class="bp-section__title">Add-ons</div>
      <div class="bp-addons">
        ${addonsList.map(a => `
          <div class="bp-addon${bookingAddons.has(a.id) ? ' selected' : ''}" data-addon-id="${a.id}">
            <div class="bp-addon__check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div class="bp-addon__info">
              <div class="bp-addon__name">${a.name}</div>
              <div class="bp-addon__desc">${a.desc}</div>
            </div>
            <div class="bp-addon__price">+₹${a.price}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Payment Method -->
    <div class="bp-section">
      <div class="bp-section__title">Payment Method</div>
      <div class="bp-payments">
        <div class="bp-pay-option${bookingPayMethod === 'upi' ? ' selected' : ''}" data-pay="upi">
          <div class="bp-pay-option__radio"></div>
          <div class="bp-pay-option__icon bp-pay-option__icon--upi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
          </div>
          <div>
            <div class="bp-pay-option__name">UPI</div>
            <div class="bp-pay-option__sub">Google Pay, PhonePe, Paytm</div>
          </div>
        </div>
        <div class="bp-pay-option${bookingPayMethod === 'card' ? ' selected' : ''}" data-pay="card">
          <div class="bp-pay-option__radio"></div>
          <div class="bp-pay-option__icon bp-pay-option__icon--card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          </div>
          <div>
            <div class="bp-pay-option__name">Credit / Debit Card</div>
            <div class="bp-pay-option__sub">Visa, Mastercard, Rupay</div>
          </div>
        </div>
        <div class="bp-pay-option${bookingPayMethod === 'venue' ? ' selected' : ''}" data-pay="venue">
          <div class="bp-pay-option__radio"></div>
          <div class="bp-pay-option__icon bp-pay-option__icon--venue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </div>
          <div>
            <div class="bp-pay-option__name">Pay at Venue</div>
            <div class="bp-pay-option__sub">Cash or card on arrival</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Coupon Code -->
    <div class="bp-section" style="border-bottom:none;">
      <div class="bp-section__title">Promo Code</div>
      <div class="bp-coupon">
        <input class="bp-input" id="bpCouponInput" type="text" placeholder="Enter promo code" value="${bookingCoupon}" ${bookingCouponApplied ? 'disabled' : ''} />
        ${!bookingCouponApplied ? `<button class="bp-coupon__apply" id="bpCouponApply">Apply</button>` : ''}
      </div>
      ${bookingCouponApplied ? `
        <div class="bp-coupon__applied">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          PLAY10 — 10% off applied!
          <button class="bp-coupon__remove" id="bpCouponRemove">Remove</button>
        </div>
      ` : ''}
    </div>

  `;

  const bar = $('#bpConfirmBar');
  bar.innerHTML = `
    <div class="bp-confirm-bar__inner">
      <div>
        <div class="bp-confirm-bar__total-label">Total Amount</div>
        <div class="bp-confirm-bar__total">₹${pricing.total.toLocaleString()}</div>
      </div>
      <button class="bp-confirm-bar__btn" id="bpConfirmBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
        Confirm & Pay
      </button>
    </div>
  `;
  bar.classList.add('visible');
}

function renderBookingConfirmation() {
  const venue = venueDetails[activeVenueIndex];
  const pricing = getBookingTotal(venue);
  const container = $('#bookingPageContent');
  const times = ['6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'];
  const slotArr = [...selectedSlots].sort((a, b) => a - b);
  const startTime = times[slotArr[0]];
  const endIdx = slotArr[slotArr.length - 1] + 1;
  const endTime = endIdx < times.length ? times[endIdx] : '11:00 PM';

  const today = new Date();
  const bookDate = new Date(today);
  bookDate.setDate(bookDate.getDate() + selectedDate);
  const dateStr = bookDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  const bookingId = 'PP' + Date.now().toString(36).toUpperCase().slice(-8);
  const courtName = courtNames[activeVenueIndex] || 'Court A';
  const payLabel = bookingPayMethod === 'upi' ? 'UPI' : bookingPayMethod === 'card' ? 'Card' : 'Pay at Venue';

  $('#bpConfirmBar').classList.remove('visible');

  container.innerHTML = `
    <div class="bp-header">
      <div class="bp-header__title" style="margin-left: 0;">Booking Confirmed</div>
    </div>
    <div class="bp-ticket">
      <div class="bp-ticket__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <div class="bp-ticket__title">You're All Set!</div>
      <div class="bp-ticket__sub">Show the QR code at the venue for check-in</div>

      <div class="bp-ticket__qr">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="25" height="25" rx="3" fill="#0A0E1A"/>
          <rect x="8" y="8" width="19" height="19" rx="1" fill="#fff"/>
          <rect x="12" y="12" width="11" height="11" rx="1" fill="#0A0E1A"/>
          <rect x="70" y="5" width="25" height="25" rx="3" fill="#0A0E1A"/>
          <rect x="73" y="8" width="19" height="19" rx="1" fill="#fff"/>
          <rect x="77" y="12" width="11" height="11" rx="1" fill="#0A0E1A"/>
          <rect x="5" y="70" width="25" height="25" rx="3" fill="#0A0E1A"/>
          <rect x="8" y="73" width="19" height="19" rx="1" fill="#fff"/>
          <rect x="12" y="77" width="11" height="11" rx="1" fill="#0A0E1A"/>
          <rect x="35" y="5" width="8" height="8" fill="#0A0E1A"/>
          <rect x="48" y="5" width="8" height="8" fill="#0A0E1A"/>
          <rect x="35" y="18" width="8" height="8" fill="#0A0E1A"/>
          <rect x="55" y="18" width="8" height="8" fill="#0A0E1A"/>
          <rect x="35" y="35" width="8" height="8" fill="#0A0E1A"/>
          <rect x="48" y="35" width="8" height="8" fill="#0A0E1A"/>
          <rect x="62" y="35" width="8" height="8" fill="#0A0E1A"/>
          <rect x="75" y="35" width="8" height="8" fill="#0A0E1A"/>
          <rect x="5" y="35" width="8" height="8" fill="#0A0E1A"/>
          <rect x="5" y="48" width="8" height="8" fill="#0A0E1A"/>
          <rect x="22" y="48" width="8" height="8" fill="#0A0E1A"/>
          <rect x="35" y="48" width="8" height="8" fill="#0A0E1A"/>
          <rect x="62" y="48" width="8" height="8" fill="#0A0E1A"/>
          <rect x="85" y="48" width="8" height="8" fill="#0A0E1A"/>
          <rect x="5" y="58" width="8" height="8" fill="#0A0E1A"/>
          <rect x="22" y="58" width="8" height="8" fill="#0A0E1A"/>
          <rect x="48" y="58" width="8" height="8" fill="#0A0E1A"/>
          <rect x="75" y="58" width="8" height="8" fill="#0A0E1A"/>
          <rect x="48" y="72" width="8" height="8" fill="#0A0E1A"/>
          <rect x="62" y="72" width="8" height="8" fill="#0A0E1A"/>
          <rect x="85" y="72" width="8" height="8" fill="#0A0E1A"/>
          <rect x="35" y="85" width="8" height="8" fill="#0A0E1A"/>
          <rect x="55" y="85" width="8" height="8" fill="#0A0E1A"/>
          <rect x="75" y="85" width="8" height="8" fill="#0A0E1A"/>
          <rect x="85" y="85" width="8" height="8" fill="#0A0E1A"/>
        </svg>
      </div>

      <div class="bp-ticket__booking-id">${bookingId}</div>

      <div class="bp-ticket__details">
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Venue</span>
          <span class="bp-ticket__row-value">${venue.name}</span>
        </div>
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Court</span>
          <span class="bp-ticket__row-value">${courtName}</span>
        </div>
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Date</span>
          <span class="bp-ticket__row-value">${dateStr}</span>
        </div>
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Time</span>
          <span class="bp-ticket__row-value">${startTime} — ${endTime}</span>
        </div>
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Payment</span>
          <span class="bp-ticket__row-value">${payLabel}</span>
        </div>
        <div class="bp-ticket__row">
          <span class="bp-ticket__row-label">Amount Paid</span>
          <span class="bp-ticket__row-value" style="color:var(--lime);">₹${pricing.total.toLocaleString()}</span>
        </div>
      </div>

      <div class="bp-ticket__actions">
        <button class="bp-ticket__reschedule" id="bpReschedule">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Reschedule
        </button>
        <button class="bp-ticket__cancel" id="bpCancel">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px;"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Cancel
        </button>
      </div>

      <div class="bp-ticket__policy">
        Free cancellation up to 4 hours before the slot. After that, a 25% fee applies. Rescheduling is free up to 2 hours before the slot time.
      </div>

      <button class="bp-ticket__done" id="bpDone">Done</button>
    </div>
  `;
}

document.addEventListener('click', e => {
  // Check Availability → open booking page
  if (e.target.closest('.venue-modal__bb-cta')) {
    if (selectedSlots.size === 0) {
      activeTab = 'slots';
      updateActiveTabBtn();
      renderTabContent(venueDetails[activeVenueIndex]);
      return;
    }
    openBookingPage();
    return;
  }

  // Back from booking
  if (e.target.closest('#bpBack')) { closeBookingPage(); return; }

  // Split toggle
  if (e.target.closest('#bpSplitToggle')) {
    bookingSplitEnabled = !bookingSplitEnabled;
    renderBookingContent();
    return;
  }

  // Split count
  if (e.target.closest('#bpSplitMinus')) {
    if (bookingSplitCount > 2) { bookingSplitCount--; renderBookingContent(); }
    return;
  }
  if (e.target.closest('#bpSplitPlus')) {
    if (bookingSplitCount < 10) { bookingSplitCount++; renderBookingContent(); }
    return;
  }

  // Add-on toggle
  const addon = e.target.closest('.bp-addon');
  if (addon) {
    const id = addon.dataset.addonId;
    if (bookingAddons.has(id)) bookingAddons.delete(id);
    else bookingAddons.add(id);
    renderBookingContent();
    return;
  }

  // Payment method
  const payOpt = e.target.closest('.bp-pay-option');
  if (payOpt) {
    bookingPayMethod = payOpt.dataset.pay;
    renderBookingContent();
    return;
  }

  // Apply coupon
  if (e.target.closest('#bpCouponApply')) {
    const input = $('#bpCouponInput');
    if (input && input.value.trim()) {
      bookingCoupon = input.value.trim().toUpperCase();
      bookingCouponApplied = true;
      renderBookingContent();
    }
    return;
  }

  // Remove coupon
  if (e.target.closest('#bpCouponRemove')) {
    bookingCoupon = '';
    bookingCouponApplied = false;
    renderBookingContent();
    return;
  }

  // OTP send
  if (e.target.closest('#bpOtpBtn') && !bookingOTPVerified) {
    const otpInput = $('#bpOtp');
    if (otpInput && otpInput.style.display === 'none') {
      otpInput.style.display = '';
      e.target.closest('#bpOtpBtn').textContent = 'Verify';
    } else {
      bookingOTPVerified = true;
      renderBookingContent();
    }
    return;
  }

  // Confirm & Pay
  if (e.target.closest('#bpConfirmBtn')) {
    const btn = e.target.closest('#bpConfirmBtn');
    btn.classList.add('bp-confirm-bar__btn--processing');
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin .8s linear infinite"><circle cx="12" cy="12" r="10" stroke-dasharray="31.4" stroke-dashoffset="10"/></svg> Processing...`;
    setTimeout(() => {
      renderBookingConfirmation();
      confetti();
    }, 1500);
    return;
  }

  // Done button
  if (e.target.closest('#bpDone')) {
    closeBookingPage();
    closeVenueModal();
    return;
  }

  // Reschedule
  if (e.target.closest('#bpReschedule')) {
    closeBookingPage();
    activeTab = 'slots';
    selectedSlots = new Set();
    updateActiveTabBtn();
    renderTabContent(venueDetails[activeVenueIndex]);
    return;
  }

  // Cancel booking
  if (e.target.closest('#bpCancel')) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      closeBookingPage();
      closeVenueModal();
    }
    return;
  }

  // Close booking page on backdrop click
  if (e.target === $('#bookingPage')) {
    closeBookingPage();
    return;
  }
});

// Add spin keyframe
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
document.head.appendChild(spinStyle);

/* ===== CONFETTI ===== */
const cv = $('#confetti'), ctx = cv.getContext('2d');
function resizeCanvas() { cv.width = innerWidth; cv.height = innerHeight; }
resizeCanvas();
addEventListener('resize', resizeCanvas);

function confetti() {
  const parts = Array.from({ length: 120 }, () => ({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - .5) * 14, vy: Math.random() * -14 - 4,
    c: ['#C6FF3D', '#FF6B35', '#00D4B8', '#F5F7FA'][Math.random() * 4 | 0],
    size: Math.random() * 6 + 4,
    rotation: Math.random() * 360
  }));
  (function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    let alive = false;
    parts.forEach(p => {
      p.vy += .35;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vx * 2;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
      if (p.y < innerHeight + 20) alive = true;
    });
    if (alive) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ===== SCROLL REVEAL ===== */
const revealIO = new IntersectionObserver(
  entries => entries.forEach(e => e.target.classList.toggle('in', e.isIntersecting)),
  { threshold: 0.1 }
);
$$('.section, .venue-card, .player-card, .step, .pricing-card, .lb-row:not(.lb-row--header)').forEach(el => {
  el.classList.add('reveal');
  revealIO.observe(el);
});

/* ===== THEME TOGGLE ===== */
$('#themeToggle').addEventListener('click', () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
});

/* ===== BURGER MENU ===== */
$('#burger').addEventListener('click', () => $('#navLinks').classList.toggle('open'));

/* ===== LIVE FEED TICKER ===== */
const feedMsgs = [
  'Arjun joined a football game in Koramangala · 2 min ago',
  'Priya is playing badminton in Indiranagar · 5 min ago',
  'Team "Night Owls" booked a turf in HSR · 8 min ago',
  'Rahul joined a cricket net practice in Whitefield · 12 min ago',
  'Deepa found 2 teammates for tennis · 15 min ago',
  'Vikram climbed to #1 on the football leaderboard · 18 min ago'
];
let feedIndex = 0;
setInterval(() => {
  feedIndex = (feedIndex + 1) % feedMsgs.length;
  const el = $('#feedText');
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = feedMsgs[feedIndex];
    el.style.opacity = '1';
  }, 300);
}, 3500);
$('#feedText').style.transition = 'opacity .3s ease';

/* ===== SMOOTH NAV LINK ACTIVE STATE ===== */
const sections = $$('section[id]');
const navLinks = $$('.nav__links a');
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const active = navLinks.find(l => l.getAttribute('href') === '#' + e.target.id);
      if (active) active.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.3 });
sections.forEach(s => navIO.observe(s));

/* ===== INVITE BUTTON FEEDBACK ===== */
$$('.player-card .btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const old = btn.textContent;
    btn.textContent = 'Invited!';
    btn.style.background = 'var(--accent2)';
    setTimeout(() => { btn.textContent = old; btn.style.background = ''; }, 1500);
  });
});
