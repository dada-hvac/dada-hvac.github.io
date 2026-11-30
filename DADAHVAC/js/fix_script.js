const GAS_URL = "https://script.google.com/macros/s/AKfycbwB2CvTa_yf0yWBphHyREdSTwSKqCbMlcra8XbSW6oyNWf_jJiAQ8zNqmPVNhKbjauD/exec";

document.getElementById('consultForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('userName').value.trim();
  const phone = document.getElementById('userPhone').value.trim();
  const agree = document.getElementById('agreePrivacy').checked;

  // 개인정보 동의 확인
  if (!agree) {
    alert('개인정보 수집 및 이용에 동의해주세요.');
    return;
  }

  // 필수 입력 확인
  if (!name || !phone) {
    alert('이름과 연락처를 입력해주세요.');
    return;
  }

  const submitBtn = document.querySelector('.btn-submit');

  submitBtn.innerText = '전송 중...';
  submitBtn.disabled = true;

  // 구글 스프레드시트로 전달할 데이터
  const formData = new URLSearchParams();
  formData.append('name', name);
  formData.append('phone', phone);

  try {
    await fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });

    alert('상담 신청이 접수되었습니다! 빠른 시일 내에 연락드리겠습니다.');

    document.getElementById('consultForm').reset();

  } catch (error) {
    console.error('전송 오류:', error);
    alert('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');

  } finally {
    submitBtn.innerText = '상담신청';
    submitBtn.disabled = false;
  }
});

// 개인정보 처리방침 모달
function toggleModal(show) {
  const modal = document.getElementById('privacyModal');

  if (modal) {
    modal.style.display = show ? 'flex' : 'none';
  }
}