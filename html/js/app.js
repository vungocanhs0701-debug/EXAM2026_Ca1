const tableBody = document.getElementById("productTableBody");

function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + " đ";
}

function renderProducts() {
    tableBody.innerHTML = "";

    products.forEach((product, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${formatPrice(product.price)}</td>
            <td>
                <span class="badge-status ${product.status === "Còn hàng" ? "in-stock" : "out-stock"}">
                    ${product.status}
                </span>
            </td>
        `;

        tableBody.appendChild(tr);
    });
}

function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = document.getElementById("productPrice").value;
    const status = document.getElementById("productStatus").value;

    if (name === "" || category === "" || price === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const newProduct = {
        id: products.length + 1,
        name: name,
        category: category,
        price: Number(price),
        status: status
    };

    products.push(newProduct);
    renderProducts();
    resetForm();
}

function resetForm() {
    document.getElementById("productName").value = "";
    document.getElementById("productCategory").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productStatus").value = "Còn hàng";
}

renderProducts();
