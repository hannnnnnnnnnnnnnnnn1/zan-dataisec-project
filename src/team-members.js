import { teamMembers } from './data/team-members.js';

const asset = path => `${import.meta.env.BASE_URL}${path}`;

const gallery = document.querySelector('.team-members-section .member-gallery');
const teamSection = document.querySelector('.team-members-section');
const profile = teamSection?.querySelector('.team-profile');
const closeProfileButton = profile?.querySelector('.team-profile__close');

if (gallery) {
  gallery.innerHTML = teamMembers.map((member, index) => `
    <div class="credential-slot" role="listitem">
      <button class="gallery-card person-${index}" type="button" data-member-index="${index}" aria-label="查看 ${member.name} 的成員檔案">
        <span class="badge-top"><b>CREW CREDENTIAL</b><i>ZAN STUDIO</i></span>
        <span class="badge-photo"><img src="${member.image}" alt="${member.name}" loading="lazy"></span>
        <span class="gallery-info"><b>${member.name}</b><small>${member.role}</small></span>
        <span class="badge-stars" aria-hidden="true">✶ ✶ ✶</span>
        <span class="badge-email" aria-hidden="true"><b>CREW ID</b><small>${member.id}</small></span>
        <span class="badge-mark" aria-hidden="true">ZAN<br>STUDIO</span>
        <img class="badge-barcode" src="${asset('assets/reference/credential-barcode-reference.svg')}" alt="" aria-hidden="true">
      </button>
    </div>
  `).join('');
}

function renderProfile(member, index) {
  if (!profile) return;

  profile.dataset.person = String(index);
  profile.querySelector('.team-profile__eyebrow').textContent = `${member.role} / MEMBER PROFILE`;
  const portrait = profile.querySelector('.team-profile__portrait');
  portrait.src = member.image;
  portrait.alt = member.name;
  profile.querySelector('.team-profile__role').textContent = member.role;
  profile.querySelector('#team-profile-name').textContent = member.name;
  profile.querySelector('.team-profile__notes blockquote').textContent = `「${member.note}」`;
  profile.querySelector('.team-profile__work--a h3').textContent = member.work[0];
  const outcomeWork = profile.querySelector('.team-profile__work--b');
  outcomeWork.querySelector('h3').textContent = member.work[1];
  if (index === 3) {
    outcomeWork.href = 'https://damplus-saas-7u2aphzg.manus.space/';
    outcomeWork.target = '_blank';
    outcomeWork.rel = 'noopener noreferrer';
    outcomeWork.setAttribute('aria-label', '在新分頁開啟 DAM+ SaaS 介面');
  } else {
    outcomeWork.removeAttribute('href');
    outcomeWork.removeAttribute('target');
    outcomeWork.removeAttribute('rel');
    outcomeWork.removeAttribute('aria-label');
  }
  const uiuxPreview = profile.querySelector('.team-profile__uiux-preview');
  if (uiuxPreview) {
    if (index === 3) uiuxPreview.play().catch(() => {});
    else uiuxPreview.pause();
  }
}

function openProfile(index) {
  const member = teamMembers[index];
  if (!member || !profile) return;
  renderProfile(member, index);
  profile.classList.add('is-open');
  profile.setAttribute('aria-hidden', 'false');
  document.body.classList.add('team-profile-open');
  window.requestAnimationFrame(() => closeProfileButton?.focus());
}

function closeProfile() {
  if (!profile) return;
  profile.classList.remove('is-open');
  profile.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('team-profile-open');
}

gallery?.addEventListener('click', (event) => {
  const card = event.target.closest('.gallery-card[data-member-index]');
  if (card) openProfile(Number(card.dataset.memberIndex));
});

closeProfileButton?.addEventListener('click', closeProfile);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && profile?.classList.contains('is-open')) closeProfile();
});

document.querySelectorAll('a[aria-label="團隊成員"], a.menu-item').forEach((link) => {
  if (link.getAttribute('aria-label') === '團隊成員' || link.textContent.trim() === '團隊成員') {
    link.setAttribute('href', '#team');
  }
});

if (teamSection && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('team-members-active', entry.isIntersecting && entry.intersectionRatio > .45);
  }, { threshold: [.45] }).observe(teamSection);
}
