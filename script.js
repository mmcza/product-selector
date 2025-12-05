const FILES = { csv: 'data.csv', config: 'config.json' };
const COLS = { code: 'Product_code', link: 'Link' };

let db = [];
let configGroups = [];
let activeFilters = {};

// Load Data
Promise.all([
    fetch(FILES.config).then(r => r.json()),
    new Promise((resolve, reject) => {
        Papa.parse(FILES.csv, {
            download: true, header: true, skipEmptyLines: true,
            complete: (res) => resolve(res.data),
            error: reject
        });
    })
]).then(([configData, csvData]) => {
    configGroups = configData;
    db = csvData;
    initApp();
}).catch(console.error);

function initApp() {
    const container = document.getElementById('filter-container');
    container.innerHTML = '';

    // Loop through the GROUPS defined in JSON
    configGroups.forEach(group => {
        // Create the Group Card
        const card = document.createElement('div');
        card.className = 'group-card';

        const title = document.createElement('div');
        title.className = 'group-title';
        title.innerText = group.groupName;
        card.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'group-grid';

        // Loop through columns in this group
        group.columns.forEach(colName => {
            if (db.length > 0 && db[0].hasOwnProperty(colName)) {
                createDropdown(colName, grid);
            }
        });

        card.appendChild(grid);
        
        // Only append group if it has filters inside
        if(grid.hasChildNodes()){
            container.appendChild(card);
        }
    });

    renderList();
}

function createDropdown(colName, parent) {
    const rawValues = db.map(row => row[colName]);
    const uniqueValues = [...new Set(rawValues)].filter(v => v).sort();

    const wrapper = document.createElement('div');
    wrapper.className = 'filter-item';

    const label = document.createElement('label');
    label.innerText = colName;
    label.title = colName;

    const select = document.createElement('select');
    select.innerHTML = '<option value="All">All</option>';
    
    uniqueValues.forEach(val => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.innerText = val;
        select.appendChild(opt);
    });

    select.onchange = (e) => {
        const val = e.target.value;
        if (val === "All") delete activeFilters[colName];
        else activeFilters[colName] = val;
        renderList();
    };

    wrapper.appendChild(label);
    wrapper.appendChild(select);
    parent.appendChild(wrapper);
}

function renderList() {
    const container = document.getElementById('results');
    container.innerHTML = '';

    const results = db.filter(row => {
        return Object.keys(activeFilters).every(key => row[key] === activeFilters[key]);
    });

    document.getElementById('count').innerText = `${results.length} products found`;

    results.forEach(row => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => window.open(row[COLS.link], '_blank');
        card.innerHTML = `
            <span class="card-code">${row[COLS.code]}</span>
            <span style="color:var(--primary)">&#10148;</span>
        `;
        container.appendChild(card);
    });
}

function resetFilters() {
    activeFilters = {};
    document.querySelectorAll('select').forEach(s => s.value = 'All');
    renderList();
}

// Mobile Toggle Function
function toggleFilters() {
    const panel = document.getElementById('filter-panel');
    panel.classList.toggle('active');
    
    const btn = document.getElementById('mobile-filter-toggle');
    if(panel.classList.contains('active')) {
        btn.innerHTML = "&#10005; Close Filters";
    } else {
        btn.innerHTML = "&#9776; Filter Products";
    }
}