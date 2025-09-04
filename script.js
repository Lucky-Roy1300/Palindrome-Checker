
function normalize(s, ignoreNonAlpha = true, ignoreCase = true) {
  let out = String(s);
  if (ignoreNonAlpha) out = out.replace(/[^a-z0-9]/gi, '');
  if (ignoreCase) out = out.toLowerCase();
  return out;
}


function isPalindrome(s, ignoreNonAlpha = true, ignoreCase = true) {
  const str = normalize(s, ignoreNonAlpha, ignoreCase);
  let i = 0, j = str.length - 1;
  while (i < j) {
    if (str[i] !== str[j]) return false;
    i++;
    j--;
  }
  return true;
}


document.getElementById('checkBtn').addEventListener('click', () => {
  const txt = document.getElementById('text').value.trim();
  const ignoreNonAlpha = document.getElementById('ignoreNonAlpha').checked;
  const ignoreCase = document.getElementById('ignoreCase').checked;
  const res = document.getElementById('result');

  if (txt.length === 0) {
    res.textContent = 'Please enter text.';
    res.className = 'result no';
    return;
  }

  const ok = isPalindrome(txt, ignoreNonAlpha, ignoreCase);
  if (ok) {
    res.textContent = `"${txt}" is a palindrome ✅`;
    res.className = 'result ok';
  } else {
    res.textContent = `"${txt}" is NOT a palindrome ❌`;
    res.className = 'result no';
  }
});


document.getElementById('text').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('checkBtn').click();
  }
});
