  function scrollToSection(id){
  const el = document.getElementById(id);
  if(!el) return;

  // نحسب المسافة بدون تغطية العنصر في الموبايل
  const extra = window.innerWidth < 768 ? 140 : 100;
  const top = el.offsetTop - extra;

  window.scrollTo({
    top,
    behavior:'smooth'
  });
}

// Reveal animation using IntersectionObserver — keeps same visual language لكن أفضل أداء
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  })
},{threshold:0.12});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Show books on scroll (backwards compatible with your original implementation)
const books = document.querySelectorAll('.book');
const showBooks = () => {
  const trigger = window.innerHeight * 0.9;
  books.forEach(b=>{
    if(b.getBoundingClientRect().top < trigger) b.classList.add('visible');
  });
};
window.addEventListener('scroll', showBooks);
window.addEventListener('load', showBooks);

// WhatsApp actions — يستخدم نفس رقمك في الفوتر
const waNumber = '201026505945';
function openWhats(text){
  const encoded = encodeURIComponent(text || 'مرحبا، أريد معرفة المزيد عن خدماتك');
  window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
}

// ربط الأزرار
document.getElementById('whBtn').addEventListener('click',()=>openWhats('مرحبًا! رأيت معرض أعمالك وأرغب بالتعاون.'));
document.getElementById('whSmall').addEventListener('click',()=>openWhats('أود بدء مشروع جديد — ما هي شروطك؟'));
document.getElementById('whFloat').addEventListener('click',()=>openWhats());

// تحسين تجربة الانتقالات البسيطة (micro-parallax للـstatue عند تحريك الماوس على الشاشات الواسعة)
const statue = document.querySelector('.statue');
if(window.innerWidth > 880 && statue){
  document.querySelector('.card').addEventListener('mousemove', (e)=>{
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    statue.style.transform = `translate(${x * -12}px, ${y * -6}px)`;
  });
}
