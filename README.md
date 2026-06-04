# Contentful React App

## Overview
This project is a modern React application that utilizes Contentful as a headless CMS, enabling dynamic content management and seamless integration with various front-end frameworks.

## Tech Stack
- **React**: A JavaScript library for building user interfaces.
- **Contentful**: A headless CMS for managing and delivering content.
- **Vite**: A fast build tool for modern web applications.

## Installation Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/galilio2023/temp-contentful-app.git
   cd temp-contentful-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Components
- **Hero**: A component to showcase the main features of your application.
- **Projects**: A component to display various projects managed through Contentful.

## Additional Resources
- [Figma Design](https://www.figma.com/file/XtVr3JRCGWyZESYxd9EhZK/Contentful?node-id=0%3A1&t=SNnU6FgNUQXktIFb-1)
- [Undraw Images](https://undraw.co/)
- [Contentful Documentation](https://www.contentful.com/docs/)

## API Integration
To fetch entries from Contentful, use the following code snippet:
```javascript
import { createClient } from "contentful";

const client = createClient({
  space: "your_space_id",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

client
  .getEntries({ content_type: "projects" })
  .then((response) => console.log(response.items));
```

## License
This project is licensed under the MIT License.