const confirmBtn = document.getElementById("confirm");

confirmBtn.onclick = () => {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if(date==="" || time===""){

        alert("Өдөр, цагаа сонгоно уу 💖");
        return;

    }

    localStorage.setItem("date",date);
    localStorage.setItem("time",time);

    window.location.href="success.html";

}