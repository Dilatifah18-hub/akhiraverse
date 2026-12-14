
// ==========================================
// BANK SOAL AKHIRAVERSE
// answer menggunakan nomor indeks: 0, 1, 2, atau 3
// ==========================================

const quizData = [
    {
        title: "Pos 1 — Konsep Dasar",
        description: "Kenali pengertian, kedudukan, dan dalil tentang Iman kepada Hari Akhir.",
        questions: [
            { q: "Iman kepada Hari Akhir merupakan rukun iman yang keberapa?", o: ["Ketiga", "Keempat", "Kelima", "Keenam"], a: 2 },
            { q: "Hari Akhir adalah kehidupan yang terjadi setelah ....", o: ["Masa kanak-kanak", "Berakhirnya kehidupan di dunia", "Manusia dilahirkan", "Pergantian tahun"], a: 1 },
            { q: "Iman kepada Hari Akhir wajib diyakini oleh ....", o: ["Setiap muslim", "Para nabi saja", "Orang yang sudah tua", "Para ulama saja"], a: 0 },
            { q: "Iman kepada Hari Akhir berada setelah iman kepada ....", o: ["Allah", "Malaikat", "Kitab-kitab Allah", "Rasul-rasul Allah"], a: 3 },
            { q: "Hari Kiamat merupakan peristiwa ....", o: ["Pergantian siang dan malam", "Berakhirnya kehidupan di alam semesta", "Kelahiran manusia", "Perubahan musim"], a: 1 },
            { q: "Apa yang akan dilakukan manusia setelah dibangkitkan pada Hari Akhir?", o: ["Kembali menjalani kehidupan dunia", "Memulai kehidupan baru di bumi", "Mempertanggungjawabkan amal perbuatannya", "Memilih tempat tinggal"], a: 2 },
            { q: "Dalil tentang kepastian datangnya Hari Kiamat dalam materi terdapat pada ....", o: ["QS. Al-Hajj: 7", "QS. Al-Fatihah: 1", "QS. Al-Ikhlas: 2", "QS. Al-Kautsar: 3"], a: 0 },
            { q: "Menurut QS. Al-Hajj ayat 7, Allah akan membangkitkan siapa pun yang ....", o: ["Sedang bepergian", "Berada di rumah", "Sedang bekerja", "Berada di dalam kubur"], a: 3 },
            { q: "Perbedaan utama Hari Akhir dan Hari Kiamat adalah ....", o: ["Keduanya tidak memiliki hubungan", "Hari Akhir memiliki cakupan lebih luas", "Hari Kiamat terjadi setelah surga", "Hari Akhir hanya berlaku bagi orang tertentu"], a: 1 },
            { q: "Kehidupan dunia menurut ajaran Islam bersifat ....", o: ["Kekal", "Abadi", "Sementara", "Tidak memiliki akhir"], a: 2 },
            { q: "Salah satu alasan kita harus beriman kepada Hari Akhir adalah ....", o: ["Agar bebas melakukan apa saja", "Agar mendapatkan kekayaan", "Agar tidak perlu berusaha", "Menyadari tanggung jawab atas perbuatan"], a: 3 },
            { q: "Keyakinan terhadap Hari Akhir seharusnya tercermin melalui ....", o: ["Perilaku baik dalam kehidupan sehari-hari", "Keinginan dipuji orang lain", "Sikap meremehkan orang lain", "Menghindari semua tanggung jawab"], a: 0 },
            { q: "Berikut yang termasuk enam rukun iman adalah ....", o: ["Iman kepada pemimpin", "Iman kepada kekayaan", "Iman kepada Hari Akhir", "Iman kepada kekuasaan manusia"], a: 2 },
            { q: "Apa hubungan iman kepada Hari Akhir dengan perilaku manusia?", o: ["Tidak memiliki hubungan", "Mendorong manusia berbuat baik dan menjauhi keburukan", "Membuat manusia mengabaikan dunia", "Hanya berpengaruh ketika tua"], a: 1 },
            { q: "Kiamat merupakan bagian dari rangkaian peristiwa menuju ....", o: ["Kehidupan akhirat", "Kehidupan masa kecil", "Kehidupan di alam tumbuhan", "Pergantian musim"], a: 0 },
            { q: "Mengapa manusia perlu mempersiapkan diri menghadapi Hari Akhir?", o: ["Karena waktu kiamat dapat dihitung manusia", "Karena dunia akan selalu sama", "Karena semua perbuatan akan dipertanggungjawabkan", "Karena manusia dapat menghindari kematian"], a: 2 },
            { q: "Sikap yang sesuai dengan keimanan kepada Hari Akhir adalah ....", o: ["Berbohong demi keuntungan", "Mengabaikan kewajiban", "Merendahkan orang lain", "Bersikap jujur dan bertanggung jawab"], a: 3 },
            { q: "Hari Akhir mencakup rangkaian peristiwa seperti ....", o: ["Kelahiran dan pertumbuhan", "Kebangkitan, perhitungan amal, dan pembalasan", "Pergantian siang dan malam", "Perubahan cuaca"], a: 1 },
            { q: "Jika seseorang meyakini bahwa semua amal akan dipertanggungjawabkan, sebaiknya ia ....", o: ["Berhati-hati dalam bertindak", "Melakukan sesuatu tanpa berpikir", "Menyembunyikan kesalahan dengan kebohongan", "Menghindari tanggung jawab"], a: 0 },
            { q: "Kesimpulan utama dari materi pengantar Iman kepada Hari Akhir adalah ....", o: ["Dunia merupakan tempat yang kekal", "Manusia tidak perlu memikirkan amal", "Keimanan harus diwujudkan dalam perilaku sehari-hari", "Hari Akhir hanya perlu diketahui tanpa diyakini"], a: 2 }
        ]
    },
    {
        title: "Pos 2 — Tanda-Tanda Hari Akhir",
        description: "Uji pemahamanmu tentang kiamat sugra, kiamat kubra, dan tanda-tandanya.",
        questions: [
            { q: "Tanda-tanda Hari Akhir adalah ....", o: ["Peristiwa yang menunjukkan semakin dekatnya Hari Kiamat", "Peristiwa yang menandai pergantian tahun", "Perubahan kebiasaan manusia", "Peristiwa kelahiran makhluk hidup"], a: 0 },
            { q: "Secara umum, tanda-tanda kiamat dibedakan menjadi ....", o: ["Satu kelompok", "Dua kelompok", "Tiga kelompok", "Empat kelompok"], a: 1 },
            { q: "Kiamat sugra disebut juga ....", o: ["Kiamat besar", "Hari pembalasan", "Kiamat kecil", "Hari kebangkitan"], a: 2 },
            { q: "Contoh peristiwa kiamat sugra adalah ....", o: ["Kehancuran seluruh alam semesta", "Terbitnya matahari dari barat", "Keluarnya Ya'juj dan Ma'juj", "Meninggalnya seseorang"], a: 3 },
            { q: "Kiamat kubra merupakan peristiwa ....", o: ["Berakhirnya kehidupan sebagian makhluk", "Kehancuran seluruh alam semesta", "Kematian satu orang", "Bencana di satu wilayah saja"], a: 1 },
            { q: "Berikut yang termasuk contoh bencana yang dapat berkaitan dengan kiamat sugra adalah ....", o: ["Gempa bumi yang menimbulkan korban jiwa", "Terbitnya matahari dari barat", "Kehancuran seluruh alam semesta", "Hari kebangkitan"], a: 0 },
            { q: "Kematian seseorang termasuk kiamat sugra karena ....", o: ["Menandai kehancuran seluruh alam", "Mengakhiri kehidupan semua manusia", "Mengakhiri kehidupan sebagian makhluk", "Menjadi tanda bahwa dunia telah berakhir"], a: 2 },
            { q: "Manakah yang merupakan tanda besar Hari Kiamat dalam materi?", o: ["Meninggalnya seseorang", "Banjir di suatu daerah", "Tanah longsor", "Terbitnya matahari dari arah barat"], a: 3 },
            { q: "Dajjal digambarkan sebagai sosok yang ....", o: ["Mengajak manusia kepada kebenaran", "Memperlihatkan tipu daya untuk menyesatkan manusia", "Membangun penghalang dua gunung", "Membantu manusia menghitung amal"], a: 1 },
            { q: "Imam Mahdi dalam materi dijelaskan sebagai ....", o: ["Pemimpin yang mendapatkan petunjuk dari Allah SWT", "Malaikat pencatat amal", "Pemimpin yang membawa syariat baru", "Orang yang membangkitkan manusia"], a: 0 },
            { q: "Nabi Isa AS akan diturunkan kembali menjelang Hari Kiamat untuk ....", o: ["Membawa rukun iman baru", "Menggantikan seluruh nabi", "Menegakkan ajaran untuk beriman dan menyembah Allah SWT", "Menghitung amal manusia"], a: 2 },
            { q: "Ya'juj dan Ma'juj dikenal sebagai kaum yang ....", o: ["Menjaga Padang Mahsyar", "Mencatat amal manusia", "Menimbang amal manusia", "Membuat kerusakan di bumi"], a: 3 },
            { q: "Siapakah yang membangun penghalang bagi Ya'juj dan Ma'juj menurut materi?", o: ["Nabi Isa AS", "Raja Zulkarnain", "Imam Mahdi", "Malaikat Israfil"], a: 1 },
            { q: "Ad-Dukhan memiliki arti ....", o: ["Asap", "Cahaya", "Angin", "Air"], a: 0 },
            { q: "Tanda terbitnya matahari dari barat disebutkan dalam hadis riwayat ....", o: ["Bukhari saja", "Tirmidzi", "Muslim", "Ibnu Majah"], a: 2 },
            { q: "Apa pelajaran yang dapat diambil dari tanda terbitnya matahari dari barat?", o: ["Manusia dapat menunda tobat selamanya", "Kesempatan beriman dan bertobat tidak berlangsung selamanya", "Manusia dapat menentukan waktu kiamat", "Kiamat dapat dihindari dengan kekayaan"], a: 1 },
            { q: "Perbedaan kiamat sugra dan kubra terletak pada ....", o: ["Cakupan dan dampak peristiwanya", "Waktu terjadinya yang diketahui manusia", "Tempat manusia dilahirkan", "Jumlah rukun iman"], a: 0 },
            { q: "Bencana alam yang terjadi di suatu wilayah tidak otomatis disebut kiamat kubra karena ....", o: ["Tidak pernah menimbulkan korban", "Tidak berkaitan dengan kehidupan", "Hanya terjadi pada malam hari", "Tidak menghancurkan seluruh alam semesta"], a: 3 },
            { q: "Mengapa tanda-tanda Hari Akhir perlu dipahami?", o: ["Agar manusia dapat meramalkan tanggal kiamat", "Agar manusia merasa paling benar", "Agar manusia meningkatkan iman dan mempersiapkan amal saleh", "Agar manusia berhenti menjalani kehidupan"], a: 2 },
            { q: "Sikap yang tepat setelah mempelajari tanda-tanda Hari Akhir adalah ....", o: ["Takut berlebihan hingga meninggalkan aktivitas", "Meningkatkan keimanan dan memperbanyak amal saleh", "Menyebarkan ramalan waktu kiamat", "Menganggap semua bencana sebagai kiamat kubra"], a: 1 }
        ]
    },
    {
        title: "Pos 3 — Peristiwa Setelah Hari Kiamat",
        description: "Susun pemahamanmu tentang perjalanan manusia dari alam Barzakh hingga menerima balasan.",
        questions: [
            { q: "Alam Barzakh merupakan tempat persinggahan manusia setelah ....", o: ["Dibangkitkan", "Menerima balasan", "Meninggal dunia", "Dikumpulkan di Padang Mahsyar"], a: 2 },
            { q: "Secara bahasa, Barzakh berarti ....", o: ["Pemisah", "Kebangkitan", "Penimbangan", "Pembalasan"], a: 0 },
            { q: "Malaikat yang bertanya kepada manusia di alam Barzakh adalah ....", o: ["Jibril dan Mikail", "Israfil dan Izrail", "Raqib dan Atid", "Munkar dan Nakir"], a: 3 },
            { q: "Yaumul Ba'ats adalah hari ....", o: ["Perhitungan amal", "Kebangkitan manusia dari alam kubur", "Penimbangan amal", "Pembalasan amal"], a: 1 },
            { q: "Dalam materi, kebangkitan manusia terjadi setelah Malaikat Israfil ....", o: ["Mencatat amal", "Menimbang amal", "Meniupkan sangkakala untuk kedua kalinya", "Membagikan catatan amal"], a: 2 },
            { q: "Setelah dibangkitkan, seluruh manusia akan menuju ....", o: ["Padang Mahsyar", "Alam dunia", "Tempat tinggal masing-masing", "Alam Barzakh kembali"], a: 0 },
            { q: "Yaumul Mahsyar berarti hari ketika manusia ....", o: ["Dilahirkan kembali", "Menerima catatan amal", "Ditimbang amalnya", "Dikumpulkan di Padang Mahsyar"], a: 3 },
            { q: "Tempat berkumpulnya seluruh manusia pada Yaumul Mahsyar disebut ....", o: ["Alam Barzakh", "Padang Mahsyar", "Surga Firdaus", "Neraka Jahannam"], a: 1 },
            { q: "Pada Yaumul Mahsyar, Allah SWT akan mengadili manusia dengan ....", o: ["Adil", "Pilih kasih", "Mengutamakan kekayaan", "Mempertimbangkan kedudukan dunia"], a: 0 },
            { q: "Yaumul Hisab adalah hari ....", o: ["Kebangkitan manusia", "Berkumpulnya manusia", "Perhitungan amal manusia", "Penimbangan amal manusia"], a: 2 },
            { q: "Hisab Yasir merupakan perhitungan amal yang ....", o: ["Sangat terperinci", "Berat dan sulit", "Tidak dilakukan", "Ringan dan mudah"], a: 3 },
            { q: "Hisab Munaqasyah adalah perhitungan amal secara ....", o: ["Singkat", "Terperinci", "Acak", "Tidak menyeluruh"], a: 1 },
            { q: "Orang yang menerima catatan amal dengan tangan kanan digambarkan merasa ....", o: ["Bahagia", "Takut tanpa harapan", "Kecewa", "Marah"], a: 0 },
            { q: "Yaumul Mizan merupakan hari ....", o: ["Kebangkitan", "Berkumpul", "Penimbangan amal", "Perhitungan amal"], a: 2 },
            { q: "Menurut QS. Az-Zalzalah ayat 7–8, amal sebesar zarah ....", o: ["Tidak akan diperhitungkan", "Hanya dihitung jika diketahui orang lain", "Dapat disembunyikan", "Akan diperlihatkan"], a: 3 },
            { q: "Yaumul Jaza' adalah hari ketika manusia ....", o: ["Dibangkitkan dari kubur", "Menerima balasan atas amal perbuatannya", "Dikumpulkan di Padang Mahsyar", "Menunggu di alam Barzakh"], a: 1 },
            { q: "Surga dalam materi digambarkan sebagai tempat ....", o: ["Kehidupan penuh penderitaan", "Penimbangan amal", "Kenikmatan yang kekal bagi orang beriman dan bertakwa", "Menunggu kebangkitan"], a: 2 },
            { q: "Berikut yang termasuk nama surga dalam materi adalah ....", o: ["Firdaus", "Jahannam", "Hutamah", "Saqar"], a: 0 },
            { q: "Berikut yang termasuk nama neraka dalam materi adalah ....", o: ["'Adn", "Ma'wa", "Na'im", "Jahannam"], a: 3 },
            { q: "Urutan peristiwa yang tepat berdasarkan materi adalah ....", o: ["Yaumul Mizan – Barzakh – Ba'ats – Mahsyar", "Barzakh – Ba'ats – Mahsyar – Hisab – Mizan – Jaza'", "Hisab – Barzakh – Mizan – Ba'ats", "Mahsyar – Barzakh – Jaza' – Ba'ats"], a: 1 }
        ]
    },
    {
        title: "Pos 4 — Hikmah dan Penerapan",
        description: "Terapkan nilai keimanan kepada Hari Akhir dalam kehidupan sehari-hari.",
        questions: [
            { q: "Salah satu hikmah beriman kepada Hari Akhir adalah ....", o: ["Meningkatkan iman dan takwa", "Membuat manusia sombong", "Mengabaikan kewajiban", "Mementingkan kehidupan dunia saja"], a: 0 },
            { q: "Orang yang beriman kepada Hari Akhir akan lebih berhati-hati karena ....", o: ["Takut kepada penilaian teman", "Ingin selalu dipuji", "Setiap perbuatan akan dipertanggungjawabkan", "Ingin mendapatkan kekayaan"], a: 2 },
            { q: "Sikap bertanggung jawab dapat ditunjukkan dengan ....", o: ["Menyalahkan orang lain", "Menghindari tugas", "Menyembunyikan kesalahan", "Melaksanakan kewajiban dengan baik"], a: 3 },
            { q: "Contoh perilaku jujur di lingkungan sekolah adalah ....", o: ["Menyalin jawaban teman", "Mengerjakan ujian tanpa menyontek", "Memalsukan tanda tangan", "Menyalahkan teman atas kesalahan sendiri"], a: 1 },
            { q: "Beriman kepada Hari Akhir mendorong seseorang untuk ....", o: ["Memperbanyak amal saleh", "Mengumpulkan harta sebanyak mungkin tanpa peduli orang lain", "Mengabaikan ibadah", "Melakukan kecurangan"], a: 0 },
            { q: "Berikut yang termasuk contoh amal yang terus memberikan manfaat setelah seseorang meninggal adalah ....", o: ["Menyebarkan fitnah", "Mengambil hak orang lain", "Sedekah jariyah", "Berbuat sombong"], a: 2 },
            { q: "Ilmu yang bermanfaat termasuk salah satu contoh ....", o: ["Perbuatan tercela", "Amal yang dapat terus memberikan manfaat", "Perbuatan yang sia-sia", "Bentuk kesombongan"], a: 1 },
            { q: "Menghindari perjudian dan pencurian merupakan bentuk ....", o: ["Mengutamakan dunia", "Menghindari tanggung jawab", "Mencari pujian", "Menjauhi perbuatan buruk"], a: 3 },
            { q: "Mengapa manusia tidak boleh terlalu melekat pada kehidupan dunia?", o: ["Karena kehidupan dunia bersifat sementara", "Karena manusia tidak boleh bekerja", "Karena semua kebutuhan dunia dilarang", "Karena dunia tidak memiliki manfaat"], a: 0 },
            { q: "Ketika menghadapi musibah, sikap yang sesuai dengan materi adalah ....", o: ["Menyalahkan semua orang", "Putus asa dan berhenti berusaha", "Mengingat Allah dan bersabar", "Mengabaikan kewajiban"], a: 2 },
            { q: "QS. Al-Anbiya ayat 47 dalam materi berkaitan dengan ....", o: ["Kewajiban mencari kekayaan", "Keadilan dalam penimbangan amal", "Larangan belajar", "Perintah melakukan perjalanan"], a: 1 },
            { q: "Sikap yang mencerminkan tanggung jawab terhadap diri sendiri adalah ....", o: ["Mengabaikan kesehatan", "Membuang waktu", "Menghindari belajar", "Menjaga kesehatan dan menggunakan waktu dengan baik"], a: 3 },
            { q: "QS. An-Nisa ayat 58 dalam materi berkaitan dengan ....", o: ["Amanah", "Perdagangan", "Perjalanan", "Kekayaan"], a: 0 },
            { q: "Menjaga amanah berarti ....", o: ["Menggunakan titipan sesuka hati", "Menghindari tugas yang diberikan", "Memenuhi tanggung jawab dan menjaga sesuatu yang dipercayakan", "Menyebarkan rahasia orang lain"], a: 2 },
            { q: "Perilaku baik terhadap sesama dapat ditunjukkan dengan ....", o: ["Merendahkan perbedaan", "Menghormati, membantu, dan berkata baik", "Mengejek teman", "Mengutamakan diri sendiri"], a: 1 },
            { q: "Ketika menemukan barang milik teman, tindakan yang tepat adalah ....", o: ["Menyimpannya untuk diri sendiri", "Menjualnya", "Membiarkannya hilang", "Mengembalikannya kepada pemilik"], a: 3 },
            { q: "Menggunakan waktu untuk belajar dan melakukan kebaikan menunjukkan sikap ....", o: ["Bertanggung jawab", "Sombong", "Tidak peduli", "Berlebihan terhadap dunia"], a: 0 },
            { q: "Jika melakukan kesalahan kepada orang lain, tindakan yang tepat adalah ....", o: ["Menyalahkan orang lain", "Berpura-pura tidak tahu", "Mengakui kesalahan dan meminta maaf", "Mengulangi kesalahan"], a: 2 },
            { q: "Seorang siswa melihat temannya kesulitan memahami pelajaran. Sikap yang sesuai dengan nilai keimanan adalah ....", o: ["Menertawakannya", "Membantu menjelaskan materi", "Membiarkannya kesulitan", "Mengejek kemampuannya"], a: 1 },
            { q: "Penerapan Iman kepada Hari Akhir yang paling tepat adalah ....", o: ["Hanya menghafal istilah tanpa menerapkannya", "Berbuat baik hanya ketika dilihat orang", "Mementingkan kepentingan pribadi", "Meyakini Hari Akhir dan mewujudkannya melalui perilaku baik"], a: 3 }
        ]
    }
];

