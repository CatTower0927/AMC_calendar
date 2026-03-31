import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 너 Firebase config 붙여넣기
const firebaseConfig = {
  apiKey: "AIzaSyDgnywOgfpytqNrY9KKYDQ9zCiFc10-8Ng",
  authDomain: "club-calendar-cbcf9.firebaseapp.com",
  projectId: "club-calendar-cbcf9",
  storageBucket: "club-calendar-cbcf9.firebasestorage.app",
  messagingSenderId: "463140459274",
  appId: "1:463140459274:web:963470cedd862b77dc60f3",
  measurementId: "G-X5J3T3FZLC"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let currentDate = new Date(2026, 2);
let selectedDate = "";

// 📌 일정 불러오기
async function getEvent(date) {
  const docRef = doc(db, "events", date);
  const docSnap = await getDoc(docRef);

  return docSnap.exists() ? docSnap.data().text : "";
}

// 📌 저장
window.saveEvent = async function () {
  const value = document.getElementById("eventInput").value;

  await setDoc(doc(db, "events", selectedDate), {
    text: value
  });

  closeModal();
};

// 📌 캘린더 렌더링
async function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  document.getElementById("monthYear").innerText =
    `${year}년 ${month + 1}월`;

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const datesEl = document.getElementById("dates");
  datesEl.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    datesEl.innerHTML += "<div></div>";
  }

  for (let d = 1; d <= lastDate; d++) {
    let fullDate =
      `${year}-${String(month + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;

    let eventText = await getEvent(fullDate);

    let eventHTML = eventText
      ? `<div class="event">${eventText}</div>`
      : "";

    datesEl.innerHTML += `
      <div onclick="openModal('${fullDate}')">
        ${d}
        ${eventHTML}
      </div>
    `;
  }
}

// 모달
window.openModal = function(date) {
  selectedDate = date;
  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("selectedDate").innerText = date;
};

window.closeModal = function() {
  document.getElementById("modal").classList.add("hidden");
};

// 월 이동
window.prevMonth = function() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

window.nextMonth = function() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

renderCalendar();