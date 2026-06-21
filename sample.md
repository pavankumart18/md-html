# Notes that read like a magazine

Markdown is wonderful to write and miserable to read raw. This page exists to show what happens when an ordinary `.md` file is treated like something worth designing — elegant serif headlines, a warm paper backdrop, generous space, and a calm rhythm as you scroll. Every word below is plain markdown; the beauty is in the rendering.

> Good writing deserves good typography. The point of this reader is to get out of the way and let your notes feel considered.

## Why this exists

You ask for notes constantly, and reading them as raw text is a chore. So instead of skimming `#` symbols and pipe characters, you get a typeset page: a hero title, a drop-capped opening, sections that ease into view, and a quiet table of contents to navigate by. The goal is simple — make reading your own notes a pleasure.

### What you're looking at

- A **hero** built from the first heading, with an eyebrow label above it
- A **drop cap** opening the first paragraph, like a printed feature
- **Scroll reveals** — each block rises gently into place as you reach it
- A **Contents** rail on the right that tracks where you are

## Text, the way it should look

You get the full range of inline formatting: **bold for emphasis**, *italics for nuance*, ~~strikethrough for second thoughts~~, `inline code` for the technical bits, and [links](https://example.com) that underline softly on hover. Keyboard shortcuts render as keys — try <kbd>⌘</kbd> + <kbd>K</kbd> to search your notes.

Paragraphs breathe. Line length stays in the comfortable reading range that print editors have used for a century, so your eyes never get lost returning to the next line.

## Structure & lists

Ordered lists for steps:

1. Write your note in plain markdown
2. Open it in this reader
3. Read something that finally looks the way you wanted

Bulleted lists for everything else:

- Headings flow into a navigable table of contents
- Tables, quotes, and code all get their own considered treatment
- Diagrams render inline, no screenshots required

And task lists, for the things still in motion:

- [x] Build a beautiful markdown reader
- [x] Make it feel like a designed website
- [ ] Update every note to be worth reading

## Code, set with care

Inline snippets like `npm run build` sit naturally in a sentence. Full blocks get a soft card, a copy button on hover, and warm, muted syntax colors that match the page instead of fighting it.

```python
def render(note: str) -> str:
    """Turn a plain note into a page worth reading."""
    return beautify(parse(note))

print(render("hello, world"))
```

```javascript
const greet = (name) => `Welcome, ${name}.`;
console.log(greet("reader"));
```

## Tables that aren't an eyesore

| Element     | Treatment                          | Feeling          |
| ----------- | ---------------------------------- | ---------------- |
| Headlines   | Fraunces, large, optically sized   | Editorial        |
| Body text   | Newsreader serif, roomy spacing    | Calm, readable   |
| Accents     | Warm terracotta, used sparingly    | Considered       |
| Motion      | Gentle reveal on scroll            | Alive, not busy  |

## Diagrams, rendered inline

Fenced `mermaid` blocks become real diagrams:

```mermaid
flowchart LR
    A[Write .md] --> B(MD Reader)
    B --> C{Looks like}
    C --> D[A designed page]
    C --> E[Not raw markdown]
```

## A note on quotes

> The details are not the details. They make the design.

Blockquotes are set in italic serif at a larger size, so a good line gets the room it deserves.

---

That's the whole repertoire — headings, lists, tables, code, quotes, diagrams, and the small touches in between. Write your notes normally, and they'll arrive looking like this.
