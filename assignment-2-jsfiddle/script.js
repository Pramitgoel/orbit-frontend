const photos = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80'
];

const profiles = [
  { id: 1, name: 'Maya Chen', major: 'Computer Science', year: '2026', availability: 'Free this week', bio: 'Looking for someone to trade study playlists with and explore new coffee spots.', interests: ['Algorithms', 'Running', 'Coffee'], photo: photos[0] },
  { id: 2, name: 'Ethan Brooks', major: 'Economics', year: '2027', availability: 'Weekday evenings', bio: 'Down for intramurals, markets, or a focused study session at Mudd.', interests: ['Markets', 'Basketball', 'Study groups'], photo: photos[1] },
  { id: 3, name: 'Priya Shah', major: 'Biology', year: '2026', availability: 'Flexible', bio: 'Always happy to meet a new gym buddy or try a new restaurant.', interests: ['Pre-med', 'Gym', 'Restaurants'], photo: photos[2] },
  { id: 4, name: 'Daniel Park', major: 'Mechanical Engineering', year: '2027', availability: 'This weekend', bio: 'I like design, building things, and low-key campus events.', interests: ['Design', 'Intramurals', 'Campus events'], photo: photos[3] }
];

const interests = ['Coding', 'Algorithms', 'Running', 'Intramurals', 'Markets', 'Basketball', 'Coffee', 'Pre-med', 'Design', 'Mental health', 'Yoga', 'AI/ML', 'Study groups', 'Campus events', 'Music', 'Gym', 'Restaurants'];
const state = { search: 'Anything', around: 'On campus', when: 'Any time', saved: new Set(), accountTab: 'profile', selectedInterests: [], sessionEmail: sessionStorage.getItem('sidewalk-session-email') || '', pendingEmail: '' };
const profileRecords = JSON.parse(localStorage.getItem('sidewalk-profile-records') || '{}');
const app = document.querySelector('#app');
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function nav() {
  return `<nav class="nav"><button class="text-button brand" data-route="home"><span class="brand-mark">ϟ</span>Sidewalk</button><div class="nav-links"><button data-route="discover">Explore</button><button data-route="account">Account</button></div></nav>`;
}

function card(profile) {
  return `<article class="card"><img src="${profile.photo}" alt="${esc(profile.name)}"><div class="card-body"><div class="avatar-heart"><div><h3>${esc(profile.name)}</h3><div class="meta">${esc(profile.major)} · Class of ${profile.year}</div></div><button class="heart" data-save="${profile.id}" aria-label="Save ${esc(profile.name)}">${state.saved.has(profile.id) ? '♥' : '♡'}</button></div><span class="availability">● ${esc(profile.availability)}</span><div>${profile.interests.map((interest) => `<span class="tag">${esc(interest)}</span>`).join('')}</div><button class="text-button profile-link" data-profile="${profile.id}">View profile →</button></div></article>`;
}

function searchBar() {
  return `<div class="searchbar"><div class="search-field"><label>I'm looking for</label><select data-search="search">${['Anything', ...interests].map((item) => `<option ${state.search === item ? 'selected' : ''}>${item}</option>`).join('')}</select></div><div class="search-field"><label>Around</label><select data-search="around"><option>On campus</option><option>Near campus</option><option>Anywhere</option></select></div><div class="search-field"><label>When</label><select data-search="when"><option>Any time</option><option>This week</option><option>Weekday evenings</option><option>This weekend</option></select></div><button class="search-btn" data-route="discover">⌕ &nbsp; Search</button></div>`;
}

function home() {
  return `<main class="shell"><h1>Find Northwestern students to study, play, and explore campus with.</h1><p class="lede">A student directory for study partners, coffee chats, intramurals, and more.</p>${searchBar()}<section><div class="section-head"><h2>People you could meet</h2><button class="text-button" data-route="discover">Explore everyone ↗</button></div><div class="cards">${profiles.map(card).join('')}</div></section></main>`;
}

