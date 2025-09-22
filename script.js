const form = document.getElementById('prorataForm');
const hasilDiv = document.getElementById('hasil');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    const A = parseFloat(document.getElementById('A').value);
    const B = parseFloat(document.getElementById('B').value);
    const C = parseFloat(document.getElementById('C').value);
    const D = parseFloat(document.getElementById('D').value);
    const E = parseFloat(document.getElementById('E').value);

    // Perhitungan berdasarkan rumus
    const temp = (A / B * C) + D + E;
    const prorata = temp + (temp * 0.11);

    hasilDiv.innerHTML = `Nilai Prorata: <strong>${prorata.toFixed(2)}</strong>`;
});