function submitInfo() {
    let name = document.getElementById("studentName").value;
    let major = document.getElementById("studentMajor").value;

    if (name === "" || major === "") {
        alert("Please enter your Name and Major!");
    } else {
        document.getElementById("infoGreeting").innerHTML = "Hello " + name + "! Your major is " + major + ".";
    }
}

function countChars() {
    let commentText = document.getElementById("comments").value;
    document.getElementById("charCount").innerHTML = "Characters typed: " + commentText.length;
}

function updateDay() {
    let dayIds = ["dayMon", "dayTue", "dayWed", "dayThu", "dayFri"];
    for (let i = 0; i < dayIds.length; i++) {
        let radio = document.getElementById(dayIds[i]);
        if (radio.checked === true) {
            document.getElementById("dayStatus").innerHTML = "You selected " + radio.value + "!";
        }
    }
}

function updateSemester() {
    let sem = document.getElementById("semester").value;
    document.getElementById("semesterStatus").innerHTML = "Your semester evaluation: " + sem;
}

function updateSubjects() {
    let subIds = ["subWeb", "subPython", "subEnglish", "subMath"];
    let selected = [];
    let count = 0;

    for (let i = 0; i < subIds.length; i++) {
        let box = document.getElementById(subIds[i]);
        if (box.checked === true) {
            selected[count] = box.value;
            count++;
        }
    }

    if (selected.length === 0) {
        document.getElementById("subjectStatus").innerHTML = "No subject selected.";
    } else if (selected.length === 1) {
        document.getElementById("subjectStatus").innerHTML = "You selected " + selected[0] + " subject.";
    } else {
        let list = "";
        for (let i = 0; i < selected.length; i++) {
            if (i === 0) {
                list += selected[i];
            } else {
                list += ", " + selected[i];
            }
        }
        document.getElementById("subjectStatus").innerHTML = "You selected " + list + " subjects.";
    }
}

function submitReview() {
    let name = document.getElementById("studentName").value;
    let major = document.getElementById("studentMajor").value;
    let email = document.getElementById("email").value;

    let gender = "";
    if (document.getElementById("female").checked === true) {
        gender = "Female";
    } else if (document.getElementById("male").checked === true) {
        gender = "Male";
    }

    let dayIds = ["dayMon", "dayTue", "dayWed", "dayThu", "dayFri"];
    let favDay = "";
    for (let i = 0; i < dayIds.length; i++) {
        let radio = document.getElementById(dayIds[i]);
        if (radio.checked === true) {
            favDay = radio.value;
        }
    }
    
    if (name === "" || major === "" || email === "" || gender === "" || favDay === "") {
        alert("Please complete your name, major, email, gender, and favorite day.");
        return false;
    }

    alert("Survey submitted successfully!");
    return false;
}

let isRedLine = false;

function toggleHeaderLine() {
    let line = document.getElementById("headerLine");
    if (isRedLine === false) {
        line.style.borderBottomColor = "red";
        isRedLine = true;
    } else {
        line.style.borderBottomColor = "#0000cc";
        isRedLine = false;
    }
}

function updateGrade() {
    let grade = document.getElementById("grade").value;
    document.getElementById("gradeStatus").innerHTML = "Your current grade is: " + grade;
}

function updateGender() {
    let femaleRadio = document.getElementById("female");
    let maleRadio = document.getElementById("male");
    let labelFemale = document.getElementById("labelFemale");
    let labelMale = document.getElementById("labelMale");

    if (femaleRadio.checked === true) {
        labelFemale.style.backgroundColor = "#90ee90";
        labelMale.style.backgroundColor = "transparent";
    } else if (maleRadio.checked === true) {
        labelMale.style.backgroundColor = "#90ee90";
        labelFemale.style.backgroundColor = "transparent";
    }
}