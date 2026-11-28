// ============================================================================
// DATABASE MATERI & RUMUS LENGKAP - KURIKULUM MERDEKA KELAS XI (FORMAT UNICODE)
// ============================================================================
const curriculumData = {
    1: {
        semester: 1,
        title: "Bab 1: Matriks",
        badge: "Semester 1 - Aljabar",
        desc: "Mempelajari konsep matriks, jenis khusus, operasi aljabar matriks, determinan, invers, serta penerapan dalam sistem persamaan linear.",
        tujuan: [
            "Memahami pengertian matriks, ordo, serta jenis-jenis matriks khusus.",
            "Melakukan operasi penjumlahan, pengurangan, dan perkalian skalar maupun antar-matriks.",
            "Menentukan nilai determinan dan invers matriks ordo 2×2.",
            "Menerapkan konsep matriks untuk menyelesaikan masalah kontekstual dan sistem persamaan linear (SPLDV)."
        ],
        pemahaman: `
            <p><strong>Matriks</strong> adalah susunan bilangan, simbol, atau ekspresi yang diatur dalam baris dan kolom membentuk suatu jajaran persegi panjang. Ukuran matriks disebut sebagai <em>ordo</em> (banyak baris $m$ dikali banyak kolom $n$).</p>
            <p><strong>Jenis-Jenis Matriks Khusus:</strong></p>
            <ul>
                <li><strong>Matriks Baris / Kolom:</strong> Matriks yang hanya memiliki satu baris saja ($1 \\times n$) atau satu kolom saja ($m \\times 1$).</li>
                <li><strong>Matriks Persegi:</strong> Matriks yang jumlah baris dan kolomnya sama ($n \\times n$).</li>
                <li><strong>Matriks Identitas ($I$):</strong> Matriks persegi dengan elemen diagonal utama bernilai 1 dan elemen lainnya 0.</li>
                <li><strong>Matriks Nol ($O$):</strong> Matriks yang seluruh elemennya bernilai 0.</li>
                <li><strong>Matriks Transpose ($A^T$):</strong> Matriks baru yang diperoleh dengan menukar elemen baris menjadi kolom.</li>
            </ul>
        `,
        ringkasan: `
            <p><strong>Inti Materi Matriks:</strong></p>
            <ul>
                <li><strong>Syarat Penjumlahan/Pengurangan:</strong> Ordo kedua matriks harus persis sama. Jumlahkan atau kurangkan elemen yang bersesuaian letaknya.</li>
                <li><strong>Syarat Perkalian Matriks:</strong> $A_{m \\times k} \\cdot B_{k \\times n} = C_{m \\times n}$. Banyak kolom matriks pertama harus sama dengan banyak baris matriks kedua.</li>
                <li><strong>Determinan 2×2:</strong> Jika $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, maka $\\det(A) = ad - bc$.</li>
                <li><strong>Invers 2×2:</strong> $A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, syarat $\\det(A) \\neq 0$.</li>
                <li><strong>Matriks Singular:</strong> Matriks dengan determinan bernilai 0 sehingga tidak memiliki invers.</li>
            </ul>
        `,
        glosarium: [
            { term: "Ordo Matriks", def: "Ukuran matriks yang dinyatakan dalam perkalian banyak baris dan banyak kolom (m × n)." },
            { term: "Elemen Seletak", def: "Elemen yang berada pada posisi baris dan kolom yang sama pada dua matriks berbeda." },
            { term: "Matriks Singular", def: "Matriks bujur sangkar yang nilai determinannya sama dengan nol sehingga tidak memiliki invers." },
            { term: "Transpose", def: "Operasi membalik susunan matriks, yaitu baris ke-i menjadi kolom ke-i." },
            { term: "Trace", def: "Jumlah elemen-elemen pada diagonal utama matriks persegi." }
        ],
        rumus: [
            { title: "Ordo & Notasi Matriks", formula: "$$A_{m \\times n} = [a_{ij}]$$" },
            { title: "Penjumlahan & Pengurangan", formula: "$$A \\pm B = [a_{ij} \\pm b_{ij}]$$" },
            { title: "Perkalian Skalar", formula: "$$k \\cdot A = [k \\cdot a_{ij}]$$" },
            { title: "Transpose Matriks", formula: "$$(A^T)^T = A, \\quad (A + B)^T = A^T + B^T$$" },
            { title: "Determinan Ordo 2×2", formula: "$$\\det(A) = |A| = ad - bc$$" },
            { title: "Invers Matriks 2×2", formula: "$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$" }
        ],
        contoh: [
            {
                soal: "Diketahui matriks A = [[2, 3], [1, 4]] dan B = [[5, 1], [2, 3]]. Tentukan hasil dari A + B.",
                pembahasan: "Jumlahkan elemen yang seletak: A + B = [[2+5, 3+1], [1+2, 4+3]] = [[7, 4], [3, 7]]."
            },
            {
                soal: "Tentukan invers dari matriks P = [[3, 1], [5, 2]].",
                pembahasan: "1. Cari determinan |P| = (3·2) - (1·5) = 6 - 5 = 1.<br>2. Gunakan rumus invers P⁻¹ = (1/1) * [[2, -1], [-5, 3]] = [[2, -1], [-5, 3]]."
            }
        ],
        quizBank: [
            {
                q: "Jika matriks A = [[1, 2], [3, 4]], maka determinan matriks A adalah...",
                options: ["-2", "2", "-10", "10", "4"],
                correct: 0,
                explanation: "Det(A) = (1·4) - (2·3) = 4 - 6 = -2."
            },
            {
                q: "Ordo dari sebuah matriks yang memiliki 3 baris dan 2 kolom adalah...",
                options: ["2 × 3", "3 × 2", "5 × 1", "3 × 3", "2 × 2"],
                correct: 1,
                explanation: "Ordo matriks selalu dinyatakan dengan Format: Baris × Kolom (m × n)."
            },
            {
                q: "Transpose dari matriks [[1, 2], [3, 4]] adalah...",
                options: ["[[4, 3], [2, 1]]", "[[1, 3], [2, 4]]", "[[2, 1], [4, 3]]", "[[-1, -2], [-3, -4]]", "[[3, 4], [1, 2]]"],
                correct: 1,
                explanation: "Transpose mengubah baris menjadi kolom, sehingga baris [1, 2] menjadi kolom pertama."
            },
            {
                q: "Hasil dari [[4, 1], [3, 2]] + [[2, 5], [1, 4]] adalah...",
                options: ["[[6, 6], [4, 6]]", "[[8, 5], [3, 8]]", "[[2, -4], [2, -2]]", "[[6, 5], [3, 8]]", "[[6, 6], [3, 6]]"],
                correct: 0,
                explanation: "Jumlahkan setiap elemen seletak secara langsung."
            },
            {
                q: "Invers dari matriks identitas I = [[1, 0], [0, 1]] adalah...",
                options: ["[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]", "[[-1, 0], [0, -1]]", "[[1, 1], [1, 1]]", "[[0, 0], [0, 0]]"],
                correct: 1,
                explanation: "Invers matriks identitas adalah matriks identitas itu sendiri."
            },
            {
                q: "Jika determinan matriks [[2, x], [3, 5]] adalah 4, maka nilai x adalah...",
                options: ["2", "3", "4", "5", "1"],
                correct: 0,
                explanation: "(2·5) - (3·x) = 4 => 10 - 3x = 4 => 3x = 6 => x = 2."
            },
            {
                q: "Sebuah matriks dikatakan singular jika...",
                options: ["Determinannya bernilai 0", "Inversnya bernilai 1", "Ordonya berbentuk 3 × 2", "Semua elemennya adalah 0", "Transposenya sama dengan matriks awal"],
                correct: 0,
                explanation: "Matriks singular adalah matriks bujur sangkar yang determinannya sama dengan nol, sehingga tidak memiliki invers."
            },
            {
                q: "Hasil perkalian skalar 3 · [[2, -1], [0, 4]] adalah...",
                options: ["[[6, -3], [0, 12]]", "[[5, 2], [3, 7]]", "[[6, -1], [0, 4]]", "[[6, -3], [3, 12]]", "[[2, -3], [0, 12]]"],
                correct: 0,
                explanation: "Semua elemen dikalikan skalar 3: 3·2=6, 3·(-1)=-3, 3·0=0, 3·4=12."
            },
            {
                q: "Diberikan matriks A berordo 2 × 3 dan B berordo 3 × 2. Ordo dari matriks hasil perkalian A · B adalah...",
                options: ["2 × 2", "3 × 3", "2 × 3", "3 × 2", "Tidak dapat dikalikan"],
                correct: 0,
                explanation: "Syarat perkalian terpenuhi (kolom A = baris B = 3). Ordo hasilnya adalah (baris A) × (kolom B) = 2 × 2."
            },
            {
                q: "Jika A = [[3, 2], [1, 4]], maka nilai dari trace matriks A (jumlah elemen diagonal utama) adalah...",
                options: ["7", "10", "12", "5", "1"],
                correct: 0,
                explanation: "Trace adalah penjumlahan elemen diagonal utama: 3 + 4 = 7."
            }
        ]
    },
    2: {
        semester: 1,
        title: "Bab 2: Transformasi Geometri",
        badge: "Semester 1 - Geometri",
        desc: "Mempelajari perubahan posisi atau ukuran objek geometri melalui translasi, refleksi, rotasi, dan dilatasi.",
        tujuan: [
            "Memahami konsep pemetaan titik dan garis pada bidang cartesius.",
            "Menentukan bayangan hasil translasi vektor T(a, b).",
            "Menentukan bayangan hasil pencerminan (sumbu X, Y, garis y = x, y = -x, dan titik pusat).",
            "Menganalisis hasil rotasi dan dilatasi serta pengaruh faktor skala k terhadap luas bangun."
        ],
        pemahaman: `
            <p><strong>Transformasi Geometri</strong> adalah aturan pemetaan yang memindahkan setiap titik pada bidang datar ke posisi baru (titik bayangan). Empat jenis transformasi dasar:</p>
            <ul>
                <li><strong>Translasi (Pergeseran):</strong> Memindahkan semua titik sejauh jarak dan arah tertentu yang dinyatakan oleh vektor translasi $T = \\begin{pmatrix} a \\\\ b \\end{pmatrix}$.</li>
                <li><strong>Refleksi (Pencerminan):</strong> Memetakan titik terhadap cermin berupa garis lurus atau titik pusat sehingga jarak benda ke cermin sama dengan jarak bayangan ke cermin.</li>
                <li><strong>Rotasi (Perputaran):</strong> Memutar bangun sejauh sudut $\\alpha$ terhadap titik pusat tertentu. Arah berlawanan jarum jam bernilai positif ($+\\alpha$).</li>
                <li><strong>Dilatasi (Perkalian):</strong> Mengubah ukuran bangun (memperbesar atau memperkecil) tanpa mengubah bentuknya, ditentukan oleh titik pusat dan faktor skala $k$.</li>
            </ul>
        `,
        ringkasan: `
            <p><strong>Ringkasan Matriks & Rumus Bayangan:</strong></p>
            <ul>
                <li><strong>Translasi $T(a, b)$:</strong> $x' = x + a$, $y' = y + b$.</li>
                <li><strong>Refleksi Sumbu X:</strong> $(x, y) \\to (x, -y)$. Matriks: $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.</li>
                <li><strong>Refleksi Sumbu Y:</strong> $(x, y) \\to (-x, y)$. Matriks: $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.</li>
                <li><strong>Refleksi $y = x$:</strong> $(x, y) \\to (y, x)$. Matriks: $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.</li>
                <li><strong>Rotasi $[O, 90^\\circ]$:</strong> $(x, y) \\to (-y, x)$.</li>
                <li><strong>Dilatasi $[O, k]$:</strong> $(x, y) \\to (kx, ky)$. Luas bangun bayangan $= k^2 \\times \\text{Luas awal}$.</li>
            </ul>
        `,
        glosarium: [
            { term: "Translasi", def: "Transformasi yang memindahkan setiap titik pada bidang dengan arah dan jarak tertentu." },
            { term: "Refleksi", def: "Transformasi yang memetakan setiap titik seperti pantulan bayangan pada cermin datar." },
            { term: "Rotasi", def: "Perputaran titik atau bangun terhadap titik acuan (pusat) dengan sudut orientasi tertentu." },
            { term: "Dilatasi", def: "Transformasi yang memperbesar atau memperkecil bangun dengan faktor pengali k terhadap pusat acuan." },
            { term: "Faktor Skala (k)", def: "Perbandingan antara ukuran bayangan dengan ukuran bangun semula pada dilatasi." }
        ],
        rumus: [
            { title: "Translasi Vektor T(a, b)", formula: "$$\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = \\begin{pmatrix} x \\\\ y \\end{pmatrix} + \\begin{pmatrix} a \\\\ b \\end{pmatrix}$$" },
            { title: "Refleksi Sumbu X & Sumbu Y", formula: "$$M_x: (x, -y) \\quad | \\quad M_y: (-x, y)$$" },
            { title: "Refleksi Garis y = x & y = -x", formula: "$$M_{y=x}: (y, x) \\quad | \\quad M_{y=-x}: (-y, -x)$$" },
            { title: "Rotasi Pusat O(0,0)", formula: "$$\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = \\begin{pmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix}$$" },
            { title: "Dilatasi Pusat O(0,0)", formula: "$$P'(kx, \\, ky), \\quad \\text{Luas}' = k^2 \\cdot \\text{Luas}$$" }
        ],
        contoh: [
            {
                soal: "Titik A(3, 5) ditranslasikan T = (2, -3). Tentukan bayangan titik A.",
                pembahasan: "A'(x + a, y + b) => A'(3 + 2, 5 + (-3)) = A'(5, 2)."
            }
        ],
        quizBank: [
            {
                q: "Bayangan titik P(2, 3) oleh translasi T = (4, 1) adalah...",
                options: ["P'(6, 4)", "P'(2, 2)", "P'(-2, -2)", "P'(8, 3)", "P'(4, 6)"],
                correct: 0,
                explanation: "Tambahkan koordinat titik dengan komponen translasi: (2+4, 3+1) = (6,4)."
            },
            {
                q: "Jika titik A(5, -3) dicerminkan terhadap sumbu Y, koordinat bayangannya adalah...",
                options: ["A'(-5, 3)", "A'(-5, -3)", "A'(5, 3)", "A'(3, -5)", "A'(5, -3)"],
                correct: 1,
                explanation: "Refleksi terhadap sumbu Y mengubah tanda absis (x menjadi -x)."
            },
            {
                q: "Titik Q(-2, 4) didilatasikan dengan pusat (0,0) dan k = 3.",
                options: ["Q'(6, -12)", "Q'(-6, 12)", "Q'(1, 7)", "Q'(-6, 4)", "Q'(-2, 12)"],
                correct: 1,
                explanation: "Kalikan x dan y dengan k: (-2*3, 4*3) = (-6, 12)."
            },
            {
                q: "Pencerminan terhadap garis y = x pada titik (x, y) menghasilkan bayangan...",
                options: ["(-x, -y)", "(-y, -x)", "(y, x)", "(x, -y)", "(-x, y)"],
                correct: 2,
                explanation: "Refleksi y = x menukar posisi koordinat x dan y."
            },
            {
                q: "Bayangan titik (3, 4) dirotasikan 180° terhadap pusat (0,0) adalah...",
                options: ["(-3, -4)", "(4, 3)", "(-4, -3)", "(3, -4)", "(-3, 4)"],
                correct: 0,
                explanation: "Rotasi 180° membalikkan tanda kedua koordinat."
            },
            {
                q: "Titik A(2, -5) dicerminkan terhadap garis y = -x menghasilkan...",
                options: ["(5, -2)", "(-5, -2)", "(5, 2)", "(-2, 5)", "(2, 5)"],
                correct: 0,
                explanation: "Refleksi y = -x mengubah (x, y) menjadi (-y, -x)."
            },
            {
                q: "Sebuah segitiga dengan luas 12 cm² didilatasikan dengan faktor skala k = 3. Luas bayangan segitiga tersebut adalah...",
                options: ["108 cm²", "36 cm²", "72 cm²", "144 cm²", "48 cm²"],
                correct: 0,
                explanation: "Luas bayangan setelah dilatasi berubah sebesar k² kali luas awal: Luas baru = 3² · 12 = 9 · 12 = 108 cm²."
            },
            {
                q: "Bayangan titik B(-1, 6) yang ditranslasikan berturut-turut oleh T₁ = (3, 2) lalu T₂ = (-2, 4) adalah...",
                options: ["(0, 12)", "(4, 8)", "(-2, 12)", "(0, 8)", "(2, 10)"],
                correct: 0,
                explanation: "Komposisi translasi dijumlahkan: T_total = (3-2, 2+4) = (1, 6). B' = (-1+1, 6+6) = (0, 12)."
            },
            {
                q: "Titik K(4, -1) diputar 90° berlawanan arah jarum jam dengan pusat O(0,0). Koordinat bayangan titik K adalah...",
                options: ["(1, 4)", "(-1, -4)", "(-4, -1)", "(4, 1)", "(-1, 4)"],
                correct: 0,
                explanation: "Rumus rotasi [O, 90°]: (x, y) menjadi (-y, x). Jadi (-(-1), 4) = (1, 4)."
            },
            {
                q: "Garis 2x - 3y + 6 = 0 dicerminkan terhadap sumbu X. Persamaan bayangan garis tersebut adalah...",
                options: ["2x + 3y + 6 = 0", "-2x - 3y + 6 = 0", "2x - 3y - 6 = 0", "3x - 2y + 6 = 0", "2x + 3y - 6 = 0"],
                correct: 0,
                explanation: "Refleksi sumbu X: x' = x dan y' = -y => subtitusi y = -y' menghasilkan 2x' - 3(-y') + 6 = 0 => 2x + 3y + 6 = 0."
            }
        ]
    },
    3: {
        semester: 1,
        title: "Bab 3: Barisan dan Deret",
        badge: "Semester 1 - Aljabar",
        desc: "Mempelajari pola bilangan, barisan dan deret aritmatika, geometri, serta deret geometri tak hingga.",
        tujuan: [
            "Mengidentifikasi pola bilangan aritmatika dan geometri dari data atau situasi kontekstual.",
            "Menentukan rumus suku ke-n ($U_n$) dan jumlah n suku pertama ($S_n$) barisan aritmatika.",
            "Menghitung suku ke-n dan jumlah deret geometri hingga maupun tak hingga konvergen.",
            "Menyelesaikan masalah kontekstual terkait pertumbuhan, peluruhan, bunga majemuk, dan anuitas sederhana."
        ],
        pemahaman: `
            <p><strong>Barisan</strong> adalah urutan bilangan dengan pola atau aturan tertentu, sedangkan <strong>Deret</strong> adalah penjumlahan suku-suku dari suatu barisan.</p>
            <ul>
                <li><strong>Aritmatika:</strong> Memiliki selisih atau beda ($b$) yang tetap antara dua suku berurutan ($U_n - U_{n-1} = b$).</li>
                <li><strong>Geometri:</strong> Memiliki perbandingan atau rasio ($r$) yang tetap antara dua suku berurutan ($U_n / U_{n-1} = r$).</li>
                <li><strong>Deret Geometri Tak Hingga:</strong> Penjumlahan suku geometri tanpa batas. Konvergen (memiliki jumlah tertentu) jika $-1 < r < 1$.</li>
            </ul>
        `,
        ringkasan: `
            <p><strong>Rumus Kunci Barisan & Deret:</strong></p>
            <ul>
                <li><strong>Aritmatika:</strong> $U_n = a + (n-1)b$, $\\quad S_n = \\frac{n}{2}(a + U_n) = \\frac{n}{2}[2a + (n-1)b]$.</li>
                <li><strong>Suku Tengah Aritmatika:</strong> $U_t = \\frac{a + U_n}{2}$.</li>
                <li><strong>Sisipan Aritmatika:</strong> Beda baru $b' = \\frac{b}{k + 1}$.</li>
                <li><strong>Geometri:</strong> $U_n = a \\cdot r^{n-1}$, $\\quad S_n = \\frac{a(r^n - 1)}{r - 1}$ (untuk $r > 1$).</li>
                <li><strong>Deret Tak Hingga Konvergen:</strong> $S_\\infty = \\frac{a}{1 - r}$, syarat $|r| < 1$.</li>
            </ul>
        `,
        glosarium: [
            { term: "Beda (b)", def: "Selisih tetap antara suatu suku dengan suku sebelumnya pada barisan aritmatika." },
            { term: "Rasio (r)", def: "Hasil bagi tetap antara suatu suku dengan suku sebelumnya pada barisan geometri." },
            { term: "Deret Konvergen", def: "Deret geometri tak hingga yang mempunyai nilai jumlahan terhingga karena -1 < r < 1." },
            { term: "Deret Divergen", def: "Deret geometri tak hingga yang nilai jumlahannya menuju tak hingga atau tidak terdefinisi (|r| ≥ 1)." },
            { term: "Suku Pertama (a)", def: "Nilai bilangan yang berada di urutan paling awal suatu barisan (U₁)." }
        ],
        rumus: [
            { title: "Suku ke-n Aritmatika", formula: "$$U_n = a + (n - 1)b$$" },
            { title: "Jumlah n Suku Aritmatika (Sₙ)", formula: "$$S_n = \\frac{n}{2}(2a + (n - 1)b) = \\frac{n}{2}(a + U_n)$$" },
            { title: "Suku ke-n Geometri", formula: "$$U_n = a \\cdot r^{n-1}$$" },
            { title: "Jumlah n Suku Geometri (Sₙ)", formula: "$$S_n = \\frac{a(r^n - 1)}{r - 1}, \\quad r > 1$$" },
            { title: "Deret Geometri Tak Hingga", formula: "$$S_\\infty = \\frac{a}{1 - r}, \\quad -1 < r < 1$$" }
        ],
        contoh: [
            {
                soal: "Barisan aritmatika: 3, 7, 11, 15, ... Tentukan suku ke-10 (U₁₀).",
                pembahasan: "Diketahui a = 3, b = 4. U₁₀ = 3 + (10 - 1)4 = 3 + 36 = 39."
            }
        ],
        quizBank: [
            {
                q: "Suku ke-20 dari barisan aritmatika 5, 8, 11, 14, ... adalah...",
                options: ["58", "62", "60", "65", "57"],
                correct: 1,
                explanation: "U₂₀ = 5 + (20 - 1)3 = 5 + 57 = 62."
            },
            {
                q: "Jumlah 10 suku pertama dari deret aritmatika 2 + 4 + 6 + 8 + ... adalah...",
                options: ["100", "110", "90", "120", "95"],
                correct: 1,
                explanation: "S₁₀ = 10/2 · (2(2) + 9(2)) = 5 · (4 + 18) = 110."
            },
            {
                q: "Suku ke-6 dari barisan geometri 3, 6, 12, 24, ... adalah...",
                options: ["48", "64", "96", "192", "384"],
                correct: 2,
                explanation: "U₆ = 3 · 2⁵ = 3 · 32 = 96."
            },
            {
                q: "Deret geometri dengan a = 8 dan rasio r = 1/2. Jumlah tak hingganya adalah...",
                options: ["12", "16", "20", "8", "24"],
                correct: 1,
                explanation: "S∞ = 8 / (1 - 1/2) = 8 / (1/2) = 16."
            },
            {
                q: "Jika U₃ = 9 dan U₇ = 21 pada aritmatika, maka bedanya adalah...",
                options: ["2", "4", "3", "5", "6"],
                correct: 2,
                explanation: "4b = 21 - 9 = 12 => b = 3."
            },
            {
                q: "Suku ke-4 dari barisan geometri 2, 6, 18, ...",
                options: ["36", "54", "72", "108", "81"],
                correct: 1,
                explanation: "U₄ = 2 · 3³ = 54."
            },
            {
                q: "Jumlah tak hingga dari deret geometri 16 + 8 + 4 + 2 + ... adalah...",
                options: ["32", "24", "48", "64", "Tak terdefinisi"],
                correct: 0,
                explanation: "Deret konvergen dengan a = 16 dan r = 1/2. S_tak_hingga = a / (1 - r) = 16 / (1 - 0.5) = 32."
            },
            {
                q: "Suatu tali dipotong menjadi 5 bagian membentuk barisan geometri. Potongan terpendek 4 cm dan terpanjang 64 cm. Panjang tali mula-mula adalah...",
                options: ["124 cm", "128 cm", "120 cm", "132 cm", "96 cm"],
                correct: 0,
                explanation: "a = 4, U₅ = a · r⁴ = 64 => r⁴ = 16 => r = 2. S₅ = 4 · (2⁵ - 1) / (2 - 1) = 4 · 31 = 124 cm."
            },
            {
                q: "Diketahui rumus suku ke-n deret aritmatika adalah Uₙ = 5n - 2. Jumlah 10 suku pertama (S₁₀) adalah...",
                options: ["255", "275", "245", "260", "280"],
                correct: 0,
                explanation: "U₁ = 5(1) - 2 = 3. U₁₀ = 5(10) - 2 = 48. S₁₀ = (10/2) · (3 + 48) = 5 · 51 = 255."
            },
            {
                q: "Di antara bilangan 2 dan 26 disisipkan 7 bilangan sehingga terbentuk barisan aritmatika baru. Beda (b) barisan baru tersebut adalah...",
                options: ["3", "4", "2.5", "2", "5"],
                correct: 0,
                explanation: "Rumus sisipan: b' = (y - x) / (k + 1) = (26 - 2) / (7 + 1) = 24 / 8 = 3."
            }
        ]
    },
    4: {
        semester: 2,
        title: "Bab 4: Limit Fungsi Aljabar",
        badge: "Semester 2 - Kalkulus",
        desc: "Mempelajari konsep pendekatan nilai fungsi, sifat limit, bentuk tak tentu 0/0, serta limit menuju tak hingga.",
        tujuan: [
            "Memahami konsep limit fungsi secara intuitif melalui tabel pendekatan nilai.",
            "Menerapkan sifat-sifat dasar limit dalam menyelesaikan perhitungan aljabar.",
            "Menyelesaikan bentuk tak tentu $0/0$ dengan metode pemfaktoran dan perkalian akar sekawan.",
            "Menentukan nilai limit menuju tak hingga ($\\infty$) pada fungsi rasional."
        ],
        pemahaman: `
            <p><strong>Limit</strong> menjelaskan nilai yang didekati oleh suatu fungsi ketika peubahnya mendekati suatu bilangan tertentu (baik dari kiri maupun kanan). Ditulis sebagai $\\lim_{x \\to c} f(x) = L$.</p>
            <p>Jika substitusi langsung menghasilkan bilangan real tertentu, maka nilai tersebut adalah limitnya. Namun jika menghasilkan bentuk tak tentu $\\frac{0}{0}$, lakukan pemfaktoran aljabar atau kalikan dengan bentuk akar sekawan sebelum mensubstitusi.</p>
        `,
        ringkasan: `
            <p><strong>Ringkasan Strategi Limit:</strong></p>
            <ul>
                <li><strong>Langkah 1 (Substitusi Langsung):</strong> Masukkan nilai $x = c$. Jika terdefinisi (misal: $\\frac{a}{b}$ dengan $b \\neq 0$), selesai.</li>
                <li><strong>Langkah 2 (Bentuk $\\frac{0}{0}$):</strong> Faktorkan suku pembuat nol $(x - c)$ lalu sederhanakan, atau kalikan dengan akar sekawannya jika ada bentuk akar.</li>
                <li><strong>Langkah 3 (Limit $x \\to \\infty$):</strong> Bagi pembilang dan penyebut dengan variabel pangkat tertinggi penyebut.</li>
                <li><strong>Aturan Cepat $x \\to \\infty$:</strong> Pada $\\frac{ax^m + \\dots}{bx^n + \\dots}$:
                    <ul>
                        <li>Jika $m = n$, hasilnya $\\frac{a}{b}$.</li>
                        <li>Jika $m < n$, hasilnya $0$.</li>
                        <li>Jika $m > n$, hasilnya $\\infty$ atau $-\\infty$.</li>
                    </ul>
                </li>
            </ul>
        `,
        glosarium: [
            { term: "Limit Fungsi", def: "Nilai pendekatan yang dituju oleh suatu fungsi ketika variabel bebasnya mendekati suatu nilai tertentu." },
            { term: "Bentuk Tak Tentu", def: "Bentuk operasi seperti 0/0 atau ∞/∞ yang belum menghasilkan nilai pasti sebelum disederhanakan." },
            { term: "Akar Sekawan", def: "Bentuk aljabar yang dikalikan untuk merasionalkan bentuk akar, misal (√a - b) dengan (√a + b)." },
            { term: "Limit Kiri & Limit Kanan", def: "Nilai pendekatan limit ketika x mendekati c dari nilai yang lebih kecil (kiri) atau lebih besar (kanan)." }
        ],
        rumus: [
            { title: "Sifat Dasar Limit", formula: "$$\\lim_{x \\to c} k = k \\quad \\text{dan} \\quad \\lim_{x \\to c} x = c$$" },
            { title: "Linearitas Limit", formula: "$$\\lim_{x \\to c} [a f(x) \\pm b g(x)] = a \\lim_{x \\to c} f(x) \\pm b \\lim_{x \\to c} g(x)$$" },
            { title: "Bentuk Tak Tentu 0/0", formula: "$$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{(x - a) \\cdot P(x)}{(x - a) \\cdot Q(x)} = \\frac{P(a)}{Q(a)}$$" },
            { title: "Limit Menuju Tak Hingga", formula: "$$\\lim_{x \\to \\infty} \\frac{a x^n + \\dots}{b x^n + \\dots} = \\frac{a}{b}$$" }
        ],
        contoh: [
            {
                soal: "Tentukan nilai dari lim (x → 3) (x² - 4x + 5).",
                pembahasan: "Substitusi langsung x = 3: (3)² - 4(3) + 5 = 9 - 12 + 5 = 2."
            }
        ],
        quizBank: [
            {
                q: "Nilai dari lim (x → 2) (3x² - 5x + 2) adalah...",
                options: ["2", "4", "0", "6", "8"],
                correct: 1,
                explanation: "Substitusi x = 2: 3(4) - 5(2) + 2 = 12 - 10 + 2 = 4."
            },
            {
                q: "Nilai dari lim (x → 3) [(x² - 9) / (x - 3)] adalah...",
                options: ["0", "3", "6", "9", "Tak terhingga"],
                correct: 2,
                explanation: "Faktorkan pembilang (x - 3)(x + 3), coret (x - 3), sisa 3 + 3 = 6."
            },
            {
                q: "Nilai dari lim (x → 4) [(x - 4) / (√x - 2)] adalah...",
                options: ["2", "4", "8", "0", "1"],
                correct: 1,
                explanation: "Kalikan sekawan penyebut atau faktorkan (√x - 2)(√x + 2)."
            },
            {
                q: "Nilai dari lim (x → ∞) [(3x² + 5x) / (2x² - 1)] adalah...",
                options: ["0", "3/2", "∞", "5/2", "3/5"],
                correct: 1,
                explanation: "Koefisien pangkat tertinggi sama: 3/2."
            },
            {
                q: "Nilai dari lim (x → -1) (2x³ + 4x - 5) adalah...",
                options: ["-11", "-9", "-3", "1", "3"],
                correct: 0,
                explanation: "Substitusi -1: 2(-1) + 4(-1) - 5 = -2 - 4 - 5 = -11."
            },
            {
                q: "Nilai lim (x → 1) [(x² - 1) / (x - 1)]",
                options: ["0", "1", "2", "Tak terdefinisi"],
                correct: 2,
                explanation: "Faktorkan (x - 1)(x + 1) / (x - 1) = 1 + 1 = 2."
            },
            {
                q: "Nilai dari lim (x → 0) [(3x² + 2x) / x] adalah...",
                options: ["2", "0", "3", "Tak terdefinisi", "1"],
                correct: 0,
                explanation: "Faktorkan x: x(3x + 2)/x = 3x + 2. Untuk x -> 0, hasilnya 3(0) + 2 = 2."
            },
            {
                q: "Nilai dari lim (x → ∞) [(2x - 1)(3x + 4) / (x² + 5)] adalah...",
                options: ["6", "0", "5", "∞", "2"],
                correct: 0,
                explanation: "Kalikan pembilang: 6x² + 5x - 4. Pangkat tertinggi sama-sama x², rasio koefisien = 6/1 = 6."
            },
            {
                q: "Nilai dari lim (x → 2) [(x² - 5x + 6) / (x - 2)] adalah...",
                options: ["-1", "1", "0", "-5", "3"],
                correct: 0,
                explanation: "Faktorkan pembilang: (x - 2)(x - 3). Coret (x - 2), sisa 2 - 3 = -1."
            },
            {
                q: "Jika lim (x → a) f(x) = 4 dan lim (x → a) g(x) = -3, maka nilai lim (x → a) [2f(x) - g(x)] adalah...",
                options: ["11", "5", "8", "-11", "1"],
                correct: 0,
                explanation: "Sifat linearitas limit: 2(4) - (-3) = 8 + 3 = 11."
            }
        ]
    },
    5: {
        semester: 2,
        title: "Bab 5: Turunan Fungsi Aljabar",
        badge: "Semester 2 - Kalkulus",
        desc: "Mempelajari laju perubahan sesaat, aturan dasar turunan fungsi aljabar, aturan rantai, dan aplikasinya.",
        tujuan: [
            "Memahami konsep turunan sebagai laju perubahan sesaat dan gradien garis singgung kurva.",
            "Menentukan turunan fungsi aljabar menggunakan aturan pangkat, perkalian, pembagian, dan aturan rantai.",
            "Menentukan persamaan garis singgung kurva di titik tertentu.",
            "Menganalisis interval fungsi naik/turun serta menentukan titik dan nilai stasioner (ekstrim) fungsi."
        ],
        pemahaman: `
            <p><strong>Turunan (Diferensial)</strong> menyatakan laju perubahan sesaat dari nilai fungsi terhadap peubahnya. Secara geometris, nilai turunan pertama di suatu titik $x = c$, yaitu $f'(c)$, merupakan <strong>gradien garis singgung</strong> kurva fungsi tersebut di titik $(c, f(c))$.</p>
            <p>Notasi umum turunan: $f'(x) = y' = \\frac{dy}{dx} = \\frac{df}{dx}$.</p>
        `,
        ringkasan: `
            <p><strong>Aturan Turunan & Aplikasinya:</strong></p>
            <ul>
                <li><strong>Konstanta:</strong> $f(x) = k \\implies f'(x) = 0$.</li>
                <li><strong>Pangkat:</strong> $f(x) = a x^n \\implies f'(x) = a \\cdot n \\cdot x^{n-1}$.</li>
                <li><strong>Perkalian $(u \\cdot v)$:</strong> $(uv)' = u'v + uv'$.</li>
                <li><strong>Pembagian $(u / v)$:</strong> $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.</li>
                <li><strong>Aturan Rantai:</strong> $y = [u(x)]^n \\implies y' = n [u(x)]^{n-1} \\cdot u'(x)$.</li>
                <li><strong>Gradien Garis Singgung:</strong> $m = f'(x_1)$, rumus: $y - y_1 = m(x - x_1)$.</li>
                <li><strong>Karakteristik Fungsi:</strong>
                    <ul>
                        <li>Fungsi naik jika $f'(x) > 0$.</li>
                        <li>Fungsi turun jika $f'(x) < 0$.</li>
                        <li>Stasioner jika $f'(x) = 0$.</li>
                    </ul>
                </li>
            </ul>
        `,
        glosarium: [
            { term: "Diferensial (Turunan)", def: "Laju perubahan nilai suatu fungsi terhadap perubahan variabel bebasnya pada selang yang sangat kecil." },
            { term: "Gradien Garis Singgung", def: "Kemiringan garis singgung yang menyentuh kurva pada satu titik koordinat tertentu." },
            { term: "Titik Stasioner", def: "Titik pada kurva tempat turunan pertamanya bernilai nol (garis singgung mendatar)." },
            { term: "Aturan Rantai", def: "Metode turunan untuk mendiferensialkan fungsi komposisi f(g(x))." }
        ],
        rumus: [
            { title: "Aturan Pangkat", formula: "$$f(x) = a x^n \\implies f'(x) = a \\cdot n \\cdot x^{n-1}$$" },
            { title: "Aturan Perkalian Fungsi", formula: "$$(u \\cdot v)' = u' \\cdot v + u \\cdot v'$$" },
            { title: "Aturan Pembagian Fungsi", formula: "$$\\left(\\frac{u}{v}\\right)' = \\frac{u' \\cdot v - u \\cdot v'}{v^2}$$" },
            { title: "Aturan Rantai (Komposisi)", formula: "$$y = [u(x)]^n \\implies y' = n \\cdot [u(x)]^{n-1} \\cdot u'(x)$$" },
            { title: "Persamaan Garis Singgung", formula: "$$y - y_1 = m(x - x_1), \\quad m = f'(x_1)$$" }
        ],
        contoh: [
            {
                soal: "Tentukan turunan pertama dari fungsi f(x) = 4x³ - 5x² + 7.",
                pembahasan: "f'(x) = 4(3)x² - 5(2)x + 0 = 12x² - 10x."
            }
        ],
        quizBank: [
            {
                q: "Turunan pertama dari f(x) = 5x⁴ - 3x² + 8 adalah...",
                options: ["20x³ - 6x", "20x³ - 6x + 8", "5x³ - 3x", "20x⁴ - 6x²", "4x³ - 2x"],
                correct: 0,
                explanation: "Gunakan aturan pangkat pada tiap suku."
            },
            {
                q: "Jika f(x) = (3x - 2)², maka turunan f'(2) adalah...",
                options: ["12", "24", "18", "36", "6"],
                correct: 1,
                explanation: "f'(x) = 2(3x - 2) · 3 = 6(3x - 2). Masukkan x = 2: 6(4) = 24."
            },
            {
                q: "Turunan dari f(x) = (2x + 1) / (x - 3) adalah...",
                options: ["-7 / (x - 3)²", "7 / (x - 3)²", "(4x - 7) / (x - 3)²", "-5 / (x - 3)²", "1 / (x - 3)²"],
                correct: 0,
                explanation: "Gunakan aturan pembagian (u'v - uv') / v²."
            },
            {
                q: "Titik stasioner f(x) = x² - 4x + 3 dicapai pada saat x =",
                options: ["1", "2", "-2", "3", "0"],
                correct: 1,
                explanation: "Syarat stasioner f'(x) = 0 => 2x - 4 = 0 => x = 2."
            },
            {
                q: "Turunan pertama dari f(x) = 6√x adalah...",
                options: ["3 / √x", "6 / √x", "3√x", "12 / √x", "1 / (2√x)"],
                correct: 0,
                explanation: "6 · (1 / (2√x)) = 3 / √x."
            },
            {
                q: "Turunan dari f(x) = (x² + 1)(x - 3)",
                options: ["3x² - 6x + 1", "3x² - 6x - 1", "2x² - 6x + 1", "x³ - 3x² + x", "3x² + 1"],
                correct: 0,
                explanation: "Gunakan aturan perkalian (uv)'."
            },
            {
                q: "Persamaan garis singgung kurva y = x² - 3x + 2 di titik berabsis x = 2 adalah...",
                options: ["y = x - 2", "y = x + 2", "y = 2x - 4", "y = -x + 2", "y = 3x - 6"],
                correct: 0,
                explanation: "Titik singgung: x = 2 => y = 4 - 6 + 2 = 0 => (2, 0). Gradien m = y'(2) = 2(2) - 3 = 1. Persamaan: y - 0 = 1(x - 2) => y = x - 2."
            },
            {
                q: "Fungsi f(x) = x³ - 3x² - 9x + 5 naik pada interval...",
                options: ["x < -1 atau x > 3", "-1 < x < 3", "x < -3 atau x > 1", "-3 < x < 1", "x > 3 saja"],
                correct: 0,
                explanation: "Syarat fungsi naik f'(x) > 0 => 3x² - 6x - 9 > 0 => 3(x + 1)(x - 3) > 0 => x < -1 atau x > 3."
            },
            {
                q: "Jika f(x) = (2x + 1)⁴, maka nilai f'(0) adalah...",
                options: ["8", "4", "16", "2", "32"],
                correct: 0,
                explanation: "Aturan rantai: f'(x) = 4(2x + 1)³ · 2 = 8(2x + 1)³. Untuk x = 0: f'(0) = 8(1)³ = 8."
            },
            {
                q: "Sebuah partikel bergerak dengan lintasan s(t) = 2t³ - 6t² + 4t. Percepatan partikel pada saat t = 2 detik adalah...",
                options: ["12 m/s²", "6 m/s²", "8 m/s²", "0 m/s²", "18 m/s²"],
                correct: 0,
                explanation: "Kecepatan v(t) = s'(t) = 6t² - 12t + 4. Percepatan a(t) = v'(t) = 12t - 12. Pada t = 2: a(2) = 12(2) - 12 = 12 m/s²."
            },
            {
                q: "Nilai minimum fungsi f(x) = x² - 6x + 10 pada interval [0, 5] adalah...",
                options: ["1", "10", "5", "0", "4"],
                correct: 0,
                explanation: "f'(x) = 2x - 6 = 0 => x = 3 (dalam interval). Nilai: f(0)=10, f(3)=9-18+10=1, f(5)=25-30+10=5. Minimumnya adalah 1."
            }
        ]
    },
    6: {
        semester: 2,
        title: "Bab 6: Statistika Lanjut",
        badge: "Semester 2 - Statistika",
        desc: "Mempelajari pengolahan data kelompok pada tabel distribusi frekuensi, ukuran pemusatan, serta ukuran penyebaran data.",
        tujuan: [
            "Menyajikan dan membaca data kelompok dalam bentuk tabel distribusi frekuensi dan histogram.",
            "Menghitung ukuran pemusatan data kelompok (mean, median, dan modus).",
            "Menentukan kuartil data kelompok ($Q_1, Q_2, Q_3$) dan jangkauan antarkuartil.",
            "Menghitung ukuran penyebaran data: simpangan rata-rata, varians (ragam), dan simpangan baku (standar deviasi)."
        ],
        pemahaman: `
            <p><strong>Statistika Lanjut</strong> berfokus pada pengolahan dan interpretasi data kelompok yang disajikan dalam tabel distribusi frekuensi bertaraf kelas interval.</p>
            <p>Ukuran dalam statistika dibagi menjadi dua kelompok utama:</p>
            <ul>
                <li><strong>Ukuran Pemusatan:</strong> Nilai representatif yang menunjukkan letak pusat kumpulan data (Rata-rata / Mean, Nilai Tengah / Median, dan Nilai Tersering / Modus).</li>
                <li><strong>Ukuran Penyebaran:</strong> Nilai yang mengukur seberapa heterogen atau tersebarnya data dari nilai rata-ratanya (Jangkauan, Kuartil, Ragam, dan Simpangan Baku).</li>
            </ul>
        `,
        ringkasan: `
            <p><strong>Rumus Data Berkelompok:</strong></p>
            <ul>
                <li><strong>Mean ($\\bar{x}$):</strong> $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$, dengan $x_i$ adalah nilai tengah kelas interval $\\frac{\\text{batas bawah} + \\text{batas atas}}{2}$.</li>
                <li><strong>Median ($Me$):</strong> $Me = T_b + \\left(\\frac{\\frac{1}{2}n - F_k}{f_{me}}\\right) \\cdot p$.
                    <ul>
                        <li>$T_b$: tepi bawah kelas median (batas bawah - 0.5)</li>
                        <li>$F_k$: frekuensi kumulatif sebelum kelas median</li>
                        <li>$f_{me}$: frekuensi kelas median, $p$: panjang kelas</li>
                    </ul>
                </li>
                <li><strong>Modus ($Mo$):</strong> $Mo = T_b + \\left(\\frac{d_1}{d_1 + d_2}\\right) \\cdot p$.
                    <ul>
                        <li>$d_1$: selisih frekuensi kelas modus dengan kelas sebelumnya</li>
                        <li>$d_2$: selisih frekuensi kelas modus dengan kelas sesudahnya</li>
                    </ul>
                </li>
                <li><strong>Simpangan Baku ($S$):</strong> $S = \\sqrt{s^2} = \\sqrt{\\frac{\\sum f_i (x_i - \\bar{x})^2}{\\sum f_i}}$.</li>
            </ul>
        `,
        glosarium: [
            { term: "Frekuensi (f)", def: "Banyaknya datum yang masuk ke dalam suatu interval kelas tertentu." },
            { term: "Tepi Bawah (Tb)", def: "Batas bawah suatu kelas interval dikurangi ketelitian pengukuran (biasanya 0,5)." },
            { term: "Titik Tengah (xi)", def: "Nilai rata-rata dari batas bawah dan batas atas suatu kelas interval." },
            { term: "Simpangan Baku (S)", def: "Ukuran sebaran data yang menunjukkan simpangan rata-rata tiap data terhadap nilai mean-nya." },
            { term: "Varians (s²)", def: "Kuadrat dari simpangan baku, mengukur penyebaran kuadrat data dari rata-rata." }
        ],
        rumus: [
            { title: "Rata-rata (Mean) Data Kelompok", formula: "$$\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$$" },
            { title: "Median Data Kelompok", formula: "$$Me = T_b + \\left( \\frac{\\frac{1}{2}n - F_k}{f_{me}} \\right) \\cdot p$$" },
            { title: "Modus Data Kelompok", formula: "$$Mo = T_b + \\left( \\frac{d_1}{d_1 + d_2} \\right) \\cdot p$$" },
            { title: "Simpangan Baku (Standar Deviasi)", formula: "$$S = \\sqrt{\\frac{\\sum f_i (x_i - \\bar{x})^2}{\\sum f_i}}$$" }
        ],
        contoh: [
            {
                soal: "Apa arti dari simpangan baku dalam suatu kelompok data?",
                pembahasan: "Simpangan baku adalah ukuran sebaran data yang menunjukkan seberapa jauh nilai-nilai data menyimpang dari rata-ratanya."
            }
        ],
        quizBank: [
            {
                q: "Ukuran pemusatan yang membagi data terurut menjadi dua bagian sama banyak adalah...",
                options: ["Modus", "Rata-rata", "Median", "Kuartil", "Jangkauan"],
                correct: 2,
                explanation: "Median adalah nilai tengah data terurut."
            },
            {
                q: "Nilai yang paling sering muncul dalam kelompok data disebut...",
                options: ["Mean", "Median", "Modus", "Varians", "Simpangan kuartil"],
                correct: 2,
                explanation: "Definisi dari modus."
            },
            {
                q: "Jika Σ fᵢ · xᵢ = 1200 dan Σ fᵢ = 40, rata-ratanya adalah...",
                options: ["25", "30", "35", "40", "20"],
                correct: 1,
                explanation: "1200 / 40 = 30."
            },
            {
                q: "Simpangan baku adalah akar kuadrat dari...",
                options: ["Rata-rata", "Jangkauan", "Ragam (Varians)", "Median", "Modus"],
                correct: 2,
                explanation: "Simpangan baku (S) = akar dari varians (s²)."
            },
            {
                q: "Jika varians data adalah 16, simpangan bakunya adalah...",
                options: ["2", "4", "8", "256", "16"],
                correct: 1,
                explanation: "√16 = 4."
            },
            {
                q: "Median dari data kelompok terletak pada kelas di mana frekuensi kumulatif mencapai...",
                options: ["1/4 n", "1/2 n", "3/4 n", "n", "2n"],
                correct: 1,
                explanation: "Letak median adalah setengah dari total data (1/2 n)."
            },
            {
                q: "Diketahui jangkauan antarkuartil (IQR) data adalah 14. Nilai simpangan kuartil (Qd) adalah...",
                options: ["7", "14", "28", "3.5", "10"],
                correct: 0,
                explanation: "Simpangan kuartil Qd = 1/2 · IQR = 1/2 · 14 = 7."
            },
            {
                q: "Data tinggi badan (cm): 150, 155, 160, 165, 170. Kuartil pertama (Q₁) dari data tersebut adalah...",
                options: ["152.5 cm", "155 cm", "150 cm", "157.5 cm", "160 cm"],
                correct: 0,
                explanation: "Untuk 5 data terurut, posisi Q₁ di antara data ke-1 dan ke-2: (150 + 155) / 2 = 152.5 cm."
            },
            {
                q: "Jika kelas modus data kelompok adalah 41 - 50, maka tepi bawah (Tb) kelas tersebut dengan ketelitian 1 satuan adalah...",
                options: ["40.5", "41.5", "40", "45.5", "50.5"],
                correct: 0,
                explanation: "Tepi bawah Tb = batas bawah - 0.5 = 41 - 0.5 = 40.5."
            },
            {
                q: "Panjang interval kelas (p) dari kelas interval 21 - 30 adalah...",
                options: ["10", "9", "11", "9.5", "10.5"],
                correct: 0,
                explanation: "Panjang kelas = tepi atas - tepi bawah = 30.5 - 20.5 = 10 (atau dihitung: 21, 22, ..., 30 ada 10 bilangan)."
            },
            {
                q: "Jika setiap datum pada suatu kelompok data dikalikan 2 lalu ditambah 5, maka simpangan bakunya...",
                options: ["Menjadi 2 kali simpangan baku semula", "Menjadi 2 kali semula ditambah 5", "Tetap sama", "Menjadi 4 kali semula", "Menjadi bertambah 5 saja"],
                correct: 0,
                explanation: "Operasi penambahan tidak mengubah ukuran penyebaran, sedangkan operasi perkalian mengalikan ukuran penyebaran dengan pengalinya (|2| · S)."
            }
        ]
    }
};

