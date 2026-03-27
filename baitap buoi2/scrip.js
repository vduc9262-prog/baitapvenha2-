let Singers = [
    {id:1, name:"Sơn Tùng M-TP", birthDate:"1994-07-05", nationality:"Việt Nam", followers:8500000, genre:"V-Pop"},
    {id:2, name:"Jisoo", birthDate:"1995-01-03", nationality:"Hàn Quốc", followers:32000000, genre:"K-Pop"},
    {id:3, name:"Taylor Swift", birthDate:"1989-12-13", nationality:"Mỹ", followers:95000000, genre:"Pop"}
];

let editId = null ;  

const saveData = () => {
    localStorage.setItem("listSinger", JSON.stringify(Singers));
};

const getData = () => {
    const data = localStorage.getItem("listSinger");
    if (data) {
        Singers = JSON.parse(data);
    }
};
getData();

let container = document.getElementById("main");

const renderSinger = () => {
    let html = ``
    Singers.forEach((el, index) => {
        html += `
        <tr>
            <td>${index + 1}</td>
            <td>${el.name}</td>
            <td>${el.birthDate}</td>
            <td>${el.nationality}</td>
            <td>${el.followers}</td>
            <td>${el.genre}</td>
            <td>
                <button onclick="updateSinger(${el.id})" style="margin-right:8px;">Sửa</button>
                <button onclick="deleteSinger(${el.id})">Xóa</button>
            </td>
        </tr>`;
    });

    container.innerHTML = html;
};

renderSinger();

let newName = document.getElementById("name");
let newYear = document.getElementById("year");
let newNationality = document.getElementById("nationality");
let newFollower = document.getElementById("follower");
let newGenre = document.getElementById("genre");
let buttonEl = document.getElementById("btn_add");
let buttonCancleElement = document.getElementById("btn-cancel");
let titleElement = document.getElementById("title");

buttonEl.addEventListener("click", (e) => {
    e.preventDefault();

    let NAME = newName.value.trim();
    let YEAR = newYear.value.trim();
    let NATI = newNationality.value.trim();
    let FOLL = newFollower.value.trim();
    let GENRE = newGenre.value.trim();

    if (!NAME || !YEAR || !NATI || !FOLL || !GENRE) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (editId !== null) {
  
        let singer = Singers.find(s => s.id === editId);
        if (singer) {
            singer.name = NAME;
            singer.birthDate = YEAR;
            singer.nationality = NATI;
            singer.followers = FOLL;
            singer.genre = GENRE;
        }

        alert("Cập nhật ca sĩ thành công!");
        editId = null;
        titleElement.textContent = "Thêm ca sĩ";
        buttonEl.textContent = "Thêm";
        buttonCancleElement.style.display = "none";

    } else {

        let NewSinger = {
            id: Date.now(),
            name: NAME,
            birthDate: YEAR,
            nationality: NATI,
            followers: FOLL,
            genre: GENRE,
        };
        Singers.push(NewSinger);
        alert("Thêm ca sĩ thành công!");
    }

    saveData();
    renderSinger();

    // Reset form
    newName.value = "";
    newYear.value = "";
    newNationality.value = "";
    newFollower.value = "";
    newGenre.value = "";
});

let updateSinger = (id) => {     
    let singer = Singers.find(s => s.id === id);
    if (!singer) return;

    titleElement.textContent = "Chỉnh sửa ca sĩ";
    buttonEl.textContent = "Cập nhật";
    buttonCancleElement.style.display = "inline-block";

    newName.value = singer.name;
    newYear.value = singer.birthDate;
    newNationality.value = singer.nationality;
    newFollower.value = singer.followers;
    newGenre.value = singer.genre;

    editId = id;
};

let deleteSinger = (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa ca sĩ này không?")) {
        Singers = Singers.filter(s => s.id !== id);
        saveData();
        renderSinger();
    };
};

// ==================== HỦY ====================
buttonCancleElement.addEventListener("click", () => {
    editId = null;

    newName.value = "";
    newYear.value = "";
    newNationality.value = "";
    newFollower.value = "";
    newGenre.value = "";

    titleElement.textContent = "Thêm ca sĩ";
    buttonEl.textContent = "Thêm";
    buttonCancleElement.style.display = "none";
});