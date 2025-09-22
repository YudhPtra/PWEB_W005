document.addEventListener('DOMContentLoaded', function() {
    const daftarNama = [
        "Aditya Yoga Pratama", "Aulia Putri Rahayu", "Bintang Aryasatya", "Cindy Aulia", "Daniel Putra",
        "Daffa Rizky", "Farah Syahira", "Galih Putra", "Indah Cahyani", "Kevin Yulio",
        "Muhammad Zidan", "Nabila Azzahra", "Putri Kirana", "Raihan Yudhistira", "Syifa Aulia"
    ];

    const dataAkademik = {
        "Teknik Informatika": [
            "Dr. Riyanarto Sarno, S.E., M.Sc., Ph.D.", "Dr. Chastine Fatichah, S.Kom., M.Kom.", "Dr. Royyana Muslim Ijtihadie, S.Kom., M.Kom.",
            "Dr. Agus Zainal Arifin, S.Kom., M.Kom.", "Dr. Nanik Suciati, S.Kom., M.Kom."
        ],
        "Sistem Informasi": [
            "Prof. Dr. Erma Suryani, S.T., M.T.", "Dr. Tony Dwi Susanto, S.T., M.T.", "Dr. Mahendrawathi ER, S.T., M.Sc.",
            "Dr. Umi Laili Yuhana, S.Kom., M.Sc.", "Dr. R. V. Hari Ginardi, S.Kom., M.Sc."
        ],
        "Teknik Elektro": [
            "Prof. Dr. Ir. Mauridhi Hery Purnomo, M.Eng.", "Dr. Ardyono Priyadi, S.T., M.T.", "Dr. I Ketut Eddy Purnama, S.T., M.T.",
            "Prof. Dr. Ir. Mochamad Ashari, M.Eng.", "Dr. Suwadi, S.T., M.T."
        ],
        "Teknik Komputer": [
            "Dr. Supeno Mardi Susiki Nugroho, S.T., M.T.", "Dr. I Gede Pasek Suta Wijaya, S.T., M.T.", "Dr. Eko Mulyanto Yuniarno, S.T., M.T.",
            "Dr. Wiratmoko Yuwono, S.T., M.T.", "Dr. Izzati Muhimmah, S.T., M.T."
        ],
        "Teknologi Informasi": [
            "Dr. Bilqis Amaliah, S.Kom., M.Kom.", "Dr. Anny Yuniarti, S.Kom., M.Comp.Sc", "Dr. Radityo Anggoro, S.Kom., M.Sc.",
            "Dr. Rully Agus Hendrawan, S.Kom, M.Eng", "Dr. Sholiq, S.T., M.Kom."
        ]
    };

    const dataDomisili = {
        "Jawa Timur": {
            "Surabaya": {
                "Asemrowo": "60181", "Benowo": "60191", "Bubutan": "60171", "Bulak": "60121", "Dukuh Pakis": "60221", "Gayungan": "60231", "Genteng": "60271", "Gubeng": "60281", "Gunung Anyar": "60294", "Jambangan": "60232", "Karang Pilang": "60221", "Kenjeran": "60121", "Krembangan": "60171", "Lakar Santri": "60211", "Mulyorejo": "60111", "Pabean Cantian": "60161", "Pakal": "60191", "Rungkut": "60291", "Sambikerep": "60217", "Sawahan": "60251", "Semampir": "60151", "Simokerto": "60141", "Sukolilo": "60111", "Suko Manunggal": "60188", "Tambaksari": "60131", "Tandes": "60181", "Tegalsari": "60261", "Tenggilis Mejoyo": "60291", "Wiyung": "60221", "Wonocolo": "60231", "Wonokromo": "60241"
            },
            "Sidoarjo": {
                "Balongbendo": "61262", "Buduran": "61252", "Candi": "61271", "Gedangan": "61254", "Jabon": "61276", "Krembung": "61275", "Krian": "61262", "Prambon": "61264", "Porong": "61274", "Sedati": "61253", "Sidoarjo": "61211", "Sukodono": "61258", "Taman": "61257", "Tanggulangin": "61272", "Tarik": "61265", "Tulangan": "61273", "Waru": "61256", "Wonoayu": "61261"
            },
            "Gresik": {
                "Balongpanggang": "61173", "Benjeng": "61172", "Bungah": "61152", "Cerme": "61171", "Driyorejo": "61177", "Duduk Sampeyan": "61162", "Dukun": "61155", "Gresik": "61111", "Kebomas": "61124", "Kedamean": "61175", "Manyar": "61151", "Menganti": "61174", "Panceng": "61156", "Sangkapura": "61181", "Sidayu": "61153", "Tambak": "61182", "Ujung Pangkah": "61154", "Wringinanom": "61176"
            },
            "Malang": { "Blimbing": "65126", "Kedungkandang": "65131", "Klojen": "65111", "Lowokwaru": "65141", "Sukun": "65147" },
            "Mojokerto": { "Prajurit Kulon": "61321", "Magersari": "61311", "Jetis": "61352", "Gedeg": "61351", "Kemlagi": "61353" },
            "Lamongan": { "Babat": "62271", "Brondong": "62263", "Deket": "62291", "Lamongan": "62211", "Paciran": "62264" },
            "Jombang": { "Diwek": "61471", "Jombang": "61411", "Mojoagung": "61482", "Peterongan": "61481", "Tembelang": "61452" },
            "Pasuruan": { "Bangil": "67153", "Gempol": "67155", "Grati": "67184", "Pandaan": "67156", "Rembang": "67152" }
        },
        "Jawa Tengah": {
            "Semarang": { "Banyumanik": "50261", "Candisari": "50251", "Gajahmungkur": "50231", "Gayamsari": "50161", "Genuk": "50111" },
            "Surakarta": { "Banjarsari": "57131", "Jebres": "57121", "Laweyan": "57141", "Pasar Kliwon": "57111", "Serengan": "57151" },
            "Magelang": { "Magelang Selatan": "56121", "Magelang Tengah": "56111", "Magelang Utara": "56111", "Bandongan": "56151", "Mertoyudan": "56172" },
            "Klaten": { "Ceper": "57465", "Delanggu": "57471", "Jatinom": "57481", "Klaten Tengah": "57411", "Prambanan": "57454" },
            "Boyolali": { "Ampel": "57352", "Banyudono": "57373", "Boyolali": "57311", "Mojosongo": "57371", "Simo": "57377" }
        },
        "DI Yogyakarta": {
            "Yogyakarta": { "Danurejan": "55211", "Gondokusuman": "55221", "Jetis": "55231", "Kotagede": "55171", "Mergangsan": "55151" },
            "Sleman": { "Depok": "55281", "Gamping": "55291", "Mlati": "55284", "Ngaglik": "55581", "Prambanan": "55572" },
            "Bantul": { "Banguntapan": "55198", "Kasihan": "55181", "Pleret": "55791", "Sewon": "55185", "Srandakan": "55762" },
            "Kulon Progo": { "Galur": "55661", "Lendah": "55663", "Panjatan": "55655", "Temon": "55654", "Wates": "55651" },
            "Gunungkidul": { "Karangmojo": "55891", "Nglipar": "55852", "Playen": "55861", "Semanu": "55893", "Wonosari": "55811" }
        }
    };

    const dataPerangkat = {
        "Laptop": ["Acer", "Alienware", "Asus", "Dell", "HP", "Huawei", "LG", "Lenovo", "Macbook", "MSI", "Razer", "Sony", "Toshiba"],
        "Smartphone": ["Asus", "Google Pixel", "Huawei", "Infinix", "iPhone", "LG", "Motorola", "OnePlus", "Oppo", "Poco", "Realme", "Samsung", "Sony", "Vivo", "Xiaomi", "ZTE"],
        "Tablet": ["Amazon Fire", "Huawei", "iPad", "Lenovo", "Microsoft Surface", "Samsung Galaxy Tab", "Xiaomi"]
    };

    function initForm() {
        const departemenSelect = document.getElementById('departemen');
        Object.keys(dataAkademik).forEach(dept => departemenSelect.add(new Option(dept, dept)));

        const provinsiSelect = document.getElementById('provinsi');
        Object.keys(dataDomisili).forEach(prov => provinsiSelect.add(new Option(prov, prov)));
        
        const perangkatSelect = document.getElementById('perangkat');
        Object.keys(dataPerangkat).forEach(p => perangkatSelect.add(new Option(p, p)));
    }
    
    initForm();

    document.getElementById('departemen').addEventListener('change', function() {
        const dosenSelect = document.getElementById('dosen');
        resetDropdown(dosenSelect, 'Pilih Dosen Wali');
        if (this.value) {
            dosenSelect.disabled = false;
            dataAkademik[this.value].forEach(dosen => dosenSelect.add(new Option(dosen, dosen)));
        }
    });

    const provinsiSelect = document.getElementById('provinsi');
    const kotaSelect = document.getElementById('kota');
    const kecamatanSelect = document.getElementById('kecamatan');
    const kodePosInput = document.getElementById('kodePos');

    provinsiSelect.addEventListener('change', function() {
        resetDropdown(kotaSelect, 'Pilih Kota/Kabupaten');
        resetDropdown(kecamatanSelect, 'Pilih Kecamatan');
        kodePosInput.value = '';
        if (this.value) {
            kotaSelect.disabled = false;
            Object.keys(dataDomisili[this.value]).forEach(kota => kotaSelect.add(new Option(kota, kota)));
        }
    });
    
    kotaSelect.addEventListener('change', function() {
        resetDropdown(kecamatanSelect, 'Pilih Kecamatan');
        kodePosInput.value = '';
        if (this.value) {
            kecamatanSelect.disabled = false;
            Object.keys(dataDomisili[provinsiSelect.value][this.value]).forEach(kec => kecamatanSelect.add(new Option(kec, kec)));
        }
    });
    
    kecamatanSelect.addEventListener('change', function() {
        kodePosInput.value = '';
        if (this.value) {
            kodePosInput.value = dataDomisili[provinsiSelect.value][kotaSelect.value][this.value];
        }
    });

    document.getElementById('perangkat').addEventListener('change', function() {
        const merkSelect = document.getElementById('merk');
        resetDropdown(merkSelect, 'Pilih Merk');
        if (this.value) {
            merkSelect.disabled = false;
            dataPerangkat[this.value].forEach(merk => merkSelect.add(new Option(merk, merk)));
        }
    });

    const namaInput = document.getElementById('nama');
    const suggestionsContainer = document.getElementById('namaSuggestions');
    namaInput.addEventListener('input', () => {
        const inputText = namaInput.value.toLowerCase();
        suggestionsContainer.innerHTML = '';
        suggestionsContainer.style.display = 'none';
        if (inputText.length > 0) {
            const filtered = daftarNama.filter(n => n.toLowerCase().includes(inputText));
            if (filtered.length > 0) {
                filtered.forEach(nama => {
                    const div = document.createElement('div');
                    div.textContent = nama;
                    div.className = 'suggestion-item';
                    div.onclick = () => {
                        namaInput.value = nama;
                        suggestionsContainer.style.display = 'none';
                    };
                    suggestionsContainer.appendChild(div);
                });
                suggestionsContainer.style.display = 'block';
            }
        }
    });
    document.addEventListener('click', (e) => {
        if (!e.target.matches('#nama')) suggestionsContainer.style.display = 'none';
    });

    const form = document.getElementById('registrasiForm');
    const allRequiredFields = form.querySelectorAll('[required]');
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    let firstInvalidField = null;

    function validateField(field) {
        const isValid = field.value.trim() !== '';
        field.classList.toggle('is-invalid', !isValid);
        return isValid;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        firstInvalidField = null;
        let isFormValid = true;

        allRequiredFields.forEach(field => {
            if (!validateField(field)) {
                if (!firstInvalidField) firstInvalidField = field;
                isFormValid = false;
            }
        });

        if (isFormValid) {
            successModal.classList.add('active');
        } else {
            const labelText = firstInvalidField.previousElementSibling.textContent;
            document.getElementById('errorMessageText').textContent = `Mohon lengkapi bagian "${labelText}" terlebih dahulu.`;
            errorModal.classList.add('active');
        }
    });
    
    allRequiredFields.forEach(field => field.addEventListener('blur', () => validateField(field)));

    function resetDropdown(selectElement, defaultText) {
        selectElement.innerHTML = `<option value="">${defaultText}</option>`;
        selectElement.disabled = true;
        selectElement.classList.remove('is-invalid');
    }
    
    document.getElementById('closeSuccessModalBtn').addEventListener('click', () => {
        successModal.classList.remove('active');
        form.reset();
        allRequiredFields.forEach(field => {
            field.classList.remove('is-invalid');
            if (field.tagName === 'SELECT' && !['departemen', 'provinsi', 'perangkat'].includes(field.id)) {
                field.disabled = true;
            }
        });
        kodePosInput.value = '';
    });
    
    document.getElementById('closeErrorModalBtn').addEventListener('click', () => {
        errorModal.classList.remove('active');
        if (firstInvalidField) firstInvalidField.focus();
    });
});

