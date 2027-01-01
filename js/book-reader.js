/**
 * Book Reader — Page flip viewer with swipe + keyboard + touch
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
    this.basePath = this.viewport.dataset.basePath || '.';

    this._bindNav();
    this._bindSwipe();
    this._buildThumbnails();
    this.goTo(0);
  }

  goTo(idx) {
    if (idx < 0 || idx >= this.pages.length) return;
    this.currentPage = idx;
    var page = this.pages[idx];

    this.img.src = this.basePath + '/' + page.image;
    this.img.alt = page.animal || page.type || ('Page ' + (idx + 1));

    // Nav state
    this.pageInfo.textContent = (idx + 1) + ' / ' + this.pages.length;
    this.prevBtn.disabled = idx === 0;
    this.nextBtn.disabled = idx === this.pages.length - 1;

    // Color button
    if (page.interactive) {
      this.colorBtn.style.display = 'inline-block';
      var colorUrl = this.basePath + '/interactive/color.html?page=' + page.id;
      this.colorBtn.onclick = function() { window.location.href = colorUrl; };
    } else {
      this.colorBtn.style.display = 'none';
    }

    // Thumbnails
    var thumbs = this.thumbContainer.querySelectorAll('.thumb');
    for (var i = 0; i < thumbs.length; i++) {
      thumbs[i].classList.toggle('active', i === idx);
    }
    var active = this.thumbContainer.querySelector('.thumb.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  prev() { this.goTo(this.currentPage - 1); }
  next() { this.goTo(this.currentPage + 1); }

  _bindNav() {
    var self = this;
    this.prevBtn.addEventListener('click', function() { self.prev(); });
    this.nextBtn.addEventListener('click', function() { self.next(); });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') self.prev();
      if (e.key === 'ArrowRight') self.next();
    });
  }

  _bindSwipe() {
    var self = this;
    var startX = 0;
    this.viewport.addEventListener('touchstart', function(e) {
      startX = e.touches[0].clientX;
    }, { passive: true });
    this.viewport.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) self.next();
        else self.prev();
      }
    }, { passive: true });
  }

  _buildThumbnails() {
    var self = this;
    this.thumbContainer.innerHTML = '';
    this.pages.forEach(function(page, i) {
      var div = document.createElement('div');
      div.className = 'thumb' + (i === 0 ? ' active' : '');
      var img = document.createElement('img');
      img.src = self.basePath + '/' + page.image;
      img.alt = 'Page ' + (i + 1);
      img.loading = 'lazy';
      div.appendChild(img);
      div.addEventListener('click', function() { self.goTo(i); });
      self.thumbContainer.appendChild(div);
    });
  }
}
