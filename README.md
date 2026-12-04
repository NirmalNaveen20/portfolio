# Nirmal Chandrasiri | Engineering Portfolio

My work focuses on keeping SaaS platforms reliable in production. This portfolio brings together my experience in cloud operations and site reliability engineering, projects in infrastructure monitoring, and writing about automation and AI in day to day operations.

[Visit the portfolio](https://www.nirmalchandrasiri.com) · [Experience](https://www.nirmalchandrasiri.com/work) · [Projects](https://www.nirmalchandrasiri.com/projects) · [Engineering blog](https://www.nirmalchandrasiri.com/blog)

## Inside the portfolio

The homepage introduces my background, the services I offer, my credentials, and the tools I use. An expandable career timeline describes my responsibilities in each role.

The project archive goes deeper into specific engineering problems, including monitoring a Kubernetes deployment and integrating Nutanix with SNMP. The blog covers topics such as Kubernetes deployment strategies, monitoring background jobs, reducing alert noise, and using AI to draft incident reports.

## How the site is built

| Technology | Role in the portfolio |
| --- | --- |
| Next.js 15 and React 19 | The App Router connects the homepage with the work, project, and blog archives. React components power the career timeline, theme switch, and contact form. |
| TypeScript and JavaScript | TypeScript handles routes and article metadata. The homepage pairs JSX components with profile and career data kept separately from the layout. |
| MDX | Engineering articles live alongside the code. Next.js generates article paths from the posts, and the article template builds a table of contents from their headings. |
| remark-gfm and rehype-highlight | Articles support GitHub-style Markdown tables and syntax-highlighted code examples. |
| Tailwind CSS 4 and custom CSS | Shared theme colors and responsive styles carry the slate and blue palette across the navigation, service cards, and article pages. |
| Web3Forms and hCaptcha | The contact form collects project enquiries and verifies submissions before sending them. |

The transparent Folded N ties the header to the browser favicon. Light and dark themes carry through the site, and the animated divider beneath the hero becomes static when a visitor prefers reduced motion. Each blog post has its own canonical URL, social preview metadata, and structured article data. The site also publishes a [sitemap](https://www.nirmalchandrasiri.com/sitemap.xml).

## Where the content lives

| To update | Start here |
| --- | --- |
| Biography and career timeline | [Profile data](src/components/portfolio/content/portfolio.js) |
| Credentials and social links | [Additional portfolio content](src/components/portfolio/content/extras.json) |
| Homepage layout and services | [Portfolio](src/components/portfolio/Portfolio.jsx) and [Services](src/components/portfolio/Services.jsx) |
| Articles and case studies | [Blog posts](src/data/blog/), [projects](src/data/projects/), and [work experience](src/data/work/) |
| Colors, typography, and responsive layout | [Portfolio theme](src/app/portfolio-theme.css) and [component styles](src/components/portfolio/portfolio.css) |
