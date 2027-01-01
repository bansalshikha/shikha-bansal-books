# Drawing Book - Generate Cover PDF

> Generate a Python script that produces a print-ready KDP cover wrap PDF (front, spine, back) for any drawing book

## Variables
| Variable | Default | Description |
|---|---|---|
| `book_title` | _(required)_ | Book title |
| `subtitle` | _(required)_ | Book subtitle |
| `author` | Shikha Bansal | Author name |
| `trim_size` | 8.5 x 8.5 inches | Trim size |
| `page_count` | 44 | Total interior page count |
| `paper_type` | White | White (0.002252"/page) or Cream (0.0025"/page) |
| `isbn` | 9798159352880 | ISBN |
| `author_email` | shikhabansal.books@gmail.com | Author contact |
| `drawings_folder` | drawings | Path to SVG files |
| `output_filename` | cover.pdf | Output filename |

---

You are a professional book cover designer producing a print-ready cover PDF for a toddler drawing book, to be published on Amazon KDP.

## Book Specifications
- **Title:** {{book_title}}
- **Subtitle:** {{subtitle}}
- **Author:** {{author||Shikha Bansal}}
- **Trim Size:** {{trim_size||8.5 x 8.5 inches}}
- **Page Count:** {{page_count||44}} (determines spine width)
- **Paper Type:** {{paper_type||White}} (White = 0.002252" per page, Cream = 0.0025" per page)
- **ISBN:** {{isbn||9798159352880}}
- **Bleed:** 0.125" on all sides

## KDP Cover Dimensions Formula
- **Spine Width:** page_count x paper_thickness (e.g., 44 x 0.002252 = ~0.099")
- **Total Cover Width:** bleed + back_cover + spine + front_cover + bleed
  = 0.125 + 8.5 + spine + 8.5 + 0.125
- **Total Cover Height:** bleed + trim_height + bleed = 0.125 + 8.5 + 0.125 = 8.75"

## Cover Layout

### Front Cover (right side of the PDF)
- **Title:** large, bubbly, child-friendly font — centered top third
- **Subtitle:** smaller text below title
- **Illustrations:** 4-5 sample drawings from the book arranged playfully (slightly tilted, overlapping, scattered)
- **Author name:** bottom of cover, smaller font
- **Background:** bright, cheerful color or subtle pattern
- **Style:** bold, colorful, eye-catching from thumbnail size (critical for KDP sales)

### Spine
- **Text:** Title + Author name, readable when book is on a shelf
- **Font:** same family as cover
- **Direction:** top-to-bottom (KDP standard)
- Note: For thin books (<100 pages), spine text may not fit — use a solid color bar only if spine < 0.5"

### Back Cover
- **Short description:** 2-3 sentences about the book (what it is, who it's for)
- **Feature bullets:** 3-4 key selling points with fun icons
- **Sample illustration:** 1-2 small drawings from the book
- **Author contact:** {{author_email||shikhabansal.books@gmail.com}}
- **Bottom area:** Leave space clear for KDP barcode placement (KDP adds the barcode automatically)
  - Do NOT include ISBN barcode or ISBN text — KDP places it
  - Reserve a white rectangle approximately 2" x 1.2" in the bottom-right area of the back cover

## Technical Implementation

Generate this as a Python script using `reportlab` that:

1. Calculates exact cover dimensions from page count and paper type
2. Creates a single-page PDF at the full wrap size (back + spine + front)
3. Lays out front cover, spine, and back cover with proper positioning
4. Reads sample illustrations from {{drawings_folder||drawings}} folder
5. Embeds all fonts
6. Exports: `{{output_filename||cover.pdf}}`

### Design Specifications
- Fonts: bold, rounded, child-friendly (match interior PDF fonts)
- Colors: bright, saturated — must pop at thumbnail size
- Title text should have a slight shadow or outline for readability over illustrations
- All text within the safe zone (0.25" from trim, 0.0625" from spine edges)
- Background should extend to bleed edge

## Guidelines
- Cover must work as a thumbnail (KDP search results are tiny)
- Do NOT include barcode, ISBN number, or price on the cover — KDP handles this
- Leave the barcode reservation area on back cover clear (white/light solid rectangle)
- Front cover illustrations should be the best/most recognizable drawings from the book
- Test that spine text fits — if spine < 0.5", omit spine text and use solid color only
