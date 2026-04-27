

// ================== DATA ==================
let patients = JSON.parse(localStorage.getItem("patients"));

if (!patients || patients.length === 0) {

    patients = [
        { name: "أحمد محمد", age: 25, condition: "برد", nid: "11111111111111", file: "" },
        { name: "سارة علي", age: 30, condition: "أنفلونزا", nid: "22222222222222", file: "" },
        { name: "محمد حسن", age: 40, condition: "ضغط", nid: "33333333333333", file: "" },
        { name: "مريم خالد", age: 22, condition: "حساسية", nid: "44444444444444", file: "" },
        { name: "يوسف أحمد", age: 35, condition: "سكر", nid: "55555555555555", file: "" },
        { name: "نور إبراهيم", age: 28, condition: "صداع", nid: "66666666666666", file: "" },
        { name: "عمر محمود", age: 50, condition: "قلب", nid: "77777777777777", file: "" },
        { name: "دينا سامي", age: 27, condition: "أنيميا", nid: "88888888888888", file: "" },
        { name: "خالد عبد الله", age: 45, condition: "كلى", nid: "99999999999999", file: "" },
        { name: "بسمة حسين", age: 33, condition: "جلدية", nid: "10101010101010", file: "" }
    ];

    localStorage.setItem("patients", JSON.stringify(patients));
}

let tempFile = "";

// ================= NAVIGATION =================
function goLogin() {
    window.location = "login.html";
}

function goUser() {
    window.location = "user.html";
}

// ================= LOGIN =================
function loginDoctor() {

    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === "ms" && p === "123456") {
        showLoader();
        setTimeout(() => {
            window.location = "dashboard.html";
        }, 800);
    } else {
        alert("❌ بيانات خاطئة");
    }

}

// ================= ADD PATIENT =================
function addPatient() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let condition = document.getElementById("condition").value;
    let nid = document.getElementById("nid").value;

    if (!name || !age || !condition || !nid) {
        alert("⚠️ من فضلك املأ كل البيانات");
        return;
    }

    patients.push({ name, age, condition, nid, file: tempFile });

    localStorage.setItem("patients", JSON.stringify(patients));

    alert("✅ تم الحفظ بنجاح");

    tempFile = "";

    displayPatients();
}

// ================= DISPLAY PATIENTS =================
function displayPatients() {

    let box = document.getElementById("patients");
    if (!box) return;

    box.innerHTML = "";

    patients.forEach((p, i) => {

        box.innerHTML += `
<div class="card fade-in" onclick="openProfile(${i})">
<h3>${p.name}</h3>
<p>📌 ${p.nid}</p>
</div>
`;

    });

}

// ================= OPEN PROFILE =================
function openProfile(i) {

    showLoader();

    setTimeout(() => {
        window.location = "patient-profile.html?id=" + i;
    }, 500);

}

// ================= LOAD PROFILE =================
function loadProfile() {

    let id = new URLSearchParams(window.location.search).get("id");
    let p = patients[id];

    let box = document.getElementById("profileData");

    if (!p) return;

    box.innerHTML = `
<div class="card big-card fade-in">

<h2>${p.name}</h2>

<p>👤 العمر: ${p.age}</p>
<p>🩺 الحالة: ${p.condition}</p>
<p>🆔 الرقم القومي: ${p.nid}</p>

${p.file ? `<img src="${p.file}" width="200" style="margin-top:20px;border-radius:10px;">` : ""}

</div>
`;

}

// ================= SEARCH =================
function searchByNID() {

    let nid = document.getElementById("searchNid").value;
    let result = document.getElementById("result");

    let index = patients.findIndex(p => p.nid === nid);

    if (index !== -1) {

        result.innerHTML = `
<div class="card fade-in" onclick="openProfile(${index})">
<h3>${patients[index].name}</h3>
<p>اضغط لعرض الملف</p>
</div>
`;

    } else {
        result.innerHTML = "❌ غير موجود";
    }

}

// ================= USER ACCESS =================
function accessByNID() {

    let nid = document.getElementById("userNid").value;

    let index = patients.findIndex(p => p.nid === nid);

    if (index !== -1) {

        showLoader();

        setTimeout(() => {
            window.location = "patient-profile.html?id=" + index;
        }, 500);

    } else {
        alert("❌ الرقم غير موجود");
    }

}

// ================= FILE UPLOAD =================
function uploadTemp(e) {

    let reader = new FileReader();

    reader.onload = function () {
        tempFile = reader.result;
    };

    reader.readAsDataURL(e.target.files[0]);

}

// ================= UI NAVIGATION =================
function showPage(id) {

    document.querySelectorAll(".page").forEach(p => p.style.display = "none");

    document.getElementById(id).style.display = "block";

    displayPatients();

}

// ================= LOADER =================
function showLoader() {

    let loader = document.createElement("div");

    loader.id = "loader";

    loader.innerHTML = `
<div style="
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:#0008;
display:flex;
justify-content:center;
align-items:center;
z-index:9999;
">
<div style="
width:60px;
height:60px;
border:6px solid #fff;
border-top:6px solid transparent;
border-radius:50%;
animation:spin 1s linear infinite;
"></div>
</div>
`;

    document.body.appendChild(loader);

    setTimeout(() => {
        loader.remove();
    }, 700);

}

// ================= GLOBAL ANIMATION =================
window.onload = () => {
    document.body.classList.add("fade-in");
};