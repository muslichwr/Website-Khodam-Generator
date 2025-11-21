// --- DATABASE KHODAM (EXTENDED VERSION: 50 ENTITIES) ---
const khodamList = [
    // TIER 1: MISTIS MODERN
    {
        name: "TUYUL CRYPTO",
        desc: "Bukannya nyuri uang tetangga, malah sibuk pantau grafik candle stick. Sering loss streak."
    },
    {
        name: "KUNTILANAK TIKTOK",
        desc: "Hantunya tidak seram, tapi cringe. Suka joget pargoy di atas pohon nangka jam 2 pagi."
    },
    {
        name: "POCONG COD",
        desc: "Lompat jauh demi ngantar paket, tapi kalau dibuka isinya cuma sandal jepit putus."
    },
    {
        name: "GENDERUWO SKINCARE",
        desc: "Badan besar berbulu, tapi rutin pakai serum retinol. Glowing in the dark secara harfiah."
    },
    {
        name: "NYI RORO KIDUL VERSI LITE",
        desc: "Penguasa empang lele belakang rumah. Jangan pakai baju hijau, nanti disuruh bersihin kolam."
    },
    {
        name: "JIN KPR SUBSIDI",
        desc: "Menghuni rumah impian... tapi cicilannya flat 15 tahun dan temboknya retak rambut."
    },
    {
        name: "BANASPATI KOREK GAS",
        desc: "Sumbu pendek. Sering meledak-ledak kalau dipinjam teman gak dikembaliin."
    },
    {
        name: "SUNDEL BOLONG VEGAN",
        desc: "Punggungnya bolong bukan karena luka, tapi karena kurang asupan protein hewani."
    },
    {
        name: "WEWE GOMBEL HELICOPTER PARENT",
        desc: "Suka nyulik anak orang cuma buat disuapin makan sayur dan disuruh les matematika."
    },
    {
        name: "JENGLOT GYMRAT",
        desc: "Kecil, kering, tapi ototnya kawat tulangnya besi. Sering nanya 'Do you even lift, bro?'"
    },

    // TIER 2: BINATANG ABSURD
    {
        name: "MACAN KNALPOT",
        desc: "Mengaung keras bikin kuping sakit, tapi larinya pelan. Sering dimusuhin warga komplek."
    },
    {
        name: "SILUMAN CAPYBARA",
        desc: "Santuy tingkat dewa. Mau dunia kiamat, dia tetap duduk tenang sambil ngunyah rumput."
    },
    {
        name: "KODOK ZUMA",
        desc: "Membawa bola keberuntungan yang warnanya gak pernah cocok. Bikin gregetan."
    },
    {
        name: "KECOA TERBANG ELITE",
        desc: "Simbol teror sejati. Kalau dia sudah mengepakkan sayap, satu rumah panik."
    },
    {
        name: "CINGUR KUCING OREN",
        desc: "Pembuat onar profesional. Suka menjatuhkan gelas dan menatapmu tanpa rasa bersalah."
    },
    {
        name: "AYAM KAMPUNG BAPERAN",
        desc: "Ditegur sedikit langsung ngambek gak mau bertelur seminggu."
    },
    {
        name: "TOKÉK DISKOMINFO",
        desc: "Bunyinya nyaring memberikan informasi, tapi seringkali hoax belaka."
    },
    {
        name: "LELE KAYANG",
        desc: "Punya skill akrobatik yang tidak berguna. Hidup di air keruh tapi hatinya suci."
    },
    {
        name: "SEMUT RANGRANG OVERTHINKING",
        desc: "Gigit enggak, cuma jalan mondar-mandir mikirin masa depan koloni."
    },
    {
        name: "KUKANG SPEEDRUNNER",
        desc: "Mencoba cepat, tapi tetap lambat. Definisi 'biar lambat asal selamat' yang kebablasan."
    },

    // TIER 3: BENDA MATI BERNYAWA
    {
        name: "RICE COOKER MAGIC COM",
        desc: "Hangat dan mengenyangkan, tapi kalau sudah lama jadi bau dan berkerak."
    },
    {
        name: "KANEBO KERING",
        desc: "Kaku banget kalau diajak ngobrol. Harus dibasahi dulu dengan topik humor receh."
    },
    {
        name: "TUTUP PANCI PENYOK",
        desc: "Sering jatuh dan bikin kaget satu rumah. Tidak estetik tapi fungsinya krusial."
    },
    {
        name: "KIPAS ANGIN BUNYI",
        desc: "Menyejukkan suasana tapi berisik 'grek-grek-grek'. Bikin susah tidur."
    },
    {
        name: "GALON KOSONG",
        desc: "Nyaring bunyinya kalau dipukul. Sering menggelinding tanpa arah tujuan."
    },
    {
        name: "COLOKAN KENDOR",
        desc: "Hubungan yang tidak stabil. Kadang nyambung, kadang putus, harus diganjal kertas."
    },
    {
        name: "REMOTE TV DILAKBAN",
        desc: "Sudah hancur tapi tetap dipaksa bertahan hidup. Definisi loyalitas tanpa batas."
    },
    {
        name: "SISA KUAH INDOMIE",
        desc: "Asin, gurih, penuh micin, dan bikin ketagihan. Sumber kebahagiaan sesaat."
    },
    {
        name: "SANDAL JEPIT PUTUS",
        desc: "Selalu ditinggalkan saat keadaan darurat. Pahlawan tanpa tanda jasa."
    },
    {
        name: "POWERBANK BOCOR",
        desc: "Kelihatannya penuh energi, baru dipakai 5 menit langsung drop. Pemberi harapan palsu."
    },

    // TIER 4: KONSEP ABSTRAK & PERSONA
    {
        name: "AMBISI PEGAWAI MAGANG",
        desc: "Semangat di awal, tapi lama-kelamaan redup karena disuruh fotokopi terus."
    },
    {
        name: "BATU GINJAL ESTETIK",
        desc: "Kecil, keras, dan menyakitkan. Hasil dari sering menahan rindu dan kurang minum air putih."
    },
    {
        name: "DOSEN PEMBIMBING GHOSTING",
        desc: "Susah ditemui, chat cuma dibaca. Sekalinya muncul langsung minta revisi total."
    },
    {
        name: "KANG PARKIR INDOMARET",
        desc: "Datang tak diundang, pulang minta dua ribu. Selalu muncul saat mesin motor nyala."
    },
    {
        name: "UANG KEMBALIAN PERMEN",
        desc: "Sering diremehkan, padahal kalau dikumpulin tetap saja tidak berharga."
    },
    {
        name: "KURIR PAKET NYASAR",
        desc: "Sudah dekat tapi berputar-putar tidak sampai tujuan. Suka telpon di jam kerja."
    },
    {
        name: "WIFI TETANGGA",
        desc: "Koneksi yang kita harapkan tapi password-nya tidak kita ketahui. Misterius."
    },
    {
        name: "BEBAN KELUARGA PRO MAX",
        desc: "Spesifikasi tinggi untuk rebahan, rendah untuk cari kerja. Fitur unggulan: Habisin beras."
    },
    {
        name: "THRIFTING KW SUPER",
        desc: "Penampilan branded, aslinya barang reject pasar senen. Penuh gaya, nol budget."
    },
    {
        name: "MANTAN YANG BELUM MOVE ON",
        desc: "Sering stalking story pakai akun fake. Energinya negatif dan menguras emosi."
    },
    
    // TIER 5: LEGENDARY (RARE)
    {
        name: "NAGA INDOSIAR",
        desc: "CGI-nya kasar, tapi ngerinya legendaris. Bisa terbang naik elang raksasa."
    },
    {
        name: "SILUMAN BUAYA DARAT",
        desc: "Mulutnya manis, janjinya palsu. Habitat: Aplikasi dating dan tongkrongan kopi."
    },
    {
        name: "RATU GOSIP KOMPLEK",
        desc: "CCTV hidup dengan akurasi 100%. Tahu aibmu sebelum kamu melakukannya."
    },
    {
        name: "BADARAWUHI KW",
        desc: "Suka nari tapi encok. Penunggu KKN (Kuliah Kerja Nyantai)."
    },
    {
        name: "SETAN KREDIT",
        desc: "Datang setiap awal bulan dengan wajah ramah tapi membawa surat tagihan."
    },
    {
        name: "SI MANIS JEMBATAN ANCOL",
        desc: "Sekarang sudah tidak di jembatan, tapi jadi selebgram endorse peninggi badan."
    },
    {
        name: "GUNDORUWO EDITAN",
        desc: "Seram di foto, aslinya cuma efek filter Instagram. Aslinya softboy."
    },
    {
        name: "KUNTI BOGEL",
        desc: "Kecil, lincah, susah ditangkap. Suka ngumpet di bawah meja rias."
    },
    {
        name: "POCONG MUMMIES RETURN",
        desc: "Pocong import dari Mesir. Perbannya pakai tisu toilet mahal."
    },
    {
        name: "THUYUL GIGABYTE",
        desc: "Pencuri kuota internet saat kamu tidur. Streaming 4K jalan terus."
    }
];

