import React, { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  Clock,
  ShieldCheck,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Info,
  Trash2,
  Copy,
  Upload,
  QrCode,
  MessageCircle,
  Award,
  Building2,
  Dumbbell,
  Flame,
  Droplets,
  Filter,
  Search,
  Plus,
  Minus,
  ChevronRight,
  FileCheck2,
  Scale,
  BadgeCheck,
  Utensils,
  ShoppingBag,
  X,
  HeartPulse,
  RefreshCw,
} from 'lucide-react';

// ============================================================================
// 1. DATA MASTER: LOKASI PENGANTARAN (PERKANTORAN & SPORT CENTER BANDUNG)
// ============================================================================
const DELIVERY_LOCATIONS = [
  // Kawasan Perkantoran Kota Bandung
  { id: 'gedung-sate', name: 'Gedung Sate & Diponegoro', category: 'Kawasan Perkantoran', distanceKm: 1.5, area: 'Bandung Wetan' },
  { id: 'menara-bri', name: 'Menara BRI / Asia Afrika', category: 'Kawasan Perkantoran', distanceKm: 3.2, area: 'Sumur Bandung' },
  { id: 'dago-hub', name: 'Dago Financial & Tech Hub', category: 'Kawasan Perkantoran', distanceKm: 4.0, area: 'Coblong / Dago' },
  { id: 'gatsu-tower', name: 'Gatot Subroto Corporate Tower', category: 'Kawasan Perkantoran', distanceKm: 4.8, area: 'Lengkong' },
  { id: 'sukajadi-bc', name: 'Sukajadi / Setiabudi Business Center', category: 'Kawasan Perkantoran', distanceKm: 7.5, area: 'Sukajadi' },
  { id: 'buah-batu', name: 'Buah Batu Office Park', category: 'Kawasan Perkantoran', distanceKm: 8.5, area: 'Buahbatu' },
  // Mitra Sport Center Bandung
  { id: 'sabuga', name: 'Sabuga Fitness & Sport Center', category: 'Mitra Sport Center', distanceKm: 4.5, area: 'Lebak Siliwangi' },
  { id: 'gor-pajajaran', name: 'GOR Pajajaran Sport Hub', category: 'Mitra Sport Center', distanceKm: 4.2, area: 'Cicendo' },
  { id: 'setiabudi-padel', name: 'Setiabudi Racquet & Padel Club', category: 'Mitra Sport Center', distanceKm: 8.0, area: 'Setiabudi' },
  { id: 'dago-pilates', name: 'Dago Gym & Pilates Studio', category: 'Mitra Sport Center', distanceKm: 4.6, area: 'Dago Atas' },
  { id: 'antapani-padel', name: 'Antapani Sport & Padel Arena', category: 'Mitra Sport Center', distanceKm: 5.5, area: 'Antapani' },
  // Alamat Umum (Rumah / Kost / Apartemen / Pribadi)
  { id: 'umum', name: 'Alamat Umum (Rumah / Kost / Apartemen / Pribadi di Bandung)', category: 'Untuk Umum', distanceKm: 5.0, area: 'Kota Bandung' },
];

// ============================================================================
// 2. DATA MASTER: DAFTAR ALERGEN UTAMA
// ============================================================================
const ALLERGEN_OPTIONS = [
  'Kacang/Kemiri',
  'Gluten',
  'Ikan/Seafood',
  'Telur',
  'Kedelai',
  'Wijen',
  'Susu',
];

// ============================================================================
// 3. DATA MASTER: KATALOG 40 MENU MAKANAN SEHAT (18 UTAMA, 14 PENDAMPING, 8 BUAH)
// ============================================================================
const FOOD_MENU = [
  // --- SEKAT 1: 18 MENU LAUK UTAMA (Rp 28.000 - Rp 42.000) ---
  {
    id: 'main-01',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Grilled Lemon Herb Chicken Breast',
    price: 32000,
    calories: 285,
    protein: 42,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwPHHOQNIjj9TVtlPPjA0GSZHtY18ctXck406COyELYw&s=10',
    ingredients: 'Dada ayam fillet tanpa kulit (180g), perasan lemon segar, rosemary, thyme, bawang putih panggang, lada hitam, sedikit minyak zaitun extra virgin.',
    allergens: [],
  },
  {
    id: 'main-02',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Teriyaki Glazed Salmon Fillet',
    price: 42000,
    calories: 360,
    protein: 36,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJOLQIuuiSZI0jDIOXuLNp7uwXKRHqjvH-uVRtVy7muA&s=10',
    ingredients: 'Fillet ikan salmon Norwegia (150g), saus teriyaki rendah gula berbasis kecap kedelai organik, jahe parut, madu murni, taburan biji wijen sangrai.',
    allergens: ['Ikan/Seafood', 'Kedelai', 'Wijen', 'Gluten'],
  },
  {
    id: 'main-03',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Blackpepper Lean Beef Tenderloin',
    price: 39000,
    calories: 330,
    protein: 38,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Has dalam sapi rendah lemak (150g), lada hitam Sarawak tumbuk kasar, paprika merah & hijau, bawang bombay karamel, saus tiram & kecap kedelai ringan.',
    allergens: ['Kedelai', 'Ikan/Seafood'],
  },
  {
    id: 'main-04',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Pan-Seared Dory Sambal Matah',
    price: 33000,
    calories: 270,
    protein: 31,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Fillet ikan dori panggang tanpa tepung (170g), irisan bawang merah segar, serai muda, daun jeruk purut, cabai rawit, perasan jeruk limau, minyak kelapa murni.',
    allergens: ['Ikan/Seafood'],
  },
  {
    id: 'main-05',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Honey Soy Sous-Vide Chicken',
    price: 33000,
    calories: 295,
    protein: 40,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Dada ayam masak teknik sous-vide lembut (180g), glasir madu hutan alami, kecap asin kedelai Jepang rendah sodium, bawang putih, biji wijen putih.',
    allergens: ['Kedelai', 'Wijen'],
  },
  {
    id: 'main-06',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Roasted Garlic Herb Chicken Thigh',
    price: 31000,
    calories: 325,
    protein: 35,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Paha ayam fillet tanpa tulang & kulit berlebih (175g), bawang putih panggang utuh, oregano, peterseli segar, kaldu ayam bening, lada putih.',
    allergens: [],
  },
  {
    id: 'main-07',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Steamed Ginger Sea Bass',
    price: 38000,
    calories: 245,
    protein: 34,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_N4GhYPDYictSru-_4nrDK6O8r8tKt-u9SlFArEYogw&s=10',
    ingredients: 'Fillet ikan kakap putih kukus (165g), irisan tipis jahe muda, daun bawang, kecap kedelai ringan aromatik, tetesan minyak wijen murni.',
    allergens: ['Ikan/Seafood', 'Kedelai', 'Wijen'],
  },
  {
    id: 'main-08',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Chimichurri Grilled Sirloin',
    price: 40000,
    calories: 345,
    protein: 37,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp1hl4v1-yU2268Z7E25wxiqFETsXvinKE1hXu87dmQA&s=10',
    ingredients: 'Daging sapi sirloin panggang trim lemak (150g), saus chimichurri segar dari daun peterseli, ketumbar, bawang putih, cuka apel, oregano & minyak zaitun.',
    allergens: [],
  },
  {
    id: 'main-09',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Balinese Spiced Chicken Betutu Lean',
    price: 34000,
    calories: 310,
    protein: 39,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVe_1lTs1KV_7KANsqR5PCiWOTgyJ4-q11_Xs-coZ2KA&s=10',
    ingredients: 'Dada ayam kukus-panggang bumbu base genep Bali (kunyit, kencur, lengkuas, serai, kemiri sangrai, bawang merah, daun salam) tanpa santan kental.',
    allergens: ['Kacang/Kemiri'],
  },
  {
    id: 'main-10',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Grilled Tuna Steak with Lime',
    price: 36000,
    calories: 265,
    protein: 41,
    image: 'https://images.unsplash.com/photo-1501595091296-3aa970afb3ff?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Steak ikan tuna sirip kuning segar (165g), marinasi jeruk nipis, ketumbar bubuk, bawang putih, lada hitam, sedikit garam laut Himalaya.',
    allergens: ['Ikan/Seafood'],
  },
  {
    id: 'main-11',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Cajun Spiced Chicken Breast',
    price: 32000,
    calories: 290,
    protein: 41,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLAm0jrJj5-YGrsgUTtqKpTstLJsZw70MX8uzzuFPK6A&s=10',
    ingredients: 'Dada ayam panggang bumbu Cajun alami (paprika asap, jintan, bubuk bawang putih, thyme, lada cayenne ringan) dengan minyak zaitun.',
    allergens: [],
  },
  {
    id: 'main-12',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Baked Herb Crusted Cod',
    price: 39000,
    calories: 275,
    protein: 33,
    image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Ikan gindara/cod panggang oven (160g), lapisan remah roti gandum utuh (panko wholewheat) dengan peterseli, dill, parutan kulit lemon.',
    allergens: ['Ikan/Seafood', 'Gluten'],
  },
  {
    id: 'main-13',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Beef Bulgogi Lean Bowl',
    price: 38000,
    calories: 340,
    protein: 36,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Irisan tipis daging sapi rendah lemak (150g), marinasi buah pir Korea parut alami, kecap asin kedelai, bawang putih, minyak wijen, biji wijen.',
    allergens: ['Kedelai', 'Wijen'],
  },
  {
    id: 'main-14',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Turmeric Coconut Grilled Chicken',
    price: 33000,
    calories: 315,
    protein: 38,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Fillet ayam panggang bumbu kuning kunyit segar, ketumbar, kemiri sangrai, serai, santan encer rendah lemak, daun jeruk.',
    allergens: ['Kacang/Kemiri'],
  },
  {
    id: 'main-15',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Rosemary Balsamic Chicken',
    price: 33000,
    calories: 295,
    protein: 40,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbLGatPLHpVoDkGnEs-KdtuZ1XSkrTdptKrGw-BlvdvQ&s=10',
    ingredients: 'Dada ayam panggang wajan besi (180g), reduksi cuka balsamic Modena, daun rosemary segar, bawang merah, madu murni.',
    allergens: [],
  },
  {
    id: 'main-16',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Miso Glazed Mackerel',
    price: 35000,
    calories: 335,
    protein: 32,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Fillet ikan kembung/mackerel kaya Omega-3 (165g), pasta miso putih fermentasi kedelai, jahe, madu alami, taburan wijen hitam.',
    allergens: ['Ikan/Seafood', 'Kedelai', 'Wijen'],
  },
  {
    id: 'main-17',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Peppercorn Beef Medallion',
    price: 41000,
    calories: 340,
    protein: 39,
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Potongan medallion daging sapi tenderloin (150g), saus kaldu tulang sapi kental alami dengan lada hijau, thyme, dan sedikit krim susu rendah lemak.',
    allergens: ['Susu'],
  },
  {
    id: 'main-18',
    sekat: 1,
    category: 'Lauk Utama',
    name: 'Herb Butter Poached Chicken',
    price: 34000,
    calories: 315,
    protein: 40,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Dada ayam rebus perlahan (poached) agar juicy (180g), olesan tipis mentega tawar (unsalted butter) dengan chives, tarragon, dan bawang putih.',
    allergens: ['Susu'],
  },

  // --- SEKAT 2: 14 MENU LAUK PENDAMPING (Rp 10.000 - Rp 16.000) ---
  {
    id: 'side-01',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Steamed Organic Tri-Color Quinoa',
    price: 16000,
    calories: 165,
    protein: 6,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxqXvdc1vlN6h5EZflCkwibE8RcLJ6LSpJojJV_CzcUg&s=10',
    ingredients: 'Biji quinoa organik tiga warna (putih, merah, hitam) dikukus dengan kaldu sayur alami, daun peterseli cincang, dan tetesan minyak zaitun.',
    allergens: [],
  },
  {
    id: 'side-02',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Garlic Roasted Baby Potatoes',
    price: 13000,
    calories: 155,
    protein: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaCsMhBQmDmTIGY6ilVOYApb5sIzpzNdJNkfiFO5HCAw&s=10',
    ingredients: 'Kentang baby utuh panggang oven (130g), bawang putih cincang, daun rosemary, paprika bubuk, garam laut, minyak zaitun.',
    allergens: [],
  },
  {
    id: 'side-03',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Stir-Fried Broccoli & Edamame',
    price: 14000,
    calories: 120,
    protein: 9,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeUw1cshusmKsWeWxsdUj_qWc43_t4iL_OZWyhICP0sw&s=10',
    ingredients: 'Kuntum brokoli hijau segar, kacang kedelai Jepang edamame kupas, tumis cepat dengan bawang putih dan sedikit saus tiram vegetarian.',
    allergens: ['Kedelai'],
  },
  {
    id: 'side-04',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Sesame Sauteed Bok Choy',
    price: 12000,
    calories: 85,
    protein: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkBAfAAelJA0yQvs4yuyEF4cdh_jzhCUAZw10QGQQSJg&s=10',
    ingredients: 'Sawi sendok (bok choy) hidroponik organik, bawang putih tumis, minyak wijen murni, taburan biji wijen sangrai.',
    allergens: ['Wijen'],
  },
  {
    id: 'side-05',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Baked Sweet Potato Wedges',
    price: 13000,
    calories: 160,
    protein: 3,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQesFl8izTPajx7ltK5kPoJC_aoucrYfpsJ3upeCUGHOw&s=10',
    ingredients: 'Ubi jalar madu Cilembu/oranye potong wedges panggang tanpa digoreng (130g), bubuk kayu manis ringan, lada hitam, minyak zaitun.',
    allergens: [],
  },
  {
    id: 'side-06',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Steamed Red & Black Rice Mix',
    price: 11000,
    calories: 175,
    protein: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP2C5xtEXZ8cpaY6GA5lRoTKDlcR6OALoU8gUHR8s0CQ&s=10',
    ingredients: 'Campuran beras merah pecah kulit dan beras hitam organik kaya serat & antosianin (120g) dikukus pulen dengan daun pandan.',
    allergens: [],
  },
  {
    id: 'side-07',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Honey Glazed Baby Carrots',
    price: 12000,
    calories: 105,
    protein: 2,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMHjFDZcyHuQtdjDi_LsK1Xcp47zF6hnLAShsS3FXsiw&s=10',
    ingredients: 'Wortel muda Lembang panggang (120g), olesan tipis madu murni, daun thyme segar, lada hitam.',
    allergens: [],
  },
  {
    id: 'side-08',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Blanched French Beans & Almonds',
    price: 15000,
    calories: 130,
    protein: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ56VkdZwmY1zhmX4Fom1HKPzXnonhPvQBzYfz9XWWZZA&s=10',
    ingredients: 'Buncis Perancis (baby buncis) rebus renyah, irisan kacang almond panggang renyah, parutan kulit lemon, minyak zaitun.',
    allergens: ['Kacang/Kemiri'],
  },
  {
    id: 'side-09',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Roasted Pumpkin & Chickpeas',
    price: 14000,
    calories: 150,
    protein: 6,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-zmYjx1mdegcexAsckFOP1Z4iZd-YBCMf_AefvJ0S3Q&s=10',
    ingredients: 'Labu kuning kabocha panggang, kacang arab (chickpeas) panggang bumbu jintan dan ketumbar, daun ketumbar segar.',
    allergens: [],
  },
  {
    id: 'side-10',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Sauteed Shiitake & Spinach',
    price: 14000,
    calories: 95,
    protein: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8VWY7ogJTkztg652ZSI_FVDhCGyuNhjyKVF2uXa4Lgg&s=10',
    ingredients: 'Jamur shiitake segar iris tebal, daun bayam hijau organik, bawang putih cincang, kecap asin kedelai ringan.',
    allergens: ['Kedelai'],
  },
  {
    id: 'side-11',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Herbed Cauliflower Rice',
    price: 13000,
    calories: 75,
    protein: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwmgIxqfNBs5h_MqJtPT1mMatGA6xrgBEbFG0s4hYoCw&s=10',
    ingredients: 'Kembang kol cincang halus pengganti nasi rendah karbohidrat (keto-friendly), kacang polong hijau, daun peterseli, bawang putih.',
    allergens: [],
  },
  {
    id: 'side-12',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Steamed Corn & Asparagus',
    price: 15000,
    calories: 115,
    protein: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3wd0sJmWf40KTmoBgQlYlzjhmUGEql3c3tS9oT-egXA&s=10',
    ingredients: 'Batang asparagus hijau muda kukus, pipilan jagung manis organik, lada hitam kasar, minyak zaitun.',
    allergens: [],
  },
  {
    id: 'side-13',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Japanese Tamagoyaki Roll',
    price: 13000,
    calories: 140,
    protein: 10,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzo9GtMpzEf9qfwFOORkX77y0U84OZ4T80ZHkf_YgY5Q&s=10',
    ingredients: 'Telur ayam omega-3 dadar gulung khas Jepang (2 potong tebal), kaldu dashi rumput laut, irisan daun bawang, sedikit kecap kedelai.',
    allergens: ['Telur', 'Kedelai'],
  },
  {
    id: 'side-14',
    sekat: 2,
    category: 'Lauk Pendamping',
    name: 'Tofu & Bean Sprout Stir-Fry',
    price: 11000,
    calories: 125,
    protein: 11,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhzoDcx4ncU_6LBYXx_ToqKDu4e19ivcEI2vs3gxlFcA&s=10',
    ingredients: 'Tahu sutra Jepang panggang dadu, tauge kacang hijau renyah, daun kucai, bawang putih, kecap asin kedelai & minyak wijen.',
    allergens: ['Kedelai', 'Wijen'],
  },

  // --- SEKAT 3: 8 MENU BUAH SEGAR (Rp 8.000 - Rp 12.000) ---
  {
    id: 'fruit-01',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Fresh Red Watermelon Cubes',
    price: 8000,
    calories: 45,
    protein: 1,
    image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Potongan dadu buah semangka merah tanpa biji segar (110g), dingin dan kaya kandungan air & likopen alami.',
    allergens: [],
  },
  {
    id: 'fruit-02',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Honey Pineapple Slices',
    price: 9000,
    calories: 55,
    protein: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlLD29OqW3gmvVpRZ6ywGFDU1z-1GaUcRcaONomdcgTQ&s=10',
    ingredients: 'Potongan buah nanas madu Subang segar (100g), mengandung enzim bromelain alami untuk membantu pencernaan protein.',
    allergens: [],
  },
  {
    id: 'fruit-03',
    sekat: 3,
    category: 'Buah Segar',
    name: 'California Red Papaya',
    price: 8000,
    calories: 50,
    protein: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQu_ZA2StD1AvXT-l5Tw2SrFE-fKizsLo-SQmX5m_nww&s=10',
    ingredients: 'Potongan pepaya California merah matang pohon (110g), sumber serat alami, vitamin A, dan enzim papain.',
    allergens: [],
  },
  {
    id: 'fruit-04',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Sweet Fuji Apple Wedges',
    price: 10000,
    calories: 65,
    protein: 0.5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKDBOZxXtYZTuusx9jiVFVRK-M6CmXCOfjf6EWbEMpg&s=10',
    ingredients: 'Irisan buah apel Fuji renyah manis alami dengan kulit kaya antioksidan quercetin (100g).',
    allergens: [],
  },
  {
    id: 'fruit-05',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Fresh Sunkist Orange Segments',
    price: 11000,
    calories: 60,
    protein: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3WZakIoLYoTTYRYTK4Ckb-bJu2WUtvVvL4-v6YCxo6Q&s',
    ingredients: 'Bulir potongan jeruk Sunkist Nevel manis segar tanpa biji (105g), sumber tinggi Vitamin C harian.',
    allergens: [],
  },
  {
    id: 'fruit-06',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Red Dragon Fruit Cubes',
    price: 10000,
    calories: 60,
    protein: 1.5,
    image: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Potongan dadu buah naga merah organik segar (110g), kaya serat prebiotik, magnesium, dan zat besi.',
    allergens: [],
  },
  {
    id: 'fruit-07',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Green Kiwi & Strawberry Mix',
    price: 12000,
    calories: 55,
    protein: 1,
    image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Kombinasi irisan buah kiwi hijau segar dan stroberi organik Ciwidey (95g), tinggi antioksidan & vitamin C.',
    allergens: [],
  },
  {
    id: 'fruit-08',
    sekat: 3,
    category: 'Buah Segar',
    name: 'Fresh Melon & Grape Medley',
    price: 11000,
    calories: 65,
    protein: 1,
    image: 'https://images.unsplash.com/photo-1571575173700-afb9492e6a50?auto=format&fit=crop&w=700&q=80',
    ingredients: 'Potongan buah melon hijau manis dan anggur merah tanpa biji segar (105g), kaya kalium untuk keseimbangan cairan tubuh.',
    allergens: [],
  },
];

