const lists = window.agriFarmStore.loadLists();

const listLabels = {
    cart: "Cart",
    watchlist: "Watchlist"
};

const dialog = document.querySelector(".list-dialog");
const dialogTitle = document.querySelector("#list-dialog-title");
const emptyMessage = document.querySelector("[data-list-empty]");
const listItems = document.querySelector("[data-list-items]");
const statusMessage = document.querySelector("[data-status]");
const storefront = document.querySelector("[data-storefront]");
const checkoutView = document.querySelector("[data-checkout-view]");
const siteFooter = document.querySelector(".site-footer");
const cartSummary = document.querySelector("[data-cart-summary]");
const cartTotal = document.querySelector("[data-cart-total]");
const checkoutButton = document.querySelector("[data-proceed-checkout]");
const checkoutItems = document.querySelector("[data-checkout-items]");
const checkoutTotal = document.querySelector("[data-checkout-total]");
const buyerForm = document.querySelector("[data-buyer-form]");
const orderConfirmation = document.querySelector("[data-order-confirmation]");
const orderConfirmationMessage = document.querySelector("[data-order-confirmation-message]");
let activeList = "cart";

function formatCurrency(amount) {
    return `GH₵${amount.toFixed(2)}`;
}

function getCartTotal() {
    return lists.cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

function renderButtons() {
    for (const listName of Object.keys(lists)) {
        document.querySelectorAll(`[data-add-to="${listName}"]`).forEach((button) => {
            const productCard = button.closest(".product-card");
            const isAdded = lists[listName].some((item) => item.id === productCard.dataset.productId);
            button.disabled = isAdded;
            button.textContent = isAdded
                ? `Added to ${listLabels[listName]}`
                : `Add to ${listLabels[listName]}`;
        });
    }
}

function configureProductLinks() {
    document.querySelectorAll(".product-card").forEach((productCard) => {
        const detailLink = productCard.querySelector("[data-product-link]");
        const image = productCard.querySelector(".product-card__image");
        const description = productCard.querySelector("p:not(.product-card__price)");
        const parameters = new URLSearchParams({
            id: productCard.dataset.productId,
            name: productCard.dataset.productName,
            price: productCard.dataset.productPrice,
            unitPrice: productCard.dataset.unitPrice,
            image: image.getAttribute("src"),
            description: description.textContent.trim()
        });

        detailLink.href = `product.html?${parameters.toString()}`;
    });
}

function renderList() {
    const items = lists[activeList];
    dialogTitle.textContent = listLabels[activeList];
    emptyMessage.hidden = items.length > 0;
    emptyMessage.textContent = activeList === "cart"
        ? "Your cart is empty."
        : "Your watchlist is empty.";
    listItems.replaceChildren();
    cartSummary.hidden = activeList !== "cart";
    cartTotal.textContent = formatCurrency(getCartTotal());
    checkoutButton.disabled = lists.cart.length === 0;

    items.forEach((item) => {
        const row = document.createElement("li");
        const image = document.createElement("img");
        const details = document.createElement("div");
        const name = document.createElement("span");
        const price = document.createElement("span");
        const quantityTotal = document.createElement("span");
        const removeButton = document.createElement("button");

        image.className = "list-dialog__image";
        image.src = item.image;
        image.alt = item.name;
        details.className = "list-dialog__item-details";
        name.textContent = item.name;
        price.className = "list-dialog__price";
        price.textContent = item.price;
        details.append(name, price);

        if (activeList === "cart") {
            const quantityLabel = document.createElement("label");
            const quantityInput = document.createElement("input");

            quantityLabel.className = "quantity-control";
            quantityLabel.append("Quantity");
            quantityInput.type = "number";
            quantityInput.min = "1";
            quantityInput.step = "1";
            quantityInput.value = String(item.quantity);
            quantityInput.setAttribute("aria-label", `Quantity for ${item.name}`);
            quantityInput.addEventListener("change", () => {
                const quantity = Number(quantityInput.value);

                if (!Number.isSafeInteger(quantity) || quantity < 1) {
                    quantityInput.value = String(item.quantity);
                    statusMessage.textContent = "Enter a whole quantity of 1 or more.";
                    return;
                }

                item.quantity = quantity;
                window.agriFarmStore.saveLists(lists);
                renderList();
            });

            quantityLabel.append(quantityInput);
            quantityTotal.className = "list-dialog__price";
            quantityTotal.textContent = `Line total: ${formatCurrency(item.unitPrice * item.quantity)}`;
            details.append(quantityLabel, quantityTotal);
        }

        removeButton.className = "list-dialog__remove";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            lists[activeList] = lists[activeList].filter((listItem) => listItem.id !== item.id);
            statusMessage.textContent = `${item.name} removed from ${listLabels[activeList]}.`;
            window.agriFarmStore.saveLists(lists);
            renderButtons();
            renderList();
        });

        row.append(image, details, removeButton);
        listItems.append(row);
    });
}

