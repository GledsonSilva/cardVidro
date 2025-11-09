function showQRCode(platform) {
  const qr = document.getElementById("qrCode");
  const buttons = document.querySelectorAll(".platform-buttons button");

  buttons.forEach(btn => btn.classList.remove("active"));

  let url = "";

  switch (platform) {
    case "android":
      url = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://play.google.com";
      document.getElementById("androidBtn").classList.add("active");
      break;

    case "ios":
      url = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://apps.apple.com";
      document.getElementById("iosBtn").classList.add("active");
      break;

    case "windows":
      url = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://microsoft.com/store";
      document.getElementById("windowsBtn").classList.add("active");
      break;

    case "linux":
      url = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://kernel.org";
      document.getElementById("linuxBtn").classList.add("active");
      break;
  }

  qr.src = url;
}