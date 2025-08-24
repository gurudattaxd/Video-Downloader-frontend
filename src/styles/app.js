const qualityOptions = document.querySelectorAll(".quality-option");
let selectedQuality = "720p";
qualityOptions.forEach(option => {
  option.addEventListener("click", () => {
    qualityOptions.forEach(opt => opt.classList.remove("active"));
    option.classList.add("active");
    selectedQuality = option.dataset.quality;
  });
});

const downloadBtn = document.getElementById("downloadBtn");
const videoUrl = document.getElementById("videoUrl");
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");
const downloadStatus = document.getElementById("downloadStatus");

const platformButtons = document.querySelectorAll(".platform-btn");

const platformThemes = {
  default: {
    bg: "#0a0a0a",
    text: "#00ff88",
    accent: "#00cc70",
    buttonBg: "linear-gradient(135deg, #00ff88, #00cc70)",
    shadow: "0 0 8px rgba(0, 255, 136, 0.3)",
  },
  youtube: {
    bg: "#ff0000",
    text: "#fff",
    accent: "#c00",
    buttonBg: "linear-gradient(135deg, #ff0000, #cc0000)",
    shadow: "0 0 8px rgba(255, 0, 0, 0.3)",
  },
  instagram: {
    bg: "#E1306C",
    text: "#fff",
    accent: "#F77737",
    buttonBg: "linear-gradient(135deg, #E1306C, #F77737)",
    shadow: "0 0 8px rgba(225, 48, 108, 0.3)",
  },
  facebook: {
    bg: "#1877F2",
    text: "#fff",
    accent: "#145dbf",
    buttonBg: "linear-gradient(135deg, #1877F2, #145dbf)",
    shadow: "0 0 8px rgba(24, 119, 242, 0.3)",
  },
  tiktok: {
    bg: "#000000",
    text: "#fff",
    accent: "#69C9D0",
    buttonBg: "linear-gradient(135deg, #000000, #69C9D0)",
    shadow: "0 0 8px rgba(105, 201, 208, 0.3)",
  },
  twitter: {
    bg: "#1DA1F2",
    text: "#fff",
    accent: "#0b95e8",
    buttonBg: "linear-gradient(135deg, #1DA1F2, #0b95e8)",
    shadow: "0 0 8px rgba(29, 161, 242, 0.3)",
  },
  vimeo: {
    bg: "#1AB7EA",
    text: "#fff",
    accent: "#139ad6",
    buttonBg: "linear-gradient(135deg, #1AB7EA, #139ad6)",
    shadow: "0 0 8px rgba(26, 184, 235, 0.3)",
  },
};

function applyTheme(theme) {
  document.documentElement.style.setProperty("--bg-color", theme.bg);
  document.documentElement.style.setProperty("--text-color", theme.text);
  document.documentElement.style.setProperty("--accent-color", theme.accent);
  document.documentElement.style.setProperty("--button-bg", theme.buttonBg);
  document.documentElement.style.setProperty("--text-shadow", theme.shadow);
}

platformButtons.forEach(button => {
  button.addEventListener("click", () => {
    const platform = button.getAttribute("data-platform");
    applyTheme(platformThemes[platform] || platformThemes.default);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(platformThemes.default);
});

function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

function triggerDownload(blob, filename) {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.style.display = "none";
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  a.remove();
}

downloadBtn.addEventListener("click", async () => {
  const url = videoUrl.value.trim();

  if (!url) {
    alert("Please enter a video URL.");
    return;
  }
  if (!isValidUrl(url)) {
    alert("Please enter a valid URL.");
    return;
  }

  progressContainer.style.display = "block";
  progressBar.style.width = "0%";
  downloadStatus.style.display = "block";
  downloadStatus.textContent = "Processing video...";
  downloadBtn.disabled = true;
  downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

  try {
    const formData = new FormData();
    formData.append("url", url);
    formData.append("quality", selectedQuality);

    const response = await fetch("http://127.0.0.1:8000/download", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("Download failed!");

    const blob = await response.blob();
    triggerDownload(blob, "video.mp4");

    downloadStatus.textContent = "Download started!";
    progressBar.style.width = "100%";
  } catch (error) {
    downloadStatus.textContent = "Error: " + error.message;
    alert("Error: " + error.message);
  } finally {
    setTimeout(() => {
      progressContainer.style.display = "none";
      downloadStatus.style.display = "none";
      progressBar.style.width = "0";
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = '<i class="fas fa-download"></i> Process Video';
    }, 3000);
  }
});
