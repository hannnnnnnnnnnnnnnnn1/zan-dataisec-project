const partnerSection = document.querySelector('#industry-partner');
const legacyGlobal = document.querySelector('#global');

if (partnerSection && legacyGlobal) {
  legacyGlobal.before(partnerSection);
}

if (partnerSection) {
  const observer = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle(
      'industry-partner-active',
      entry.isIntersecting && entry.intersectionRatio > .3,
    );
  }, { threshold: [.3] });

  observer.observe(partnerSection);
}