// ==========================================
// VARIABEL KUIS
// ==========================================

let currentQuiz = 0;
let currentQuestion = 0;
let currentScore = 0;
let answered = false;

// ==========================================
// NAVIGASI LAYAR
// ==========================================


function showQuizScreen(screenId) {
    document.querySelectorAll(".quiz-screen").forEach(screen => {
        screen.hidden = true;
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.hidden = false;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz(index) {
    if (!quizData[index] || quizData[index].questions.length === 0) {
        alert("Soal untuk pos ini belum tersedia.");
        return;
    }

    currentQuiz = index;
    currentQuestion = 0;
    currentScore = 0;
    answered = false;

    document.getElementById("quiz-position-label").textContent =
        `POS 0${index + 1}`;

    document.getElementById("quiz-title").textContent =
        quizData[index].title;

    document.getElementById("quiz-description").textContent =
        quizData[index].description;

    showQuizScreen("quiz-work");
    renderQuestion();
}

function backToQuizHome() {
    showQuizScreen("quiz-home");
}


// ==========================================
// TAMPILKAN PERTANYAAN
// ==========================================

function renderQuestion() {
    const quiz = quizData[currentQuiz];
    const question = quiz.questions[currentQuestion];

    if (!question) return;

    answered = false;

    document.getElementById("question-counter").textContent =
        `Pertanyaan ${currentQuestion + 1} dari ${quiz.questions.length}`;
    document.getElementById("question-number").textContent =
    `PERTANYAAN ${String(currentQuestion + 1).padStart(2, "0")}`;

    document.getElementById("question-text").textContent = question.q;

    const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;
    document.getElementById("quiz-progress-bar").style.width = `${progress}%`;
    document.getElementById("quiz-score-live").textContent =
    `Skor: ${currentScore}`;

    const optionsContainer = document.getElementById("answer-options");
    optionsContainer.innerHTML = "";

    question.o.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
        button.addEventListener("click", () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });

    document.getElementById("answer-feedback").textContent = "";
    document.getElementById("answer-feedback").className = "answer-feedback";

    const nextButton = document.getElementById("next-question-button");
    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestion === quiz.questions.length - 1
            ? "Lihat Hasil"
            : "Pertanyaan Berikutnya →";
}

// ==========================================
// PILIH JAWABAN DAN UMPAN BALIK
// ==========================================

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = quizData[currentQuiz].questions[currentQuestion];
    const options = document.querySelectorAll(".answer-option");
    const feedback = document.getElementById("answer-feedback");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === question.a) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === question.a) {
        currentScore++;
        feedback.textContent = "Benar! Jawabanmu tepat. Pertahankan!";
        feedback.className = "answer-feedback success";
    } else {
        feedback.textContent =
            `Belum tepat. Jawaban yang benar adalah ${String.fromCharCode(65 + question.a)}. ${question.o[question.a]}.`;
        feedback.className = "answer-feedback error";
    }

    document.getElementById("next-question-button").disabled = false;
}

