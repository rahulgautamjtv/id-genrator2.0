
let idHistory = [];

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomPart(length) {
    const values = new Uint32Array(length);

    if (window.crypto && crypto.getRandomValues) {
        crypto.getRandomValues(values);
    } else {
        for (let i = 0; i < length; i++) {
            values[i] = Math.floor(Math.random() * 100000);
        }
    }

    return Array.from(values, value =>
        alphabet[value % alphabet.length]
    ).join("");
}

// RANDOM ID GENERATOR
function generateID() {
    const prefix = document.getElementById("prefix")
        .value.trim().replace(/[^a-z0-9]/gi, "").toUpperCase();

    const length = Number(document.getElementById("length").value);
    const includeYear = document.getElementById("year").checked;

    let parts = [];

    if (prefix) parts.push(prefix);

    if (includeYear) {
        parts.push(new Date().getFullYear());
    }

    parts.push(randomPart(length));

    const id = parts.join("-");

    document.getElementById("generatedID").textContent = id;

    idHistory.unshift(id);
    idHistory = idHistory.slice(0, 6);

    const history = document.getElementById("history");
    history.innerHTML = "";

    idHistory.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        history.appendChild(li);
    });

    document.getElementById("cardID").value = id;
    updateCard();
}

// COPY ID
function copyID() {
    const id = document.getElementById("generatedID").textContent;

    navigator.clipboard.writeText(id)
        .then(() => alert("ID Copied Successfully!"))
        .catch(() => alert("Copy failed. Please copy manually."));
}

// SWITCH TABS
function showTab(tab) {
    document.getElementById("random").classList.toggle(
        "hidden", tab !== "random"
    );

    document.getElementById("card").classList.toggle(
        "hidden", tab !== "card"
    );

    document.querySelectorAll(".tab").forEach(button => {
        button.classList.toggle(
            "active",
            button.textContent.trim().toLowerCase().startsWith(
                tab === "random" ? "random" : "digital"
            )
        );
    });
}

// UPDATE DIGITAL ID CARD
function updateCard() {
    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value.trim();
    const college = document.getElementById("college").value.trim();
    const email = document.getElementById("email").value.trim();
    const id = document.getElementById("cardID").value.trim();

    document.getElementById("previewName").textContent =
        name || "Your Name";

    document.getElementById("previewRole").textContent =
        role || "Your Designation";

    document.getElementById("previewCollege").textContent =
        college || "Your College";

    document.getElementById("previewEmail").textContent =
        email || "Your Email";

    document.getElementById("previewID").textContent =
        id || "ID-000000";
}

// UPDATE CARD ON INPUT
["name", "role", "college", "email", "cardID"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateCard);
});

// PROFILE PHOTO UPLOAD
document.getElementById("photo").addEventListener("change", function(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Photo must be smaller than 5 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {
        document.getElementById("previewPhoto").src = reader.result;
    };

    reader.readAsDataURL(file);
});

// DOWNLOAD ID CARD AS PNG
function downloadCard() {
    if (typeof html2canvas === "undefined") {
        alert("Please check your internet connection.");
        return;
    }

    html2canvas(document.getElementById("idCard"), {
        scale: 3,
        backgroundColor: null
    }).then(canvas => {
        const link = document.createElement("a");

        link.download = "my-digital-id-card.png";
        link.href = canvas.toDataURL("image/png");

        link.click();
    }).catch(() => {
        alert("Download failed. Please try again.");
    });
}

// INITIALIZE
generateID();
updateCard();
