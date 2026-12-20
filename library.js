(() => {
  const grid = document.querySelector("#book-grid");
  const bookDetail = document.querySelector("#book-detail");
  const authorDetail = document.querySelector("#author-detail");
  if (!grid && !bookDetail && !authorDetail) return;

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const slug = (value = "") => String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const params = new URLSearchParams(location.search);
  const getBooks = async () => {
    const response = await fetch("data/books.json");
    if (!response.ok) throw new Error("The catalogue could not be loaded.");
    const data = await response.json();
    return Array.isArray(data.books) ? data.books : [];
  };

  const emptyMessage = (title, copy) => `<div class="empty-library"><span class="empty-mark">✳</span><h3>${escapeHTML(title)}</h3><p>${escapeHTML(copy)}</p><a class="text-link" href="discover.html">Return to Discover →</a></div>`;

  if (grid) {
    const search = document.querySelector("#book-search");
    const genre = document.querySelector("#genre-filter");
    const count = document.querySelector("#book-count");
    let books = [];
    const render = () => {
      const term = search.value.trim().toLowerCase();
      const selectedGenre = genre.value;
      const matches = books.filter((book) => {
        const haystack = [book.title, book.author, book.description, ...(book.keywords || [])].join(" ").toLowerCase();
        return (!term || haystack.includes(term)) && (!selectedGenre || book.genre === selectedGenre);
      });
      count.textContent = `${matches.length} ${matches.length === 1 ? "book" : "books"}`;
      if (!matches.length) {
        grid.innerHTML = emptyMessage(books.length ? "No stories found just yet." : "A library is made one story at a time.", books.length ? "Try another search or choose a different genre." : "We're preparing the first collection. Check back soon to discover independent authors and their work.");
        return;
      }
      grid.innerHTML = matches.map((book) => `<article class="book-card"><div class="book-cover" aria-hidden="true"><span>EVERLEAF</span><strong>${escapeHTML(book.title)}</strong><i>✳</i></div><div class="book-card-copy"><p class="book-genre">${escapeHTML(book.genre || "A story")}</p><h3><a href="book.html?id=${encodeURIComponent(book.id)}">${escapeHTML(book.title)}</a></h3><p class="book-byline">by <a href="author.html?id=${encodeURIComponent(slug(book.author))}">${escapeHTML(book.author)}</a></p><p>${escapeHTML(book.description || "")}</p><a class="text-link" href="book.html?id=${encodeURIComponent(book.id)}">Explore book →</a></div></article>`).join("");
    };
    getBooks().then((items) => {
      books = items;
      const genres = [...new Set(books.map((book) => book.genre).filter(Boolean))].sort();
      genre.insertAdjacentHTML("beforeend", genres.map((item) => `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join(""));
      render();
    }).catch(() => { count.textContent = "Catalogue unavailable"; grid.innerHTML = emptyMessage("The shelves are taking a moment.", "Please try again later."); });
    search.addEventListener("input", render);
    genre.addEventListener("change", render);
  }

  if (bookDetail) {
    getBooks().then((books) => {
      const book = books.find((item) => String(item.id) === params.get("id"));
      if (!book) { bookDetail.innerHTML = emptyMessage("This story isn't on the shelves yet.", "It may not have been added to the public catalogue."); return; }
      document.title = `${book.title} — Everleaf`;
      bookDetail.innerHTML = `<div class="detail-cover" aria-hidden="true"><span>EVERLEAF</span><strong>${escapeHTML(book.title)}</strong><i>✳</i></div><div class="detail-copy"><p class="section-kicker">${escapeHTML(book.genre || "FROM THE COLLECTION")}</p><h1>${escapeHTML(book.title)}</h1><p class="detail-byline">By <a href="author.html?id=${encodeURIComponent(slug(book.author))}">${escapeHTML(book.author)}</a></p><p>${escapeHTML(book.description || "More about this story will be added soon.")}</p>${book.publicationYear ? `<p class="detail-meta">Published ${escapeHTML(book.publicationYear)}</p>` : ""}<a class="text-link" href="discover.html">Explore more books →</a></div>`;
    }).catch(() => { bookDetail.innerHTML = emptyMessage("The story couldn't be loaded.", "Please return to the reading room and try again."); });
  }

  if (authorDetail) {
    getBooks().then((books) => {
      const authorBooks = books.filter((book) => slug(book.author) === params.get("id"));
      if (!authorBooks.length) { authorDetail.innerHTML = emptyMessage("This author profile is not available yet.", "Author profiles will appear here when their books are part of the public collection."); return; }
      const author = authorBooks[0].author;
      document.title = `${author} — Everleaf`;
      authorDetail.innerHTML = `<div class="author-profile-mark" aria-hidden="true">${escapeHTML(author.charAt(0).toUpperCase())}</div><div class="detail-copy"><p class="section-kicker">MEET THE STORYTELLER</p><h1>${escapeHTML(author)}</h1><p>${escapeHTML(authorBooks[0].authorBio || "An independent voice in the Everleaf collection.")}</p><h2>Books in the collection</h2><ul class="author-book-list">${authorBooks.map((book) => `<li><a href="book.html?id=${encodeURIComponent(book.id)}">${escapeHTML(book.title)}</a><span>${escapeHTML(book.genre || "Book")}</span></li>`).join("")}</ul></div>`;
    }).catch(() => { authorDetail.innerHTML = emptyMessage("The author profile couldn't be loaded.", "Please return to the reading room and try again."); });
  }
})();