// ============================================================================
// 4. DATA MASTER: KATALOG COLD-PRESSED JUICE 360ML (SEKAT 4 - BOTOL VERTIKAL)
// ============================================================================
const JUICE_MENU = [
  // --- JUS BASIC (1 BUAH MURNI, MINIMAL Rp 18.000, 360ML) ---
  {
    id: 'juice-basic-01',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Tomato Cold-Pressed Juice 360ml',
    price: 18000,
    calories: 65,
    protein: 2,
    bottleColor: '#E53935',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSadIxmmGNsfGaYMkc_wmPXBvJ9V3UHoZ3T0Scw1ForsA&s=10',
    ingredients: '100% sari perasan dingin (cold-pressed) tomat merah segar Lembang tanpa tambahan air, gula, maupun pengawet (360ml).',
    allergens: [],
    benefitBadge: 'Antioksidan Likopen & Kesehatan Jantung',
    healthBenefit: 'Kaya akan likopen, vitamin C, dan kalium yang membantu melindungi kesehatan kardiovaskular, menjaga elastisitas kulit, serta melawan radikal bebas pasca-aktivitas padat.',
  },
  {
    id: 'juice-basic-02',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Watermelon Cold-Pressed Juice 360ml',
    price: 18000,
    calories: 105,
    protein: 2,
    bottleColor: '#FF5252',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsW4GgTHjh3FAPivYvOieMuUYBkjxeXFA2WLPuox2C6g&s=10',
    ingredients: '100% sari perasan dingin semangka merah manis segar tanpa gula tambahan (360ml).',
    allergens: [],
    benefitBadge: 'Hidrasi Sel & Pemulihan Otot (L-Citrulline)',
    healthBenefit: 'Mengandung asam amino alami L-Citrulline dan elektrolit tinggi untuk mempercepat pemulihan nyeri otot setelah olahraga gym, padel, maupun lari.',
  },
  {
    id: 'juice-basic-03',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Carrot Cold-Pressed Juice 360ml',
    price: 18000,
    calories: 115,
    protein: 2.5,
    bottleColor: '#FB8C00',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcG8VaA7szbazQemwfF_uPLsPVNrwqLCG6gyogXWBFTQ&s=10',
    ingredients: '100% sari perasan dingin wortel organik dataran tinggi Bandung tanpa tambahan air & gula (360ml).',
    allergens: [],
    benefitBadge: 'Kesehatan Mata & Regenerasi Sel (Beta-Karoten)',
    healthBenefit: 'Sumber tinggi beta-karoten (pro-vitamin A) dan lutein untuk menjaga ketajaman penglihatan bagi pekerja layar komputer serta memperkuat imunitas.',
  },
  {
    id: 'juice-basic-04',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Honey Pineapple Cold-Pressed Juice 360ml',
    price: 19000,
    calories: 145,
    protein: 1.5,
    bottleColor: '#FDD835',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI1jlK9DUUv9fsxWy_rGIEdgwtfRpSjMvF2uRJD1ka0A&s=10',
    ingredients: '100% sari perasan dingin nanas madu Subang matang sempurna tanpa gula tambahan (360ml).',
    allergens: [],
    benefitBadge: 'Enzim Bromelain & Anti-Inflamasi Sendi',
    healthBenefit: 'Kaya enzim bromelain alami yang membantu memecah protein secara optimal, mengurangi peradangan sendi/otot, dan melancarkan metabolisme tubuh.',
  },
  {
    id: 'juice-basic-05',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Red Guava Cold-Pressed Juice 360ml',
    price: 19000,
    calories: 150,
    protein: 3,
    bottleColor: '#F06292',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpkNOIJdZFbxBj5JqQJ7P53tyUKNwFQvNdJ0R-npOzWQ&s=10',
    ingredients: '100% sari perasan dingin jambu biji merah kristal tanpa biji & tanpa pemanis buatan (360ml).',
    allergens: [],
    benefitBadge: '4x Vitamin C Jeruk & Trombosit Booster',
    healthBenefit: 'Mengandung vitamin C 4 kali lebih tinggi dibanding jeruk untuk meningkatkan daya tahan tubuh maksimal, menjaga kadar trombosit, dan melawan kelelahan.',
  },
  {
    id: 'juice-basic-06',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Red Dragon Fruit Cold-Pressed Juice 360ml',
    price: 20000,
    calories: 140,
    protein: 3,
    bottleColor: '#C2185B',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3xWGgHGwe4CKrbTfR6nD4TjgvHqcB2qE9mZ64cXhGEA&s=10',
    ingredients: '100% sari perasan dingin buah naga merah segar tanpa tambahan air dan gula (360ml).',
    allergens: [],
    benefitBadge: 'Prebiotik Pencernaan & Antioksidan Betasianin',
    healthBenefit: 'Tinggi serat larut prebiotik, magnesium, dan pigmen betasianin untuk menyehatkan mikrobioma usus, menstabilkan gula darah, dan menjaga energi.',
  },
  {
    id: 'juice-basic-07',
    sekat: 4,
    juiceType: 'Jus Basic (1 Buah Murni)',
    name: 'Pure Sunkist Orange Cold-Pressed Juice 360ml',
    price: 22000,
    calories: 145,
    protein: 2.5,
    bottleColor: '#FF9800',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX66J6wn3yG5cyZUG7NUarNrlrzyHKEGMZBw8nrJ0o-w&s=10',
    ingredients: '100% perasan murni jeruk Sunkist Nevel impor tanpa campuran air, sirup, maupun pengawet (360ml).',
    allergens: [],
    benefitBadge: 'Imunitas Harian & Penyerapan Zat Besi',
    healthBenefit: 'Memberikan 100%+ kebutuhan Vitamin C dan flavonoid hesperidin harian untuk meningkatkan penyerapan zat besi serta menjaga fokus kerja sepanjang hari.',
  },

  // --- JUS MIX SEHAT (MINIMAL Rp 23.000, TOTAL ISI 360ML) ---
  {
    id: 'juice-mix-01',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Tomato, Carrot & Ginger Immunity 360ml',
    price: 24000,
    calories: 95,
    protein: 2,
    bottleColor: '#E64A19',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuWKEfIUOMPPXax-LDaZ56QjxV1CGTVg7G8Fn-PheYqA&s=10',
    ingredients: 'Cold-pressed tomat merah, wortel organik, dan ekstrak jahe merah segar (total isi murni 360ml).',
    allergens: [],
    benefitBadge: 'Booster Imunitas & Anti-Inflamasi Alami',
    healthBenefit: 'Perpaduan gingerol dari jahe merah, likopen tomat, dan beta-karoten wortel yang menghangatkan tubuh, meredakan radang tenggorokan, dan memperkuat imun.',
  },
  {
    id: 'juice-mix-02',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Watermelon, Mint & Lemon Electrolyte 360ml',
    price: 23000,
    calories: 95,
    protein: 1.5,
    bottleColor: '#EF5350',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfH8eCp2H86sH2DqeDGtX8J1DcDT0yeE70ejp9CODIuA&s=10',
    ingredients: 'Cold-pressed semangka merah, daun mint segar, dan perasan jeruk lemon (total isi murni 360ml).',
    allergens: [],
    benefitBadge: 'Isotonik Alami & Rehidrasi Cepat',
    healthBenefit: 'Minuman isotonik alami bebas gula buatan untuk menggantikan elektrolit yang hilang saat berkeringat di lapangan padel, gym, maupun cuaca panas.',
  },
  {
    id: 'juice-mix-03',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Green Detox Celery, Apple & Kale 360ml',
    price: 25000,
    calories: 105,
    protein: 3,
    bottleColor: '#43A047',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbtUDyd3px4pGYRJjduyRgWwewvJOsDQMQArCeAYCvuw&s=10',
    ingredients: 'Cold-pressed batang seledri organik (celery), apel hijau Fuji/Malang, daun kale keriting, dan sedikit lemon (360ml).',
    allergens: [],
    benefitBadge: 'Detoksifikasi Liver & Alkalizing Body',
    healthBenefit: 'Kaya klorofil, vitamin K, dan antioksidan untuk membantu proses detoksifikasi alami tubuh, menurunkan tekanan darah, dan melancarkan pencernaan.',
  },
  {
    id: 'juice-mix-04',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Golden Turmeric, Pineapple & Orange 360ml',
    price: 24000,
    calories: 135,
    protein: 2,
    bottleColor: '#FFA000',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuNs9LHJ9hkHF2QdGJ-_qCmdj7PoPPou9Ppmf_EPmfQ&s=10',
    ingredients: 'Cold-pressed rimpang kunyit kuning segar, nanas madu, jeruk Sunkist, dan sejumput lada hitam untuk aktivasi kurkumin (360ml).',
    allergens: [],
    benefitBadge: 'Kurkumin Anti-Radang & Pemulihan Sendi',
    healthBenefit: 'Kombinasi kurkumin kunyit dan bromelain nanas sangat efektif meredakan pegal linu pasca-latihan beban serta menjaga kesehatan pencernaan.',
  },
  {
    id: 'juice-mix-05',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Spinach, Kiwi & Green Apple Glow 360ml',
    price: 25000,
    calories: 115,
    protein: 3,
    bottleColor: '#66BB6A',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDczmCz-BkaL5hG5_3QCFlCC-FcuTza-CJ5wdd9flnw&s',
    ingredients: 'Cold-pressed daun bayam hijau organik, buah kiwi hijau, apel hijau segar, dan perasan jeruk nipis (360ml).',
    allergens: [],
    benefitBadge: 'Kolagen Kulit, Zat Besi & Energi Fokus',
    healthBenefit: 'Padat zat besi nabati, folat, dan vitamin C tinggi untuk meningkatkan kadar oksigen darah, mengurangi rasa kantuk di kantor, dan menyehatkan kulit.',
  },
  {
    id: 'juice-mix-06',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Beetroot Stamina Booster & Berry 360ml',
    price: 26000,
    calories: 130,
    protein: 2.5,
    bottleColor: '#880E4F',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4sggW1akFZZzY8X-LdpnLKWbbDQy6JcigiMdB8TUaFw&s=10',
    ingredients: 'Cold-pressed umbi bit merah (beetroot), stroberi organik Ciwidey, dan apel merah segar (360ml).',
    allergens: [],
    benefitBadge: 'Nitric Oxide Pre-Workout & Stamina Kardio',
    healthBenefit: 'Nitrat alami pada buah bit meningkatkan produksi Nitric Oxide untuk melebarkan pembuluh darah, meningkatkan ketahanan kardio, dan performa olahraga.',
  },
  {
    id: 'juice-mix-07',
    sekat: 4,
    juiceType: 'Jus Mix Sehat',
    name: 'Mixed Berry, Pomegranate & Chia Antioxidant 360ml',
    price: 27000,
    calories: 145,
    protein: 3.5,
    bottleColor: '#AD1457',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ4WCxYqbdOFLzTJm9pCVLu_-w1E1eSsRoKEAeANsWGA&s=10',
    ingredients: 'Cold-pressed stroberi, blueberry, sari buah delima merah (pomegranate), dan rendaman biji chia organik (360ml).',
    allergens: [],
    benefitBadge: 'Super-Antioksidan & Omega-3 Nabati',
    healthBenefit: 'Formula anti-aging dan perlindungan sel otak tertinggi dari polifenol buah delima, antosianin beri, serta asam lemak Omega-3 dari biji chia.',
  },
];

