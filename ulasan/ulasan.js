import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  addDoc,
  collection,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const status = document.querySelector("#pageStatus");
const reviewForm = document.querySelector("#reviewForm");
const reviewFields = document.querySelector("#reviewFields");
const submitButton = document.querySelector("#submitReviewButton");
const reviewsList = document.querySelector("#reviewsList");
const reviewCount = document.querySelector("#reviewCount");

function showStatus(message, type = "info") {
  status.className = `alert alert-${type}`;
  status.textContent = message;
}

function isFirebaseConfigured() {
  return ["apiKey", "authDomain", "projectId", "appId"].every((key) => {
    const value = firebaseConfig[key];
    return typeof value === "string" && value.trim().length > 0;
  });
}

function renderReviews(reviews) {
  reviewsList.replaceChildren();
  reviewCount.textContent = `${reviews.length} ulasan`;

  if (reviews.length === 0) {
    const empty = document.createElement("div");
    empty.className = "review-empty";
    const icon = document.createElement("i");
    icon.className = "bi bi-chat-square-text";
    icon.setAttribute("aria-hidden", "true");
    const message = document.createElement("p");
    message.className = "mb-0";
    message.textContent = "Belum ada ulasan. Jadilah yang pertama berbagi pengalaman.";
    empty.append(icon, message);
    reviewsList.append(empty);
    return;
  }

  for (const review of reviews) {
    const card = document.createElement("article");
    card.className = "review-card";

    const heading = document.createElement("h3");
    heading.textContent = review.name;

    const meta = document.createElement("p");
    meta.className = "review-meta mb-0 mt-2";
    const reviewDate = review.createdAt?.toDate();
    const formattedDate = reviewDate
      ? new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(reviewDate)
      : "Baru saja";
    meta.textContent = `${review.unit} · ${review.type} · ${review.origin} · ${formattedDate}`;

    const experience = document.createElement("p");
    experience.className = "review-experience";
    experience.textContent = review.experience;

    card.append(heading, meta, experience);
    reviewsList.append(card);
  }
}

if (!isFirebaseConfigured()) {
  showStatus(
    "Penyimpanan ulasan belum aktif. Isi konfigurasi Firebase di ulasan/firebase-config.js, lalu ikuti petunjuk Firebase di README.",
    "warning"
  );
  reviewFields.disabled = true;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const reviewsQuery = query(collection(db, "reviews"), orderBy("createdAt", "desc"), limit(50));
  let anonymousSignInStarted = false;

  onSnapshot(
    reviewsQuery,
    (snapshot) => {
      renderReviews(snapshot.docs.map((review) => review.data()));
    },
    (error) => {
      console.error("Gagal memuat ulasan dari Firestore.", error);
      showStatus(`Ulasan gagal dimuat: ${error.message}`, "danger");
    }
  );

  onAuthStateChanged(
    auth,
    (user) => {
      if (user?.isAnonymous) {
        reviewFields.disabled = false;
        showStatus("Silakan isi nama sendiri. Ulasan akan tampil secara publik setelah dikirim.", "success");
        return;
      }

      reviewFields.disabled = true;
      if (anonymousSignInStarted) return;

      anonymousSignInStarted = true;
      showStatus("Menyiapkan formulir ulasan...", "info");
      signInAnonymously(auth).catch((error) => {
        console.error("Sesi ulasan anonim gagal dibuat.", error);
        showStatus(`Formulir ulasan gagal disiapkan: ${error.message}`, "danger");
      });
    },
    (error) => {
      console.error("Status sesi ulasan gagal diperiksa.", error);
      showStatus(`Sesi ulasan gagal diperiksa: ${error.message}`, "danger");
    }
  );

  reviewForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!reviewForm.reportValidity()) return;
    if (!auth.currentUser?.isAnonymous) {
      showStatus("Sesi formulir belum siap. Coba muat ulang halaman.", "warning");
      return;
    }

    const formData = new FormData(reviewForm);
    const review = {
      name: formData.get("name").toString().trim(),
      unit: formData.get("unit").toString().trim(),
      type: formData.get("type").toString().trim(),
      origin: formData.get("origin").toString().trim(),
      experience: formData.get("experience").toString().trim(),
      createdAt: serverTimestamp()
    };

    submitButton.disabled = true;
    try {
      await addDoc(collection(db, "reviews"), review);
      reviewForm.reset();
      showStatus("Ulasan berhasil dikirim dan akan tampil di daftar ulasan.", "success");
    } catch (error) {
      console.error("Ulasan gagal disimpan ke Firestore.", error);
      showStatus(`Ulasan gagal disimpan: ${error.message}`, "danger");
    } finally {
      submitButton.disabled = false;
    }
  });
}
