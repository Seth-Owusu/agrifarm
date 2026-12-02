const parameters = new URLSearchParams(window.location.search);
const product = {
    id: parameters.get("id"),
    name: parameters.get("name"),
    description: parameters.get("description"),
    price: parameters.get("price"),
    image: parameters.get("image"),
    unitPrice: Number(parameters.get("unitPrice")),
    quantity: 1
};

const productDetail = document.querySelector("[data-product-detail]");
const productError = document.querySelector("[data-product-error]");

if (!product.id || !/^[a-z0-9-]+$/.test(product.id)
    || !product.name || !product.description || !product.price
    || !/^image\/[a-z0-9_-]+\.png$/i.test(product.image || "")
    || !Number.isFinite(product.unitPrice) || product.unitPrice <= 0) {
    productError.hidden = false;
} else {
    document.title = `${product.name} | AGRI FARM`;
    document.querySelector("[data-product-image]").src = product.image;
    document.querySelector("[data-product-image]").alt = product.name;
    document.querySelector("[data-product-name]").textContent = product.name;
    document.querySelector("[data-product-description]").textContent = product.description;
    document.querySelector("[data-product-price]").textContent = product.price;
    productDetail.hidden = false;

    const lists = window.agriFarmStore.loadLists();
    const status = document.querySelector("[data-product-status]");

    document.querySelectorAll("[data-add-product-to]").forEach((button) => {
        const listName = button.dataset.addProductTo;
        const isAdded = lists[listName].some((item) => item.id === product.id);

        button.disabled = isAdded;
        if (isAdded) {
            button.textContent = `Added to ${listName === "cart" ? "Cart" : "Watchlist"}`;
        }

        button.addEventListener("click", () => {
            if (lists[listName].some((item) => item.id === product.id)) {
                return;
            }

            lists[listName].push(product);
            window.agriFarmStore.saveLists(lists);
            button.disabled = true;
            button.textContent = `Added to ${listName === "cart" ? "Cart" : "Watchlist"}`;
            status.textContent = `${product.name} added to ${listName === "cart" ? "Cart" : "Watchlist"}.`;
        });
    });
}
