// Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark');
    let btn = document.getElementById('darkModeToggle');
    btn.textContent = document.body.classList.contains('dark') ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Gadget functions
async function add() {
    let name = document.getElementById("name").value.trim();
    let category = document.getElementById("category").value;

    if (name === "") {
        alert("Enter a name!");
        return;
    }

    await fetch('/add', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, category, time: Date.now() })
    });

    document.getElementById("name").value = "";
    loadList();
}

async function deleteItem(id) {
    await fetch(`/delete?id=${id}`, { method: 'DELETE' });
    loadList();
}

async function editItem(id) {
    let newName = prompt("Enter new name:");
    if (!newName) return;

    await fetch(`/edit?id=${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name: newName })
    });

    loadList();
}

async function loadList() {
    let r = await fetch('/list');
    let data = await r.json();

    let search = document.getElementById("search").value.toLowerCase();
    let sortType = document.getElementById("sort").value;

    // filter
    data = data.filter(g => g.name.toLowerCase().includes(search));

    // sorting
    if (sortType === "az") data.sort((a,b)=>a.name.localeCompare(b.name));
    if (sortType === "za") data.sort((a,b)=>b.name.localeCompare(a.name));
    if (sortType === "new") data.sort((a,b)=>b.time - a.time);

    let list = document.getElementById("list");
    list.innerHTML = "";

    if (data.length === 0) {
        list.innerHTML = '<p class="empty">No gadgets found.</p>';
        return;
    }

    data.forEach((g, i) => {
        let card = document.createElement("div");
        card.className = "card";

        let left = document.createElement("div");
        left.innerHTML = `<div class="title">📦 ${g.name}</div>
                          <div class="category">${g.category}</div>`;

        let actions = document.createElement("div");
        actions.className = "actions";
        actions.innerHTML = `
            <button class="edit-btn" onclick="editItem(${i})">Edit</button>
            <button onclick="deleteItem(${i})">Delete</button>
        `;

        card.appendChild(left);
        card.appendChild(actions);
        list.appendChild(card);
    });
}