let currentChapterId = 1;
let activeQuizQuestions = [];
let lastQuizResults = null;
let examTimerInterval = null;
let activeExamQuestions = [];
let activeExamRemainingSeconds = 600;
let isExamActive = false;

// Migrasi data lama ke struktur baru (best/last/attempts)
function migrateLegacyStorage() {
    try {
        for (let i = 1; i <= 6; i++) {
            const oldScore = localStorage.getItem(`mathXI_score_bab_${i}`);
            if (oldScore !== null) {
                const parsed = parseInt(oldScore, 10);
                if (!isNaN(parsed)) {
                    if (localStorage.getItem(`mathXI_best_bab_${i}`) === null) {
                        localStorage.setItem(`mathXI_best_bab_${i}`, parsed);
                    }
                    if (localStorage.getItem(`mathXI_last_bab_${i}`) === null) {
                        localStorage.setItem(`mathXI_last_bab_${i}`, parsed);
                    }
                    if (localStorage.getItem(`mathXI_attempts_bab_${i}`) === null) {
                        localStorage.setItem(`mathXI_attempts_bab_${i}`, '1');
                    }
                }
            }
        }
    } catch (e) {
        console.warn('Storage migration skipped:', e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    migrateLegacyStorage();

    const savedDark = localStorage.getItem("mathXI_darkMode");
    if (savedDark === "true" || (savedDark === null && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.body.classList.add("dark-mode");
        const darkBtn = document.getElementById("darkModeBtn");
        if (darkBtn) darkBtn.textContent = "☀️";
    }

    renderHomeChapterList();
    updateOverallProgress();
    renderQuizHub();
    renderExamHistory();
    initTabKeyboardNav();
    initBackToTop();
    initExamUnloadWarning();
    initServiceWorker();
});

function initServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').then((reg) => {
                // Service worker terdaftar sukses
            }).catch((err) => {
                console.warn('PWA Service Worker registration skipped:', err);
            });
        });
    }
}