// --- DOM SELECTION ---
const nameInput = document.getElementById('nameInput');
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const checkButton = document.getElementById('checkButton');
const resultContainer = document.getElementById('resultContainer');
const khodamNameElement = document.getElementById('khodamName');
const khodamDescElement = document.getElementById('khodamDesc');

// --- CORE LOGIC ---
function generateKhodam(name) {
    // 1. Ubah nama jadi lowercase biar konsisten ("Budi" = "budi")
    const lowerName = name.toLowerCase();
    
    // 2. Hitung total nilai karakter (Hashing Sederhana)
    let totalValue = 0;
    for (let i = 0; i < lowerName.length; i++) {
        totalValue += lowerName.charCodeAt(i);
    }

    // 3. Gunakan Modulo untuk mendapatkan index array
    // Contoh: Total 500 % 10 Data = Index 0
    const index = totalValue % khodamList.length;

    return khodamList[index];
}

function showLoadingState() {
    checkButton.disabled = true; // Matikan tombol biar gak spam klik
    checkButton.innerText = "MEMBACA AURA...";
    checkButton.style.opacity = "0.5";
    
    // Sembunyikan hasil lama jika ada
    resultContainer.style.display = "none";
    khodamNameElement.classList.remove('glitch-active');
}

function hideLoadingState() {
    checkButton.disabled = false;
    checkButton.innerText = "MANIFESTASI ULANG";
    checkButton.style.opacity = "1";
}

