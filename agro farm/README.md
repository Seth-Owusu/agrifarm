# AGRI FARM

A farm-produce storefront built with HTML, CSS, and JavaScript.

## Run

Open `index.html` in a browser. Or, with Python installed, run:

```powershell
python -m http.server 8000
```

Visit <http://localhost:8000>.

## Features

- Browse carrots, eggs, maize, mangoes, pawpaw, pineapple, plantain, tomatoes, watermelon, and yam.
- View product details and prices in Ghana cedis (GHS).
- Add products to the cart or watchlist, adjust cart quantities, and review the total.
- Enter buyer and delivery details during checkout.

## Files

- `index.html` — storefront and checkout.
- `product.html` — product detail page.
- `app.js` — cart, watchlist, and checkout behavior.
- `product.js` — product detail behavior.
- `store.js` — cart and watchlist storage.
- `style.css` — page styles.
- `image/` — farm and product images.

## Limitations

- Cart and watchlist data are stored in the browser for the current tab session.
- Checkout displays a confirmation but does not submit orders or process payments. Buyer details are not sent to a server.