function initExamUnloadWarning() {
    window.addEventListener('beforeunload', (e) => {
        if (isExamActive) {
            e.preventDefault();
            e.returnValue = 'Simulasi ujian sedang berjalan. Progresmu akan hilang jika keluar.';
            return e.returnValue;
        }
    });
}

function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 380) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    }, { passive: true });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("mathXI_darkMode", isDark);
    const darkBtn = document.getElementById("darkModeBtn");
    if (darkBtn) darkBtn.textContent = isDark ? "☀️" : "🌙";
    const slider = document.getElementById('graphXSlider');
    if (slider) drawCalculusGraph(slider.value);
}

function showPage(pageId) {
    if (isExamActive && pageId !== 'quiz') {
        const confirmLeave = confirm('Simulasi ujian sedang berlangsung. Yakin ingin keluar? Ujian akan dibatalkan.');
        if (!confirmLeave) return;
        stopExamTimer(true);
    }
    document.querySelectorAll('.page-view').forEach(p => p.classList.add('hidden'));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (pageId === 'home') renderHomeChapterList();
    if (pageId === 'quiz') {
        document.getElementById('quizHubMain').classList.remove('hidden');
        document.getElementById('examSimulationContainer').classList.add('hidden');
        renderQuizHub();
    }
    if (pageId === 'about') {
        renderExamHistory();
    }
}

