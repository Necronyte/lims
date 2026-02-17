// 1. Örnek Veriler
const samples = [
    { barcode: "DNA-9912", type: "Homosapiens Genom", expiry: "15.12.2026", status: "Güvenli" },
    { barcode: "DNA-4405", type: "Mitokondriyal DNA", expiry: "20.05.2026", status: "Kritik" },
    { barcode: "DNA-1102", type: "Plazmid Vektör", expiry: "10.01.2027", status: "Güvenli" }
];

// 2. Tabloyu Ekrana Basan Fonksiyon
function renderTable(data) {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = ""; 

    data.forEach(item => {
        const statusClass = item.status === "Kritik" ? "critical" : "safe";
        const row = `
            <tr>
                <td><strong>${item.barcode}</strong></td>
                <td>${item.type}</td>
                <td>${item.expiry}</td>
                <td><span class="status ${statusClass}">${item.status}</span></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// 3. Arama/Filtreleme Mantığı
document.getElementById("searchInput").addEventListener("keyup", (e) => {
    const searchText = e.target.value.toLowerCase();
    const filteredData = samples.filter(item => 
        item.barcode.toLowerCase().includes(searchText)
    );
    renderTable(filteredData);
});

// 4. "Yeni Kayıt" Buton Etkileşimi
document.getElementById("addBtn").addEventListener("click", () => {
    alert("Kayıt formu hazırlandığında buraya bağlanacak!");
});

// Sayfa ilk açıldığında tabloyu doldur
document.addEventListener("DOMContentLoaded", () => renderTable(samples));