
/* =====================================
   MEMORY ARCHIVE
   第一阶段：交互功能优化版
===================================== */

// ===== 1. 登录配置 =====

const ARCHIVE_PASSWORD = "123456";

// 获取网页元素
const loginScreen = document.getElementById("login-screen");
const archiveScreen = document.getElementById("archive-screen");
const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const logoutButton = document.getElementById("logout-btn");

// ===== 2. 登录功能 =====

if (loginForm && loginScreen && archiveScreen) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value;

    if (enteredPassword === ARCHIVE_PASSWORD) {
      loginScreen.classList.add("hidden");
      archiveScreen.classList.remove("hidden");

      loginError.textContent = "";
      passwordInput.value = "";

      switchRoom("hall");
    } else {
      loginError.textContent = "密码不正确，请重新输入。";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });
}

// ===== 3. 退出功能 =====

if (logoutButton) {
  logoutButton.addEventListener("click", function() {
    archiveScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");

    passwordInput.value = "";
    loginError.textContent = "";
  });
}

// ===== 4. 动态星空 =====

const starsContainer = document.getElementById("stars");

function createStars() {
  if (!starsContainer) return;

  starsContainer.innerHTML = "";

  const starCount = Math.min(
    Math.floor(window.innerWidth * window.innerHeight / 5000),
    180
  );

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.setProperty(
      "--duration",
      (2 + Math.random() * 4) + "s"
    );

    star.style.animationDelay = Math.random() * 5 + "s";

    starsContainer.appendChild(star);
  }
}

createStars();

window.addEventListener("resize", createStars);

// ===== 5. 展厅切换 =====

const roomTrack = document.getElementById("room-track");
const roomButtons = document.querySelectorAll(".room-nav button");

const roomIds = [
  "hall",
  "photos",
  "videos",
  "timeline",
  "stories",
  "treasures",
  "private"
];

const currentRoom = document.getElementById("current-room");

const roomNames = {
  hall: "主大厅",
  photos: "照片长廊",
  videos: "影像馆",
  timeline: "时光长廊",
  stories: "故事馆",
  treasures: "珍藏室",
  private: "隐秘空间"
};

function updateNavigation(roomId) {
  roomButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.target === roomId
    );
  });

  if (currentRoom) {
    currentRoom.textContent = roomNames[roomId] || "档案馆";
  }
}

function switchRoom(roomId) {
  if (!roomTrack) return;

  const room = document.getElementById(roomId);

  if (!room) return;

  roomTrack.scrollTo({
    left: room.offsetLeft,
    behavior: "smooth"
  });

  updateNavigation(roomId);
}

// ===== 6. 导航按钮 =====

roomButtons.forEach(button => {
  button.addEventListener("click", function() {
    switchRoom(this.dataset.target);
  });
});

// ===== 7. 大厅卡片 =====

const roomCards = document.querySelectorAll(".room-card");

roomCards.forEach(card => {
  card.addEventListener("click", function() {
    switchRoom(this.dataset.target);
  });
});

// ===== 8. 横向滑动监听 =====

let scrollTimer = null;

if (roomTrack) {
  roomTrack.addEventListener("scroll", function() {
    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(function() {
      const trackWidth = roomTrack.clientWidth;

      if (!trackWidth) return;

      const index = Math.round(
        roomTrack.scrollLeft / trackWidth
      );

      const roomId = roomIds[index];

      if (roomId) {
        updateNavigation(roomId);
      }
    }, 100);
  });
}

// ===== 9. 鼠标滚轮横向移动 =====

if (roomTrack) {
  roomTrack.addEventListener("wheel", function(event) {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      if (roomTrack.scrollWidth > roomTrack.clientWidth) {
        event.preventDefault();

        roomTrack.scrollBy({
          left: event.deltaY,
          behavior: "auto"
        });
      }
    }
  }, { passive: false });
}

// ===== 10. 页面初始化 =====

window.addEventListener("load", function() {
  if (roomTrack) {
    roomTrack.scrollLeft = 0;
  }

  updateNavigation("hall");
});

console.log("Memory Archive 已成功启动！");
console.log("测试登录密码：123456");

// =================================
// 11. PHOTO LIGHTBOX
// =================================

const galleryPhotos = Array.from(
  document.querySelectorAll(".gallery-photo")
);

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDescription = document.getElementById("lightbox-description");
const lightboxCounter = document.getElementById("lightbox-counter");

const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let currentPhotoIndex = 0;

function showPhoto(index) {
  if (!galleryPhotos.length || !lightboxImage) return;

  currentPhotoIndex =
    (index + galleryPhotos.length) % galleryPhotos.length;

  const photo = galleryPhotos[currentPhotoIndex];
  const card = photo.closest(".media-card");

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;

  if (lightboxTitle) {
    lightboxTitle.textContent =
      card?.querySelector("h3")?.textContent || "珍藏瞬间";
  }

  if (lightboxDescription) {
    lightboxDescription.textContent =
      card?.querySelector("p")?.textContent || "";
  }

  if (lightboxCounter) {
    lightboxCounter.textContent =
      `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(galleryPhotos.length).padStart(2, "0")}`;
  }
}

function openPhoto(index) {
  if (!lightbox) return;

  showPhoto(index);

  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePhoto() {
  if (!lightbox) return;

  lightbox.classList.add("hidden");
  document.body.style.overflow = "";

  if (lightboxImage) {
    lightboxImage.src = "";
  }
}

function nextPhoto() {
  showPhoto(currentPhotoIndex + 1);
}

function previousPhoto() {
  showPhoto(currentPhotoIndex - 1);
}

// 点击照片打开
galleryPhotos.forEach((photo, index) => {
  photo.addEventListener("click", function() {
    openPhoto(index);
  });
});

// 绑定照片浏览按钮
if (lightboxClose) {
  lightboxClose.addEventListener("click", closePhoto);
}

if (lightboxPrev) {
  lightboxPrev.addEventListener("click", previousPhoto);
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", nextPhoto);
}

// 点击背景关闭
if (lightbox) {
  lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
      closePhoto();
    }
  });
}

// 键盘操作
document.addEventListener("keydown", function(event) {
  if (!lightbox || lightbox.classList.contains("hidden")) return;

  if (event.key === "Escape") closePhoto();
  if (event.key === "ArrowRight") nextPhoto();
  if (event.key === "ArrowLeft") previousPhoto();
});

// 手机触摸滑动
let touchStartX = 0;

if (lightbox) {
  lightbox.addEventListener("touchstart", function(event) {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", function(event) {
    const touchEndX = event.changedTouches[0].screenX;
    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) < 50) return;

    if (distance < 0) {
      nextPhoto();
    } else {
      previousPhoto();
    }
  }, { passive: true });
}

console.log("照片沉浸式浏览系统已启动！");