function renderHomeChapterList() {
    const container = document.getElementById('homeChapterListContainer');
    let html = '';
    for (let i = 1; i <= 6; i++) {
        const data = curriculumData[i];
        const isRead = localStorage.getItem(`mathXI_read_bab_${i}`) === "true";
        const badgeStatus = isRead ? "✅ Selesai" : "⏳ Belum Dibaca";
        const semText = i <= 3 ? "Semester 1" : "Semester 2";
        html += `
            <div onclick="openChapter(${i <= 3 ? 1 : 2}, ${i})" class="chapter-item">
                <div><span class="chap-num">Bab ${i} • ${semText}</span><h5>${data.title.replace(/^Bab \d+: /, '')}</h5></div>
                <div style="display:flex; align-items:center; gap:0.75rem;">
                    <span style="font-size:0.75rem; font-weight:700; color:${isRead ? '#059669' : '#64748b'}">${badgeStatus}</span>
                    <span class="chap-link">Pelajari &rarr;</span>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
    updateOverallProgress();
}

function updateOverallProgress() {
    let completedCount = 0;
    for (let i = 1; i <= 6; i++) {
        if (localStorage.getItem(`mathXI_read_bab_${i}`) === "true") completedCount++;
    }
    const percent = Math.round((completedCount / 6) * 100);
    const bar = document.getElementById('overallProgressBar');
    const text = document.getElementById('overallProgressText');
    if (bar && text) {
        bar.style.width = `${percent}%`;
        text.textContent = `${percent}% Selesai`;
    }

    const statCompleted = document.getElementById('statCompletedChapters');
    if (statCompleted) statCompleted.textContent = `${completedCount} / 6 Bab`;

    let totalScore = 0;
    let scoredBabCount = 0;
    for (let i = 1; i <= 6; i++) {
        const sc = localStorage.getItem(`mathXI_best_bab_${i}`) ?? localStorage.getItem(`mathXI_score_bab_${i}`);
        if (sc !== null) {
            totalScore += parseInt(sc, 10);
            scoredBabCount++;
        }
    }
    const statAvg = document.getElementById('statAverageScore');
    if (statAvg) {
        statAvg.textContent = scoredBabCount > 0 ? `${Math.round(totalScore / scoredBabCount)} / 100` : `Belum Ada`;
    }

    const statBookmarkTitle = document.getElementById('statBookmarkTitle');
    const statBookmarkBtn = document.getElementById('statBookmarkBtn');
    const activeBookmark = localStorage.getItem('mathXI_bookmark');
    if (statBookmarkTitle && statBookmarkBtn) {
        if (activeBookmark && curriculumData[activeBookmark]) {
            statBookmarkTitle.textContent = curriculumData[activeBookmark].title.replace(/^Bab \d+: /, '');
            statBookmarkBtn.classList.remove('hidden');
        } else {
            statBookmarkTitle.textContent = 'Belum Ada';
            statBookmarkBtn.classList.add('hidden');
        }
    }
}

function jumpToBookmark() {
    const bookmark = localStorage.getItem('mathXI_bookmark');
    if (bookmark && curriculumData[bookmark]) {
        const b = parseInt(bookmark);
        openChapter(b <= 3 ? 1 : 2, b);
    }
}

function showToast(message, icon = "ℹ️") {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

function copyFormula(formulaText, btn) {
    navigator.clipboard.writeText(formulaText).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = "✅ Tersalin!";
        showToast("Rumus berhasil disalin ke clipboard!", "📋");
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 2000);
    }).catch(() => {
        showToast("Gagal menyalin rumus", "⚠️");
    });
}

function triggerConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#06b6d4'];
    for (let i = 0; i < 75; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height * 0.5,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 3 + 2.5,
            speedX: (Math.random() - 0.5) * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 8
        });
    }

    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
        frame++;
        if (frame < 160) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    animate();
}

function toggleReadStatus() {
    const key = `mathXI_read_bab_${currentChapterId}`;
    const currentStatus = localStorage.getItem(key) === "true";
    localStorage.setItem(key, !currentStatus);
    updateReadButtonUI();
    updateOverallProgress();
}

function updateReadButtonUI() {
    const btn = document.getElementById('markReadBtn');
    const isRead = localStorage.getItem(`mathXI_read_bab_${currentChapterId}`) === "true";
    if (btn) btn.textContent = isRead ? "✅ Selesai Dibaca" : "⏳ Tandai Selesai Dibaca";
}

function openChapter(semesterNum, chapterId) {
    currentChapterId = parseInt(chapterId);
    const data = curriculumData[currentChapterId];
    if (!data) return;

    document.getElementById('breadcrumb-semester').textContent = `Semester ${semesterNum}`;
    document.getElementById('breadcrumb-chapter').textContent = data.title;
    document.getElementById('chapter-badge').textContent = data.badge;
    document.getElementById('chapter-title').textContent = data.title;
    document.getElementById('chapter-desc').textContent = data.desc;

    let pemahamanHTML = '';
    if (data.tujuan && data.tujuan.length > 0) {
        pemahamanHTML += `
            <div class="tujuan-box">
                <h4>🎯 Tujuan Pembelajaran</h4>
                <ul>
                    ${data.tujuan.map(t => `<li>${t}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    pemahamanHTML += data.pemahaman;
    document.getElementById('content-pemahaman').innerHTML = pemahamanHTML;

    let ringkasanHTML = '';
    if (data.ringkasan) {
        ringkasanHTML += `
            <div class="summary-section">
                <h4>📌 Rangkuman Konsep Kunci</h4>
                <div class="summary-card">${data.ringkasan}</div>
            </div>
        `;
    }
    if (data.glosarium && data.glosarium.length > 0) {
        ringkasanHTML += `
            <div class="glosarium-section" style="margin-top:1.5rem;">
                <h4>📖 Glosarium Istilah Penting</h4>
                <div class="glosarium-grid">
                    ${data.glosarium.map(g => `
                        <div class="glosarium-item">
                            <span class="glosarium-term">${g.term}</span>
                            <p class="glosarium-def">${g.def}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    const ringkasanEl = document.getElementById('content-ringkasan');
    if (ringkasanEl) ringkasanEl.innerHTML = ringkasanHTML;

    let rumusHTML = '';
    data.rumus.forEach(item => {
        const safeFormula = item.formula.replace(/"/g, '&quot;').replace(/'/g, "\\'");
        rumusHTML += `
            <div class="rumus-card">
                <div class="rumus-header">
                    <h4>${item.title}</h4>
                    <button class="btn-copy-rumus" onclick="copyFormula('${safeFormula}', this)">📋 Salin</button>
                </div>
                <div class="rumus-box">${item.formula}</div>
            </div>
        `;
    });
    document.getElementById('content-rumus').innerHTML = rumusHTML;

    let contohHTML = '';
    data.contoh.forEach((item, index) => {
        contohHTML += `
            <div class="contoh-item">
                <h4>Contoh Soal ${index + 1}</h4>
                <p>${item.soal}</p>
                <div class="pembahasan-box">
                    <strong>Penyelesaian & Pembahasan:</strong>
                    ${item.pembahasan}
                </div>
            </div>
        `;
    });
    document.getElementById('content-contoh').innerHTML = contohHTML;

    renderInteractiveWidgets(currentChapterId);

    activeQuizQuestions = prepareShuffledQuestions(data.quizBank, 5);
    lastQuizResults = null;
    renderActiveQuiz(currentChapterId);

    updateReadButtonUI();
    updateBookmarkButtonUI();

    document.getElementById('prevChapterBtn').style.display = currentChapterId > 1 ? 'inline-block' : 'none';
    document.getElementById('nextChapterBtn').style.display = currentChapterId < 6 ? 'inline-block' : 'none';

    renderMathInView(document.getElementById('page-chapter'));

    showPage('chapter');
    switchTab('pemahaman');
}

function renderInteractiveWidgets(chapterId) {
    const calcBox = document.getElementById('interactive-calc-container');
    const graphBox = document.getElementById('interactive-graph-container');

    if (!calcBox || !graphBox) return;

    calcBox.classList.add('hidden');
    calcBox.innerHTML = '';
    graphBox.classList.add('hidden');
    graphBox.innerHTML = '';

    if (chapterId === 1) {
        calcBox.classList.remove('hidden');
        calcBox.innerHTML = `
            <div class="interactive-tool-box">
                <h4>🧮 Kalkulator Determinan & Invers Matriks 2×2</h4>
                <p>Masukkan elemen matriks A = [[a, b], [c, d]] atau pilih preset cepat di bawah ini.</p>
                <div class="matrix-btn-group">
                    <button type="button" class="btn-preset" onclick="setMatrixPreset(3, 1, 5, 2)">Contoh Det = 1</button>
                    <button type="button" class="btn-preset" onclick="setMatrixPreset(1, 2, 3, 4)">Contoh Det = -2</button>
                    <button type="button" class="btn-preset" onclick="setMatrixPreset(2, 4, 1, 2)">Matriks Singular (Det = 0)</button>
                </div>
                <div class="matrix-input-grid">
                    <input type="number" id="matA" value="3" oninput="calculateMatrix2x2()" aria-label="Elemen a">
                    <input type="number" id="matB" value="1" oninput="calculateMatrix2x2()" aria-label="Elemen b">
                    <input type="number" id="matC" value="5" oninput="calculateMatrix2x2()" aria-label="Elemen c">
                    <input type="number" id="matD" value="2" oninput="calculateMatrix2x2()" aria-label="Elemen d">
                </div>
                <div id="matrixCalcResult" class="calc-result-panel"></div>
            </div>
        `;
        calculateMatrix2x2();
    }

    if (chapterId === 2) {
        calcBox.classList.remove('hidden');
        calcBox.innerHTML = `
            <div class="interactive-tool-box">
                <h4>📐 Simulasi Transformasi Titik (Translasi, Refleksi, Rotasi, Dilatasi)</h4>
                <p>Masukkan koordinat titik awal $P(x, y)$ dan pilih jenis transformasi untuk melihat bayangan $P'(x', y')$.</p>
                <div class="matrix-btn-group">
                    <button type="button" class="btn-preset" onclick="setGeoPreset(3, 4, 'trans', 2, -3)">Translasi (2, -3)</button>
                    <button type="button" class="btn-preset" onclick="setGeoPreset(4, 2, 'refX')">Refleksi Sumbu X</button>
                    <button type="button" class="btn-preset" onclick="setGeoPreset(2, 5, 'rot90')">Rotasi 90° (0,0)</button>
                    <button type="button" class="btn-preset" onclick="setGeoPreset(3, -2, 'dil', 0, 0, 2)">Dilatasi [O, 2]</button>
                </div>
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center; margin-bottom:1rem;">
                    <label style="font-weight:700; font-size:0.85rem;">Titik P: </label>
                    <input type="number" id="geoX" value="3" style="width:70px; padding:0.4rem; border-radius:0.4rem; border:1px solid #cbd5e1; text-align:center;" oninput="calculateGeometryTransform()" aria-label="Koordinat x awal">
                    <input type="number" id="geoY" value="4" style="width:70px; padding:0.4rem; border-radius:0.4rem; border:1px solid #cbd5e1; text-align:center;" oninput="calculateGeometryTransform()" aria-label="Koordinat y awal">
                    <select id="geoOp" style="padding:0.4rem 0.6rem; border-radius:0.4rem; border:1px solid #cbd5e1; font-weight:600;" onchange="calculateGeometryTransform()">
                        <option value="trans">Translasi T(a, b)</option>
                        <option value="refX">Refleksi Sumbu X</option>
                        <option value="refY">Refleksi Sumbu Y</option>
                        <option value="refYeqX">Refleksi Garis y = x</option>
                        <option value="refYeqMinX">Refleksi Garis y = -x</option>
                        <option value="rot90">Rotasi +90° terhadap O(0,0)</option>
                        <option value="rot180">Rotasi 180° terhadap O(0,0)</option>
                        <option value="dil">Dilatasi Pusat O faktor k</option>
                    </select>
                </div>
                <div id="geoParamWrapper" style="display:flex; gap:0.6rem; align-items:center; margin-bottom:1rem;">
                    <span style="font-size:0.85rem; font-weight:600;">Parameter:</span>
                    <input type="number" id="geoParamA" value="2" placeholder="a / k" style="width:80px; padding:0.4rem; border-radius:0.4rem; border:1px solid #cbd5e1; text-align:center;" oninput="calculateGeometryTransform()" aria-label="Parameter a atau faktor k">
                    <input type="number" id="geoParamB" value="-3" placeholder="b" style="width:80px; padding:0.4rem; border-radius:0.4rem; border:1px solid #cbd5e1; text-align:center;" oninput="calculateGeometryTransform()" aria-label="Parameter b translasi">
                </div>
                <div id="geoTransformResult" class="calc-result-panel"></div>
            </div>
        `;
        calculateGeometryTransform();
    }

    if (chapterId === 6) {
        calcBox.classList.remove('hidden');
        calcBox.innerHTML = `
            <div class="interactive-tool-box">
                <h4>📊 Kalkulator Statistika Tunggal (Mean, Median, Modus, Jangkauan & Simpangan)</h4>
                <p>Masukkan sekumpulan data bilangan yang dipisahkan tanda koma atau spasi.</p>
                <div class="matrix-btn-group">
                    <button type="button" class="btn-preset" onclick="setStatPreset('6, 7, 8, 8, 9, 10, 7, 8')">Nilai Ujian (8 data)</button>
                    <button type="button" class="btn-preset" onclick="setStatPreset('4, 5, 6, 7, 8, 9, 10')">Data Terurut (Ganjil)</button>
                    <button type="button" class="btn-preset" onclick="setStatPreset('12, 15, 12, 18, 20, 25, 20, 12')">Data Multimodus</button>
                </div>
                <input type="text" id="statDataInput" value="6, 7, 8, 8, 9, 10, 7, 8" style="width:100%; padding:0.6rem; border-radius:0.5rem; border:1px solid #cbd5e1; font-weight:600; font-size:0.95rem; margin-bottom:1rem;" oninput="calculateStatistics()" aria-label="Deretan data angka">
                <div id="statCalcResult" class="calc-result-panel"></div>
            </div>
        `;
        calculateStatistics();
    }
    if (chapterId === 4 || chapterId === 5) {
        graphBox.classList.remove('hidden');
        graphBox.innerHTML = `
            <div class="interactive-tool-box">
                <h4>📈 Visualisasi Fungsi & Garis Singgung f(x) = x² - 4x + 3</h4>
                <p>Geser slider nilai x untuk melihat posisi titik pada kurva serta gradien turunan f'(x) = 2x - 4.</p>
                <div class="graph-wrapper">
                    <canvas id="mathGraphCanvas" width="480" height="280"></canvas>
                    <div class="graph-controls">
                        <label for="graphXSlider">Nilai x: <strong id="graphXVal">2.0</strong></label>
                        <input type="range" id="graphXSlider" min="-1" max="5" step="0.1" value="2" oninput="drawCalculusGraph(this.value)">
                        <div class="graph-stats">
                            <span id="graphYStat">f(x) = -1.00</span>
                            <span id="graphSlopeStat">Gradien f'(x) = 0.00</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        drawCalculusGraph(2);
    }
}

function setGeoPreset(x, y, op, a = 0, b = 0, k = 1) {
    const elX = document.getElementById('geoX');
    const elY = document.getElementById('geoY');
    const elOp = document.getElementById('geoOp');
    const elA = document.getElementById('geoParamA');
    const elB = document.getElementById('geoParamB');
    if (elX) elX.value = x;
    if (elY) elY.value = y;
    if (elOp) elOp.value = op;
    if (elA) elA.value = (op === 'dil') ? k : a;
    if (elB) elB.value = b;
    calculateGeometryTransform();
}

function calculateGeometryTransform() {
    const x = parseFloat(document.getElementById('geoX')?.value) || 0;
    const y = parseFloat(document.getElementById('geoY')?.value) || 0;
    const op = document.getElementById('geoOp')?.value || 'trans';
    const a = parseFloat(document.getElementById('geoParamA')?.value) || 0;
    const b = parseFloat(document.getElementById('geoParamB')?.value) || 0;
    const resultEl = document.getElementById('geoTransformResult');
    const paramWrap = document.getElementById('geoParamWrapper');
    if (!resultEl) return;

    if (paramWrap) {
        if (op === 'trans') {
            paramWrap.style.display = 'flex';
            document.getElementById('geoParamA').style.display = 'inline-block';
            document.getElementById('geoParamB').style.display = 'inline-block';
        } else if (op === 'dil') {
            paramWrap.style.display = 'flex';
            document.getElementById('geoParamA').style.display = 'inline-block';
            document.getElementById('geoParamB').style.display = 'none';
        } else {
            paramWrap.style.display = 'none';
        }
    }

    let xPrime = 0, yPrime = 0, desc = '', formula = '';
    switch (op) {
        case 'trans':
            xPrime = x + a; yPrime = y + b;
            desc = `Translasi oleh T(${a}, ${b})`;
            formula = `P'(${x} + ${a}, ${y} + ${b})`;
            break;
        case 'refX':
            xPrime = x; yPrime = -y;
            desc = 'Refleksi terhadap Sumbu X';
            formula = `P'(${x}, -(${y}))`;
            break;
        case 'refY':
            xPrime = -x; yPrime = y;
            desc = 'Refleksi terhadap Sumbu Y';
            formula = `P'(-(${x}), ${y})`;
            break;
        case 'refYeqX':
            xPrime = y; yPrime = x;
            desc = 'Refleksi terhadap Garis y = x';
            formula = `P'(${y}, ${x})`;
            break;
        case 'refYeqMinX':
            xPrime = -y; yPrime = -x;
            desc = 'Refleksi terhadap Garis y = -x';
            formula = `P'(-(${y}), -(${x}))`;
            break;
        case 'rot90':
            xPrime = -y; yPrime = x;
            desc = 'Rotasi 90° berlawanan jarum jam [O, 90°]';
            formula = `P'(-(${y}), ${x})`;
            break;
        case 'rot180':
            xPrime = -x; yPrime = -y;
            desc = 'Rotasi 180° terhadap titik pusat O(0,0)';
            formula = `P'(-(${x}), -(${y}))`;
            break;
        case 'dil':
            const k = a;
            xPrime = k * x; yPrime = k * y;
            desc = `Dilatasi pusat O(0,0) faktor skala k = ${k}`;
            formula = `P'(${k} × ${x}, ${k} × ${y})`;
            break;
    }

    resultEl.innerHTML = `
        <div><strong>Titik Awal:</strong> $P(${x}, ${y})$</div>
        <div><strong>Operasi:</strong> ${desc}</div>
        <div><strong>Perhitungan:</strong> $${formula} = \\mathbf{P'(${xPrime}, ${yPrime})}$</div>
    `;
    renderMathInView(resultEl);
}

function setStatPreset(raw) {
    const input = document.getElementById('statDataInput');
    if (input) {
        input.value = raw;
        calculateStatistics();
    }
}

function calculateStatistics() {
    const raw = document.getElementById('statDataInput')?.value || '';
    const resultEl = document.getElementById('statCalcResult');
    if (!resultEl) return;

    const nums = raw.split(/[\s,]+/).map(v => parseFloat(v)).filter(v => !isNaN(v)).sort((a, b) => a - b);
    if (nums.length === 0) {
        resultEl.innerHTML = '<p class="empty-note">Masukkan minimal 1 data bilangan yang valid.</p>';
        return;
    }

    const n = nums.length;
    const sum = nums.reduce((acc, v) => acc + v, 0);
    const mean = sum / n;

    let median = 0;
    if (n % 2 === 1) {
        median = nums[Math.floor(n / 2)];
    } else {
        const mid = n / 2;
        median = (nums[mid - 1] + nums[mid]) / 2;
    }

    // Modus
    const freq = {};
    let maxFreq = 0;
    nums.forEach(v => {
        freq[v] = (freq[v] || 0) + 1;
        if (freq[v] > maxFreq) maxFreq = freq[v];
    });
    let modes = [];
    if (maxFreq > 1) {
        modes = Object.keys(freq).filter(k => freq[k] === maxFreq).map(Number);
    }

    // Varians & Simpangan Baku
    const variance = nums.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);
    const jangkauan = nums[n - 1] - nums[0];

    const fmt = (v) => Number.isInteger(v) ? v : v.toFixed(2);

    resultEl.innerHTML = `
        <div><strong>Data Terurut ($n = ${n}$):</strong> [${nums.join(', ')}]</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:0.5rem; margin-top:0.75rem;">
            <div><strong>Rata-rata ($\\bar{x}$):</strong> ${fmt(mean)}</div>
            <div><strong>Median ($Me$):</strong> ${fmt(median)}</div>
            <div><strong>Modus ($Mo$):</strong> ${modes.length > 0 ? modes.join(', ') : 'Tidak ada (frekuensi sama)'}</div>
            <div><strong>Jangkauan ($R$):</strong> ${nums[n-1]} − ${nums[0]} = ${jangkauan}</div>
            <div><strong>Ragam / Varians ($s^2$):</strong> ${fmt(variance)}</div>
            <div><strong>Simpangan Baku ($s$):</strong> ${fmt(stdDev)}</div>
        </div>
    `;
    renderMathInView(resultEl);
}

function setMatrixPreset(a, b, c, d) {
    document.getElementById('matA').value = a;
    document.getElementById('matB').value = b;
    document.getElementById('matC').value = c;
    document.getElementById('matD').value = d;
    calculateMatrix2x2();
}

function calculateMatrix2x2() {
    const a = parseFloat(document.getElementById('matA')?.value) || 0;
    const b = parseFloat(document.getElementById('matB')?.value) || 0;
    const c = parseFloat(document.getElementById('matC')?.value) || 0;
    const d = parseFloat(document.getElementById('matD')?.value) || 0;
    const resultEl = document.getElementById('matrixCalcResult');
    if (!resultEl) return;

    const det = (a * d) - (b * c);
    let inversText = '';

    if (det === 0) {
        inversText = `<strong>Invers (A⁻¹):</strong> Tidak memiliki invers (matriks singular karena determinan = 0).`;
    } else {
        const fmt = (val) => Number.isInteger(val) ? val : val.toFixed(2);
        const i11 = fmt(d / det);
        const i12 = fmt(-b / det);
        const i21 = fmt(-c / det);
        const i22 = fmt(a / det);
        inversText = `<strong>Invers (A⁻¹):</strong> [[${i11}, ${i12}], [${i21}, ${i22}]]`;
    }

    resultEl.innerHTML = `
        <div><strong>Matriks A:</strong> [[${a}, ${b}], [${c}, ${d}]]</div>
        <div><strong>Determinan |A|:</strong> (${a} × ${d}) − (${b} × ${c}) = <strong>${det}</strong></div>
        <div>${inversText}</div>
    `;
}

function drawCalculusGraph(xRaw) {
    const canvas = document.getElementById('mathGraphCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const xVal = parseFloat(xRaw);

    const isDark = document.body.classList.contains('dark-mode');
    const bgColor = isDark ? '#1e293b' : '#ffffff';
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    const axisColor = isDark ? '#94a3b8' : '#64748b';
    const curveColor = isDark ? '#818cf8' : '#4f46e5';
    const tangentColor = '#10b981';

    const w = canvas.width;
    const h = canvas.height;
    const xMin = -2, xMax = 6;
    const yMin = -3, yMax = 7;

    const toPxX = (x) => ((x - xMin) / (xMax - xMin)) * w;
    const toPxY = (y) => h - ((y - yMin) / (yMax - yMin)) * h;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
        const px = toPxX(gx);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.stroke();
    }
    for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
        const py = toPxY(gy);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
    }

    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, toPxY(0));
    ctx.lineTo(w, toPxY(0));
    ctx.moveTo(toPxX(0), 0);
    ctx.lineTo(toPxX(0), h);
    ctx.stroke();

    const f = (x) => (x * x) - (4 * x) + 3;
    const df = (x) => (2 * x) - 4;

    ctx.strokeStyle = curveColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = 0; px <= w; px += 2) {
        const x = xMin + (px / w) * (xMax - xMin);
        const y = f(x);
        const py = toPxY(y);
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const yVal = f(xVal);
    const slope = df(xVal);
    const tx1 = xMin;
    const ty1 = yVal + slope * (tx1 - xVal);
    const tx2 = xMax;
    const ty2 = yVal + slope * (tx2 - xVal);

    ctx.strokeStyle = tangentColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(toPxX(tx1), toPxY(ty1));
    ctx.lineTo(toPxX(tx2), toPxY(ty2));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(toPxX(xVal), toPxY(yVal), 6, 0, Math.PI * 2);
    ctx.fill();

    const xLabel = document.getElementById('graphXVal');
    const yStat = document.getElementById('graphYStat');
    const slopeStat = document.getElementById('graphSlopeStat');
    if (xLabel) xLabel.textContent = xVal.toFixed(1);
    if (yStat) yStat.textContent = `f(x) = ${yVal.toFixed(2)}`;
    if (slopeStat) slopeStat.textContent = `Gradien f'(x) = ${slope.toFixed(2)}`;
}

function switchTab(tabName) {
    const tabs = ['pemahaman', 'rumus', 'contoh', 'latihan', 'ringkasan'];
    tabs.forEach(t => {
        const btn = document.getElementById(`btn-tab-${t}`);
        const panel = document.getElementById(`tab-${t}`);
        const isActive = t === tabName;
        if (btn) {
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            btn.setAttribute('tabindex', isActive ? '0' : '-1');
        }
        if (panel) {
            panel.classList.toggle('active', isActive);
        }
    });
}

function renderMathInView(targetEl) {
    if (!targetEl || typeof renderMathInElement !== 'function') return;
    try {
        renderMathInElement(targetEl, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\[', right: '\\]', display: true },
                { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false
        });
    } catch (e) {
        console.warn('KaTeX render skipped:', e);
    }
}
function initTabKeyboardNav() {
    const tablist = document.querySelector('.tab-nav');
    if (!tablist) return;
    const tabs = ['pemahaman', 'rumus', 'contoh', 'latihan', 'ringkasan'];
    tablist.addEventListener('keydown', (e) => {
        const currentActive = tabs.findIndex(t => {
            const btn = document.getElementById(`btn-tab-${t}`);
            return btn && btn.classList.contains('active');
        });
        if (currentActive === -1) return;

        let nextIdx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            nextIdx = (currentActive + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            nextIdx = (currentActive - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
            nextIdx = 0;
        } else if (e.key === 'End') {
            nextIdx = tabs.length - 1;
        }

        if (nextIdx !== null) {
            e.preventDefault();
            const targetName = tabs[nextIdx];
            switchTab(targetName);
            const targetBtn = document.getElementById(`btn-tab-${targetName}`);
            if (targetBtn) targetBtn.focus();
        }
    });
}

function navigateChapter(step) {
    const nextId = currentChapterId + step;
    if (nextId >= 1 && nextId <= 6) {
        openChapter(nextId <= 3 ? 1 : 2, nextId);
    }
}

function selectFromDropdown(sem, chapId) {
    openChapter(sem, chapId);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.toggle('hidden');
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function prepareShuffledQuestions(rawList, limit = 5) {
    const list = shuffleArray(rawList).slice(0, limit);
    return list.map((item, origIdx) => {
        const optionPairs = item.options.map((opt, idx) => ({ text: opt, isCorrect: idx === item.correct }));
        const shuffledPairs = shuffleArray(optionPairs);
        const correctIndex = shuffledPairs.findIndex(p => p.isCorrect);
        return {
            id: origIdx,
            bab: item.bab,
            q: item.q,
            options: shuffledPairs.map(p => p.text),
            correct: correctIndex,
            explanation: item.explanation
        };
    });
}

function renderActiveQuiz(chapterId) {
    const container = document.getElementById('content-latihan');
    if (!container) return;

    let html = `<form id="chapterQuizForm" onsubmit="submitChapterQuiz(event, ${chapterId})">`;
    activeQuizQuestions.forEach((item, idx) => {
        html += `<div class="quiz-item" id="quiz_item_${idx}"><p><strong>${idx + 1}.</strong> ${item.q}</p><div class="quiz-options">`;
        item.options.forEach((opt, oIdx) => {
            html += `
                <label class="quiz-option-label" id="label_q_${idx}_${oIdx}">
                    <input type="radio" name="q_${idx}" value="${oIdx}" required>
                    <span>${opt}</span>
                </label>
            `;
        });
        html += `</div><div id="exp_chap_${idx}" class="pembahasan-box hidden" style="margin-top:0.75rem;"></div></div>`;
    });
    html += `
        <div class="quiz-actions-bar">
            <button type="submit" class="btn-submit-quiz" id="btnSubmitQuiz">Kirim & Cek Nilai</button>
            <button type="button" class="btn-secondary" onclick="restartChapterQuiz(${chapterId})">🔄 Acak Soal Baru</button>
        </div>
    </form>
    <div id="chapterQuizResult"></div>
    `;
    container.innerHTML = html;
    renderMathInView(container);
}

function restartChapterQuiz(chapterId) {
    const data = curriculumData[chapterId];
    if (!data) return;
    activeQuizQuestions = prepareShuffledQuestions(data.quizBank, 5);
    lastQuizResults = null;
    renderActiveQuiz(chapterId);
    showToast("Soal dan opsi diacak ulang!", "🎲");
}

function retryWrongQuestions(chapterId) {
    if (!lastQuizResults || !lastQuizResults.wrongQuestions || lastQuizResults.wrongQuestions.length === 0) {
        showToast("Tidak ada soal yang salah untuk diulang!", "✨");
        return;
    }
    activeQuizQuestions = prepareShuffledQuestions(lastQuizResults.wrongQuestions, lastQuizResults.wrongQuestions.length);
    lastQuizResults = null;
    renderActiveQuiz(chapterId);
    showToast(`Mengulang ${activeQuizQuestions.length} soal yang sebelumnya belum tepat.`, "🎯");
}

function submitChapterQuiz(event, chapterId) {
    event.preventDefault();
    let correctCount = 0;
    const wrongQuestions = [];

    activeQuizQuestions.forEach((item, idx) => {
        const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
        const expBox = document.getElementById(`exp_chap_${idx}`);
        const userChoice = selected ? parseInt(selected.value, 10) : -1;
        const isCorrect = userChoice === item.correct;

        // Tandai opsi visual
        item.options.forEach((_, oIdx) => {
            const lbl = document.getElementById(`label_q_${idx}_${oIdx}`);
            if (lbl) {
                lbl.classList.remove('option-correct', 'option-wrong');
                if (oIdx === item.correct) lbl.classList.add('option-correct');
                else if (oIdx === userChoice) lbl.classList.add('option-wrong');
            }
        });

        if (isCorrect) {
            correctCount++;
        } else {
            wrongQuestions.push(item);
        }

        if (expBox) {
            expBox.classList.remove('hidden');
            expBox.innerHTML = `<strong>${isCorrect ? '✅ Jawaban Benar!' : '❌ Kurang Tepat'}</strong>${item.explanation}`;
        }
    });

    const score = Math.round((correctCount / activeQuizQuestions.length) * 100);

    // Rekam statistik: best, last, attempts
    const bestKey = `mathXI_best_bab_${chapterId}`;
    const lastKey = `mathXI_last_bab_${chapterId}`;
    const attemptsKey = `mathXI_attempts_bab_${chapterId}`;

    const prevBest = parseInt(localStorage.getItem(bestKey) ?? '-1', 10);
    const newBest = Math.max(prevBest, score);
    const prevAttempts = parseInt(localStorage.getItem(attemptsKey) ?? '0', 10);

    localStorage.setItem(bestKey, newBest);
    localStorage.setItem(lastKey, score);
    localStorage.setItem(attemptsKey, prevAttempts + 1);
    localStorage.setItem(`mathXI_score_bab_${chapterId}`, newBest); // Fallback kompatibilitas

    lastQuizResults = { score, correctCount, total: activeQuizQuestions.length, wrongQuestions };

    updateOverallProgress();

    const resultBox = document.getElementById('chapterQuizResult');
    if (resultBox) {
        const hasWrong = wrongQuestions.length > 0;
        resultBox.innerHTML = `
            <div class="exam-result-card">
                <h4>Hasil Latihan Bab ${chapterId}</h4>
                <p style="font-size:1.6rem; font-weight:800; margin:0.5rem 0;">Skor: ${score} / 100</p>
                <p>Menjawab benar <strong>${correctCount}</strong> dari ${activeQuizQuestions.length} soal • Rekor terbaik: <strong>${newBest}/100</strong> (Percobaan ke-${prevAttempts + 1})</p>
                <div class="result-actions" style="margin-top:1.25rem; display:flex; gap:0.6rem; justify-content:center; flex-wrap:wrap;">
                    <button type="button" class="btn-primary" onclick="restartChapterQuiz(${chapterId})">🔄 Ulangi Latihan (Soal Acak)</button>
                    ${hasWrong ? `<button type="button" class="btn-secondary" onclick="retryWrongQuestions(${chapterId})">🎯 Kerjakan ${wrongQuestions.length} Soal yang Salah</button>` : ''}
                    <button type="button" class="btn-secondary" onclick="showPage('quiz')">📋 Kembali ke Pusat Kuis</button>
                </div>
            </div>
        `;
    }

    if (score >= 80) triggerConfetti();
    showToast(`Skor Bab ${chapterId}: ${score}/100 (Terbaik: ${newBest})`, "🏆");
}

function renderQuizHub() {
    const grid = document.getElementById('quizHubGrid');
    if (!grid) return;

    let html = '';
    for (let i = 1; i <= 6; i++) {
        const data = curriculumData[i];
        const best = localStorage.getItem(`mathXI_best_bab_${i}`) ?? localStorage.getItem(`mathXI_score_bab_${i}`);
        const last = localStorage.getItem(`mathXI_last_bab_${i}`);
        const attempts = localStorage.getItem(`mathXI_attempts_bab_${i}`);

        let scoreText = 'Belum dikerjakan';
        if (best !== null) {
            scoreText = `Terbaik: <strong>${best}/100</strong>`;
            if (last !== null && last !== best) {
                scoreText += ` • Terakhir: ${last}`;
            }
            if (attempts) {
                scoreText += ` (${attempts}x)`;
            }
        }

        html += `
            <button onclick="openChapter(${i <= 3 ? 1 : 2}, ${i}); switchTab('latihan');" class="quiz-card" aria-label="Kuis Bab ${i}: ${data.title}">
                <span class="q-badge">Bab ${i}</span>
                <h4>${data.title.replace(/^Bab \d+: /, '')}</h4>
                <p>${scoreText}</p>
            </button>
        `;
    }
    grid.innerHTML = html;
}

function startExamSimulation(resumeDraft = false) {
    const examContainer = document.getElementById('examSimulationContainer');
    document.getElementById('quizHubMain').classList.add('hidden');
    examContainer.classList.remove('hidden');

    const headerSticky = document.querySelector('#examSimulationContainer .exam-header-sticky');
    if (headerSticky) headerSticky.classList.remove('hidden');
    const submitBtn = document.querySelector('#examSimulationContainer .btn-submit-quiz');
    if (submitBtn) submitBtn.classList.remove('hidden');

    const draft = resumeDraft ? getExamDraft() : null;

    if (draft && draft.questions && draft.questions.length === 10) {
        activeExamQuestions = draft.questions;
        activeExamRemainingSeconds = Math.max(10, draft.remainingSeconds || 600);
    } else {
        const pooled = [];
        for (let i = 1; i <= 6; i++) {
            curriculumData[i].quizBank.forEach((item, itemIdx) => {
                pooled.push({ ...item, bab: i, origId: `${i}_${itemIdx}` });
            });
        }
        activeExamQuestions = prepareShuffledQuestions(pooled, 10);
        activeExamRemainingSeconds = 600;
        clearExamDraft();
    }

    isExamActive = true;
    renderExamQuestions(draft?.answers || {});
    startExamTimer();
    updateExamAnsweredCount();
}

function renderExamQuestions(initialAnswers = {}) {
    const wrapper = document.getElementById('examQuestionsWrapper');
    if (!wrapper) return;

    let html = '';
    activeExamQuestions.forEach((item, idx) => {
        html += `<div class="quiz-item" id="exam_item_${idx}"><p><strong>${idx + 1}.</strong> <span class="q-badge-inline">[Bab ${item.bab}]</span> ${item.q}</p><div class="quiz-options">`;
        item.options.forEach((opt, oIdx) => {
            const isChecked = initialAnswers[idx] === oIdx;
            html += `
                <label class="quiz-option-label" id="exam_lbl_${idx}_${oIdx}">
                    <input type="radio" name="exam_q_${idx}" value="${oIdx}" ${isChecked ? 'checked' : ''} onchange="onExamAnswerSelected(${idx}, ${oIdx})">
                    <span>${opt}</span>
                </label>
            `;
        });
        html += `</div></div>`;
    });
    wrapper.innerHTML = html;
    renderMathInView(wrapper);
}

function onExamAnswerSelected(qIdx, optIdx) {
    saveExamDraft();
    updateExamAnsweredCount();
}

function updateExamAnsweredCount() {
    const counter = document.getElementById('examAnsweredCount');
    if (!counter) return;
    let count = 0;
    activeExamQuestions.forEach((_, idx) => {
        if (document.querySelector(`input[name="exam_q_${idx}"]:checked`)) count++;
    });
    counter.textContent = `Terjawab: ${count} / ${activeExamQuestions.length}`;
}

function saveExamDraft() {
    if (!isExamActive) return;
    const answers = {};
    activeExamQuestions.forEach((_, idx) => {
        const selected = document.querySelector(`input[name="exam_q_${idx}"]:checked`);
        if (selected) answers[idx] = parseInt(selected.value, 10);
    });
    const draft = {
        questions: activeExamQuestions,
        answers,
        remainingSeconds: activeExamRemainingSeconds,
        timestamp: Date.now()
    };
    try {
        localStorage.setItem('mathXI_exam_draft', JSON.stringify(draft));
    } catch (e) {
        // Abaikan jika storage penuh
    }
}

function getExamDraft() {
    try {
        const raw = localStorage.getItem('mathXI_exam_draft');
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function clearExamDraft() {
    localStorage.removeItem('mathXI_exam_draft');
}

function startExamTimer() {
    const timerEl = document.getElementById('examTimerDisplay');
    timerEl.classList.remove('critical');

    if (examTimerInterval) clearInterval(examTimerInterval);
    updateExamTimerDisplay();

    examTimerInterval = setInterval(() => {
        activeExamRemainingSeconds--;
        updateExamTimerDisplay();
        if (activeExamRemainingSeconds % 10 === 0) saveExamDraft();

        if (activeExamRemainingSeconds <= 60) {
            timerEl.classList.add('critical');
        }
        if (activeExamRemainingSeconds <= 0) {
            stopExamTimer();
            showToast("Waktu ujian habis! Menilai otomatis...", "⏱️");
            finalizeExamSubmission(true);
        }
    }, 1000);
}

function updateExamTimerDisplay() {
    const timerEl = document.getElementById('examTimerDisplay');
    if (!timerEl) return;
    const mins = Math.max(0, Math.floor(activeExamRemainingSeconds / 60));
    const secs = Math.max(0, activeExamRemainingSeconds % 60);
    timerEl.textContent = `Waktu: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function stopExamTimer(cancelled = false) {
    if (examTimerInterval) {
        clearInterval(examTimerInterval);
        examTimerInterval = null;
    }
    if (cancelled) {
        isExamActive = false;
        clearExamDraft();
    }
}

function submitExamSimulation() {
    let answered = 0;
    activeExamQuestions.forEach((_, idx) => {
        if (document.querySelector(`input[name="exam_q_${idx}"]:checked`)) answered++;
    });

    if (answered < activeExamQuestions.length) {
        const confirmSubmit = confirm(`Masih ada ${activeExamQuestions.length - answered} soal belum dijawab. Yakin ingin mengumpulkan ujian sekarang?`);
        if (!confirmSubmit) return;
    }
    finalizeExamSubmission(false);
}

function finalizeExamSubmission(isTimeUp = false) {
    stopExamTimer();
    isExamActive = false;

    let correctCount = 0;
    const userAnswers = [];

    activeExamQuestions.forEach((item, idx) => {
        const selected = document.querySelector(`input[name="exam_q_${idx}"]:checked`);
        const userChoice = selected ? parseInt(selected.value, 10) : -1;
        const isCorrect = userChoice === item.correct;
        if (isCorrect) correctCount++;
        userAnswers.push({
            question: item.q,
            bab: item.bab,
            options: item.options,
            correct: item.correct,
            userChoice,
            isCorrect,
            explanation: item.explanation
        });
    });

    const score = Math.round((correctCount / activeExamQuestions.length) * 100);
    clearExamDraft();

    // Rekam riwayat ujian (maks 10 riwayat)
    saveExamHistoryRecord({
        score,
        correctCount,
        total: activeExamQuestions.length,
        date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
        timestamp: Date.now()
    });

    // Render hasil + review pembahasan per soal
    const wrapper = document.getElementById('examQuestionsWrapper');
    const headerSticky = document.querySelector('#examSimulationContainer .exam-header-sticky');
    if (headerSticky) headerSticky.classList.add('hidden');

    let reviewHTML = `
        <div class="exam-result-card">
            <h3>Hasil Simulasi Ujian Nasional / Sekolah</h3>
            <p style="font-size:2rem; font-weight:800; margin:0.75rem 0; color:${score >= 70 ? '#059669' : '#dc2626'};">${score} / 100</p>
            <p>${isTimeUp ? '⏱️ Waktu habis. ' : ''}Menjawab benar <strong>${correctCount}</strong> dari ${activeExamQuestions.length} soal.</p>
            <div class="result-actions" style="margin-top:1.25rem; display:flex; gap:0.6rem; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn-primary" onclick="startExamSimulation()">🔄 Ujian Baru (10 Soal Acak)</button>
                <button type="button" class="btn-secondary" onclick="showPage('quiz')">📋 Kembali ke Pusat Kuis</button>
            </div>
        </div>
        <h4 style="margin:2rem 0 1rem; font-size:1.15rem; font-weight:800;">Review Pembahasan Soal</h4>
    `;

    userAnswers.forEach((ans, idx) => {
        reviewHTML += `
            <div class="quiz-item ${ans.isCorrect ? 'review-correct' : 'review-wrong'}">
                <p><strong>${idx + 1}. [Bab ${ans.bab}]</strong> ${ans.question}</p>
                <div class="quiz-options">
        `;
        ans.options.forEach((opt, oIdx) => {
            const isUserChoice = ans.userChoice === oIdx;
            const isCorrectOption = ans.correct === oIdx;
            let statusClass = '';
            if (isCorrectOption) statusClass = 'option-correct';
            else if (isUserChoice) statusClass = 'option-wrong';

            reviewHTML += `
                <div class="quiz-option-label ${statusClass}" style="cursor:default;">
                    <span>${isCorrectOption ? '✅ ' : (isUserChoice ? '❌ ' : '• ')}${opt}</span>
                </div>
            `;
        });
        reviewHTML += `
                </div>
                <div class="pembahasan-box" style="margin-top:0.75rem;">
                    <strong>${ans.isCorrect ? '✅ Benar' : '❌ Salah'}</strong>
                    ${ans.userChoice === -1 ? '<p><em>(Soal tidak dijawab)</em></p>' : ''}
                    <p>${ans.explanation}</p>
                </div>
            </div>
        `;
    });

    wrapper.innerHTML = reviewHTML;
    renderMathInView(wrapper);
    const submitBtn = document.querySelector('#examSimulationContainer .btn-submit-quiz');
    if (submitBtn) submitBtn.classList.add('hidden');

    if (score >= 75) triggerConfetti();
    showToast(`Ujian selesai! Skor: ${score}/100`, "🎓");
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saveExamHistoryRecord(record) {
    try {
        const raw = localStorage.getItem('mathXI_exam_history');
        const list = raw ? JSON.parse(raw) : [];
        list.unshift(record);
        if (list.length > 10) list.length = 10;
        localStorage.setItem('mathXI_exam_history', JSON.stringify(list));
    } catch (e) {
        console.warn('Gagal menyimpan riwayat ujian:', e);
    }
}

function getExamHistory() {
    try {
        const raw = localStorage.getItem('mathXI_exam_history');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function renderExamHistory() {
    const listEl = document.getElementById('examHistoryList');
    if (!listEl) return;
    const history = getExamHistory();
    if (history.length === 0) {
        listEl.innerHTML = `<p class="empty-note">Belum ada riwayat simulasi ujian.</p>`;
        return;
    }
    listEl.innerHTML = history.map((item, idx) => `
        <div class="history-item">
            <div class="history-score ${item.score >= 70 ? 'score-high' : 'score-low'}">${item.score}</div>
            <div class="history-meta">
                <strong>Simulasi Ujian #${history.length - idx}</strong>
                <span>${item.date} • Benar ${item.correctCount}/${item.total}</span>
            </div>
        </div>
    `).join('');
}

// ---------------- KELOLA DATA BELAJAR ----------------
function exportLearningData() {
    const dump = {
        app: 'MatematikaKelasXI',
        version: '2.0',
        exportedAt: new Date().toISOString(),
        data: {}
    };
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('mathXI_')) {
            dump.data[key] = localStorage.getItem(key);
        }
    }
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MathXI_Data_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Data belajar berhasil diekspor!", "⬇️");
}

function importLearningData() {
    const fileInput = document.getElementById('importDataInput');
    if (fileInput) fileInput.click();
}

function handleImportFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            if (!parsed.data || typeof parsed.data !== 'object') {
                throw new Error('Format file tidak sesuai');
            }
            Object.keys(parsed.data).forEach(key => {
                if (key.startsWith('mathXI_')) {
                    localStorage.setItem(key, parsed.data[key]);
                }
            });
            updateOverallProgress();
            renderHomeChapterList();
            renderQuizHub();
            renderExamHistory();
            showToast("Data belajar berhasil diimpor!", "⬆️");
        } catch (err) {
            alert('Gagal mengimpor file: ' + err.message);
        }
        event.target.value = '';
    };
    reader.readAsText(file);
}

function resetProgressData() {
    if (!confirm('Yakin ingin mereset progres membaca bab? Nilai kuis akan tetap tersimpan.')) return;
    for (let i = 1; i <= 6; i++) {
        localStorage.removeItem(`mathXI_read_bab_${i}`);
    }
    updateOverallProgress();
    renderHomeChapterList();
    showToast("Progres membaca berhasil direset", "🔄");
}

function resetScoreData() {
    if (!confirm('Yakin ingin mereset semua nilai kuis dan riwayat ujian?')) return;
    for (let i = 1; i <= 6; i++) {
        localStorage.removeItem(`mathXI_score_bab_${i}`);
        localStorage.removeItem(`mathXI_best_bab_${i}`);
        localStorage.removeItem(`mathXI_last_bab_${i}`);
        localStorage.removeItem(`mathXI_attempts_bab_${i}`);
    }
    localStorage.removeItem('mathXI_exam_history');
    localStorage.removeItem('mathXI_exam_draft');
    updateOverallProgress();
    renderQuizHub();
    renderExamHistory();
    showToast("Nilai kuis dan riwayat ujian berhasil direset", "🧹");
}

function resetAllData() {
    if (!confirm('PERINGATAN: Semua progres belajar, bookmark, nilai kuis, dan riwayat ujian akan dihapus permanen. Lanjutkan?')) return;
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('mathXI_')) keysToRemove.push(key);
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
    updateOverallProgress();
    renderHomeChapterList();
    renderQuizHub();
    renderExamHistory();
    showToast("Semua data belajar telah dibersihkan", "🗑️");
}

function toggleBookmarkCurrentChapter() {
    const current = localStorage.getItem('mathXI_bookmark');
    if (parseInt(current) === currentChapterId) {
        localStorage.removeItem('mathXI_bookmark');
        showToast("Bookmark dihapus", "⭐");
    } else {
        localStorage.setItem('mathXI_bookmark', currentChapterId);
        showToast(`Bab ${currentChapterId} disimpan ke bookmark`, "⭐");
    }
    updateBookmarkButtonUI();
    updateOverallProgress();
}

function updateBookmarkButtonUI() {
    const btn = document.getElementById('bookmarkBtn');
    if (!btn) return;
    const isBookmarked = parseInt(localStorage.getItem('mathXI_bookmark')) === currentChapterId;
    btn.textContent = isBookmarked ? "★ Tersimpan di Bookmark" : "⭐ Simpan Bookmark";
}

function handleSearch(query) {
    const dropdown = document.getElementById('searchResults');
    const input = document.getElementById('searchInput');
    if (!dropdown) return;

    const q = query.trim().toLowerCase();
    if (!q) {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        if (input) input.setAttribute('aria-expanded', 'false');
        return;
    }

    const matches = [];
    for (let i = 1; i <= 6; i++) {
        const data = curriculumData[i];
        if (data.title.toLowerCase().includes(q) || data.desc.toLowerCase().includes(q)) {
            matches.push({ babId: i, label: data.title, tab: 'pemahaman' });
        }
        data.rumus.forEach(r => {
            if (r.title.toLowerCase().includes(q) || r.formula.toLowerCase().includes(q)) {
                matches.push({ babId: i, label: `Rumus: ${r.title} (${data.title})`, tab: 'rumus' });
            }
        });
    }

    if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-result-item" role="option">Tidak ada materi atau rumus cocok.</div>`;
    } else {
        dropdown.innerHTML = matches.slice(0, 8).map((m, idx) => `
            <div class="search-result-item" role="option" id="search_item_${idx}" tabindex="0" onclick="openSearchResult(${m.babId}, '${m.tab}')" onkeydown="if(event.key==='Enter'){openSearchResult(${m.babId}, '${m.tab}')}">${m.label}</div>
        `).join('');
    }
    dropdown.classList.remove('hidden');
    if (input) input.setAttribute('aria-expanded', 'true');
}

function handleSearchKeydown(event) {
    const dropdown = document.getElementById('searchResults');
    if (!dropdown || dropdown.classList.contains('hidden')) return;
    const items = dropdown.querySelectorAll('.search-result-item');
    if (items.length === 0) return;

    if (event.key === 'ArrowDown') {
        event.preventDefault();
        items[0].focus();
    } else if (event.key === 'Escape') {
        dropdown.classList.add('hidden');
        const input = document.getElementById('searchInput');
        if (input) input.setAttribute('aria-expanded', 'false');
    }
}

function openSearchResult(babId, tab) {
    openChapter(babId <= 3 ? 1 : 2, babId);
    switchTab(tab);
    const input = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchResults');
    if (input) input.value = '';
    if (dropdown) dropdown.classList.add('hidden');
}

// ---------------- WORKSHEET GENERATOR (LEMBAR KERJA SISWA) ----------------
let currentWorksheetQuestions = [];

function openWorksheetModal() {
    const modal = document.getElementById('worksheetModal');
    const sel = document.getElementById('wsChapterSelect');
    if (sel && currentChapterId >= 1 && currentChapterId <= 6) {
        sel.value = String(currentChapterId);
    }
    generateWorksheetPreview();
    if (modal) modal.classList.remove('hidden');
}

function closeWorksheetModal() {
    const modal = document.getElementById('worksheetModal');
    if (modal) modal.classList.add('hidden');
}

function generateWorksheetPreview(reshuffle = false) {
    const chapVal = document.getElementById('wsChapterSelect')?.value || '1';
    const countVal = parseInt(document.getElementById('wsQuestionCount')?.value || '10', 10);
    const showAnswers = document.getElementById('wsShowAnswers')?.checked || false;
    const printArea = document.getElementById('worksheetPrintArea');
    if (!printArea) return;

    let pool = [];
    let titleText = '';

    if (chapVal === 'all') {
        titleText = 'Latihan Campuran Semester 1 & 2';
        for (let i = 1; i <= 6; i++) {
            curriculumData[i].quizBank.forEach(q => pool.push({ ...q, bab: i }));
        }
    } else {
        const cId = parseInt(chapVal, 10);
        titleText = curriculumData[cId]?.title || `Bab ${cId}`;
        pool = (curriculumData[cId]?.quizBank || []).map(q => ({ ...q, bab: cId }));
    }

    currentWorksheetQuestions = prepareShuffledQuestions(pool, countVal);

    const letters = ['A', 'B', 'C', 'D', 'E'];

    let html = `
        <div class="ws-header">
            <div class="ws-brand">
                <img src="logo.svg" alt="" class="ws-logo" aria-hidden="true">
                <div>
                    <h2>LEMBAR KERJA LATIHAN SISWA</h2>
                    <h3>Matematika Kelas XI SMK Kurikulum Merdeka</h3>
                    <p class="ws-topic">Materi: <strong>${titleText}</strong></p>
                </div>
            </div>
            <div class="ws-identity">
                <div class="ws-id-row"><span>Nama Siswa:</span> <span class="ws-line">...................................................</span></div>
                <div class="ws-id-row"><span>Kelas / No:</span> <span class="ws-line">...................................................</span></div>
                <div class="ws-id-row"><span>Tanggal:</span> <span class="ws-line">...................................................</span></div>
                <div class="ws-id-row"><span>Nilai / Paraf:</span> <span class="ws-line">................... / ............</span></div>
            </div>
        </div>

        <div class="ws-instruction">
            <strong>Petunjuk Pengerjaan:</strong>
            <p>Pilihlah salah satu jawaban yang paling tepat (A, B, C, D, atau E) dengan memberi tanda silang (X) atau melingkarinya, serta tuliskan langkah penyelesaian pada ruang kerja yang tersedia.</p>
        </div>

        <div class="ws-questions-list">
    `;

    currentWorksheetQuestions.forEach((item, idx) => {
        html += `
            <div class="ws-question-item">
                <p class="ws-q-text"><strong>${idx + 1}.</strong> ${chapVal === 'all' ? `<em>[Bab ${item.bab}]</em> ` : ''}${item.q}</p>
                <div class="ws-options-grid">
                    ${item.options.map((opt, oIdx) => `
                        <div class="ws-opt">
                            <span class="ws-opt-letter">${letters[oIdx]}.</span>
                            <span class="ws-opt-text">${opt}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="ws-scratch-box">
                    <span class="ws-scratch-label">Ruang Catatan / Penyelesaian Soal #${idx + 1}:</span>
                </div>
            </div>
        `;
    });

    html += `</div>`;

    if (showAnswers) {
        html += `
            <div class="ws-answer-key-section">
                <div class="ws-key-header">
                    <h4>Kunci Jawaban & Pembahasan Singkat</h4>
                    <span class="badge-sem">Untuk Guru / Pengecekan Mandiri</span>
                </div>
                <div class="ws-key-grid">
                    ${currentWorksheetQuestions.map((item, idx) => `
                        <div class="ws-key-item">
                            <strong>${idx + 1}. Kunci: ${letters[item.correct]}</strong>
                            <p>${item.explanation}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    printArea.innerHTML = html;
    renderMathInView(printArea);
}

function printWorksheet() {
    window.print();
}