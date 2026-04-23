# GitHub Markdown Editor <img src="https://github-markdown.vercel.app/app-logo.svg" width=40  valign="middle" />

Developer-focused Markdown editor for real-time preview using the GitHub Markdown API. It delivers authentic GitHub Flavored Markdown rendering with a side-by-side editor and responsive layout for seamless writing.

<p>

<img  src="https://img.shields.io/github/v/release/aungchanpyae33/github-markdown?cache=0">

<img  src="https://img.shields.io/badge/license-MIT-green">

</p>

## Live Demo

[https://github-markdown.vercel.app](https://github-markdown.vercel.app)

<img width="1200" height="630" alt="project-4" src="https://github.com/user-attachments/assets/03e1c6f8-1a2d-49ed-9b01-7acec412d8db" />


## Features

- **Official GitHub Rendering**: Uses the GitHub API (`/markdown`) for authentic GitHub Flavored Markdown (GFM) rendering.

- **Side-by-Side Editor**: Real-time preview with a 700ms debounce to save on API requests.

- **GitHub Dark Mode Styling**: Implements `github-markdown-css` to match the exact look and feel of GitHub's documentation.

- **Rate Limit Bypass**: Custom field to add your GitHub Personal Access Token (PAT), bumping your limit from 60 to 5,000 requests per hour.

- **Fully Responsive**: Mobile-friendly layout that stacks correctly on small screens.

## Tech stack used in Github Markdown

![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![GitHub Markdown CSS](https://img.shields.io/badge/GitHub_Markdown_CSS-181717?style=for-the-badge&logo=github&logoColor=white)

## Run Locally

Follow these steps to run the project locally on your machine.

### Prerequisites

- **Node.js**: version `>20+`

- **Package Manager**: `pnpm`(recommended)

---

### 1. Clone the Project

Bash

```

git clone https://github.com/aungchanpyae33/github-markdown.git

```

```

cd github-markdown

```

```

pnpm install

```

```

pnpm run dev

```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Support

If you find this project useful, please give it a ⭐!

[![GitHub stars](https://img.shields.io/github/stars/aungchanpyae33/github-markdown?style=social)](https://github.com/aungchanpyae33/github-markdown)

## Contribution

Contributions are welcome!

Please read the [contribution guide](CONTRIBUTING.md) before submitting a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
