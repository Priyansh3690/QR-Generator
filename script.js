document.addEventListener("DOMContentLoaded", function () {
    const textInput = document.getElementById("text-input");
    const generateBtn = document.getElementById("generate-btn");

    function generoteQRCode(text) {
        const qrCodeContainer = document.getElementById("qrcode");
        qrCodeContainer.innerHTML = "";
        fetch(`https://api.qrserver.com/v1/create-qr-code/?data=${text}&size=200x200`, {
            method: 'GET'
        }).then(res => res.blob()).then(data => {
            textInput.value = "";
            const blobUrl = URL.createObjectURL(data);
            const img = document.createElement("img");
            img.src = blobUrl;
            qrCodeContainer.appendChild(img);

            const downloadLink = document.createElement("a");
            downloadLink.href = blobUrl;
            downloadLink.download = `${text}.png`;
            downloadLink.innerText = "Download QR Code";
            qrCodeContainer.appendChild(downloadLink);
        });
    }


    generateBtn.addEventListener("click", function () {
        const text = textInput.value.trim();
        if (text === "") {
            alert("Please enter some text to generate a QR code.");
            return;
        }
        generoteQRCode(text);
    });
});