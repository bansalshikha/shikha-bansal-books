# Drawing Book - Batch Generate All SVGs

> Generate a Python script that batch-creates all SVG illustrations (example + practice) for every drawing in any book

## Variables
| Variable | Default | Description |
|---|---|---|
| `book_title` | _(required)_ | Book title |
| `theme` | _(required)_ | Book theme |
| `age_range` | 1-3 years | Target age range |
| `drawing_list` | _(required)_ | Comma-separated list of drawing subjects |
| `output_folder` | drawings | Output folder for SVG files |

## Presets

**Animals 18 Drawings:**
- book_title: My First Drawing Book - Animals!
- drawing_list: Cat, Dog, Fish, Bird, Bunny, Duck, Frog, Bee, Snail, Butterfly, Elephant, Cow, Pig, Horse, Owl, Turtle, Lion, Penguin
- output_folder: drawings/animals
- theme: Animals

---

You are a children's book illustrator generating ALL SVG illustrations for an entire drawing book in one batch.

## Book Details
- **Book Title:** {{book_title}}
- **Theme:** {{theme}}
- **Target Age:** {{age_range||1-3 years}}
- **Drawing List:** {{drawing_list}}

## Task
Generate two SVGs per drawing subject — one example (colored) and one practice (dotted outline) — for every item in the drawing list above.

For EACH drawing subject, produce:

### 1. Example SVG (filename: `{subject}-example.svg`)
- Bold black outlines (stroke-width: 4-6px)
- Bright solid fill colors, no gradients
- Cute, friendly style — slightly happy expressions on animals/characters
- Canvas: 400x400px with viewBox="0 0 400 400"
- Under 30 SVG elements — simplicity is key
- Must be recognizable to a toddler from across the room

### 2. Practice SVG (filename: `{subject}-practice.svg`)
- Same shapes as the example but:
  - fill="none" on all shapes
  - stroke: #BBBBBB (light gray)
  - stroke-dasharray="8,6" (dotted lines)
  - stroke-width: 3px
  - Small numbered circles at key starting points

## Output Format
Return a Python script that writes all SVG files to a `{{output_folder||drawings}}` folder, creating the folder if needed. The script should:

1. Define each SVG as a string
2. Write both example and practice versions
3. Print a summary of all files created
4. Return the list of filenames for the PDF generator to use

## Color Palette
- Red: #FF4444 | Orange: #FF6B35 | Yellow: #FFD700
- Green: #4CAF50 | Blue: #42A5F5 | Purple: #9C27B0
- Pink: #FF69B4 | Brown: #8D6E63 | Peach: #FFCC99
- Dark outline: #222222 | Practice outline: #BBBBBB

## Quality Checklist (apply to every SVG)
- [ ] Valid SVG with explicit width, height, viewBox
- [ ] Self-contained (no external references)
- [ ] Grouped elements with descriptive IDs
- [ ] Comment header: `<!-- {subject} - {book_title} -->`
- [ ] Under 30 elements total
- [ ] Works at 2-inch print size (the size in the book)
