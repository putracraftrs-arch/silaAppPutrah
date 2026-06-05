// Daftar Kode Layanan

const LAYANAN = ['CAK', 'PDA', 'TMN', 'SKA']

// Validasi Form

function validasiForm(){
    // 1. Dapatkan semua nilai dari inputan
    // trim untuk memotong spasi yang tidak perlu
    const namalengkap = document.getElementById('namalengkap').value.trim();
    const nim = document.getElementById('NIM').value.trim();
    const prodi = document.getElementById('prodi').value.trim();
    const layanan = document.getElementById('layanan').value;
    const tanggal = document.getElementById('tanggal').value;
    const keterangan = document.getElementById('keterangan').value.trim();

    // Validasi 1: Cek apakah ada field yang kosong
    if (namalengkap === '' || nim === '' || prodi === '' || layanan === '' || tanggal === ''){
        alert('❌ Semua field harus diisi!');
        return false; //mencegah form tersubmit
    }
}