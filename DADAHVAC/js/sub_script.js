// 발급받으신 웹 앱 URL을 통째로 넣습니다
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwB2CvTa_yf0yWBphHyREdSTwSKqCbMlcra8XbSW6oyNWf_jJiAQ8zNqmPVNhKbjauD/exec";

document.getElementById('quoteForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.innerText = "전송 중...";

  // 선택된 체크박스(브랜드) 조합
  const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked'))
                              .map(cb => cb.value)
                              .join(', ');

  const formData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    address: document.getElementById('address').value,
    type: document.querySelector('input[name="type"]:checked')?.value || '',
    brand: selectedBrands,
    pyung: document.querySelector('input[name="pyung"]:checked')?.value || '',
    date: document.getElementById('installDate').value,
    place: document.querySelector('input[name="place"]:checked')?.value || '',
    outdoor: document.querySelector('input[name="outdoor"]:checked')?.value || '',
    message: document.getElementById('message').value
  };

  // 구글 스프레드시트로 POST 요청 전송
  fetch(GOOGLE_SCRIPT_URL, {
  method: 'POST',
  mode: 'no-cors',
  headers: {
    'Content-Type': 'text/plain;charset=utf-8'
  },
  body: JSON.stringify(formData)
  })
  .then(() => {
    alert('견적 문의가 성공적으로 접수되었습니다! 빠른 시일 내에 연락드리겠습니다.');
    document.getElementById('quoteForm').reset();
  })
  .catch(error => {
    console.error('Error:', error);
    alert('접수 중 오류가 발생했습니다. 다시 시도해 주세요.');
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.innerText = "견적 문의 신청하기";
  });
});