function discover() {
  const filtered = profiles.filter((profile) => state.search === 'Anything' || profile.interests.includes(state.search));
  return `<main class="shell explore-shell"><div class="explore-heading"><div><p class="eyebrow">SIDEWALK / EXPLORE</p><h1>People to meet.</h1></div><p class="explore-copy">Search by major, interest, or the kind of plan you want to make this week.</p></div><div class="explore-layout"><aside class="refine panel"><h2>Refine results</h2><label>What are you looking for<select data-search="search">${['Anything', ...interests].map((item) => `<option ${state.search === item ? 'selected' : ''}>${item}</option>`).join('')}</select></label><label>Major<select><option>All majors</option><option>Computer Science</option><option>Economics</option><option>Biology</option></select></label><label>Class year<select><option>Any year</option><option>2026</option><option>2027</option></select></label></aside><section class="results"><label class="wide-search">⌕<input placeholder="Search names, interests, or majors" aria-label="Search names, interests, or majors"></label><div class="cards">${filtered.length ? filtered.map(card).join('') : '<div class="empty">No students match that interest yet. Try another option.</div>'}</div></section></div></main>`;
}

function profile(id) {
  const item = profiles.find((profileItem) => profileItem.id === Number(id)) || profiles[0];
  return `<main class="shell"><button class="text-button" data-route="discover">← Back to Explore</button><div class="profile-layout"><img class="profile-photo" src="${item.photo}" alt="${esc(item.name)}"><div><p class="eyebrow">NORTHWESTERN UNIVERSITY</p><h1>${esc(item.name)}</h1><p class="lede">${esc(item.major)} · Class of ${item.year}</p><p class="bio">${esc(item.bio)}</p><span class="availability">● ${esc(item.availability)}</span><div class="profile-actions"><button class="primary">Let's connect</button><button class="secondary" data-save="${item.id}">${state.saved.has(item.id) ? '♥ Saved' : '♡ Save profile'}</button></div><h3>Interests</h3><div>${item.interests.map((interest) => `<span class="tag">${esc(interest)}</span>`).join('')}</div></div></div></main>`;
}

function account() {
  const saved = profiles.filter((profileItem) => state.saved.has(profileItem.id));
  if (!state.sessionEmail) return `<main class="shell"><h1>Log in to continue.</h1><p class="lede">Enter your email and we’ll check whether you already have a Sidewalk profile.</p><div class="panel login-panel"><label>Email<input id="login-email" type="email" placeholder="you@northwestern.edu" required></label><button class="primary" data-login>Log in</button></div></main>`;
  const profile = profileRecords[state.sessionEmail];
  return `<main class="shell"><h1>Your account.</h1><p class="lede">Manage your profile and the people you want to come back to.</p><div class="account-grid"><div class="account-menu"><button class="${state.accountTab === 'profile' ? 'active' : ''}" data-account="profile">Profile</button><button class="${state.accountTab === 'saved' ? 'active' : ''}" data-account="saved">Saved</button><button data-route="edit">Edit profile</button><button data-logout>Log out</button></div><div>${state.accountTab === 'saved' ? `<h2>Saved profiles</h2><div class="cards saved-cards">${saved.map(card).join('') || '<div class="empty">Profiles you save will appear here.</div>'}</div>` : `<div class="panel"><h2>${esc(profile?.name || 'Your profile')}</h2><p class="meta">${esc(profile?.major || 'Northwestern student')} · Class of ${esc(profile?.year || '')}</p><p class="bio">${esc(profile?.bio || 'Your saved profile is ready to reuse.')}</p><button class="primary" data-route="discover">Explore students</button></div>`}</div></div></main>`;
}

