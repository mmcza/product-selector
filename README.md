# Product Selector website

# Link to the website: https://mmcza.github.io/product-selector/

A static, single-page filter for a product matrix. It reads `groups.json` (which parameters exist and how they're grouped) and `products.csv` (one row per device) at load time and filters entirely in the browser — no build step, no dependencies, no server.

## Two versions

Both behave identically. They differ only in the control used for a parameter:

| File | Controls | Link |
|---|---| --- |
| `index.html` | Buttons for parameters with 8 or fewer values, dropdown beyond that | https://mmcza.github.io/product-selector/ |
| `index-dropdowns.html` | Dropdown for every parameter, no exceptions | https://mmcza.github.io/product-selector/index-dropdowns.html |