// ============================================================================
// 5. DATA MASTER: LEGALITAS RESMI & KEPATUHAN USAHA
// ============================================================================
const LEGAL_DOCUMENTS = [
  {
    id: 'halal',
    title: 'Sertifikasi Halal & Logo Halal Indonesia',
    issuer: 'BPJPH Kementerian Agama RI',
    number: 'ID32110019847260824',
    detail: 'Seluruh bahan baku daging, unggas, bumbu, dan botol cold-pressed juice tersertifikasi Halal 100%.',
    badgeType: 'halal',
  },
  {
    id: 'slhs',
    title: 'SLHS (Sertifikat Laik Higiene Sanitasi)',
    issuer: 'Dinas Kesehatan Kota Bandung',
    number: '440/SLHS-JB/DINKES-BDG/2025',
    detail: 'Standar higienitas dapur pusat Jl. Cakranegara No. 1 Cihapit lulus uji laboratorium air & sanitasi pangan.',
    badgeType: 'health',
  },
  {
    id: 'nib',
    title: 'NIB (Nomor Induk Berusaha) & Ijin Usaha',
    issuer: 'Sistem OSS-RBA Kementerian Investasi / BKPM',
    number: '0220309817462',
    detail: 'Perizinan Berusaha Berbasis Risiko terverifikasi penuh untuk operasional katering sehat & minuman sari buah.',
    badgeType: 'gov',
  },
  {
    id: 'sertifikat-standar',
    title: 'Sertifikat Standar Usaha Jasa Boga',
    issuer: 'Pemerintah Kota Bandung / OSS-RBA',
    number: 'SS-56210-3273-00491',
    detail: 'Memenuhi standar teknis fasilitas produksi katering korporat dan nutrisi olahraga.',
    badgeType: 'gov',
  },
  {
    id: 'akta-sk',
    title: 'Akta Pendirian & SK Pengesahan Badan Hukum PT',
    issuer: 'Kementerian Hukum dan HAM RI (AHU)',
    number: 'AHU-0048291.AH.01.01.TAHUN 2024',
    detail: 'Badan hukum resmi PT HAPIN NUTRISI SEHAT BANDUNG dengan akta notaris terdaftar.',
    badgeType: 'law',
  },
  {
    id: 'kbli',
    title: 'KBLI Resmi Terdaftar',
    issuer: 'Klasifikasi Baku Lapangan Usaha Indonesia',
    number: 'KBLI 56210 & KBLI 11090',
    detail: '56210 (Jasa Boga / Katering Sehat) & 11090 (Industri Minuman Sari Buah Cold-Pressed).',
    badgeType: 'gov',
  },
  {
    id: 'merek',
    title: 'Pendaftaran Merek Dagang HAP.in',
    issuer: 'DJKI Kemenkumham RI (Kelas 43 & 32)',
    number: 'DID2024089124',
    detail: 'Perlindungan hak kekayaan intelektual atas nama merek dan logo resmi HAP.in.',
    badgeType: 'ip',
  },
  {
    id: 'pse',
    title: 'PSE Lingkup Privat Terdaftar',
    issuer: 'Kementerian Komunikasi dan Digital RI',
    number: '008941.01/DJAI.PSE/11/2024',
    detail: 'Kepatuhan sistem pemesanan digital dan perlindungan data pelanggan sesuai regulasi RI.',
    badgeType: 'digital',
  },
];

// ============================================================================
// 6. HELPER TANGGAL 7 HARI KE DEPAN (MULAI BESOK) & FORMAT RUPIAH
// ============================================================================
const formatRupiah = (num) => {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
};

const getNext7Days = () => {
  const days = [];
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const today = new Date();

  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayName = dayNames[d.getDay()];
    const dateStr = `${d.getDate()} ${monthNames[d.getMonth()]} ${d.getFullYear()}`;
    const shortDate = `${d.getDate()} ${monthNames[d.getMonth()]}`;
    days.push({
      index: i - 1,
      dayNumber: i,
      dayName,
      dateStr,
      shortDate,
      isoKey: d.toISOString().split('T')[0],
    });
  }
  return days;
};

// ============================================================================
// 7. KOMPONEN LOGO RESMI HAP.IN (MANGKUK ORANYE TERSENYUM + PIN HIJAU + UAP)
// ============================================================================
const HapinLogo = ({ size = 'md' }) => {
  const dims = size === 'lg' ? 'w-14 h-14' : size === 'sm' ? 'w-9 h-9' : 'w-12 h-12';
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className={`${dims} relative flex-shrink-0`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Uap Makanan Hangat (Kiri & Kanan) */}
          <path
            d="M28 34C25 28 31 23 28 17"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M72 34C75 28 69 23 72 17"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Pin Lokasi Hijau di Atas Mangkuk */}
          <path
            d="M50 8C40.6 8 33 15.6 33 25C33 36.8 50 51 50 51C50 51 67 36.8 67 25C67 15.6 59.4 8 50 8Z"
            fill="#16A34A"
          />
          <circle cx="50" cy="24.5" r="6.5" fill="#FFFFFF" />
          <circle cx="50" cy="24.5" r="3" fill="#22C55E" />

          {/* Mangkuk Oranye Tersenyum */}
          <path
            d="M14 52H86C86 73 70 86 50 86C30 86 14 73 14 52Z"
            fill="url(#hapinBowlGrad)"
          />
          {/* Bibir Atas Mangkuk */}
          <rect x="11" y="48" width="78" height="6" rx="3" fill="#EA580C" />

          {/* Wajah Tersenyum di Mangkuk */}
          <circle cx="37" cy="64" r="3" fill="#FFFFFF" />
          <circle cx="63" cy="64" r="3" fill="#FFFFFF" />
          <path
            d="M41 69C43.5 73.5 56.5 73.5 59 69"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Alas Mangkuk */}
          <path d="M35 86H65L62 92H38L35 86Z" fill="#C2410C" />

          <defs>
            <linearGradient id="hapinBowlGrad" x1="14" y1="50" x2="86" y2="86" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FB923C" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            HAP<span className="text-orange-500">.in</span>
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            Bandung
          </span>
        </div>
        <p className="text-xs font-extrabold text-orange-600 italic leading-tight mt-0.5">
          Always Remembered
        </p>
        <p className="text-[11px] font-medium text-slate-500 leading-tight">
          Healthy Executive Catering
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 8. KOMPONEN GAMBAR DENGAN FALLBACK ELEGAN
// ============================================================================
const SafeImage = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div className={`${className} bg-gradient-to-br from-emerald-50 to-orange-50 flex flex-col items-center justify-center p-2 text-center border border-slate-200/60`}>
        <Utensils className="w-6 h-6 text-orange-500 mb-1" />
        <span className="text-[10px] font-semibold text-slate-600 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
};

