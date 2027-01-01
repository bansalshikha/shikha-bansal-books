/**
 * Book Reader — Page flip viewer with swipe support
 */
class BookReader {
  constructor(bookData, viewportId) {
    this.book = bookData;
    this.pages = bookData.pages;
    this.currentPage = 0;
    this.viewport = document.getElementById(viewportId);
    this.img = this.viewport.querySelector('img');
    this.pageInfo = document.getElementById('page-info');
    this.prevBtn = document.getElementById('prev-btn');
    this.nextBtn = document.getElementById('next-btn');
    this.colorBtn = document.getElementById('color-btn');
    this.thumbContainer = document.getElementById('thumbnails');

    this._bindNav();
    this._bindSwipe();
    this._buildThumbnails();
    this.goTo(0);
  }

  goTo(idx) {
    if (idx < 0 || idx >= this.pages.length) return;
    this.currentPage = idx;
    const page = this.pages[idx];

    // Use book base path
    const basePath = this.viewport.dataset.basePath || '';
    this.img.src = basePath + '/' + page.image;
    this.img.alt = page.animal || page.type || 'Page ' + (idx + 1);

    // Update nav
    this.pageInfo.textContent = `${idx + 1} / ${this.pages.length}`;
    this.prevBtn.disabled = idx === 0;
    this.nextBtn.disabled = idx === this.pages.length - 1;

    // Show/hide coloring button
    if (page.interactive) {
      this.colorBtn.style.display = 'inline-block';
      this.colorBtn.onclick = () => {
        window.location.href = basePath + '/interactive/color.html?page=' + page.id;
      };
    } else {
      this.colorBtn.style.display = 'none';
    }

    // Update thumbnails
    this.thumbContainer.querySelectorAll('.thumb').forEach((t, i) => {
      t.classList.toggle('active', i === idx);
    });

    // Scroll active thumb into view
    const activeThumb = this.thumbContainer.querySelector('.thumb.active');
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  prev() { this.goTo(this.currentPage - 1); }
  next() { this.goTo(this.currentPage + 1); }

  _bindNav() {
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());
    // Keyboard
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });
  }

  _bindSwipe() {
    let startX = 0;
    this.viewport.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    this.viewport.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) this.next();
        else this.prev();
      }
    }, { passive: true });
  }

  _buildThumbnails() {
    const basePath = this.viewport.dataset.basePath || '';
    this.thumbContainer.innerHTML = '';
    this.pages.forEach((page, i) => {
      const div = document.createElement('div');
      div.className = 'thumb' + (i === 0 ? ' active' : '');
      const img = document.createElement('img');
      img.src = basePath + '/' + page.image;
      img.alt = `Page ${i + 1}`;
      img.loading = 'lazy';
      div.appendChild(img);
      div.addEventListener('click', () => this.goTo(i));
      this.thumbContainer.appendChild(div);
    });
  }
}