// ==========================================
// PERTANYAAN SELANJUTNYA
// ==========================================

function nextQuestion() {
    if (!answered) return;

    const totalQuestions = quizData[currentQuiz].questions.length;

    if (currentQuestion < totalQuestions - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showQuizResult();
    }
}

// ==========================================
// HASIL KUIS
// ==========================================

function showQuizResult() {
    const total = quizData[currentQuiz].questions.length;
    const percentage = Math.round((currentScore / total) * 100);

    document.querySelector("#quiz-result h2").textContent =
        quizData[currentQuiz].title;

    document.getElementById("result-description").textContent =
        "Kamu telah menyelesaikan seluruh pertanyaan pada pos ini.";

    document.getElementById("result-score").textContent =
        `${currentScore}/${total}`;

    document.getElementById("result-message").textContent =
        percentage >= 85
            ? "Luar biasa! Pemahamanmu terhadap materi sudah sangat baik."
            : percentage >= 70
                ? "Bagus! Kamu sudah memahami sebagian besar materi. Terus tingkatkan!"
                : percentage >= 50
                    ? "Tetap semangat! Pelajari kembali materi dan coba lagi."
                    : "Jangan menyerah! Yuk, baca kembali materi sebelum mengulang kuis.";

    showQuizScreen("quiz-result");
}