// ============================================================================
// 9. KOMPONEN WADAH PAKETAN INTERAKTIF 4 SEKAT (ECO-BAGASSE BENTO + BOTOL 360ML)
// ============================================================================
const InteractiveBentoBox = ({
  tray,
  onClearSlot,
  dayLabel,
  orderMode,
  onCopyToAllActiveDays,
  activeDaysCount,
  copiedFeedback,
}) => {
  const { main, side, fruit, juice } = tray;

  const totalCalories =
    (main?.calories || 0) +
    (side?.calories || 0) +
    (fruit?.calories || 0) +
    (juice?.calories || 0);

  const totalProtein =
    (main?.protein || 0) +
    (side?.protein || 0) +
    (fruit?.protein || 0) +
    (juice?.protein || 0);

  const daySubtotal =
    (main?.price || 0) +
    (side?.price || 0) +
    (fruit?.price || 0) +
    (juice?.price || 0);

  const filledCount = [main, side, fruit, juice].filter(Boolean).length;

  return (
    <div className="bg-white rounded-3xl border border-stone-200 shadow-lg overflow-hidden">
      {/* Header Wadah */}
      <div className="px-5 py-4 bg-gradient-to-r from-stone-100 via-amber-50/70 to-emerald-50/60 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-800/10 text-amber-900">
              Eco-Bagasse 4 Sekat
            </span>
            {orderMode === 'weekly' && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                {dayLabel}
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            Wadah Paketan Interaktif ({filledCount}/4 Sekat Terisi)
          </h3>
        </div>

        {/* Ringkasan Nutrisi Cepat */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-2.5 py-1.5 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span className="font-bold text-slate-800">{Math.round(totalCalories)}</span>
            <span className="text-slate-500">kkal</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-bold text-slate-800">{Math.round(totalProtein)}g</span>
            <span className="text-slate-500">protein</span>
          </div>
        </div>
      </div>

      {/* Ilustrasi Wadah Bento Eco-Bagasse Tepat 4 Sekat */}
      <div className="p-4 sm:p-5 bg-stone-50/70">
        <div
          className="relative rounded-[28px] p-3.5 sm:p-4 border-4 border-[#D6C7B2] shadow-inner transition-all"
          style={{
            backgroundColor: '#EFE6D8',
            backgroundImage:
              'radial-gradient(#D5C4AC 0.75px, transparent 0.75px), radial-gradient(#D5C4AC 0.75px, #EFE6D8 0.75px)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px',
          }}
        >
          {/* Emboss Logo Kecil di Bibir Wadah */}
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500/90">
              HAP.IN • 100% SUGARCANE ECO-BENTO
            </span>
            <span className="text-[11px] font-semibold text-stone-600">
              Klik menu di katalog untuk mengisi sekat
            </span>
          </div>

          {/*  Botol 360ml) */}
          <div className="grid grid-cols-12 gap-3 min-h-[340px] sm:min-h-[360px]">
            {/* */}
            <div className="col-span-8 flex flex-col gap-3">
              {/* LAUK UTAMA */}
              <div
                className={`relative flex-1 min-h-[175px] rounded-2xl border-2 transition-all overflow-hidden flex flex-col justify-between ${
                  main
                    ? 'border-orange-400 bg-white shadow-md'
                    : 'border-dashed border-stone-400/80 bg-[#E6DAC8]/75 hover:border-orange-400'
                }`}
              >
                <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-orange-600 text-white shadow-xs">
                    Sekat 1 • Lauk Utama
                  </span>
                </div>

                {main ? (
                  <>
                    <SafeImage
                      src={main.image}
                      alt={main.name}
                      className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 scale-100 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <button
                      type="button"
                      onClick={() => onClearSlot('main')}
                      title="Kosongkan Sekat 1"
                      className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/65 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="relative z-10 mt-auto p-3 text-white">
                      <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                        {main.name}
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-orange-200 mt-0.5">
                        <span>{main.calories} kkal • {main.protein}g protein</span>
                        <span className="font-bold text-white">{formatRupiah(main.price)}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="m-auto p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-stone-300/70 text-stone-600 flex items-center justify-center mx-auto mb-1.5">
                      <Utensils className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-stone-700">Sekat Besar (Kosong)</p>
                    <p className="text-[11px] text-stone-500">Pilih 1 Lauk Utama Tinggi Protein</p>
                  </div>
                )}
              </div>

              {/*  */}
              <div className="grid grid-cols-12 gap-3 h-[145px] sm:h-[155px]">
                {/* : LAUK PENDAMPING */}
                <div
                  className={`col-span-7 relative rounded-2xl border-2 transition-all overflow-hidden flex flex-col justify-between ${
                    side
                      ? 'border-emerald-500 bg-white shadow-md'
                      : 'border-dashed border-stone-400/80 bg-[#E6DAC8]/75 hover:border-emerald-500'
                  }`}
                >
                  <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-emerald-600 text-white shadow-xs">
                    Sekat 2 • Pendamping
                  </span>

                  {side ? (
                    <>
                      <SafeImage
                        src={side.image}
                        alt={side.name}
                        className="w-full h-full object-cover absolute inset-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <button
                        type="button"
                        onClick={() => onClearSlot('side')}
                        title="Kosongkan Sekat 2"
                        className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-black/65 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="relative z-10 mt-auto p-2.5 text-white">
                        <p className="text-xs font-bold leading-tight line-clamp-1">{side.name}</p>
                        <p className="text-[10px] text-emerald-200 font-semibold mt-0.5">
                          {formatRupiah(side.price)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="m-auto p-2.5 text-center">
                      <p className="text-xs font-bold text-stone-700">Sekat Sedang</p>
                      <p className="text-[10px] text-stone-500 mt-0.5">Karbo Kompleks / Sayur</p>
                    </div>
                  )}
                </div>

                {/*  BUAH SEGAR */}
                <div
                  className={`col-span-5 relative rounded-2xl border-2 transition-all overflow-hidden flex flex-col justify-between ${
                    fruit
                      ? 'border-amber-500 bg-white shadow-md'
                      : 'border-dashed border-stone-400/80 bg-[#E6DAC8]/75 hover:border-amber-500'
                  }`}
                >
                  <span className="absolute top-2 left-2 z-10 px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide bg-amber-500 text-white shadow-xs">
                    Sekat 3 • Buah
                  </span>

                  {fruit ? (
                    <>
                      <SafeImage
                        src={fruit.image}
                        alt={fruit.name}
                        className="w-full h-full object-cover absolute inset-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <button
                        type="button"
                        onClick={() => onClearSlot('fruit')}
                        title="Kosongkan Sekat 3"
                        className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-black/65 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="relative z-10 mt-auto p-2 text-white">
                        <p className="text-[11px] font-bold leading-tight line-clamp-1">{fruit.name}</p>
                        <p className="text-[10px] text-amber-200 font-semibold">
                          {formatRupiah(fruit.price)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="m-auto p-2 text-center">
                      <p className="text-[11px] font-bold text-stone-700">Sekat Kecil</p>
                      <p className="text-[10px] text-stone-500 mt-0.5">Buah Segar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/*  BOTOL COLD-PRESSED JUICE 360ML */}
            <div className="col-span-4 flex flex-col">
              <div
                className={`relative flex-1 rounded-2xl border-2 p-2 flex flex-col items-center justify-between transition-all ${
                  juice
                    ? 'border-sky-500 bg-white/95 shadow-md'
                    : 'border-dashed border-stone-400/80 bg-[#E6DAC8]/75 hover:border-sky-500'
                }`}
              >
                <span className="px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide bg-sky-600 text-white text-center w-full">
                  Sekat 4 • Botol 360ml
                </span>

                {juice && (
                  <button
                    type="button"
                    onClick={() => onClearSlot('juice')}
                    title="Kosongkan Botol Minuman"
                    className="absolute top-8 right-1.5 z-20 w-6 h-6 rounded-full bg-slate-900/75 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* SILUET BOTOL 360ML MEMANJANG VERTIKAL (TUTUP ULIR + LEHER + BADAN BOTOL) */}
                <div className="my-auto w-full flex flex-col items-center justify-center py-1">
                  {/* Tutup Botol Ulir */}
                  <div
                    className={`w-7 sm:w-8 h-3 rounded-t-md border transition-colors ${
                      juice
                        ? 'bg-slate-800 border-slate-900'
                        : 'bg-stone-400/50 border-stone-400'
                    }`}
                  />
                  {/* Cincin Segel & Leher Botol Memanjang Vertikal */}
                  <div
                    className={`w-6 sm:w-7 h-5 border-x transition-colors flex items-center justify-center ${
                      juice
                        ? 'bg-sky-50 border-slate-300'
                        : 'bg-stone-300/40 border-dashed border-stone-400'
                    }`}
                  >
                    <div className="w-full h-[2px] bg-slate-300/80" />
                  </div>
                  {/* Bahu Botol Melengkung */}
                  <div
                    className={`w-14 sm:w-16 h-3 rounded-t-2xl border-t border-x transition-colors ${
                      juice
                        ? 'bg-white border-slate-300'
                        : 'bg-stone-300/30 border-dashed border-stone-400'
                    }`}
                  />
                  {/* Badan Utama Botol 360ml */}
                  <div
                    className={`relative w-16 sm:w-20 h-36 sm:h-40 rounded-b-2xl rounded-t-sm border overflow-hidden flex flex-col items-center justify-center transition-all ${
                      juice
                        ? 'border-slate-300 shadow-inner bg-slate-100'
                        : 'border-dashed border-stone-400 bg-stone-300/30'
                    }`}
                  >
                    {juice ? (
                      <>
                        <SafeImage
                          src={juice.image}
                          alt={juice.name}
                          className="w-full h-full object-cover absolute inset-0"
                        />
                        <div
                          className="absolute inset-0 opacity-25"
                          style={{ backgroundColor: juice.bottleColor }}
                        />
                        {/* Label Botol HAP.in 360ml */}
                        <div className="relative z-10 w-full bg-white/92 backdrop-blur-xs py-1.5 px-1 text-center border-y border-slate-200 shadow-xs">
                          <span className="block text-[8px] font-black tracking-wider text-orange-600 uppercase">
                            HAP.in JUICE
                          </span>
                          <span className="block text-[10px] font-extrabold text-slate-900 leading-tight line-clamp-2">
                            {juice.name.replace(' 360ml', '')}
                          </span>
                          <span className="inline-block mt-0.5 text-[8px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                            360ml
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="p-1.5 text-center">
                        <Droplets className="w-4 h-4 text-stone-500 mx-auto mb-1" />
                        <span className="block text-[10px] font-bold text-stone-600 leading-tight">
                          Botol 360ml
                        </span>
                        <span className="block text-[9px] text-stone-500 mt-0.5">
                          Cold-Pressed Juice
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Harga / Status Sekat 4 */}
                <div className="w-full text-center">
                  {juice ? (
                    <span className="text-[11px] font-extrabold text-sky-700">
                      {formatRupiah(juice.price)}
                    </span>
                  ) : (
                    <span className="text-[10px] text-stone-500">Opsional / Paket</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Wadah: Total Harga Paket Hari Ini & Tombol Salin ke 1 Minggu */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200">
          <div>
            <span className="text-xs text-slate-500 block">
              Subtotal Paket {orderMode === 'weekly' ? `(${dayLabel})` : 'Hari Ini'}:
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              {formatRupiah(daySubtotal)}
            </span>
          </div>

          {orderMode === 'weekly' && activeDaysCount > 1 && filledCount > 0 && (
            <button
              type="button"
              onClick={onCopyToAllActiveDays}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors cursor-pointer"
            >
              {copiedFeedback ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Tersalin ke {activeDaysCount} Hari!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Salin Menu Ini ke Semua ({activeDaysCount}) Hari Terpilih
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 10. KOMPONEN UTAMA APLIKASI WEB HAP.IN
// ============================================================================
export default function App() {
  // --- STATE JADWAL 7 HARI KE DEPAN ---
  const weekDays = useMemo(() => getNext7Days(), []);
  const [orderMode, setOrderMode] = useState('weekly'); // 'single' | 'weekly'
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  // Hari aktif dalam 1 minggu ke depan (default Senin-Jumat / 5 hari kerja pertama aktif)
  const [activeDays, setActiveDays] = useState([true, true, true, true, true, false, false]);

  // Kloter pengiriman per hari: '06:00' | '11:00' | 'both'
  const [dayShifts, setDayShifts] = useState([
    '11:00',
    '11:00',
    '11:00',
    '11:00',
    '11:00',
    '06:00',
    '06:00',
  ]);

  // Isi wadah 4 sekat untuk masing-masing hari (index 0..6)
  const [weeklyTrays, setWeeklyTrays] = useState(() =>
    Array.from({ length: 7 }, () => ({
      main: null,
      side: null,
      fruit: null,
      juice: null,
    }))
  );

  // Jumlah botol ekstra per hari (jika pelanggan ingin memesan >1 botol jus di hari tersebut)
  const [extraJuicesByDay, setExtraJuicesByDay] = useState(() =>
    Array.from({ length: 7 }, () => [])
  );

  const [copiedFeedback, setCopiedFeedback] = useState(false);

  // --- STATE LOKASI & ONGKIR ---
  const [selectedLocationId, setSelectedLocationId] = useState('gedung-sate');
  const [customAddress, setCustomAddress] = useState('');
  const [customDistanceKm, setCustomDistanceKm] = useState(5);

  const selectedLocation = useMemo(
    () => DELIVERY_LOCATIONS.find((l) => l.id === selectedLocationId) || DELIVERY_LOCATIONS[0],
    [selectedLocationId]
  );

  const effectiveDistanceKm =
    selectedLocationId === 'umum' ? Number(customDistanceKm) || 1 : selectedLocation.distanceKm;

  // Rumus Ongkir Resmi HAP.in: Rp 2.500 per kelipatan 5 km dari Cihapit per hari pengantaran
  const shippingCostPerDay = Math.ceil(effectiveDistanceKm / 5) * 2500;

  // --- STATE KATALOG, TAB SEKAT & FILTER ANTI-ALERGI ---
  const [activeCatalogTab, setActiveCatalogTab] = useState('all'); // 'all' | 'sekat1' | 'sekat2' | 'sekat3' | 'sekat4'
  const [searchQuery, setSearchQuery] = useState('');
  const [excludedAllergens, setExcludedAllergens] = useState([]);
  const [selectedItemDetail, setSelectedItemDetail] = useState(null);

  // --- STATE CHECKOUT, TRANSFER SEABANK & WHATSAPP ---
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [checkoutBanner, setCheckoutBanner] = useState(null);
  const [nominalCopied, setNominalCopied] = useState(false);
  const [accountCopied, setAccountCopied] = useState(false);
  const [recapCopied, setRecapCopied] = useState(false);

  // Menyalin nomor rekening SeaBank 901185178615 ke clipboard
  const handleCopySeaBankAccount = async () => {
    try {
      await navigator.clipboard.writeText('901185178615');
      setAccountCopied(true);
      setTimeout(() => setAccountCopied(false), 2500);
    } catch {
      // Fallback jika clipboard diblokir browser
    }
  };

  // Menyalin nominal total transfer SeaBank ke clipboard agar pelanggan tidak salah ketik
  const handleCopyTransferNominal = async () => {
    try {
      await navigator.clipboard.writeText(String(Math.round(orderSummary.grandTotal)));
      setNominalCopied(true);
      setTimeout(() => setNominalCopied(false), 2500);
    } catch {
      // Fallback jika clipboard diblokir browser
    }
  };

  // Filter menu makanan & minuman berdasarkan pencarian & filter anti-alergi
  const filteredFoodMenu = useMemo(() => {
    return FOOD_MENU.filter((item) => {
      const matchesTab =
        activeCatalogTab === 'all' ||
        (activeCatalogTab === 'sekat1' && item.sekat === 1) ||
        (activeCatalogTab === 'sekat2' && item.sekat === 2) ||
        (activeCatalogTab === 'sekat3' && item.sekat === 3);

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.toLowerCase().includes(searchQuery.toLowerCase());

      const hasExcludedAllergen = item.allergens.some((a) => excludedAllergens.includes(a));

      return matchesTab && matchesSearch && !hasExcludedAllergen;
    });
  }, [activeCatalogTab, searchQuery, excludedAllergens]);

  const filteredJuiceMenu = useMemo(() => {
    if (activeCatalogTab !== 'all' && activeCatalogTab !== 'sekat4') return [];
    return JUICE_MENU.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.healthBenefit.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [activeCatalogTab, searchQuery]);

  // Handler klik item menu ke wadah bento
  const handleSelectFoodItem = (item) => {
    setWeeklyTrays((prev) => {
      const updated = [...prev];
      const target = { ...updated[currentDayIndex] };
      if (item.sekat === 1) target.main = item;
      if (item.sekat === 2) target.side = item;
      if (item.sekat === 3) target.fruit = item;
      updated[currentDayIndex] = target;
      return updated;
    });

    // Jika mode weekly dan hari tersebut belum aktif, otomatis aktifkan
    if (orderMode === 'weekly' && !activeDays[currentDayIndex]) {
      setActiveDays((prev) => {
        const next = [...prev];
        next[currentDayIndex] = true;
        return next;
      });
    }
  };

  const handleSelectJuiceItem = (juice) => {
    const currentTrayJuice = weeklyTrays[currentDayIndex].juice;
    if (!currentTrayJuice) {
      // Masukkan ke Sekat 4 wadah bento
      setWeeklyTrays((prev) => {
        const updated = [...prev];
        updated[currentDayIndex] = { ...updated[currentDayIndex], juice };
        return updated;
      });
    } else if (currentTrayJuice.id === juice.id && extraJuicesByDay[currentDayIndex].length === 0) {
      // Jika user klik jus yang sama saat baru ada 1 botol (berguna untuk aturan min 2 botol jika tanpa makanan)
      setExtraJuicesByDay((prev) => {
        const updated = [...prev];
        updated[currentDayIndex] = [...updated[currentDayIndex], juice];
        return updated;
      });
    } else {
      // Ganti botol utama di Sekat 4
      setWeeklyTrays((prev) => {
        const updated = [...prev];
        updated[currentDayIndex] = { ...updated[currentDayIndex], juice };
        return updated;
      });
    }

    if (orderMode === 'weekly' && !activeDays[currentDayIndex]) {
      setActiveDays((prev) => {
        const next = [...prev];
        next[currentDayIndex] = true;
        return next;
      });
    }
  };

  const handleAddExtraBottle = (juice) => {
    setExtraJuicesByDay((prev) => {
      const updated = [...prev];
      updated[currentDayIndex] = [...updated[currentDayIndex], juice];
      return updated;
    });
  };

  const handleRemoveExtraBottle = (idxToRemove) => {
    setExtraJuicesByDay((prev) => {
      const updated = [...prev];
      updated[currentDayIndex] = updated[currentDayIndex].filter((_, i) => i !== idxToRemove);
      return updated;
    });
  };

  const handleClearSlot = (slotKey) => {
    setWeeklyTrays((prev) => {
      const updated = [...prev];
      updated[currentDayIndex] = { ...updated[currentDayIndex], [slotKey]: null };
      return updated;
    });
  };

  // Salin racikan menu hari ini ke semua hari aktif dalam 1 minggu
  const handleCopyToAllActiveDays = () => {
    const sourceTray = weeklyTrays[currentDayIndex];
    const sourceExtras = extraJuicesByDay[currentDayIndex];
    setWeeklyTrays((prev) =>
      prev.map((tray, idx) => (activeDays[idx] ? { ...sourceTray } : tray))
    );
    setExtraJuicesByDay((prev) =>
      prev.map((ext, idx) => (activeDays[idx] ? [...sourceExtras] : ext))
    );
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2500);
  };

  // Toggle hari aktif pada mode 1 minggu
  const toggleDayActive = (idx) => {
    setActiveDays((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  // ==========================================================================
  // PERHITUNGAN REKAP PESANAN & VALIDASI ATURAN MINIMAL ORDER MINUMAN
  // ==========================================================================
  const orderSummary = useMemo(() => {
    const targetIndices =
      orderMode === 'single'
        ? [0]
        : activeDays.map((isAct, idx) => (isAct ? idx : -1)).filter((idx) => idx !== -1);

    let totalFoodAndJuiceCost = 0;
    let validDeliveryDaysCount = 0;
    const dayBreakdown = [];
    const juiceRuleViolations = [];

    targetIndices.forEach((dayIdx) => {
      const tray = weeklyTrays[dayIdx];
      const extras = extraJuicesByDay[dayIdx];
      const dayMeta = weekDays[dayIdx];
      const shift = dayShifts[dayIdx];
      const shiftMultiplier = shift === 'both' ? 2 : 1;

      const foodItemsCount = [tray.main, tray.side, tray.fruit].filter(Boolean).length;
      const totalBottlesCount = (tray.juice ? 1 : 0) + extras.length;

      const singleTrayPrice =
        (tray.main?.price || 0) +
        (tray.side?.price || 0) +
        (tray.fruit?.price || 0) +
        (tray.juice?.price || 0) +
        extras.reduce((sum, j) => sum + j.price, 0);

      if (foodItemsCount > 0 || totalBottlesCount > 0) {
        validDeliveryDaysCount += 1;
        totalFoodAndJuiceCost += singleTrayPrice * shiftMultiplier;

        // ATURAN MINIMAL ORDER MINUMAN:
        // Minimal order 2 botol HANYA berlaku jika konsumen memesan minuman jus saja tanpa menu makanan.
        // Jika memesan paket makanan, boleh pesan 1 botol saja.
        if (foodItemsCount === 0 && totalBottlesCount === 1) {
          juiceRuleViolations.push({
            dayIdx,
            dayLabel: `${dayMeta.dayName}, ${dayMeta.shortDate}`,
            juice: tray.juice,
          });
        }

        dayBreakdown.push({
          dayIdx,
          dayMeta,
          tray,
          extras,
          shift,
          shiftMultiplier,
          foodItemsCount,
          totalBottlesCount,
          dayTotal: singleTrayPrice * shiftMultiplier,
        });
      }
    });

    // Ongkir otomatis: Math.ceil(jarakKm / 5) * 2500 per hari pengantaran aktif
    const totalShippingCost = shippingCostPerDay * validDeliveryDaysCount;
    const grandTotal = totalFoodAndJuiceCost + totalShippingCost;

    return {
      targetIndices,
      dayBreakdown,
      validDeliveryDaysCount,
      totalFoodAndJuiceCost,
      totalShippingCost,
      grandTotal,
      juiceRuleViolations,
    };
  }, [orderMode, activeDays, weeklyTrays, extraJuicesByDay, weekDays, dayShifts, shippingCostPerDay]);

  // Menyusun template pesan rekap pesanan otomatis ke WhatsApp 085736565239
  const buildOrderWhatsAppTemplate = () => {
    const namaPelanggan = customerName.trim() || '(Belum diisi)';
    const waPelanggan = customerPhone.trim() || '(Belum diisi)';
    const alamatUtama =
      selectedLocationId === 'umum'
        ? `${customAddress || 'Alamat Umum Kota Bandung'} (±${effectiveDistanceKm} km dari Cihapit)`
        : `${selectedLocation.name} (${selectedLocation.area} • ±${effectiveDistanceKm} km dari Cihapit)`;
    const alamatLengkap = customerNotes.trim()
      ? `${alamatUtama} — ${customerNotes.trim()}`
      : alamatUtama;

    const waktuPengirimanList = orderSummary.dayBreakdown.map((d) => {
      const jamKirim =
        d.shift === '06:00'
          ? '06:00 WIB (Kloter Pagi)'
          : d.shift === '11:00'
          ? '11:00 WIB (Kloter Siang)'
          : '06:00 WIB & 11:00 WIB (2x Sehari)';
      return `${d.dayMeta.dayName}, ${d.dayMeta.dateStr} pukul ${jamKirim}`;
    });

    const lines = [
      `Halo Admin *HAP.in* (085736565239) 👋`,
      `Berikut konfirmasi pembayaran Transfer SeaBank & rekap pesanan saya:`,
      ``,
      `*1. DATA PELANGGAN*`,
      `• Nama: ${namaPelanggan}`,
      `• Alamat: ${alamatLengkap}`,
      `• Nomor WhatsApp: ${waPelanggan}`,
      `• Waktu Pengiriman: ${
        waktuPengirimanList.length > 0 ? waktuPengirimanList.join(' | ') : '-'
      }`,
      ``,
      `*2. RINCIAN PESANAN (${
        orderMode === 'weekly'
          ? `Paket 1 Minggu / ${orderSummary.validDeliveryDaysCount} Hari Aktif`
          : 'Pesanan Harian'
      })*`,
    ];

    orderSummary.dayBreakdown.forEach((d) => {
      const shiftLabel =
        d.shift === '06:00'
          ? '06:00 WIB'
          : d.shift === '11:00'
          ? '11:00 WIB'
          : '06:00 & 11:00 WIB';

      lines.push(`📅 *${d.dayMeta.dayName}, ${d.dayMeta.dateStr}* (${shiftLabel})`);
      if (d.tray.main) lines.push(`   - Sekat 1 (Utama): ${d.tray.main.name}`);
      if (d.tray.side) lines.push(`   - Sekat 2 (Pendamping): ${d.tray.side.name}`);
      if (d.tray.fruit) lines.push(`   - Sekat 3 (Buah): ${d.tray.fruit.name}`);
      if (d.tray.juice) {
        const extraNames = d.extras.map((e) => e.name).join(', ');
        lines.push(
          `   - Sekat 4 (Botol 360ml): ${d.tray.juice.name}${
            extraNames ? ` + Ekstra: ${extraNames}` : ''
          }`
        );
      }
      lines.push(`   _Subtotal Hari Ini: ${formatRupiah(d.dayTotal)}_`);
    });

    lines.push(``);
    lines.push(`*3. RINGKASAN PEMBAYARAN TRANSFER SEABANK*`);
    lines.push(`• Rekening Tujuan: SeaBank 901185178615 (a.n. HAP.in)`);
    lines.push(`• Subtotal Menu: ${formatRupiah(orderSummary.totalFoodAndJuiceCost)}`);
    lines.push(
      `• Ongkos Kirim (${orderSummary.validDeliveryDaysCount} hari × ${formatRupiah(
        shippingCostPerDay
      )}): ${formatRupiah(orderSummary.totalShippingCost)}`
    );
    lines.push(`• *TOTAL TRANSFER SEABANK: ${formatRupiah(orderSummary.grandTotal)}*`);
    lines.push(`• Status Pembayaran: *Sudah Transfer (Siap Diverifikasi Admin)*`);
    lines.push(``);
    lines.push(`Terima kasih HAP.in — Always Remembered! 🥗🍊`);

    return lines.join('\n');
  };

  // Menyalin teks rincian pesanan otomatis ke clipboard
  const handleCopyRecapText = async () => {
    try {
      const recapText = buildOrderWhatsAppTemplate();
      await navigator.clipboard.writeText(recapText);
      setRecapCopied(true);
      setTimeout(() => setRecapCopied(false), 2500);
      return true;
    } catch {
      return false;
    }
  };

  // Fungsi pengiriman otomatis rekap langsung ke nomor WhatsApp Admin 085736565239
  const dispatchWhatsAppConfirmation = async () => {
    const fullMessageText = buildOrderWhatsAppTemplate();
    const encodedMessage = encodeURIComponent(fullMessageText);
    // Langsung menuju nomor WhatsApp Admin 085736565239 tanpa perlu mencari kontak
    const directAdminWaUrl = `https://wa.me/6285736565239?text=${encodedMessage}`;

    // Salin rincian pesanan otomatis ke clipboard
    await handleCopyRecapText();

    setCheckoutBanner({
      type: 'success',
      text: 'Rincian pesanan otomatis tersalin ke clipboard & diarahkan ke WhatsApp Admin 085736565239! Pesanan akan diterima dan diproses oleh admin setelah pembayaran ke rekening SeaBank 901185178615 dilakukan.',
    });

    const popup = window.open(directAdminWaUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = directAdminWaUrl;
    }
  };

  // Handler Tombol Konfirmasi ke WhatsApp Admin (085736565239)
  const handleConfirmWhatsAppOrder = async () => {
    if (orderSummary.dayBreakdown.length === 0) {
      setCheckoutBanner({
        type: 'error',
        text: 'Wadah paket masih kosong. Silakan klik menu makanan atau Cold-Pressed Juice terlebih dahulu.',
      });
      return;
    }

    if (orderSummary.juiceRuleViolations.length > 0) {
      setCheckoutBanner({
        type: 'error',
        text: `Aturan Minimal Order Jus: Untuk pesanan tanpa makanan pada ${orderSummary.juiceRuleViolations[0].dayLabel}, minimal order adalah 2 botol Cold-Pressed Juice. Tambahkan 1 botol lagi atau pilih 1 menu makanan.`,
      });
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setCheckoutBanner({
        type: 'error',
        text: 'Mohon isi Nama Lengkap Pemesan dan Nomor WhatsApp Aktif terlebih dahulu.',
      });
      return;
    }

    if (selectedLocationId === 'umum' && !customAddress.trim()) {
      setCheckoutBanner({
        type: 'error',
        text: 'Mohon isi Alamat Lengkap Pengantaran di Bandung untuk pemesanan umum.',
      });
      return;
    }

    await dispatchWhatsAppConfirmation();
  };

  // Variabel bantu untuk hari & wadah yang sedang aktif dipilih
  const currentDayIndex = orderMode === 'single' ? 0 : selectedDayIdx;
  const currentTray = weeklyTrays[currentDayIndex] || {
    main: null,
    side: null,
    fruit: null,
    juice: null,
  };
  const currentExtraJuices = extraJuicesByDay[currentDayIndex] || [];

  const toggleAllergenFilter = (allergen) => {
    setExcludedAllergens((prev) =>
      prev.includes(allergen) ? prev.filter((a) => a !== allergen) : [...prev, allergen]
    );
  };

  // Cek apakah hari yang sedang dibuka melanggar aturan minimal 2 botol jus
  const currentDayJuiceViolation = orderSummary.juiceRuleViolations.find(
    (v) => v.dayIdx === currentDayIndex
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-orange-200 selection:text-orange-900">
      {/* ====================================================================
          TOPBAR / HEADER UTAMA
         ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <HapinLogo size="md" />

          {/* Navigasi Cepat Halaman */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#planner" className="hover:text-orange-600 transition-colors">
              Jadwal &amp; Wadah 4 Sekat
            </a>
            <a href="#katalog" className="hover:text-orange-600 transition-colors">
              Katalog 40 Menu &amp; Jus
            </a>
            <a href="#kemitraan" className="hover:text-orange-600 transition-colors">
              Area Umum, Kantor &amp; Sport Center
            </a>
            <a href="#checkout" className="hover:text-orange-600 transition-colors">
              Transfer SeaBank
            </a>
            <a href="#legalitas" className="hover:text-orange-600 transition-colors">
              Legalitas Resmi
            </a>
          </nav>

          {/* Badge Status & Ringkasan Keranjang */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[11px] font-bold text-emerald-700 flex items-center justify-end gap-1">
                <Clock className="w-3.5 h-3.5" /> Kloter 06:00 &amp; 11:00 WIB
              </span>
              <span className="text-[11px] text-slate-500">Dapur Pusat Cihapit, Bandung</span>
            </div>
            <a
              href="#checkout"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{formatRupiah(orderSummary.grandTotal)}</span>
              {orderSummary.validDeliveryDaysCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-white text-orange-600 font-extrabold">
                  {orderSummary.validDeliveryDaysCount}H
                </span>
              )}
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================================
          HERO BANNER & PROFIL OPERASIONAL BANDUNG
         ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-500 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-emerald-400 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Always Remembered • Executive Meal Prep &amp; Post-Workout Cold-Pressed Juice Bandung</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                HAP.in
                <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-orange-400 italic mt-1">
                  Always Remembered
                </span>
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
                Rancang sendiri kemasan bento eco-bagasse 4 sekat Anda untuk hari ini maupun{' '}
                <strong className="text-white">langganan 1 minggu ke depan</strong>. Dimasak segar
                dari Dapur Pusat Cihapit dengan 40 pilihan menu makronutrisi terukur &amp; botol
                Cold-Pressed Juice 360ml murni tanpa gula tambahan.
              </p>

              {/* Info Operasional Utama */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-orange-300 text-xs font-bold mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>Dapur Pusat &amp; Kantor</span>
                  </div>
                  <p className="text-xs text-white/95 font-medium leading-snug">
                    Jl. Cakranegara No. 1, Cihapit, Kec. Bandung Wetan, Kota Bandung
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>2 Kloter Pengiriman</span>
                  </div>
                  <p className="text-xs text-white/95 font-medium leading-snug">
                    Sesi Pagi <strong>06:00 WIB</strong> &amp; Sesi Siang <strong>11:00 WIB</strong> tepat waktu
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-amber-300 text-xs font-bold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Ongkir Transparan</span>
                  </div>
                  <p className="text-xs text-white/95 font-medium leading-snug">
                    <strong>Rp 2.500</strong> per kelipatan 5 km dari Cihapit per hari pengantaran
                  </p>
                </div>
              </div>
            </div>

            {/* Kartu Highlight Kanan */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-slate-900 p-5 sm:p-6 shadow-2xl border border-emerald-100">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                      Keunggulan HAP.in Bandung
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      1 Wadah Bento =
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    Halal &amp; SLHS
                  </span>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-orange-100 text-orange-700 font-extrabold flex items-center justify-center shrink-0 text-xs">
                      1
                    </span>
                    <div>
                      <strong className="text-slate-900"> (Besar):</strong> 18 pilihan Lauk Utama tinggi protein (Ayam, Salmon, Dori, Tenderloin, Tuna).
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center shrink-0 text-xs">
                      2
                    </span>
                    <div>
                      <strong className="text-slate-900">(Sedang):</strong> 14 pilihan Lauk Pendamping &amp; karbohidrat kompleks rendah glikemik.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 font-extrabold flex items-center justify-center shrink-0 text-xs">
                      3
                    </span>
                    <div>
                      <strong className="text-slate-900"> (Kecil):</strong> 8 pilihan Buah Segar potong kaya vitamin &amp; serat alami.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-700 font-extrabold flex items-center justify-center shrink-0 text-xs">
                      4
                    </span>
                    <div>
                      <strong className="text-slate-900"> Vertikal):</strong> Slot khusus botol Cold-Pressed Juice 360ml (7 Jus Basic &amp; 7 Jus Mix).
                    </div>
                  </li>
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">
                    Bisa atur jadwal hingga <strong>7 hari ke depan</strong>
                  </span>
                  <a
                    href="#planner"
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                  >
                    Mulai Rancang <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 1: PENGATURAN JADWAL 1 MINGGU KE DEPAN & LOKASI PENGANTARAN
         ==================================================================== */}
      <section id="planner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Langkah 1 • Jadwal &amp; Tujuan Pengantaran
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                Atur Pemesanan Harian atau 1 Minggu Ke Depan
              </h2>
            </div>

            {/* Pilihan Mode: 1 Hari vs 1 Minggu Ke Depan */}
            <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => setOrderMode('single')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  orderMode === 'single'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pesan 1 Hari (Besok)
              </button>
              <button
                type="button"
                onClick={() => setOrderMode('weekly')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  orderMode === 'weekly'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calendar className="w-4 h-4" />
                Paket 1 Minggu Ke Depan (7 Hari)
              </button>
            </div>
          </div>

          {/* Grid Pengaturan Lokasi & Ongkir Otomatis */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-5">
            <div className="lg:col-span-7 space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Pilih Kawasan Perkantoran / Mitra Sport Center Bandung (atau Alamat Umum di Bagian Transfer Bank):
              </label>
              <select
                value={selectedLocationId}
                onChange={(e) => setSelectedLocationId(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm font-semibold text-slate-800"
              >
                <optgroup label="🏢 Kawasan Perkantoran Kota Bandung">
                  {DELIVERY_LOCATIONS.filter((l) => l.category === 'Kawasan Perkantoran').map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} — {loc.area} (±{loc.distanceKm} km dari Cihapit)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="🏋️ Mitra Sport Center & Padel Bandung">
                  {DELIVERY_LOCATIONS.filter((l) => l.category === 'Mitra Sport Center').map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} — {loc.area} (±{loc.distanceKm} km dari Cihapit)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="🏠 Untuk Umum (Diisi di Bagian Transfer Bank)">
                  <option value="umum">Alamat Umum Kota Bandung (Isi Detail di Bagian Transfer Bank)</option>
                </optgroup>
              </select>
            </div>

            {/* Kartu Kalkulasi Ongkos Kirim Otomatis */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/60 border border-emerald-200 p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    Kalkulasi Ongkir Otomatis
                  </span>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Titik Awal: <strong>Jl. Cakranegara No. 1, Cihapit</strong>
                  </p>
                  <p className="text-xs text-slate-600">
                    Jarak Tempuh: <strong>{effectiveDistanceKm} km</strong> (Kelipatan{' '}
                    {Math.ceil(effectiveDistanceKm / 5)} x 5 km)
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-slate-500">Tarif / Hari</span>
                  <span className="text-lg font-extrabold text-emerald-700">
                    {formatRupiah(shippingCostPerDay)}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-emerald-200/80 flex items-center justify-between text-xs">
                <span className="text-slate-600">
                  Total Hari Aktif: <strong>{orderSummary.validDeliveryDaysCount} hari</strong>
                </span>
                <span className="font-extrabold text-slate-900">
                  Total Ongkir: {formatRupiah(orderSummary.totalShippingCost)}
                </span>
              </div>
            </div>
          </div>

          {/* ================================================================
              TAB PILIHAN HARI 1 MINGGU KE DEPAN (7 HARI MULAI BESOK)
             ================================================================ */}
          {orderMode === 'weekly' && (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Pilih Hari Aktif &amp; Klik Tab Hari untuk Meracik Menu 1 Minggu Ke Depan:
                  </h3>
                  <p className="text-xs text-slate-500">
                    Centang hari yang diinginkan, lalu klik kartu harinya untuk mengatur isi 4 sekat bento &amp; kloter jam kirim.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDays([true, true, true, true, true, false, false])}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  >
                    Senin–Jumat (5 Hari)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDays([true, true, true, true, true, true, true])}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-orange-100 hover:bg-orange-200 text-orange-800 cursor-pointer"
                  >
                    Full 7 Hari
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {weekDays.map((day, idx) => {
                  const isSelected = selectedDayIdx === idx;
                  const isActive = activeDays[idx];
                  const t = weeklyTrays[idx];
                  const itemCount = [t.main, t.side, t.fruit, t.juice].filter(Boolean).length;

                  return (
                    <div
                      key={day.isoKey}
                      onClick={() => setSelectedDayIdx(idx)}
                      className={`rounded-2xl p-3 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50/70 shadow-sm'
                          : isActive
                          ? 'border-emerald-300 bg-white hover:border-emerald-400'
                          : 'border-slate-200 bg-slate-50/70 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-extrabold uppercase text-slate-500">
                          Hari {day.dayNumber}
                        </span>
                        <input
                          type="checkbox"
                          checked={isActive}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleDayActive(idx);
                          }}
                          title="Aktifkan/Nonaktifkan Pengantaran Hari Ini"
                          className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                        />
                      </div>

                      <div className="my-1.5">
                        <p className="text-sm font-extrabold text-slate-900">{day.dayName}</p>
                        <p className="text-xs text-slate-500">{day.shortDate}</p>
                      </div>

                      <div className="pt-1.5 border-t border-slate-200/70 flex items-center justify-between text-[10px]">
                        <span
                          className={`font-bold px-1.5 py-0.5 rounded ${
                            itemCount > 0
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {itemCount}/
                        </span>
                        <span className="font-semibold text-slate-600">
                          {dayShifts[idx] === 'both' ? '2x' : `${dayShifts[idx]}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pemilihan Kloter Pengiriman (06:00 WIB Pagi / 11:00 WIB Siang) */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-600" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                Kloter Pengiriman untuk{' '}
                <span className="text-orange-600">
                  {weekDays[currentDayIndex].dayName}, {weekDays[currentDayIndex].shortDate}
                </span>
                :
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: '06:00', label: 'Kloter Pagi (06:00 WIB)' },
                { id: '11:00', label: 'Kloter Siang (11:00 WIB)' },
                { id: 'both', label: '2x Sehari (06:00 & 11:00 WIB)' },
              ].map((shiftOpt) => (
                <button
                  key={shiftOpt.id}
                  type="button"
                  onClick={() => {
                    setDayShifts((prev) => {
                      const next = [...prev];
                      next[currentDayIndex] = shiftOpt.id;
                      return next;
                    });
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    dayShifts[currentDayIndex] === shiftOpt.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {shiftOpt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: WORKSPACE UTAMA (WADAH STICKY + KATALOG 40 MENU & JUS)
         ==================================================================== */}
      <main id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* KOLOM KIRI (5 KOLOM): WADAH INTERAKTIF 4 SEKAT STICKY */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            <InteractiveBentoBox
              tray={currentTray}
              onClearSlot={handleClearSlot}
              dayLabel={`${weekDays[currentDayIndex].dayName}, ${weekDays[currentDayIndex].shortDate}`}
              orderMode={orderMode}
              onCopyToAllActiveDays={handleCopyToAllActiveDays}
              activeDaysCount={activeDays.filter(Boolean).length}
              copiedFeedback={copiedFeedback}
            />

            {/* Peringatan Cerdas Aturan Minimal Order Minuman (2 Botol Jika Tanpa Makanan) */}
            {currentDayJuiceViolation && (
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-xs">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="text-xs sm:text-sm font-extrabold text-amber-900">
                      Minimal Order 2 Botol untuk Pemesanan Jus Saja
                    </h4>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Anda memesan Cold-Pressed Juice tanpa menu makanan pada{' '}
                      <strong>{currentDayJuiceViolation.dayLabel}</strong>. Silakan tambah 1 botol
                      lagi atau pilih minimal 1 menu makanan 
                    </p>
                    <button
                      type="button"
                      onClick={() => handleAddExtraBottle(currentDayJuiceViolation.juice)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah 1 Botol {currentDayJuiceViolation.juice.name}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Daftar Botol Tambahan pada Hari Ini (Jika Ada) */}
            {currentExtraJuices.length > 0 && (
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
                <span className="text-xs font-extrabold text-sky-900 block mb-2">
                  Botol Cold-Pressed Juice Tambahan ({weekDays[currentDayIndex].dayName}):
                </span>
                <div className="space-y-1.5">
                  {currentExtraJuices.map((ej, idx) => (
                    <div
                      key={`${ej.id}-${idx}`}
                      className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-sky-200 text-xs"
                    >
                      <span className="font-semibold text-slate-800 truncate pr-2">{ej.name}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-sky-700">{formatRupiah(ej.price)}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveExtraBottle(idx)}
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* KOLOM KANAN (7 KOLOM): KATALOG 40 MENU MAKANAN & 14 COLD-PRESSED JUICE */}
          <div className="lg:col-span-7 space-y-6">
            {/* Panel Filter Anti-Alergi & Pencarian */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                    Langkah 2 • Pilih Menu Sehat &amp; Cold-Pressed Juice
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Katalog 40 Menu Makanan &amp; Jus 360ml
                  </h2>
                </div>

                {/* Kolom Pencarian */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari menu atau bahan..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              {/* FILTER ANTI-ALERGI EKSPLISIT */}
              <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200/80">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-900">
                    <Filter className="w-3.5 h-3.5 text-rose-600" />
                    <span>Filter Anti-Alergi (Sembunyikan Menu Mengandung Alergen):</span>
                  </div>
                  {excludedAllergens.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExcludedAllergens([])}
                      className="text-[11px] font-bold text-rose-700 underline cursor-pointer"
                    >
                      Reset Filter ({excludedAllergens.length})
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALLERGEN_OPTIONS.map((allergen) => {
                    const isExcluded = excludedAllergens.includes(allergen);
                    return (
                      <button
                        key={allergen}
                        type="button"
                        onClick={() => toggleAllergenFilter(allergen)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          isExcluded
                            ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-rose-400'
                        }`}
                      >
                        {isExcluded ? `✓ Tanpa ${allergen}` : `Tanpa ${allergen}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Kategori 4 Sekat */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { id: 'all', label: 'Semua Menu (54)' },
                  { id: 'sekat1', label: 'Sekat 1: Lauk Utama (18)' },
                  { id: 'sekat2', label: 'Sekat 2: Pendamping (14)' },
                  { id: 'sekat3', label: 'Sekat 3: Buah Segar (8)' },
                  { id: 'sekat4', label: 'Sekat 4: Juice 360ml (14)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCatalogTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeCatalogTab === tab.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ==============================================================
                DAFTAR MENU MAKANAN (40 MENU TERBAGI 3 SEKAT)
               ============================================================== */}
            {filteredFoodMenu.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Menu Makanan Sehat ({filteredFoodMenu.length} dari 40 Menu Tampil)
                  </h3>
                  <span className="text-xs text-slate-500">Klik kartu untuk mengisi sekat</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredFoodMenu.map((item) => {
                    const isSelectedInCurrentTray =
                      (item.sekat === 1 && currentTray.main?.id === item.id) ||
                      (item.sekat === 2 && currentTray.side?.id === item.id) ||
                      (item.sekat === 3 && currentTray.fruit?.id === item.id);

                    const badgeColor =
                      item.sekat === 1
                        ? 'bg-orange-100 text-orange-800 border-orange-200'
                        : item.sekat === 2
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-amber-100 text-amber-800 border-amber-200';

                    return (
                      <div
                        key={item.id}
                        onClick={() => handleSelectFoodItem(item)}
                        className={`group rounded-2xl bg-white border-2 transition-all overflow-hidden flex flex-col justify-between cursor-pointer hover:shadow-md ${
                          isSelectedInCurrentTray
                            ? 'border-orange-500 ring-2 ring-orange-200'
                            : 'border-slate-200/90 hover:border-orange-300'
                        }`}
                      >
                        <div>
                          {/* Gambar Makanan Real */}
                          <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span
                              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold border ${badgeColor}`}
                            >
                              Sekat {item.sekat} • {item.category}
                            </span>

                            {isSelectedInCurrentTray && (
                              <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-orange-600 text-white text-[10px] font-extrabold flex items-center gap-1 shadow-xs">
                                <CheckCircle2 className="w-3 h-3" /> Terpilih
                              </span>
                            )}

                            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-semibold backdrop-blur-xs">
                                {item.calories} kkal • {item.protein}g protein
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedItemDetail(item);
                                }}
                                title="Lihat Rincian Bahan & Alergen"
                                className="p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-800 shadow-xs cursor-pointer"
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Konten Kartu */}
                          <div className="p-3.5 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                                {item.name}
                              </h4>
                              <span className="text-sm font-extrabold text-orange-600 shrink-0">
                                {formatRupiah(item.price)}
                              </span>
                            </div>

                            {/* Rincian Komposisi Bahan */}
                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                              <strong className="text-slate-700">Bahan:</strong> {item.ingredients}
                            </p>

                            {/* Peringatan Alergen Eksplisit */}
                            <div className="pt-1 flex flex-wrap items-center gap-1">
                              {item.allergens.length > 0 ? (
                                item.allergens.map((alg) => (
                                  <span
                                    key={alg}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold"
                                  >
                                    ⚠ Alergen: {alg}
                                  </span>
                                ))
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                                  ✓ Bebas 7 Alergen Utama
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5">
                          <div
                            className={`w-full py-2 rounded-xl text-center text-xs font-bold transition-colors ${
                              isSelectedInCurrentTray
                                ? 'bg-orange-600 text-white'
                                : 'bg-slate-100 group-hover:bg-orange-500 group-hover:text-white text-slate-800'
                            }`}
                          >
                            {isSelectedInCurrentTray
                              ? `Terpasang di Sekat ${item.sekat}`
                              : `+ Masukkan ke Sekat ${item.sekat}`}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==============================================================
                DAFTAR KATALOG COLD-PRESSED JUICE 360ML (SEKAT 4)
               ============================================================== */}
            {filteredJuiceMenu.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="rounded-2xl bg-sky-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Sekat 4 • Botol Vertikal 360ml
                    </span>
                    <h3 className="text-lg font-extrabold">
                      Cold-Pressed Juice 100% Murni (Basic &amp; Mix Sehat)
                    </h3>
                    <p className="text-xs text-sky-100 mt-0.5">
                      Tanpa gula, tanpa air tambahan, tanpa pengawet. Boleh pesan 1 botol jika disertai paket makanan (minimal 2 botol jika pesan jus saja).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredJuiceMenu.map((juice) => {
                    const isSelectedInTray = currentTray.juice?.id === juice.id;

                    return (
                      <div
                        key={juice.id}
                        onClick={() => handleSelectJuiceItem(juice)}
                        className={`group rounded-2xl bg-white border-2 transition-all overflow-hidden flex flex-col justify-between cursor-pointer hover:shadow-md ${
                          isSelectedInTray
                            ? 'border-sky-500 ring-2 ring-sky-200'
                            : 'border-slate-200/90 hover:border-sky-300'
                        }`}
                      >
                        <div>
                          <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                            <SafeImage
                              src={juice.image}
                              alt={juice.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span
                              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold border ${
                                juice.juiceType.includes('Basic')
                                  ? 'bg-sky-100 text-sky-900 border-sky-200'
                                  : 'bg-purple-100 text-purple-900 border-purple-200'
                              }`}
                            >
                              {juice.juiceType}
                            </span>

                            {isSelectedInTray && (
                              <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-extrabold flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Di Sekat 4
                              </span>
                            )}

                            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-semibold">
                                360ml • {juice.calories} kkal
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedItemDetail(juice);
                                }}
                                className="p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-800 shadow-xs cursor-pointer"
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="p-3.5 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                                {juice.name}
                              </h4>
                              <span className="text-sm font-extrabold text-sky-700 shrink-0">
                                {formatRupiah(juice.price)}
                              </span>
                            </div>

                            {/* Badge Manfaat Kesehatan */}
                            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                              <HeartPulse className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{juice.benefitBadge}</span>
                            </div>

                            {/* Penjelasan Manfaat Kesehatan Spesifik */}
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {juice.healthBenefit}
                            </p>

                            <p className="text-[11px] text-slate-500">
                              <strong>Komposisi:</strong> {juice.ingredients}
                            </p>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5 flex items-center gap-2">
                          <div
                            className={`flex-1 py-2 rounded-xl text-center text-xs font-bold transition-colors ${
                              isSelectedInTray
                                ? 'bg-sky-600 text-white'
                                : 'bg-slate-100 group-hover:bg-sky-600 group-hover:text-white text-slate-800'
                            }`}
                          >
                            {isSelectedInTray
                              ? 'Terpasang di Sekat 4'
                              : '+ Masukkan ke Botol Sekat 4'}
                          </div>
                          {isSelectedInTray && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddExtraBottle(juice);
                              }}
                              title="Tambah 1 Botol Ekstra"
                              className="px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-extrabold cursor-pointer"
                            >
                              +1 Botol
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ====================================================================
          SECTION 3: TARGET PASAR UMUM, PERKANTORAN & KEMITRAAN SPORT CENTER BANDUNG
         ==================================================================== */}
      <section id="kemitraan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Jangkauan Layanan Umum &amp; Kemitraan Strategis Bandung
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              Layanan Umum, Kawasan Perkantoran &amp; Mitra Sport Center Bandung
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Melayani pengantaran ke alamat umum (rumah, kost, apartemen) maupun kawasan perkantoran dan sport center di seluruh Kota Bandung dengan ongkos kirim otomatis dari dapur pusat Cihapit.
            </p>
          </div>

          {/* Banner Pilihan Cepat Alamat Umum */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => {
                setSelectedLocationId('umum');
                document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                selectedLocationId === 'umum'
                  ? 'bg-orange-50/80 border-orange-500 shadow-xs'
                  : 'bg-slate-50 border-slate-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-100 text-orange-800 mb-0.5">
                    Terbuka Untuk Umum
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Pengantaran Alamat Umum (Rumah, Kost, Apartemen, &amp; Keluarga di Bandung)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Klik untuk mengisi alamat lengkap Anda pada bagian Transfer SeaBank &amp; hitung tarif Rp 2.500 / kelipatan 5 km dari Cihapit.
                  </p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-orange-700 bg-white px-3 py-1.5 rounded-xl border border-orange-200 shrink-0 self-start sm:self-center">
                {selectedLocationId === 'umum' ? '✓ Sedang Dipilih' : 'Isi di Bagian Transfer Bank →'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Kawasan Perkantoran */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Kawasan Perkantoran Kota Bandung
                  </h3>
                  <p className="text-xs text-slate-500">Pengantaran tepat waktu makan siang 11:00 WIB</p>
                </div>
              </div>

              <div className="space-y-2">
                {DELIVERY_LOCATIONS.filter((l) => l.category === 'Kawasan Perkantoran').map((loc) => {
                  const isCurrent = selectedLocationId === loc.id;
                  const ongkir = Math.ceil(loc.distanceKm / 5) * 2500;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-orange-50 border-orange-500 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">{loc.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {loc.area} • Jarak ±{loc.distanceKm} km
                        </p>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {formatRupiah(ongkir)}/hari
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mitra Sport Center */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Kemitraan Sport Center &amp; Padel Bandung
                  </h3>
                  <p className="text-xs text-slate-500">
                    Sesi Pagi 06:00 WIB &amp; Siang 11:00 WIB untuk pemulihan atlet &amp; member
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {DELIVERY_LOCATIONS.filter((l) => l.category === 'Mitra Sport Center').map((loc) => {
                  const isCurrent = selectedLocationId === loc.id;
                  const ongkir = Math.ceil(loc.distanceKm / 5) * 2500;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-emerald-50 border-emerald-500 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">{loc.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {loc.area} • Jarak ±{loc.distanceKm} km
                        </p>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {formatRupiah(ongkir)}/hari
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: CHECKOUT, PEMBAYARAN TRANSFER SEABANK & KONFIRMASI WHATSAPP ADMIN
         ==================================================================== */}
      <section id="checkout" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Langkah 3 • Ringkasan Pesanan &amp; Pembayaran Transfer SeaBank
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                Checkout &amp; Konfirmasi WhatsApp Admin HAP.in
              </h2>
            </div>
            <div className="text-xs text-slate-300">
              Admin Resmi: <strong className="text-white">085736565239 (+62 857-3656-5239)</strong>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* KOLOM KIRI (7 KOLOM): FORM DATA PEMESAN & REKAP PESANAN */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Nama Lengkap Pemesan *:
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Nomor WhatsApp Aktif *:
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Pilihan & Input Alamat Umum di Bagian Checkout / Transfer Bank */}
              <div className="rounded-2xl bg-orange-50/70 border border-orange-200 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Alamat Umum (Rumah / Kost / Apartemen / Pribadi di Bandung)
                    </span>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-orange-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedLocationId === 'umum'}
                      onChange={(e) =>
                        setSelectedLocationId(e.target.checked ? 'umum' : 'gedung-sate')
                      }
                      className="w-4 h-4 accent-orange-600 rounded cursor-pointer"
                    />
                    <span>Gunakan Alamat Umum</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-7">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Alamat Lengkap Pengantaran Umum {selectedLocationId === 'umum' ? '*' : ''}:
                    </label>
                    <input
                      type="text"
                      value={customAddress}
                      onFocus={() => setSelectedLocationId('umum')}
                      onChange={(e) => {
                        setSelectedLocationId('umum');
                        setCustomAddress(e.target.value);
                      }}
                      placeholder="Contoh: Jl. Riau No. 45 / Kost Putri Cihapit / Apartemen Gateway"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Estimasi Jarak dari Cihapit: <strong>{customDistanceKm} km</strong> (
                      {formatRupiah(Math.ceil((Number(customDistanceKm) || 1) / 5) * 2500)}/hari)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="25"
                      step="0.5"
                      value={customDistanceKm}
                      onChange={(e) => {
                        setSelectedLocationId('umum');
                        setCustomDistanceKm(parseFloat(e.target.value));
                      }}
                      className="w-full accent-orange-600 cursor-pointer mt-2"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Alamat Lainnya (Detail Rumah / Blok / Gedung / Lantai / Patokan):
                </label>
                <input
                  type="text"
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Contoh: Rumah Pagar Hitam No. 12 / Lobby Utama Lt. 2 / Titip di Pos Satpam"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* Rekap Pesanan Per Hari */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Rincian Paket ({orderSummary.validDeliveryDaysCount} Hari Pengantaran)
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-700">
                      {selectedLocationId === 'umum'
                        ? customAddress || 'Alamat Umum Bandung'
                        : selectedLocation.name}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyRecapText}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{recapCopied ? '✓ Rincian Tersalin!' : 'Salin Rincian'}</span>
                    </button>
                  </div>
                </div>

                {orderSummary.dayBreakdown.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">
                    Belum ada menu yang dipilih. Silakan pilih menu pada katalog di atas.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {orderSummary.dayBreakdown.map((d) => (
                      <div
                        key={d.dayMeta.isoKey}
                        className="p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between font-extrabold text-slate-900">
                          <span>
                            {d.dayMeta.dayName}, {d.dayMeta.dateStr} (
                            {d.shift === 'both' ? '06:00 & 11:00 WIB' : `${d.shift} WIB`})
                          </span>
                          <span className="text-orange-600">{formatRupiah(d.dayTotal)}</span>
                        </div>
                        <p className="text-slate-600">
                          {[
                            d.tray.main?.name,
                            d.tray.side?.name,
                            d.tray.fruit?.name,
                            d.tray.juice?.name,
                            ...d.extras.map((e) => e.name),
                          ]
                            .filter(Boolean)
                            .join(' • ')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Rincian Biaya Akhir */}
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-700">
                  <span>Subtotal Paket Makanan &amp; Juice</span>
                  <span className="font-bold">{formatRupiah(orderSummary.totalFoodAndJuiceCost)}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>
                    Ongkos Kirim ({orderSummary.validDeliveryDaysCount} hari ×{' '}
                    {formatRupiah(shippingCostPerDay)} / kelipatan 5 km)
                  </span>
                  <span className="font-bold">{formatRupiah(orderSummary.totalShippingCost)}</span>
                </div>
                <div className="pt-2 border-t border-emerald-200 flex justify-between items-baseline">
                  <span className="font-extrabold text-slate-900">TOTAL TRANSFER SEABANK</span>
                  <span className="text-2xl font-black text-orange-600">
                    {formatRupiah(orderSummary.grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN (5 KOLOM): TRANSFER SEABANK 901185178615 & UNGGAH BUKTI BAYAR */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              {/* Kartu Rekening Resmi Transfer SeaBank */}
              <div className="rounded-3xl border-2 border-orange-500 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white p-5 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-full">
                      Metode Pembayaran Resmi
                    </span>
                    <h3 className="text-xl font-black tracking-tight mt-2">
                      Transfer Bank SeaBank
                    </h3>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-white text-orange-600 font-black text-sm tracking-tight shadow-xs">
                    SeaBank
                  </div>
                </div>

                <div className="rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25 p-4 space-y-2">
                  <span className="block text-[11px] font-semibold text-orange-100 uppercase tracking-wider">
                    Nomor Rekening SeaBank:
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl sm:text-3xl font-mono font-black tracking-wider text-white select-all">
                      901185178615
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySeaBankAccount}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-orange-700 hover:bg-orange-50 text-xs font-extrabold shadow-xs transition-colors cursor-pointer shrink-0"
                    >
                      {accountCopied ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin Rekening</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-bold text-orange-50 pt-1">
                    Atas Nama: <span className="underline">HAP.in</span>
                  </p>
                </div>

                {/* Kotak Nominal Transfer & Tombol Salin Nominal */}
                <div className="rounded-2xl bg-slate-900/90 p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-orange-300">
                      Nominal Transfer Tepat:
                    </span>
                    <span className="text-lg font-black text-white">
                      {formatRupiah(orderSummary.grandTotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyTransferNominal}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-extrabold transition-colors cursor-pointer shrink-0"
                  >
                    {nominalCopied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Nominal Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Nominal</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-orange-50 leading-relaxed">
                  Hanya menerima pembayaran melalui transfer ke rekening <strong>SeaBank 901185178615</strong>. Pastikan pembayaran sudah dilakukan sebelum mengirim konfirmasi ke WhatsApp Admin <strong>085736565239</strong>.
                </p>
              </div>

              {/* Keterangan Status Penerimaan Pesanan oleh Admin */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    Keterangan Pembayaran &amp; Konfirmasi
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
                    Pesanan akan diterima oleh admin jika pembayaran sudah dilakukan.
                  </p>
                </div>
              </div>

              {/* Banner Notifikasi Checkout */}
              {checkoutBanner && (
                <div
                  className={`p-3.5 rounded-2xl text-xs font-semibold border leading-relaxed ${
                    checkoutBanner.type === 'error'
                      ? 'bg-red-50 border-red-300 text-red-800'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  }`}
                >
                  {checkoutBanner.text}
                </div>
              )}

              {/* Tombol Kirim Foto Bukti Transfer & Rincian ke WhatsApp Admin */}
              <button
                type="button"
                onClick={handleConfirmWhatsAppOrder}
                className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Salin Rincian &amp; Kirim ke WhatsApp Admin (085736565239)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: LEGALITAS RESMI & KEPATUHAN USAHA (UTUH DALAM 1 HALAMAN)
         ==================================================================== */}
      <section id="legalitas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Transparansi, Keamanan Pangan &amp; Kepatuhan Hukum
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                Legalitas Resmi HAP.in (PT Hapin Nutrisi Sehat Bandung)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Seluruh operasional dapur pusat Jl. Cakranegara No. 1 Cihapit telah memenuhi izin berusaha, standar higiene sanitasi, dan sertifikasi halal resmi Republik Indonesia.
              </p>
            </div>

            {/* Emblem Logo Halal Indonesia Resmi */}
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-purple-50 border border-purple-200 self-start">
              <div className="w-11 h-11 rounded-xl bg-purple-800 text-white flex flex-col items-center justify-center shrink-0 p-1">
                <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none">
                  <path
                    d="M32 6L52 18V46L32 58L12 46V18L32 6Z"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M24 22V42M32 18V44M40 22V42M20 34H44"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <span className="block text-xs font-black tracking-wider text-purple-900 uppercase">
                  HALAL INDONESIA
                </span>
                <span className="block text-[11px] font-semibold text-purple-700">
                  BPJPH Kementerian Agama RI
                </span>
              </div>
            </div>
          </div>

          {/* Grid Kartu Legalitas Lengkap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {LEGAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between hover:border-emerald-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      {doc.badgeType === 'halal' ? (
                        <BadgeCheck className="w-4 h-4 text-purple-700" />
                      ) : doc.badgeType === 'law' ? (
                        <Scale className="w-4 h-4" />
                      ) : (
                        <FileCheck2 className="w-4 h-4" />
                      )}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      Terverifikasi
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-orange-700 mt-1">{doc.issuer}</p>
                  <p className="text-xs font-mono font-bold text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200 mt-2">
                    {doc.number}
                  </p>
                </div>

                <p className="text-[11px] text-slate-600 mt-3 leading-relaxed">{doc.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER RESMI HAP.IN BANDUNG
         ==================================================================== */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-3">
              <div className="bg-white inline-block p-2.5 rounded-2xl">
                <HapinLogo size="sm" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Healthy Executive Catering Bandung. Layanan katering sehat presisi kalori
                dengan kemasan eco-bagasse 4 sekat dan Cold-Pressed Juice 360ml murni.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="text-sm font-extrabold text-white">Dapur Pusat &amp; Kantor Operasional</h4>
              <p className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Jl. Cakranegara No. 1, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Jadwal Pengiriman: Kloter Pagi 06:00 WIB &amp; Kloter Siang 11:00 WIB</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <span>WhatsApp Admin: +62 857-3656-5239</span>
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="text-sm font-extrabold text-white">Standar Kualitas &amp; Legalitas</h4>
              <p className="text-slate-400">
                • Sertifikasi Halal BPJPH RI &amp; SLHS Dinkes Kota Bandung
              </p>
              <p className="text-slate-400">
                • NIB OSS-RBA, Sertifikat Standar, KBLI 56210 &amp; 11090
              </p>
              <p className="text-slate-400">
                • PT Hapin Nutrisi Sehat Bandung • Merek Terdaftar DJKI &amp; PSE Komdigi
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} HAP.in (PT Hapin Nutrisi Sehat Bandung). Seluruh hak cipta dilindungi.</p>
            <p>Pembayaran Transfer SeaBank 901185178615 • Pengantaran Area Umum, Perkantoran &amp; Sport Center Bandung</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODAL RINCIAN KOMPOSISI BAHAN, ALERGEN & MANFAAT KESEHATAN
         ==================================================================== */}
      {selectedItemDetail && (
        <div
          onClick={() => setSelectedItemDetail(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="relative h-52 w-full bg-slate-100">
              <SafeImage
                src={selectedItemDetail.image}
                alt={selectedItemDetail.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItemDetail(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-black/75 text-white text-xs font-bold">
                Sekat {selectedItemDetail.sekat} •{' '}
                {selectedItemDetail.category || selectedItemDetail.juiceType}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-extrabold text-slate-900">{selectedItemDetail.name}</h3>
                <span className="text-lg font-black text-orange-600 shrink-0">
                  {formatRupiah(selectedItemDetail.price)}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-orange-800 border border-orange-200">
                  🔥 {selectedItemDetail.calories} kkal
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  💪 {selectedItemDetail.protein}g Protein
                </span>
              </div>

              {selectedItemDetail.healthBenefit && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <span className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
                    <HeartPulse className="w-4 h-4 text-emerald-600" />
                    {selectedItemDetail.benefitBadge}
                  </span>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    {selectedItemDetail.healthBenefit}
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                  Rincian Komposisi Bahan:
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedItemDetail.ingredients}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                  Informasi Peringatan Alergen:
                </h4>
                {selectedItemDetail.allergens && selectedItemDetail.allergens.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItemDetail.allergens.map((alg) => (
                      <span
                        key={alg}
                        className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold"
                      >
                        ⚠ Mengandung {alg}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="inline-block px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
                    ✓ Aman — Bebas dari 7 Alergen Utama
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (selectedItemDetail.sekat === 4) {
                    handleSelectJuiceItem(selectedItemDetail);
                  } else {
                    handleSelectFoodItem(selectedItemDetail);
                  }
                  setSelectedItemDetail(null);
                }}
                className="w-full py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-extrabold transition-colors cursor-pointer"
              >
                + Masukkan ke Sekat {selectedItemDetail.sekat} ({weekDays[currentDayIndex].dayName})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}