const hamburger = document.querySelector('.hamburger');
const menuList = document.querySelector('.nav ul');
if (hamburger && menuList){
  hamburger.addEventListener('click', () => menuList.classList.toggle('open'));
}

// Đánh dấu nút đang ở trang hiện tại
const here = location.pathname.split('/').pop();
document.querySelectorAll('.menu').forEach(btn=>{
  const href = btn.getAttribute('onclick')?.match(/'(.*)'/)?.[1] || '';
  if (href === here) btn.classList.add('active');
});
