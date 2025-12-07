// --- Data Array ---
let dataTransaksi = [
    { id: 1, tanggal: "2025-12-01", jenis: "Pemasukan", deskripsi: "Gaji Bulanan", jumlah: 8000000 },
    { id: 2, tanggal: "2025-12-15", jenis: "Pengeluaran", deskripsi: "Belanja Bulanan", jumlah: 3000000 }
];
let nextId = 3;

let dataPemasukan;
let dataPengeluaran;
let dataSaldo;
    
// --- Fungsi Bantuan: Format Mata Uang ---
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};


// --- Fungsi Perhitungan Sederhana (Statistik/Summary) ---
function calculateStats(data) {
    // Perhitungan: Total Pemasukan
    const totalPemasukan = data.filter(t => t.jenis === 'Pemasukan')
                                    .reduce((sum, t) => sum + t.jumlah, 0);
    dataPemasukan = totalPemasukan;
    const totalPemasukanRupiah = formatRupiah(totalPemasukan);
    document.getElementById("totIncome").innerHTML = totalPemasukanRupiah;

    // Perhitungan: Total Pengeluaran
    const totalPengeluaran = data.filter(t => t.jenis === 'Pengeluaran')
                                    .reduce((sum, t) => sum + t.jumlah, 0);
    dataPengeluaran = totalPengeluaran
    const totalPengeluaranRupiah = formatRupiah(totalPengeluaran);
    document.getElementById("totExpense").innerHTML = totalPengeluaranRupiah;

    // Perhitungan: Saldo Akhir
    const saldoAkhir = totalPemasukan - totalPengeluaran;
    dataSaldo = saldoAkhir
    const saldoAkhirRupiah = formatRupiah(saldoAkhir);
    document.getElementById("totSaldo").innerHTML = saldoAkhirRupiah; 

}

// --- Fungsi Render Data (Menampilkan, Filter, Hapus) ---
function renderData() {

    const tableBody = document.getElementById('transaksi-table-body');   
    tableBody.innerHTML = ''; 
     
        
    // Ambil nilai filter
    const filterJenis = document.getElementById('filter-jenis').value;
    const filterKeyword = document.getElementById('filter-keyword').value.toLowerCase();
        
    // Filter Data (Pencarian Ganda)
    const filteredData = dataTransaksi.filter(data => {
        const matchesJenis = !filterJenis || data.jenis === filterJenis;
        const matchesKeyword = data.deskripsi.toLowerCase().includes(filterKeyword);
        return matchesJenis && matchesKeyword;
    });

    // 1. Perhitungan Sederhana (Statistik/Summary)
    calculateStats(dataTransaksi); // Statistik dihitung berdasarkan SEMUA data, bukan yang terfilter.
    // NOTE: Jika ingin statistik berdasarkan filter, ganti 'dataTransaksi' dengan 'filteredData' di atas.

    // 2. Tampilkan Data
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Tidak ada transaksi yang cocok dengan filter.</td></tr>';
        return;
    }
    filteredData.forEach((data, index) => {
        const isPemasukan = data.jenis === 'Pemasukan';
            
        const row = tableBody.insertRow();
        row.insertCell(0).innerText = index + 1;
        row.insertCell(1).innerText = data.tanggal;
        row.insertCell(2).innerText = data.jenis;
        row.insertCell(3).innerText = data.deskripsi;
            
        // Tampilkan Jumlah dengan format dan warna
        const jumlahCell = row.insertCell(4);
        jumlahCell.className = isPemasukan ? 'pemasukan' : 'pengeluaran';
        jumlahCell.innerText = formatRupiah(data.jumlah);
            
        // Kolom Aksi (Ubah & Hapus)
        const aksiCell = row.insertCell(5);
        const editBtn = document.createElement('button');
        editBtn.innerText = 'Ubah';
        editBtn.className = 'edit-btn';
        editBtn.onclick = () => editTransaksi(data.id);

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Hapus';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = () => deleteTransaksi(data.id);

        aksiCell.appendChild(editBtn);
        aksiCell.appendChild(deleteBtn);
    });
}

