let latestResult = "";
let selectedNumber = "";

let allTickets = [];
const sheetAPI = "https://script.google.com/macros/s/AKfycbxXB4cBo-OP-kR8xer8IszkSRrLFcLFdn6E1CUjecAXpTZLjIzue6ViQc1cRVZEqYFEMQ/exec";

window.addEventListener('DOMContentLoaded', () => {
  fetch(sheetAPI)
    .then(res => res.json())
    .then(data => {
      allTickets = data;
      console.log("🎉 โหลดเลขทั้งหมดสำเร็จ", allTickets);
    })
    .catch(err => {
      console.error('❌ โหลดข้อมูลล้มเหลว:', err);
    });
});

function padZero(num, length) {
  return num.toString().padStart(length, '0');
}

function stringToNumber(str, max) {
  let total = 0;
  for (let i = 0; i < str.length; i++) {
    total += str.charCodeAt(i) * (i + 1);
  }
  return total % max;
}

function generatePersonalLotto() {
  const name = document.getElementById("username").value.trim();
  if (name === "") {
    alert("กรุณาพิมพ์ชื่อก่อนนะคะ 🌟");
    return;
  }
  const num2 = padZero(stringToNumber(name, 100), 2);
  const num3 = padZero(stringToNumber(name, 1000), 3);
  latestResult = `🌟 เลขเฉพาะของ "${name}" 🌟\nเลข 2 ตัว: ${num2} | เลข 3 ตัว: ${num3}`;
  document.getElementById("result").innerText = latestResult;
  document.getElementById("confirmBtn").style.display = "none"; // ซ่อนปุ่มยืนยัน
}

function generateTwoDigits() {
  const number = padZero(Math.floor(Math.random() * 100), 2);
  latestResult = `🔢 เลข 2 ตัวนำโชค: ${number}`;
  document.getElementById("result").innerText = latestResult;
  document.getElementById("confirmBtn").style.display = "none";
}

function generateThreeDigits() {
  const number = padZero(Math.floor(Math.random() * 1000), 3);
  latestResult = `💫 เลข 3 ตัวมงคล: ${number}`;
  document.getElementById("result").innerText = latestResult;
  document.getElementById("confirmBtn").style.display = "none";
}

function generateLotto() {
  const number = padZero(Math.floor(Math.random() * 1000000), 6);
  latestResult = `💰 เลขหวยชุด 6 ตัว: ${number}`;
  document.getElementById("result").innerText = latestResult;
  document.getElementById("confirmBtn").style.display = "none";
}

function pickFromDatabase() {
  if (allTickets.length === 0) {
    document.getElementById("result").innerText = "❌ ไม่มีเลขเหลือให้สุ่มแล้ว";
    return;
  }
  const idx = Math.floor(Math.random() * allTickets.length);
  const chosen = allTickets[idx];
  selectedNumber = chosen;

  latestResult = `🎟 เลขที่คุณได้คือ: ${chosen}`;
  document.getElementById("result").innerText = latestResult;
  document.getElementById("chant").innerText = "📿 นะโมพุทธายะ ขอลาภจงมาหา";
  document.getElementById("confirmBtn").style.display = "inline-block"; // แสดงปุ่มยืนยัน
}

function shareNumber() {
  if (navigator.share) {
    navigator.share({
      title: 'เลขมงคลจากสายมู',
      text: `${latestResult}\n📿 คาถา: “นะโมพุทธายะ ขอลาภจงมาหา”`,
      url: window.location.href
    }).catch(error => console.log('เกิดข้อผิดพลาดในการแชร์', error));
  } else {
    alert("อุปกรณ์ของคุณไม่รองรับการแชร์อัตโนมัติ ลองคัดลอกเลขไปแชร์เองนะคะ 😊");
  }
}

// ยืนยันเลขและส่งไป Google Script
document.getElementById("confirmBtn").addEventListener("click", () => {
  if (!selectedNumber) {
    alert("ยังไม่มีเลขที่เลือก");
    return;
  }

  fetch(`https://script.google.com/macros/s/AKfycbxXB4cBo-OP-kR8xer8IszkSRrLFcLFdn6E1CUjecAXpTZLjIzue6ViQc1cRVZEqYFEMQ/exec?confirm=${selectedNumber}`)
    .then(res => res.text())
    .then(text => {
      document.getElementById("resultMsg").innerText = text;
      // ลบเลขที่ใช้แล้วออกจากฐานข้อมูลใน frontend (แนะนำให้ทำใน backend ด้วย)
      allTickets = allTickets.filter(n => n !== selectedNumber);
      selectedNumber = "";
      document.getElementById("confirmBtn").style.display = "none";
    })
    .catch(err => {
      document.getElementById("resultMsg").innerText = "เกิดข้อผิดพลาด: " + err;
    });
});
