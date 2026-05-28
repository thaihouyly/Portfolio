const ham = document.getElementById('ham');
const sidebar = document.getElementById('sidebar');

ham.addEventListener('click', () => sidebar.classList.toggle('open'));

document.querySelectorAll('.sidebar nav a, a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      sidebar.classList.remove('open');
    }
  });
});

const navLinks = document.querySelectorAll('.sidebar nav a[data-section]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l =>
        l.classList.toggle('active',
        l.dataset.section === e.target.id)
      );
    }
  });
}, { threshold: 0.3 });

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

function initDynamicContent() {

  document.querySelectorAll('section[id]')
    .forEach(s => observer.observe(s));

  document.querySelectorAll('.reveal')
    .forEach(el => revealObs.observe(el));
}

initDynamicContent();

fetch('./About.html')
.then(response => response.text())
.then(data => {

    document.getElementById('about-container').innerHTML = data;

    // run again after loading About
    initDynamicContent();

})
.catch(err => console.log(err));

document.querySelectorAll('.ptab').forEach(btn => {
  btn.addEventListener('click', () => {

    document.querySelectorAll('.ptab')
      .forEach(b => b.classList.remove('active'));

    btn.classList.add('active');

    const filter = btn.dataset.filter;

    document.querySelectorAll('.pitem').forEach(item => {

      item.classList.toggle(
        'visible',
        filter === 'all' || item.dataset.cat === filter
      );

    });

  });
});