// --- Fungsi Tambah/Ubah Data ---
document.getElementById('transaksi-form').addEventListener('submit', function(e) {
    e.preventDefault();
        
    const id = document.getElementById('transaksi-id').value;
    const tanggal = document.getElementById('tanggal').value;
    const jenis = document.getElementById('jenis').value;
    const deskripsi = document.getElementById('deskripsi').value;
    const jumlah = parseInt(document.getElementById('jumlah').value);

    if (id) {
        // Ubah Data
        const index = dataTransaksi.findIndex(data => data.id === parseInt(id));
        if (index !== -1) {
            dataTransaksi[index] = { id: parseInt(id), tanggal, jenis, deskripsi, jumlah };
            alert('Transaksi berhasil diubah!');
        }
    } else {
        // Tambah Data
        const newData = { id: nextId++, tanggal, jenis, deskripsi, jumlah };
        dataTransaksi.push(newData);
        console.log(newData);
            
        alert('Transaksi berhasil ditambahkan!');
    }

    // Reset Form
    document.getElementById('transaksi-form').reset();
    document.getElementById('transaksi-id').value = '';
    document.getElementById('form-title').innerText = 'Catat Transaksi Baru';
    document.getElementById('submit-btn').innerText = 'Tambah Transaksi';
        
    renderData(); // Perbarui tampilan
});

// --- Fungsi Edit (Memuat Data ke Form) ---
function editTransaksi(id) {
    const data = dataTransaksi.find(d => d.id === id);
    if (data) {
        document.getElementById('transaksi-id').value = data.id;
        document.getElementById('tanggal').value = data.tanggal;
        document.getElementById('jenis').value = data.jenis;
        document.getElementById('deskripsi').value = data.deskripsi;
        document.getElementById('jumlah').value = data.jumlah;
            
        document.getElementById('form-title').innerText = `Ubah Transaksi ID: ${data.id}`;
        document.getElementById('submit-btn').innerText = 'Simpan Perubahan';
            
        document.getElementById('tanggal').focus();
    }
}

// --- Fungsi Hapus Data ---
function deleteTransaksi(id) {
    if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
        dataTransaksi = dataTransaksi.filter(data => data.id !== id);
        alert('Transaksi berhasil dihapus!');
        renderData(); 
    }
}

// Inisialisasi: Render data pertama kali saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Set tanggal default form ke hari ini
    document.getElementById('tanggal').valueAsDate = new Date();
    renderData();
});

// Dapatkan konteks canvas 
const ctx = 
document.getElementById('transaksiChart'); 
let myChart; // Variabel untuk menyimpan objek chart 
 
// Fungsi untuk membuat atau mengupdate chart 
function createOrUpdateChart(data, labels, colors) { 
    // Jika chart sudah ada, hancurkan (destroy) untuk menghindari tumpang tindih 
    if (myChart) { 
        myChart.destroy(); 
    } 
 
    // Buat chart baru 
    myChart = new Chart(ctx, { 
        type: 'doughnut', // Tipe chart: doughnut 
        data: { 
            labels: labels, // Label (Nama Kategori) 
            datasets: [{ 
                label: 'Jumlah Pengeluaran', 
                data: data, // Data (Nilai Pengeluaran) 
                backgroundColor: colors, // Warna Latar Belakang 
                hoverOffset: 4 
            }] 
        }, 
        options: { 
            responsive: true, 
            plugins: { 
                legend: { 
                    position: 'top', 
                }, 
                title: { 
                    display: true, 
                    text: 'Distribusi Pengeluaran Bulanan' 
                } 
            } 
        } 
    }); 
} 
 
// Fungsi untuk mengambil data dari input HTML 
function getChartData() { 
    // Konfigurasi data untuk Chart.js 
    const labels = ['Pemasukan', 'Pengeluaran', 'Saldo']; 
    const data = [ dataPemasukan, dataPengeluaran, dataSaldo ]; 
    // Contoh warna 
    const colors = [ 
        '#2ecc71',
        '#e74c3c',
        '#f39c12' 
    ]; 

 
return { data, labels, colors }; 
} 
// Handler saat formulir disubmit 
document.getElementById('transaksi-form').addEventListener('submit', 
function(event) { 
event.preventDefault(); // Mencegah form melakukan submit default (reload halaman) 
const { data, labels, colors } = getChartData(); 
// Panggil fungsi untuk mengupdate chart 
createOrUpdateChart(data, labels, colors); 
}); 
// Panggil fungsi di awal untuk menampilkan chart dengan nilai default 
document.addEventListener('DOMContentLoaded', function() { 
const { data, labels, colors } = getChartData(); 
createOrUpdateChart(data, labels, colors); 
}); 