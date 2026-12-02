const storageKey = "agriFarmLists";

function isValidItem(item) {
    return item !== null
        && typeof item.id === "string"
        && typeof item.name === "string"
        && typeof item.image === "string"
        && typeof item.price === "string"
        && Number.isFinite(item.unitPrice)
        && Number.isSafeInteger(item.quantity)
        && item.quantity >= 1;
}

function loadLists() {
    const storedLists = sessionStorage.getItem(storageKey);

    if (storedLists === null) {
        return { cart: [], watchlist: [] };
    }

    const lists = JSON.parse(storedLists);
    if (!lists || !Array.isArray(lists.cart) || !Array.isArray(lists.watchlist)
        || !lists.cart.every(isValidItem) || !lists.watchlist.every(isValidItem)) {
        throw new Error("Stored cart or watchlist data is invalid.");
    }

    return lists;
}

function saveLists(lists) {
    sessionStorage.setItem(storageKey, JSON.stringify(lists));
}

window.agriFarmStore = { loadLists, saveLists };
