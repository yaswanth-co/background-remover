let img = document.querySelector("#image");
let removeBtn = document.querySelector("#removeBtn");
let result = document.querySelector(".result");
let resultImage = document.querySelector("#resultImage");
let download = document.querySelector("#downloadLink");

removeBtn.addEventListener("click", async () =>{
    const file = img.files[0];

    if(!file){
        return
    }

    const formdata = new FormData();
    formdata.append("file", file);

    const response = await fetch("http://localhost:8000/remove-bg", {
        method: "POST",
        body: formdata,
    });

    const blob = await response.blob();
    const imageurl = URL.createObjectURL(blob);

    resultImage.src = imageurl;
    download.href = imageurl;
    download.style.display = "inline"
});
