
const toggle = document.getElementById("darkToggle");

// cek mode tersimpan
if(localStorage.getItem("mode") === "dark"){
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
}

toggle.onclick = () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggle.textContent = "☀️";
        localStorage.setItem("mode","dark");
    }else{
        toggle.textContent = "🌙";
        localStorage.setItem("mode","light");
    }
};

