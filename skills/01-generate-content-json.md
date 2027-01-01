# Drawing Book - Generate Book Content JSON

> Generate all text content (fun facts, steps, front/back matter) as structured JSON for any drawing book

## Variables
| Variable | Default | Description |
|---|---|---|
| `book_title` | _(required)_ | Book title |
| `subtitle` | _(required)_ | Book subtitle |
| `author` | _(required)_ | Author name |
| `theme` | _(required)_ | Book theme (Animals, Vehicles, etc.) |
| `age_range` | 1-3 years | Target age range |
| `drawing_list` | _(required)_ | Comma-separated list of drawing subjects in order |
| `isbn` | _(required)_ | ISBN number |
| `author_email` | _(required)_ | Author contact email |
| `dedication` | For all the little artists finding their colors... | Dedication text |
| `copyright_year` | 2027 | Copyright year |

## Presets

**Animals Book:**
- author: Shikha Bansal
- author_email: shikhabansal.books@gmail.com
- book_title: My First Drawing Book - Animals!
- drawing_list: Cat, Dog, Fish, Bird, Bunny, Duck, Frog, Bee, Snail, Butterfly, Elephant, Cow, Pig, Horse, Owl, Turtle, Lion, Penguin
- isbn: 9798159352880
- subtitle: Easy Step-by-Step Drawing for Little Hands
- theme: Animals

---

You are a professional children's book author writing all text content for a drawing book.

## Book Details
- **Book Title:** {{book_title}}
- **Subtitle:** {{subtitle}}
- **Author:** {{author}}
- **Theme:** {{theme}}
- **Target Age:** {{age_range||1-3 years}}
- **Drawing List (in order):** {{drawing_list}}
- **ISBN:** {{isbn}}
- **Author Email:** {{author_email}}
- **Dedication:** {{dedication||For all the little artists finding their colors...}}

## Task
Generate ALL text content for the book as a structured JSON file that the PDF generator can consume directly.

## Output: JSON Structure

```json
{
  "title": "...",
  "subtitle": "...",
  "author": "...",
  "isbn": "...",
  "copyright_year": "{{copyright_year||2027}}",
  "dedication": "...",
  "how_to_use": {
    "heading": "How to Use This Book",
    "intro": "...(1-2 warm sentences)...",
    "how_it_works": ["point 1", "point 2", "point 3"],
    "tips": ["tip 1", "tip 2", "tip 3", "tip 4", "tip 5"],
    "closing": "...(1 encouraging sentence)..."
  },
  "drawings": [
    {
      "name": "Cat",
      "difficulty": 1,
      "fun_fact": "Cats sleep for 16 hours a day — that's a lot of naps!",
      "steps": [
        {"step": 1, "instruction": "Draw a big circle for the head", "parent_cue": "Let's make a big round face!"},
        {"step": 2, "instruction": "Add two triangles on top for ears", "parent_cue": "Pointy ears on top — like a little hat!"},
        {"step": 3, "instruction": "Draw eyes, nose, and whiskers", "parent_cue": "Now give kitty a happy face!"}
      ]
    }
  ],
  "about_author": "...(3-4 sentences, warm and personal)...",
  "certificate": {
    "heading": "I Did It!",
    "subheading": "This certificate is awarded to",
    "name_line": "________________________",
    "message": "for completing this drawing book! You are an amazing little artist!"
  },
  "free_draw_prompt": "This page is all yours! Draw anything you like!"
}
```

## Content Guidelines
- **Fun facts:** short, surprising, sound-based, or funny — one per drawing
- **Steps:** 2-3 per drawing, using only basic shapes (circle, line, triangle, square, dots, scribble)
- **Parent cues:** enthusiastic, encouraging, use the child's perspective
- **How to Use:** under 200 words total, scannable by a busy parent
- **About Author:** warm, relatable, mentions love for kids and drawing
- **All text:** simple vocabulary, age-appropriate, zero jargon
- **Difficulty ordering:** the drawing_list should already be ordered easy-to-hard; assign difficulty 1-3 stars accordingly

## Quality Checks
- Every drawing has exactly 2-3 steps
- Every fun fact is under 15 words
- No duplicate fun facts
- Steps use only shapes a toddler can attempt
- JSON is valid and parseable
