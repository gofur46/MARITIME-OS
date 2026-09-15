/**
 * Generator Dokumen Manual Book & Buku Panduan Resmi
 * Automatic Weather Station (AWS) - Maritime OS Command Center
 */

export interface ManualBookConfig {
  idStation?: string;
  serialcom?: string;
  baudrate?: string | number;
  transport?: string;
  pierAngle?: number;
  bmkgPortLabel?: string;
  dbStorageInterval?: number;
  dbStorageMode?: string;
  tempAlertMax?: number;
  windSpeedAlertMax?: number;
  waveAlertMax?: number;
  rainAlertMax?: number;
  phAlertMin?: number;
  phAlertMax?: number;
}

export function generateManualBookHtml(config: ManualBookConfig = {}): string {
  const stationId = config.idStation || "AWS_PORT_01";
  const moxaIp = config.serialcom || "172.16.4.48";
  const moxaPort = config.baudrate || 5001;
  const transport = config.transport || "TCP/IP";
  const pierAngle = config.pierAngle !== undefined ? config.pierAngle : 45;
  const portLabel = config.bmkgPortLabel || "Pelabuhan Ciwandan (Banten)";
  const storageInterval = config.dbStorageInterval || 10;
  const storageMode = config.dbStorageMode || "AVG (Average WMO)";
  const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const printTimestamp = new Date().toLocaleString("id-ID");

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Buku Panduan Operasional & Teknis - Automatic Weather Station (AWS)</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap');

    :root {
      --primary: #008fa0;
      --primary-dark: #072a38;
      --accent: #0284c7;
      --bg: #f8fafc;
      --surface: #ffffff;
      --text: #0f172a;
      --text-muted: #475569;
      --border: #e2e8f0;
      --border-dark: #cbd5e1;
      --success: #059669;
      --warning: #d97706;
      --danger: #dc2626;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.65;
      font-size: 14px;
      padding: 0;
    }

    /* Print Controls Floating Bar */
    .action-bar {
      position: sticky;
      top: 0;
      z-index: 999;
      background: #0b1424;
      color: #ffffff;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.25);
      border-bottom: 2px solid #00f0ff;
    }

    .action-bar .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 800;
      letter-spacing: 0.5px;
      font-size: 14px;
    }

    .action-bar .brand span.badge {
      background: rgba(0, 240, 255, 0.15);
      color: #00f0ff;
      border: 1px solid rgba(0, 240, 255, 0.3);
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 11px;
      font-family: 'JetBrains Mono', monospace;
    }

    .btn-group {
      display: flex;
      gap: 10px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
      text-decoration: none;
    }

    .btn-primary {
      background: #00f0ff;
      color: #07111e;
    }

    .btn-primary:hover {
      background: #38bdf8;
      transform: translateY(-1px);
    }

    .btn-secondary {
      background: rgba(255,255,255,0.1);
      color: #ffffff;
      border: 1px solid rgba(255,255,255,0.2);
    }

    .btn-secondary:hover {
      background: rgba(255,255,255,0.2);
    }

    /* Container */
    .document-container {
      max-width: 960px;
      margin: 32px auto;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
      padding: 48px;
    }

    /* Cover / Header */
    .doc-header {
      border-bottom: 3px solid var(--primary);
      padding-bottom: 24px;
      margin-bottom: 32px;
    }

    .doc-pretitle {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--primary);
      font-weight: 700;
      margin-bottom: 6px;
    }

    .doc-title {
      font-size: 26px;
      font-weight: 800;
      color: #0b1424;
      line-height: 1.25;
      margin-bottom: 8px;
    }

    .doc-subtitle {
      font-size: 15px;
      color: var(--text-muted);
      margin-bottom: 20px;
    }

    /* Metadata Grid */
    .metadata-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
      background: #f1f5f9;
      padding: 16px;
      border-radius: 10px;
      border: 1px solid var(--border-dark);
      margin-top: 16px;
    }

    .meta-item {
      display: flex;
      flex-direction: column;
    }

    .meta-label {
      font-size: 10px;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
      color: var(--text-muted);
      font-weight: 700;
    }

    .meta-val {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
      font-family: 'JetBrains Mono', monospace;
    }

    /* Table of Contents */
    .toc-box {
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 36px;
    }

    .toc-title {
      font-size: 14px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #0b1424;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .toc-list {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 8px;
    }

    .toc-item a {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text);
      font-size: 13px;
      padding: 4px 8px;
      border-radius: 6px;
      transition: background 0.15s;
    }

    .toc-item a:hover {
      background: #e2e8f0;
      color: var(--primary);
    }

    .toc-num {
      background: #e2e8f0;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      color: #475569;
    }

    /* Chapters */
    .chapter {
      margin-bottom: 44px;
      page-break-inside: avoid;
    }

    .chapter-header {
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 2px solid var(--border);
      padding-bottom: 8px;
      margin-bottom: 16px;
    }

    .chapter-badge {
      background: var(--primary);
      color: white;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 6px;
    }

    .chapter-title {
      font-size: 18px;
      font-weight: 800;
      color: #0b1424;
    }

    p {
      margin-bottom: 12px;
      color: #334155;
    }

    h4 {
      font-size: 14px;
      font-weight: 700;
      color: #0f172a;
      margin: 16px 0 8px 0;
    }

    ul, ol {
      padding-left: 24px;
      margin-bottom: 14px;
      color: #334155;
    }

    li {
      margin-bottom: 6px;
    }

    /* Info Callouts */
    .callout {
      padding: 14px 18px;
      border-radius: 10px;
      margin: 16px 0;
      font-size: 13px;
      line-height: 1.6;
    }

    .callout-info {
      background: #e0f2fe;
      border-left: 4px solid #0284c7;
      color: #0369a1;
    }

    .callout-warning {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      color: #92400e;
    }

    .callout-danger {
      background: #fee2e2;
      border-left: 4px solid #ef4444;
      color: #991b1b;
    }

    .callout-success {
      background: #dcfce7;
      border-left: 4px solid #10b981;
      color: #166534;
    }

    /* Tables */
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: 13px;
    }

    table.data-table th {
      background: #0f172a;
      color: #ffffff;
      padding: 10px 12px;
      text-align: left;
      font-weight: 700;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    table.data-table td {
      padding: 10px 12px;
      border-bottom: 1px solid var(--border);
      color: #334155;
    }

    table.data-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    code {
      font-family: 'JetBrains Mono', monospace;
      background: #f1f5f9;
      color: #0f172a;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
      border: 1px solid #e2e8f0;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin: 16px 0;
    }

    .card-box {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
      background: #ffffff;
    }

    .card-box-title {
      font-weight: 700;
      font-size: 13px;
      margin-bottom: 6px;
      color: #0b1424;
    }

    /* Footer */
    .doc-footer {
      border-top: 2px solid var(--border);
      padding-top: 20px;
      margin-top: 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: var(--text-muted);
      font-family: 'JetBrains Mono', monospace;
    }

    /* Print Rules */
    @media print {
      body {
        background: #ffffff !important;
        color: #000000 !important;
        font-size: 11pt !important;
      }

      .action-bar {
        display: none !important;
      }

      .document-container {
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
      }

      .chapter {
        page-break-inside: avoid;
        margin-bottom: 24pt;
      }

      .callout {
        border: 1px solid #ccc !important;
      }

      table.data-table th {
        background: #222 !important;
        color: #fff !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      table.data-table td {
        border-bottom: 1px solid #ccc !important;
      }

      @page {
        margin: 1.5cm;
        size: A4 portrait;
      }
    }
  </style>
</head>
<body>

  <!-- Floating Print & Download Action Bar -->
  <div class="action-bar">
    <div class="brand">
      <span>AUTOMATIC WEATHER STATION (AWS)</span>
      <span class="badge">MANUAL OPERASIONAL PRO V3</span>
    </div>
    <div class="btn-group">
      <button onclick="window.print()" class="btn btn-primary">
        🖨️ CETAK / SIMPAN KE PDF
      </button>
      <button onclick="window.close()" class="btn btn-secondary">
        ✕ TUTUP
      </button>
    </div>
  </div>

  <div class="document-container">
    <!-- Header Cover -->
    <header class="doc-header">
      <div class="doc-pretitle">DOKUMEN RESMI PENGOPERASIAN & SPESIFIKASI SISTEM</div>
      <h1 class="doc-title">BUKU PANDUAN PENGOPERASIAN (OPERATIONAL MANUAL BOOK)<br>AUTOMATIC WEATHER STATION (AWS)</h1>
      <p class="doc-subtitle">Sistem Monitoring Meteorologi & Oseanografi Maritim Pelabuhan Berbasis Web (Client-Server)</p>

      <div class="metadata-grid">
        <div class="meta-item">
          <span class="meta-label">IDENTITAS STASIUN</span>
          <span class="meta-val">${stationId}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">LOKASI PELABUHAN</span>
          <span class="meta-val">${portLabel}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">GATEWAY / TRANSPORT</span>
          <span class="meta-val">${transport} (${moxaIp}:${moxaPort})</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">SUDUT DERMAGA (PIER)</span>
          <span class="meta-val">${pierAngle}° AZIMUTH</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">STANDAR KELAYAKAN</span>
          <span class="meta-val">WMO NO. 8 & BMKG</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">TANGGAL PENERBITAN</span>
          <span class="meta-val">${currentDate}</span>
        </div>
      </div>
    </header>

    <!-- Table of Contents -->
    <nav class="toc-box">
      <div class="toc-title">📑 DAFTAR ISI & BAB PANDUAN</div>
      <ul class="toc-list">
        <li class="toc-item"><a href="#bab1"><span class="toc-num">01</span> Pendahuluan & Overview Sistem</a></li>
        <li class="toc-item"><a href="#bab2"><span class="toc-num">02</span> Dashboard Realtime & Analisis Angin</a></li>
        <li class="toc-item"><a href="#bab3"><span class="toc-num">03</span> Konfigurasi Hardware, Moxa & Mapping</a></li>
        <li class="toc-item"><a href="#bab4"><span class="toc-num">04</span> Basis Data & Download Log (CSV)</a></li>
        <li class="toc-item"><a href="#bab5"><span class="toc-num">05</span> Prakiraan BMKG Maritim & Oseanografi</a></li>
        <li class="toc-item"><a href="#bab6"><span class="toc-num">06</span> Troubleshooting, Jaringan & Alarm EWS</a></li>
        <li class="toc-item"><a href="#bab7"><span class="toc-num">07</span> SOP Harian & Prosedur Tanggap Darurat</a></li>
      </ul>
    </nav>

    <!-- Chapter 1 -->
    <section id="bab1" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 01</span>
        <h2 class="chapter-title">PENDAHULUAN & OVERVIEW SISTEM</h2>
      </div>
      <p>
        Sistem <strong>Automatic Weather Station (AWS)</strong> merupakan konsol kendali dan pemantauan telemetri cuaca maritim terintegrasi.
        Sistem ini dirancang khusus untuk memonitor parameter meteorologi fisik dan dinamika oseanografi di wilayah dermaga pelabuhan secara langsung (real-time).
      </p>
      
      <div class="callout callout-info">
        <strong>🖥️ Akses Web-Based (Multi-Device Konektivitas Jaringan Lokal):</strong><br>
        Aplikasi ini menggunakan arsitektur web modern. Operator dapat membuka dashboard monitoring secara instan dari komputer kontrol,
        laptop, tablet, maupun smartphone dari mana saja yang berada dalam satu jaringan lokal (LAN / Wi-Fi) dengan server host
        tanpa perlu menginstal program tambahan di setiap komputer klien.
      </div>

      <h4>4 Menu Utama Sistem:</h4>
      <div class="grid-2">
        <div class="card-box">
          <div class="card-box-title">1. REALTIME MONITORING</div>
          <p>Memonitor suhu udara aktual, kelembaban, radiasi surya, curah hujan, pH air laut, kompas vektor angin berputar, orientasi sandar kapal, dan status kelistrikan/baterai.</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">2. ANALYST SYSTEM</div>
          <p>Menghitung ramalan kecepatan angin hingga 60 menit kedepan, memetakan diagram Wind Rose 16 arah mata angin, dan menampilkan trace historis 24 jam.</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">3. DATABASE ENGINE</div>
          <p>Pusat pencatatan log data terkompresi 10-Minute Average (Standar WMO). Dilengkapi filter tanggal dan fitur ekspor spreadsheet CSV sekali klik.</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">4. OPTION & CONFIGURATION</div>
          <p>Pusat kalibrasi IP Moxa, Port TCP/IP, Baudrate, ID Stasiun, Pier Angle (sudut dermaga), batas ambang alarm EWS, dan pemetaan index sensor (Channel Mapping).</p>
        </div>
      </div>
    </section>

    <!-- Chapter 2 -->
    <section id="bab2" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 02</span>
        <h2 class="chapter-title">DASHBOARD REALTIME & ANALISIS VEKTOR ANGIN</h2>
      </div>
      <p>
        Fitur unggulan konsol realtime adalah <strong>Widget Kompas Vektor Angin Dinamis & Orientasi Sandar Kapal (Port Orientation)</strong>.
        Widget ini tidak hanya menampilkan arah hembusan angin absolut (Azimuth Utara), tetapi memadukannya dengan kelurusan fisik beton dermaga pelabuhan.
      </p>

      <h4>Komponen Keselamatan Sandar Kapal (Berthing Safety):</h4>
      <ul>
        <li><strong>Pier Alignment (Sudut Kelurusan Dermaga):</strong> Dikonfigurasi dalam derajat (misal: <code>${pierAngle}°</code>). Garis dermaga membelah kompas menjadi sisi <strong>STARBOARD (Kiri/Laut Lepas)</strong> dan <strong>PORT (Kanan/Dermaga)</strong>.</li>
        <li><strong>Relative Wind Angle:</strong> Menghitung sudut datang angin relatif terhadap lambung kapal (misal: <em>41° Azimuth</em>). Memberikan panduan taktis bagi petugas pandu pelabuhan saat kapal bermanuver.</li>
        <li><strong>Crosswind & Headwind:</strong> Membedakan gaya dorong angin samping yang berisiko mendorong kapal membentur dermaga (docking collision) atau memutuskan tali tambat (mooring line).</li>
      </ul>

      <div class="callout callout-warning">
        <strong>⚠️ Peringatan Kecepatan Angin & Batas Operasional Alat:</strong><br>
        • <strong>Gantry Crane Pelabuhan:</strong> Wajib dihentikan operasional bongkar muatnya jika kecepatan angin melebihi <strong>15.0 m/s</strong> demi mencegah bahaya struktur crane patah atau roboh.<br>
        • <strong>Kestabilan Mooring:</strong> Kapal wajib menambah tali penambat bila angin samping (crosswind) melebihi <strong>12.0 m/s</strong>.
      </div>

      <h4>Parameter Sensor Lingkungan:</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Satuan</th>
            <th>Deskripsi & Batas Operasional</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Suhu Udara (Temp)</strong></td>
            <td>°C</td>
            <td>Suhu ambient stasiun. Dilengkapi pembacaan Suhu Maksimal & Minimal harian.</td>
          </tr>
          <tr>
            <td><strong>Kelembaban Relatif (RH)</strong></td>
            <td>%</td>
            <td>Persentase uap air udara serta perhitungan otomatis Titik Embun (Dew Point).</td>
          </tr>
          <tr>
            <td><strong>Radiasi Matahari (Solar)</strong></td>
            <td>W/m²</td>
            <td>Intensitas radiasi gelombang pendek surya untuk estimasi evaporasi.</td>
          </tr>
          <tr>
            <td><strong>Presipitasi / Curah Hujan</strong></td>
            <td>mm / mm/jam</td>
            <td>Akumulasi curah hujan dan laju hujan aktual penentu kewaspadaan badai basah.</td>
          </tr>
          <tr>
            <td><strong>Keasaman Air Laut (pH)</strong></td>
            <td>pH</td>
            <td>Rentang normal air laut dermaga: 6.5 - 8.5. Mendeteksi tumpahan minyak atau limbah.</td>
          </tr>
          <tr>
            <td><strong>Tekanan Barometrik</strong></td>
            <td>hPa</td>
            <td>Tekanan stasiun (STN), koreksi elevasi dermaga (QFE), dan permukaan laut (QFF/QNH).</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- Chapter 3 -->
    <section id="bab3" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 03</span>
        <h2 class="chapter-title">KONFIGURASI HARDWARE, MOXA & CHANNEL MAPPING</h2>
      </div>
      <p>
        Konsol AWS terhubung ke logger fisik lapangan menggunakan perangkat gateway serial-to-Ethernet <strong>Moxa NPort</strong>
        (contoh tipe: Moxa NPort 5110 / 5150) yang mentransmisikan data serial RS-232 / RS-485 menjadi paket socket TCP/IP.
      </p>

      <h4>Pengaturan Konektivitas Moxa:</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Nilai Konfigurasi Saat Ini</th>
            <th>Panduan Pengisian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>IP Address Moxa</strong></td>
            <td><code>${moxaIp}</code></td>
            <td>Alamat IP statis Moxa pada subnet jaringan lokal pelabuhan.</td>
          </tr>
          <tr>
            <td><strong>Port Socket TCP</strong></td>
            <td><code>${moxaPort}</code></td>
            <td>Port listener TCP data stream (umumnya 4001, 5001, atau 8080).</td>
          </tr>
          <tr>
            <td><strong>Mode Transport</strong></td>
            <td><code>${transport}</code></td>
            <td>Pilih <strong>TCP/IP</strong> untuk jaringan kabel LAN, atau <strong>RS232</strong> untuk koneksi port COM fisik.</td>
          </tr>
          <tr>
            <td><strong>Pier Angle</strong></td>
            <td><code>${pierAngle}°</code></td>
            <td>Sudut hadap bibir dermaga pelabuhan terhadap utara kompas (0 - 360 derajat).</td>
          </tr>
        </tbody>
      </table>

      <h4>Dynamic Channel Mapping (Penata Kolom Sensor):</h4>
      <p>
        Data mentah dari logger stasiun masuk berupa baris string CSV (contoh: <code>#AWS001;2026-09-14 10:00;28.5;75;450;...</code>).
        Fitur <strong>Dynamic Channel Mapping</strong> di menu Option memungkinkan operator mencocokkan indeks urutan kolom (ch_0 s/d ch_15)
        ke nama parameter sensor tanpa perlu merubah program coding.
        Tombol pintas <strong>LOAD MOXA TELEMETRY PRESETS</strong> siap digunakan untuk memuat urutan standar secara instan.
      </p>
    </section>

    <!-- Chapter 4 -->
    <section id="bab4" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 04</span>
        <h2 class="chapter-title">MANAJEMEN BASIS DATA & DOWNLOAD LOG DATA (CSV)</h2>
      </div>
      <p>
        Data telemetri disimpan secara berkesinambungan ke dalam database engine.
        Sesuai panduan <strong>World Meteorological Organization (WMO No. 8)</strong>, sistem menghitung rata-rata kompresi
        <strong>${storageInterval}-Minute Average</strong> dari pembacaan instan guna menghemat ruang penyimpanan sekaligus memberikan data representatif.
      </p>

      <h4>Tata Cara Mengunduh (Download) Data AWS ke File CSV:</h4>
      <ol>
        <li>Buka tab navigasi <strong>DATABASE</strong> pada menu samping kiri.</li>
        <li>Tentukan sumber data pada toggle: <strong>ONLINE TABLE</strong> (data riil PostgreSQL) atau <strong>OFFLINE LOGS</strong>.</li>
        <li>Isi rentang tanggal penarikan:
          <ul>
            <li><strong>START LOG PERIOD:</strong> Tanggal & jam awal pencarian.</li>
            <li><strong>END LOG PERIOD:</strong> Tanggal & jam akhir pencarian.</li>
          </ul>
        </li>
        <li><em>(Opsional)</em> Ketik kata kunci pada kolom <strong>SEARCH METRICS</strong> untuk memfilter kondisi tertentu (misal mencari suhu > 32°C).</li>
        <li>Klik tombol <strong>APPLY FILTER</strong> untuk memuat data sesuai periode.</li>
        <li>Klik tombol hijau <strong>EXPORT CSV FILE</strong> di sebelah kanan kontrol filter.</li>
        <li>File berekstensi <code>.csv</code> akan otomatis terunduh ke komputer Anda dan siap dibuka di <strong>Microsoft Excel</strong> atau <strong>Google Sheets</strong>.</li>
      </ol>
    </section>

    <!-- Chapter 5 -->
    <section id="bab5" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 05</span>
        <h2 class="chapter-title">PRAKIRAAN CUACA MARITIM BMKG & OSEANOGRAFI</h2>
      </div>
      <p>
        Tab <strong>BMKG PORT</strong> mengintegrasikan data prakiraan resmi Stasiun Meteorologi Maritim BMKG
        khusus wilayah pelabuhan <strong>${portLabel}</strong>.
      </p>
      
      <h4>4 Indikator Utama Analisis Laut:</h4>
      <div class="grid-2">
        <div class="card-box">
          <div class="card-box-title">🌊 GELOMBANG LAUT (SIGNIFICANT WAVE)</div>
          <p>Ketinggian ombak perairan dermaga. Kategori Tenang (&lt;0.5m), Rendah (0.5-1.25m), Sedang (1.25-2.5m), hingga Tinggi (&gt;2.5m).</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">📈 PASANG SURUT AIR LAUT (TIDE LEVEL)</div>
          <p>Fluktuasi elevasi permukaan air terhadap datum surutan (LWS) guna menjamin draft aman saat kapal berbobot mati besar hendak bersandar.</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">🧭 ARUS LAUT (OCEAN CURRENT)</div>
          <p>Kecepatan (knot) dan arah aliran arus permukaan dermaga yang mempengaruhi olah gerak kapal tunda (tugboat).</p>
        </div>
        <div class="card-box">
          <div class="card-box-title">👁️ JARAK PANDANG (VISIBILITY)</div>
          <p>Visibilitas horizontal pelayaran (km). Sangat penting mendeteksi kabut laut tebal atau hujan lebat yang membatasi navigasi.</p>
        </div>
      </div>
    </section>

    <!-- Chapter 6 -->
    <section id="bab6" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 06</span>
        <h2 class="chapter-title">TROUBLESHOOTING, JARINGAN & SISTEM ALARM (EWS)</h2>
      </div>
      <p>
        Sistem dilengkapi <strong>Early Warning System (EWS)</strong> dengan sirene audio synthesizer multi-tipe
        dan <strong>Laporan Suara Verbal Bahasa Indonesia (TTS Voice Broadcast)</strong> otomatis saat parameter bahaya terlampaui.
      </p>

      <h4>Tipe Suara Alarm:</h4>
      <ul>
        <li><strong>Sirene Polisi / Ambulans (Alternating Dual-Tone):</strong> 450 Hz & 650 Hz bergantian menarik perhatian tinggi kru pelabuhan.</li>
        <li><strong>Sirene Badai Kontinu (Sweep Waveform):</strong> Frekuensi menyapu 600 Hz - 1000 Hz penanda siaga badai ekstrim.</li>
        <li><strong>Buzzer Panjang & Pendek:</strong> Gelombang kotak kontinu untuk peringatan operasional.</li>
        <li><strong>Laporan Verbal Bahasa Indonesia:</strong> Mengumumkan pesan suara jelas (misal: <em>"Peringatan! Siaga Satu Badai Ekstrim Terdeteksi!"</em>).</li>
      </ul>

      <h4>Matriks Diagnostik & Solusi Kendala Komunikasi:</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>Gejala Masalah</th>
            <th>Penyebab Utama</th>
            <th>Tindakan Perbaikan</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Status AWS OFFLINE (Alat Mati)</strong></td>
            <td>Kabel LAN lepas, IP Moxa berubah, atau power adaptor Moxa mati.</td>
            <td>1. Periksa lampu LED Power & Ready pada unit Moxa NPort.<br>2. Lakukan Ping Test ke IP <code>${moxaIp}</code> dari Command Prompt.<br>3. Pastikan kabel UTP tercolok kencang ke switch pelabuhan.</td>
          </tr>
          <tr>
            <td><strong>Client ping ke Moxa OK, tapi Server ping RTO</strong></td>
            <td>Routing tabel switch atau segmentasi VLAN switch lokal bermasalah.</td>
            <td>Restart port switch lokal atau pastikan Server dan Moxa berada dalam subnet mask yang identik.</td>
          </tr>
          <tr>
            <td><strong>Data Sensor Membaca Angka 0 atau Acak</strong></td>
            <td>Susunan indeks Channel Mapping bergeser.</td>
            <td>Buka menu <strong>Option</strong>, periksa terminal <em>Raw Stream Monitor</em>, lalu klik tombol <em>LOAD MOXA TELEMETRY PRESETS</em>.</td>
          </tr>
          <tr>
            <td><strong>Database Tidak Menyimpan</strong></td>
            <td>Layanan backend daemon atau server database belum berjalan.</td>
            <td>Jalankan <code>start_gateway.bat</code> atau periksa service daemon listener di komputer host.</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- Chapter 7 -->
    <section id="bab7" class="chapter">
      <div class="chapter-header">
        <span class="chapter-badge">BAB 07</span>
        <h2 class="chapter-title">STANDAR OPERASIONAL PROSEDUR (SOP) OPERATOR</h2>
      </div>

      <h4>1. Prosedur Rutin Harian (Shift Checklist):</h4>
      <ol>
        <li>Buka dashboard browser di awal shift. Verifikasi badge hijau <strong>STATUS OPERASI: AMAN & NORMAL</strong>.</li>
        <li>Periksa indikator <strong>Status Baterai & Daya</strong> (tegangan nominal sehat: 12.0V - 14.7V).</li>
        <li>Amati pembacaan <em>Pier Orientation</em> dan pastikan arah angin aktual sinkron dengan kondisi lapangan.</li>
        <li>Di akhir shift operasional, buka menu <strong>Database</strong> dan unduh rekap harian via <strong>EXPORT CSV FILE</strong> untuk arsip logs.</li>
      </ol>

      <h4>2. Prosedur Tanggap Darurat Cuaca Buruk (Emergency SOP):</h4>
      <ol>
        <li>Jika sistem berbunyi dan menampilkan <strong>SIAGA 1 (DOUBLE HAZARD)</strong> atau <strong>WARNING ANGIN KENCANG</strong>:
          <ul>
            <li>Segera informasikan kepada tim operasional dermaga dan operator crane via radio Handy-Talkie (HT).</li>
            <li>Hentikan aktivitas bongkar muat crane jika kecepatan angin &gt; 15 m/s.</li>
            <li>Instruksikan kapal yang sedang bersandar untuk memperkuat tali penambat (mooring line).</li>
          </ul>
        </li>
        <li>Gunakan tombol <strong>SILENCE ALARM</strong> di layar untuk mematikan suara darurat sementara saat koordinasi dilakukan.</li>
      </ol>
    </section>

    <!-- Document Footer -->
    <footer class="doc-footer">
      <div>
        <strong>AUTOMATIC WEATHER STATION (AWS) PRO</strong> | DOKUMEN SISTEM PELABUHAN
      </div>
      <div>
        ID DOKUMEN: AWS_DOC_PRO_V3 | DICETAK: ${printTimestamp}
      </div>
    </footer>
  </div>

</body>
</html>`;
}

/**
 * Memicu unduhan file manual book lengkap (.html / .doc) secara langsung ke komputer pengguna
 */
export function downloadManualBookFile(config: ManualBookConfig = {}): void {
  const htmlContent = generateManualBookHtml(config);
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  const stationIdSanitized = (config.idStation || "AWS_PORT").replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `Buku_Panduan_Manual_AWS_${stationIdSanitized}.html`;

  link.setAttribute("href", url);
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Membuka jendela cetak / simpan ke PDF secara langsung
 */
export function printManualBook(config: ManualBookConfig = {}): void {
  const htmlContent = generateManualBookHtml(config);
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    // Berikan jeda kecil agar stylesheet termuat sebelum dialog print terbuka
    setTimeout(() => {
      try {
        printWindow.focus();
        printWindow.print();
      } catch (e) {
        console.warn("Print window error, fallback to manual print:", e);
      }
    }, 400);
  } else {
    // Jika window.open diblokir oleh browser / iframe, lakukan fallback otomatis unduh file
    downloadManualBookFile(config);
  }
}
