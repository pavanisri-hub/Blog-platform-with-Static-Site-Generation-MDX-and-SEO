const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'posts');

if (!fs.existsSync(postsDir)) {
    fs.mkdirSync(postsDir);
}

for (let i = 1; i <= 12; i++) {
    const content = `---
title: "Mock Post ${i}"
date: "2024-01-${String(i).padStart(2, '0')}"
author: "Author ${i}"
tags: ["nextjs", "react", "mock"]
excerpt: "This is the excerpt for mock post number ${i}. It is used to test the pagination feature."
---

# Welcome to Mock Post ${i}

This is the content of **mock post ${i}**. We are using this to test MDX rendering, pagination, and styling.

Here is some code:

\`\`\`javascript
function helloWorld() {
  console.log("Hello from post ${i}!");
}
\`\`\`

## Lists

- Item 1
- Item 2
- Item 3
`;

    fs.writeFileSync(path.join(postsDir, `post-${i}.mdx`), content);
}

console.log("Successfully generated 12 mock posts.");