function edit() {
  const existing = profileRecords[state.sessionEmail] || {};
  return `<main class="shell"><h1>${existing.name ? 'Edit your profile.' : 'Create your profile.'}</h1><p class="lede">Choose structured interests so other students can find you through the search filters.</p><div class="panel edit-panel"><div class="form"><label>Email<input id="profile-email" type="email" value="${esc(state.pendingEmail || state.sessionEmail)}" required></label><label>Name<input id="profile-name" value="${esc(existing.name || 'Pramit Goel')}" required></label><label>Major<input id="profile-major" value="${esc(existing.major || 'Economics')}" required></label><label>Graduation year<input id="profile-year" value="${esc(existing.year || '2027')}" required></label><label>Availability<select id="profile-availability"><option>Weekday evenings</option><option>This weekend</option><option>Flexible</option></select></label><label class="full">A little about you<textarea id="profile-bio">${esc(existing.bio || 'Looking for people to study, explore campus, and try new places with.')}</textarea></label><div class="full"><label>Interests</label><div class="interest-list">${interests.map((interest) => `<button class="interest ${state.selectedInterests.includes(interest) ? 'selected' : ''}" data-interest="${esc(interest)}">${esc(interest)}</button>`).join('')}</div></div><button class="primary" data-save-profile>Save profile</button></div></div></main>`;
}

function render(route = location.hash.slice(1) || 'home') {
  const content = route === 'discover' ? discover() : route === 'account' ? account() : route === 'edit' ? edit() : route.startsWith('profile/') ? profile(route.split('/')[1]) : home();
  app.innerHTML = nav() + content;
}

document.addEventListener('click', (event) => {
  const route = event.target.closest('[data-route]');
  if (route) { location.hash = route.dataset.route; return; }
  const loginButton = event.target.closest('[data-login]');
  if (loginButton) {
    const email = document.querySelector('#login-email').value.trim().toLowerCase();
    if (!email) return;
    state.sessionEmail = email;
    sessionStorage.setItem('sidewalk-session-email', email);
    state.pendingEmail = email;
    location.hash = profileRecords[email] ? 'discover' : 'edit';
    return;
  }
  const saveProfileButton = event.target.closest('[data-save-profile]');
  if (saveProfileButton) {
    const email = document.querySelector('#profile-email').value.trim().toLowerCase();
    profileRecords[email] = {
      name: document.querySelector('#profile-name').value.trim(),
      major: document.querySelector('#profile-major').value.trim(),
      year: document.querySelector('#profile-year').value.trim(),
      availability: document.querySelector('#profile-availability').value,
      bio: document.querySelector('#profile-bio').value.trim(),
    };
    localStorage.setItem('sidewalk-profile-records', JSON.stringify(profileRecords));
    state.sessionEmail = email;
    sessionStorage.setItem('sidewalk-session-email', email);
    state.pendingEmail = '';
    location.hash = 'discover';
    return;
  }
  const logoutButton = event.target.closest('[data-logout]');
  if (logoutButton) {
    state.sessionEmail = '';
    sessionStorage.removeItem('sidewalk-session-email');
    location.hash = 'account';
    return;
  }
  const profileButton = event.target.closest('[data-profile]');
  if (profileButton) { location.hash = `profile/${profileButton.dataset.profile}`; return; }
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { const id = Number(saveButton.dataset.save); state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id); render(); return; }
  const accountButton = event.target.closest('[data-account]');
  if (accountButton) { state.accountTab = accountButton.dataset.account; render('account'); return; }
  const interestButton = event.target.closest('[data-interest]');
  if (interestButton) { const interest = interestButton.dataset.interest; state.selectedInterests = state.selectedInterests.includes(interest) ? state.selectedInterests.filter((item) => item !== interest) : [...state.selectedInterests, interest]; render('edit'); }
});

document.addEventListener('change', (event) => {
  if (event.target.dataset.search) { state[event.target.dataset.search] = event.target.value; if (location.hash === '#discover') render('discover'); }
});

window.addEventListener('hashchange', () => render());
render();
