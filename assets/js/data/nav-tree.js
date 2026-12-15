---
permalink: /:path/nav-tree.js
---
{%- comment -%}
  Posts and behavior of the sidebar tree. One cached file for the whole site, so pages carry only the folders.
  sidebar.html loads it synchronously right after the tree, so the tree is ready before the first paint.
{%- endcomment -%}
{%- assign tab = '%09' | url_decode -%}
{%- assign posts = site.posts | sort: 'path' -%}
(() => {
  /* [folder, title, address, order, 1 for a slide post] */
  const POSTS = [
    {%- for post in posts -%}
      {%- assign folder = post.categories | join: tab | replace: '/', '∕' | replace: tab, '/' -%}
      [{{ folder | jsonify }},{{ post.title | jsonify }},{{ post.url | relative_url | jsonify }},{{ post.nav_order | default: 1000000 }}{% if post.slidev %},1{% endif %}]{% unless forloop.last %},{% endunless %}
    {%- endfor -%}
  ].sort((a, b) => a[3] - b[3]);
  const KEY = {{ site.baseurl | append: ':nav-tree' | jsonify }};
  const root = document.getElementById('sidebar-categories');
  if (!root) {
    return;
  }

  const box = root.closest('nav');
  const trigger = document.querySelector('#sidebar .sub-trigger');
  const here = location.pathname;
  const folders = [...root.querySelectorAll('li[data-path]')];

  function read(store, fallback) {
    try {
      return JSON.parse(store.getItem(KEY)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function write(store, value) {
    try {
      store.setItem(KEY, JSON.stringify(value));
    } catch {
      /* storage is blocked: the tree still works on this page */
    }
  }

  function addPosts(list, path) {
    for (const [folder, title, url, , slides] of POSTS) {
      if (folder !== path) {
        continue;
      }
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = url;
      a.textContent = a.title = title;
      a.className = slides ? 'nav-file nav-slides' : 'nav-file';
      if (a.pathname === here) {
        a.setAttribute('aria-current', 'page');
      }
      li.append(a);
      list.append(li);
    }
  }

  function show(li, on) {
    const list = li.lastElementChild;
    if (on && !list.dataset.ready) {
      list.dataset.ready = '1';
      addPosts(list, li.dataset.path);
    }
    list.hidden = !on;
    li.firstElementChild.setAttribute('aria-expanded', on);
  }

  function showAll(on) {
    root.hidden = !on;
    trigger?.setAttribute('aria-expanded', on);
  }

  const isOpen = (li) => !li.lastElementChild.hidden;

  function save() {
    write(localStorage, { closed: root.hidden, open: folders.filter(isOpen).map((li) => li.dataset.path) });
  }

  function restore() {
    const { closed = false, open = [] } = read(localStorage, {});
    showAll(!closed);
    folders.forEach((li) => show(li, open.includes(li.dataset.path)));
  }

  /* Opening a folder shows one level only, so subfolders opened before are closed */
  function openOne(li) {
    li.querySelectorAll('li[data-path]').forEach((child) => show(child, false));
    show(li, true);
  }

  /* Only one top-level folder stays open: close the others, keeping the one that holds li */
  function closeOthers(li) {
    const top = li.dataset.path.split('/')[0];
    folders
      .filter(({ dataset: { path } }) => !path.includes('/') && path !== top)
      .forEach((other) => show(other, false));
  }

  function toggle(li, on) {
    if (on) {
      const before = li.getBoundingClientRect().top;
      closeOthers(li);
      openOne(li);
      /* keep the clicked folder in place when folders above it close */
      box.scrollTop += li.getBoundingClientRect().top - before;
    } else {
      show(li, false);
    }
    save();
  }

  folders.forEach((li, i) => {
    const link = li.querySelector('a');
    const button = document.createElement('button');
    if (li.lastElementChild === link) {
      li.append(document.createElement('ul'));
    }
    li.lastElementChild.id = `nav-tree-${i}`;
    link.title = li.dataset.path;
    button.type = 'button';
    button.innerHTML = '<i class="fas fa-angle-right" aria-hidden="true"></i>';
    button.setAttribute('aria-label', link.firstElementChild.textContent);
    button.setAttribute('aria-controls', `nav-tree-${i}`);
    button.onclick = () => toggle(li, !isOpen(li));
    li.prepend(button);
  });

  restore();
  if (trigger) {
    trigger.onclick = () => {
      showAll(root.hidden);
      save();
    };
  }
  if (POSTS.some((post) => !post[0])) {
    /* posts without a category go below the folders */
    if (!root.querySelector('ul')) {
      root.append(document.createElement('ul'));
    }
    addPosts(root.querySelector('ul'), '');
  }

  /* Open the way to the current post or category and mark it */
  const toPath = (url) => new URL(url, location).pathname;
  const post = POSTS.find((item) => toPath(item[2]) === here);
  let current = null;
  if (post) {
    folders.filter((li) => `${post[0]}/`.startsWith(`${li.dataset.path}/`)).forEach((li) => show(li, true));
    current = root.querySelector('[aria-current]');
    if (current.closest('li[data-path]')) {
      closeOthers(current.closest('li[data-path]'));
    }
  } else {
    const li = folders.find((item) => item.querySelector('a').pathname === here);
    if (li) {
      current = li.querySelector('a');
      current.setAttribute('aria-current', 'page');
      closeOthers(li);
      openOne(li);
      for (let up = li.parentElement.closest('li[data-path]'); up; up = up.parentElement.closest('li[data-path]')) {
        show(up, true);
      }
    }
  }
  if (current) {
    save();
  }

  /* Keep the scroll position of the sidebar, but never lose sight of the current item */
  box.scrollTop = read(sessionStorage, 0);
  if (current && !root.hidden) {
    const item = current.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    if (item.top < view.top || item.bottom > view.bottom) {
      box.scrollTop += item.top - view.top - box.clientHeight / 3;
    }
  }
  addEventListener('pagehide', () => write(sessionStorage, Math.round(box.scrollTop)));
  addEventListener('pageshow', (e) => e.persisted && restore());

  /* Up and Down move, Right opens, Left closes or goes to the parent folder */
  root.addEventListener('keydown', (e) => {
    const links = [...root.querySelectorAll('a')].filter((a) => a.offsetParent);
    const li = e.target.closest('li');
    const own = li.querySelector('a');
    const isFolder = 'path' in li.dataset;
    if (e.altKey || e.ctrlKey || e.metaKey) {
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      links[links.indexOf(own) + (e.key === 'ArrowDown' ? 1 : -1)]?.focus();
    } else if (e.key === 'ArrowRight' && isFolder && !isOpen(li)) {
      toggle(li, true);
    } else if (e.key === 'ArrowLeft') {
      if (isFolder && isOpen(li)) {
        toggle(li, false);
      } else {
        li.parentElement.closest('li[data-path]')?.querySelector('a').focus();
      }
    } else {
      return;
    }
    e.preventDefault();
  });
})();