function playStaticNoise(duration) {
    // Cek status audio context (browser sering memblokir auto-play)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const bufferSize = audioCtx.sampleRate * duration; // Durasi sesuai parameter
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    // Mengisi buffer dengan random noise (Static TV)
    for (let i = 0; i < bufferSize; i++) {
        // Math.random() * 2 - 1 menghasilkan gelombang acak
        data[i] = Math.random() * 2 - 1;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    // Filter agar suaranya agak "mendem" (Lowpass) biar gak sakit kuping
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000; // Frekuensi potong

    // Volume Control (Gain)
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime); // Volume 10% (biar gak kaget)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration); // Fade out

    // Sambungkan kabel virtual: Noise -> Filter -> Volume -> Speaker
    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    noise.start();
}

checkButton.addEventListener('click', function() {
    const name = nameInput.value.trim();

    if (name === "") {
        alert("MASUKKAN NAMA DULU...");
        return;
    }

    playStaticNoise(2);

    // 1. Mulai efek loading
    showLoadingState();

    // 2. Set Delay (misal 2 detik / 2000ms)
    setTimeout(function() {
        // Logika pemilihan khodam
        const result = generateKhodam(name);

        // Update Teks
        khodamNameElement.innerText = result.name;
        khodamDescElement.innerText = result.desc;

        // Tampilkan Container
        resultContainer.style.display = "block";
        
        // Tambahkan efek glitch pada nama
        khodamNameElement.classList.add('glitch-active');

        // Matikan loading state
        hideLoadingState();
        
        // Scroll ke bawah (untuk HP)
        resultContainer.scrollIntoView({ behavior: 'smooth' });

    }, 2000); // <-- Durasi "Scanning" (2 Detik)
});

// Fitur tambahan: Tekan Enter di input langsung cek
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkButton.click();
    }
});