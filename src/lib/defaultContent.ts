export const defaultMarkdown = `# Welcome to Rmilk Editor

A powerful **Markdown** and **LaTeX** editor with live preview.

---

## Features

- 📝 **Markdown** support with GitHub Flavored Markdown
- 🔢 **LaTeX** math equations (inline and block)
- 📊 **Mermaid** diagrams
- 💻 **Syntax highlighting** for code blocks
- 🔄 **Sync scrolling** between editor and preview

---

## LaTeX Examples

### Inline Math

The quadratic formula: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$

Euler's identity: $e^{i\\pi} + 1 = 0$

### Block Math

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

Matrix:

$$
\\begin{pmatrix}
a & b \\\\
c & d
\\end{pmatrix}
$$

---

## Mermaid Diagrams

### Flowchart

\`\`\`mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Result 1]
    B -->|No| D[Result 2]
    C --> E[End]
    D --> E
\`\`\`

### Sequence Diagram

\`\`\`mermaid
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>Bob: Hello Bob!
    Bob-->>Alice: Hi Alice!
\`\`\`

### Class Diagram

\`\`\`mermaid
classDiagram
    class Animal {
        +name: string
        +eat(): void
        +sleep(): void
    }
    class Dog {
        +bark(): void
    }
    Animal <|-- Dog
\`\`\`

---

## Code Syntax Highlighting

### JavaScript

\`\`\`javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result);
\`\`\`

### Python

\`\`\`python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)
\`\`\`

### TypeScript

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

const createUser = (name: string, email: string): User => ({
  id: Date.now(),
  name,
  email,
});
\`\`\`

---

## Tables

| Feature | Status |
|---------|--------|
| Markdown | ✅ |
| LaTeX | ✅ |
| Mermaid | ✅ |
| Syntax Highlighting | ✅ |

---

## Blockquotes

> "The best way to predict the future is to create it."
> — Peter Drucker

---

## Lists

### Unordered
- Item 1
- Item 2
  - Nested item
  - Another nested
- Item 3

### Ordered
1. First step
2. Second step
3. Third step

---

*Happy writing!* 🚀
`;
