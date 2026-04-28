const apiUrl = "https://universities.hipolabs.com/search?country=cambodia";
const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(apiUrl);

const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");

async function loadUniversities() {
    tableBody.innerHTML = "";
    message.style.color = "green";
    message.innerHTML = "Loading data...";

    try {
        let data;

        try {
            data = await fetchData(apiUrl);
        } catch (error) {
            console.log("Direct API failed. Trying proxy...", error);
            data = await fetchData(proxyUrl);
        }

        if (!Array.isArray(data) || data.length === 0) {
            message.style.color = "red";
            message.innerHTML = "No data found.";
            return;
        }

        message.innerHTML = "Data loaded successfully.";

        data.forEach(function(university, index) {
            let website = university.web_pages && university.web_pages.length > 0
                ? university.web_pages[0]
                : "#";

            let row = `
                <tr>
                    <td class="text-center">${index + 1}</td>
                    <td>${university.name}</td>
                    <td>
                        <a href="${website}" target="_blank" class="website-link">
                            ${website}
                        </a>
                    </td>
                    <td class="text-center">${university.country}</td>
                    <td class="text-center">
                        <button class="btn btn-success btn-sm" onclick="toggleStatus(this)">On/Off</button>
                    </td>
                    <td class="text-center">
                        <button class="btn btn-danger btn-sm" onclick="deleteRow(this)">Delete</button>
                    </td>
                    <td class="text-center">
                        <button class="btn btn-success btn-sm" onclick="editRow(this)">Edit</button>
                    </td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });

    } catch (error) {
        message.style.color = "red";
        message.innerHTML = "Error loading data. Please check your internet connection or run with Live Server.";
        console.log(error);
    }
}

async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("API request failed");
    }

    return await response.json();
}

function toggleStatus(button) {
    if (button.classList.contains("btn-success")) {
        button.classList.remove("btn-success");
        button.classList.add("btn-secondary");
        button.innerHTML = "Off";
    } else {
        button.classList.remove("btn-secondary");
        button.classList.add("btn-success");
        button.innerHTML = "On/Off";
    }
}

function deleteRow(button) {
    let row = button.parentElement.parentElement;
    row.remove();
    updateNumber();
}

function editRow(button) {
    let row = button.parentElement.parentElement;

    let nameCell = row.cells[1];
    let websiteCell = row.cells[2];
    let countryCell = row.cells[3];

    let oldName = nameCell.innerText;
    let oldWebsite = websiteCell.innerText;
    let oldCountry = countryCell.innerText;

    let newName = prompt("Enter new university name:", oldName);
    let newWebsite = prompt("Enter new website:", oldWebsite);
    let newCountry = prompt("Enter new country:", oldCountry);

    if (newName !== null && newName.trim() !== "") {
        nameCell.innerHTML = newName;
    }

    if (newWebsite !== null && newWebsite.trim() !== "") {
        websiteCell.innerHTML = `
            <a href="${newWebsite}" target="_blank" class="website-link">
                ${newWebsite}
            </a>
        `;
    }

    if (newCountry !== null && newCountry.trim() !== "") {
        countryCell.innerHTML = newCountry;
    }
}

function updateNumber() {
    let rows = tableBody.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].innerHTML = i + 1;
    }
}
