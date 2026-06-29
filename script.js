const chatLog = document.querySelector('#chatLog');
const chatForm = document.querySelector('#chatForm');
const messageInput = document.querySelector('#messageInput');
const quickReplies = document.querySelectorAll('[data-question]');

const answers = [
  {
    keywords: ['คอร์ส', 'เรียน', 'หลักสูตร'],
    response: 'เรามีคอร์สเปียโนเด็กเล็ก, เปียโนพื้นฐานสำหรับผู้ใหญ่, เตรียมสอบเกรด, และคอร์สเพลงป๊อปค่ะ ทุกคอร์สเรียนตัวต่อตัว ปรับตามเป้าหมายของผู้เรียนได้'
  },
  {
    keywords: ['ราคา', 'ค่าเรียน', 'เท่าไหร่', 'แพ็กเกจ'],
    response: 'ค่าเรียนเริ่มต้น 2,400 บาท/เดือน สำหรับ 4 ครั้ง ครั้งละ 45 นาที และมีแพ็กเกจ 60 นาทีสำหรับผู้เรียนจริงจัง ทีมงานสามารถส่งรายละเอียดโปรโมชันล่าสุดให้ได้ค่ะ'
  },
  {
    keywords: ['ทดลอง', 'ลองเรียน', 'trial'],
    response: 'สามารถจองทดลองเรียนได้ค่ะ ใช้เวลาประมาณ 30 นาที ครูจะประเมินพื้นฐาน แนะนำคอร์ส และตอบคำถามผู้ปกครองหลังทดลองเรียน'
  },
  {
    keywords: ['ตาราง', 'เวลา', 'วันไหน', 'เสาร์', 'อาทิตย์'],
    response: 'โรงเรียนเปิดวันอังคาร-ศุกร์ 13:00-20:00 และเสาร์-อาทิตย์ 09:00-18:00 แจ้งช่วงเวลาที่สะดวกได้เลยค่ะ เดี๋ยวช่วยเช็กคิวครูให้'
  },
  {
    keywords: ['สมัคร', 'ลงทะเบียน', 'จอง'],
    response: 'สมัครเรียนได้โดยแจ้งชื่อผู้เรียน อายุ เบอร์ติดต่อ ระดับพื้นฐาน และวันที่สะดวก ทีมงานจะยืนยันตารางเรียนและส่งช่องทางชำระเงินให้ค่ะ'
  },
  {
    keywords: ['ที่ไหน', 'สาขา', 'เดินทาง', 'จอดรถ'],
    response: 'โรงเรียนอยู่ใกล้สถานีรถไฟฟ้าและมีที่จอดรถสำหรับผู้ปกครองค่ะ หากแจ้งสาขาที่สนใจ เราจะส่งแผนที่และวิธีเดินทางให้ทันที'
  }
];

const fallback = 'ขอบคุณสำหรับคำถามค่ะ ตอนนี้ครูพิมพ์ตอบคำถามเรื่องคอร์ส ค่าเรียน ทดลองเรียน ตารางเรียน การสมัคร และการเดินทางได้ หากต้องการให้เจ้าหน้าที่ติดต่อกลับ กรุณาฝากชื่อและเบอร์โทรได้เลยค่ะ';

function addMessage(text, sender = 'bot') {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotResponse(question) {
  const normalizedQuestion = question.toLowerCase();
  const matchedAnswer = answers.find(({ keywords }) =>
    keywords.some((keyword) => normalizedQuestion.includes(keyword.toLowerCase()))
  );

  return matchedAnswer?.response ?? fallback;
}

function submitQuestion(question) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;

  addMessage(trimmedQuestion, 'user');
  window.setTimeout(() => addMessage(getBotResponse(trimmedQuestion)), 350);
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitQuestion(messageInput.value);
  messageInput.value = '';
  messageInput.focus();
});

quickReplies.forEach((button) => {
  button.addEventListener('click', () => submitQuestion(button.dataset.question));
});

addMessage('สวัสดีค่ะ ยินดีต้อนรับสู่โรงเรียนสอนเปียโน อยากทราบเรื่องคอร์สเรียน ค่าเรียน ทดลองเรียน หรือตารางเรียนคะ?');
