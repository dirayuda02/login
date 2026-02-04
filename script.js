const form = document.getElementById("absenForm");
const tbody = document.getElementById("dataAbsen");

let dataAbsen = JSON.parse(localStorage.getItem("absensi")) || [];

function tampilkanData() {
    tbody.innerHTML = "";
    dataAbsen.forEach((item, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.status}</td>
            <td>${item.tanggal}</td>
            <td>${item.jam}</td>
            <td>
                <button class="delete" onclick="hapusData(${index})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const status = document.getElementById("status").value;

    const now = new Date();
    const tanggal = now.toLocaleDateString("id-ID");
    const jam = now.toLocaleTimeString("id-ID");

    dataAbsen.push({ nama, status, tanggal, jam });
    localStorage.setItem("absensi", JSON.stringify(dataAbsen));

    form.reset();
    tampilkanData();
});

function hapusData(index) {
    dataAbsen.splice(index, 1);
    localStorage.setItem("absensi", JSON.stringify(dataAbsen));
    tampilkanData();
}

tampilkanData();