function renderCheckoutSummary() {
    checkoutItems.replaceChildren();

    lists.cart.forEach((item) => {
        const row = document.createElement("li");
        const details = document.createElement("div");
        const name = document.createElement("span");
        const price = document.createElement("span");
        const total = document.createElement("strong");

        details.className = "checkout__item-details";
        name.textContent = `${item.name} × ${item.quantity}`;
        price.className = "checkout__item-price";
        price.textContent = item.price;
        details.append(name, price);
        total.textContent = formatCurrency(item.unitPrice * item.quantity);
        row.append(details, total);
        checkoutItems.append(row);
    });

    checkoutTotal.textContent = formatCurrency(getCartTotal());
}

function showStorefront() {
    checkoutView.hidden = true;
    storefront.hidden = false;
    siteFooter.hidden = false;
    document.title = "AGRI FARM";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-open-list]").forEach((button) => {
    button.addEventListener("click", () => {
        activeList = button.dataset.openList;
        renderList();
        dialog.showModal();
    });
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => {
    dialog.close();
});

checkoutButton.addEventListener("click", () => {
    if (lists.cart.length === 0) {
        return;
    }

    buyerForm.reset();
    buyerForm.hidden = false;
    orderConfirmation.hidden = true;
    renderCheckoutSummary();
    dialog.close();
    storefront.hidden = true;
    checkoutView.hidden = false;
    siteFooter.hidden = true;
    document.title = "Checkout | AGRI FARM";
    window.scrollTo(0, 0);
    buyerForm.querySelector("input").focus();
});

document.querySelectorAll("[data-back-to-store]").forEach((button) => {
    button.addEventListener("click", showStorefront);
});

buyerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(buyerForm);
    const buyerName = String(formData.get("buyer-name")).trim();

    orderConfirmationMessage.textContent = `Order details are ready for ${buyerName}. Total: ${formatCurrency(getCartTotal())}.`;
    buyerForm.hidden = true;
    orderConfirmation.hidden = false;
});

document.querySelectorAll("[data-add-to]").forEach((button) => {
    button.addEventListener("click", () => {
        const listName = button.dataset.addTo;
        const productCard = button.closest(".product-card");
        const unitPrice = Number(productCard.dataset.unitPrice);
        const product = {
            id: productCard.dataset.productId,
            name: productCard.dataset.productName,
            image: productCard.querySelector(".product-card__image").getAttribute("src"),
            price: productCard.dataset.productPrice,
            unitPrice,
            quantity: 1
        };

        if (!lists[listName]) {
            throw new Error(`Unknown list: ${listName}`);
        }
        if (!Number.isFinite(product.unitPrice) || product.unitPrice < 0) {
            throw new Error(`Invalid price for ${product.name}`);
        }

        if (lists[listName].some((item) => item.id === product.id)) {
            return;
        }

        lists[listName].push(product);
        window.agriFarmStore.saveLists(lists);
        statusMessage.textContent = `${product.name} added to ${listLabels[listName]}.`;
        renderButtons();
    });
});

configureProductLinks();
renderButtons();
