# Everleaf — A World of Stories

Everleaf is a digital library for readers and independent authors.

## Current build

- `index.html` — public homepage and project introduction
- `discover.html` — searchable reading-room catalogue with genre filtering
- `book.html` — reusable book detail page, selected by book ID
- `author.html` — reusable author profile page, selected by author slug
- `data/books.json` — public catalogue data (currently empty)
- `styles.css` — responsive forest-green, warm-cream, antique-gold design system
- `app.js` — shared navigation and footer behavior
- `library.js` — catalogue loading, search, filtering, and detail-page rendering

## Adding a public book listing

Add a book object to the `books` array in `data/books.json`. Example structure:

```json
{
  "books": [
    {
      "id": "sample-book",
      "title": "A Sample Story",
      "author": "Author Name",
      "authorBio": "A short author biography approved for public display.",
      "genre": "Fantasy",
      "description": "A short public-facing description of the book.",
      "publicationYear": 2026,
      "keywords": ["adventure", "friendship"]
    }
  ]
}
```

This is an example schema only; it is not a real listing. Each book ID must be unique. Book and author links are generated from this data.

## Project principles and privacy

- Build a welcoming discovery space for readers and independent authors.
- Only publish book descriptions, author biographies, and other details with the rights-holder's approval.
- Do not commit private manuscripts, passwords, payment details, or personal information to this public repository.
- Do not imply that registration, secure uploads, accounts, payments, or publishing workflows work until the required backend services are implemented and tested.

## Development status

The public-facing static website and catalogue browsing interface are in place. The catalogue currently contains no public listings. Author self-registration, secure manuscript submissions, authentication, moderation/admin tools, reader accounts, and payment or royalty workflows still require a properly secured backend.

## Preview

Open `index.html` locally through a local web server (the catalogue uses `fetch` to load its JSON data), or visit the GitHub Pages website.
