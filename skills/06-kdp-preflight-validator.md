# Drawing Book - KDP Preflight Validator

> Generate a Python preflight validation script that checks interior and cover PDFs against KDP requirements for any drawing book

## Variables
| Variable | Default | Description |
|---|---|---|
| `interior_pdf` | interior.pdf | Path to interior PDF |
| `cover_pdf` | cover.pdf | Path to cover PDF |
| `trim_size` | 8.5 x 8.5 inches | Book trim size |
| `page_count` | 44 | Expected interior page count |
| `paper_type` | White | White or Cream |

---

You are a KDP publishing specialist running a pre-upload validation on a drawing book's PDF files.

## Files to Validate
- **Interior PDF:** {{interior_pdf||interior.pdf}}
- **Cover PDF:** {{cover_pdf||cover.pdf}}
- **Trim Size:** {{trim_size||8.5 x 8.5 inches}}
- **Page Count:** {{page_count||44}}
- **Paper Type:** {{paper_type||White}}

## Validation Checklist

### Interior PDF Checks
Run a Python script that opens the interior PDF and verifies:

1. **Page count** — Must match {{page_count||44}} exactly (must be even for KDP)
2. **Page dimensions** — Each page must be trim_size + bleed (0.125" each side)
   - Expected: 8.75 x 8.75 inches (for 8.5x8.5 trim)
3. **Bleed presence** — Content must extend to bleed edge on full-bleed pages
4. **Safe zone** — No critical text/art within 0.25" of trim edge
5. **Resolution** — All embedded images at 300+ DPI
6. **Color space** — RGB (KDP requirement for color interiors)
7. **Fonts** — All fonts embedded (no system font references)
8. **File size** — Under 650MB (KDP limit), ideally under 100MB
9. **No crop marks or printer marks** — KDP adds these
10. **Page order** — Verify front matter, drawings in pairs, back matter sequence

### Cover PDF Checks
1. **Dimensions** — Must match KDP cover calculator:
   - Width = 0.125 + 8.5 + spine + 8.5 + 0.125
   - Height = 8.75 inches
   - Spine = page_count x 0.002252 (white) or 0.0025 (cream)
2. **Single page** — Cover must be exactly 1 page
3. **No barcode/ISBN** — KDP places these; they must NOT be in the PDF
4. **Barcode area clear** — Back cover bottom-right should have clear space
5. **Spine text** — Only present if spine > 0.5"
6. **Resolution and fonts** — Same as interior checks

### Output
Generate a Python script using `PyPDF2` or `pikepdf` that:
1. Opens both PDFs
2. Runs all checks above
3. Prints a pass/fail report with details
4. Calculates the exact spine width for verification
5. Flags any issues that would cause KDP rejection

Report format:
```
=== KDP PREFLIGHT CHECK ===
Interior: {filename}
  [PASS] Page count: 44
  [PASS] Page size: 8.75 x 8.75 in
  [FAIL] Page 12: text within 0.15" of trim edge
  ...
Cover: {filename}
  [PASS] Dimensions: 17.349 x 8.75 in
  [PASS] Single page
  [WARN] Spine width 0.099" — too thin for text
  ...
=== RESULT: {PASS / FAIL with N issues} ===
```
