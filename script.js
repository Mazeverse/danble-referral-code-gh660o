const referralCode = 'GH660O';
const statusEl = document.getElementById('copyStatus');
const copyButtons = [document.getElementById('copyCodeBtn'), document.getElementById('copyMiniBtn')].filter(Boolean);

async function copyCode() {
  try {
    await navigator.clipboard.writeText(referralCode);
    statusEl.textContent = `추천인코드 ${referralCode} 가 복사되었습니다.`;
  } catch (error) {
    statusEl.textContent = `복사가 되지 않을 경우 직접 입력해 주세요: ${referralCode}`;
  }
}

copyButtons.forEach((button) => {
  button.addEventListener('click', copyCode);
});
