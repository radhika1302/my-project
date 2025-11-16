# BhashaAlign

BhashaAlign is a powerful and intuitive web application designed for aligning text segments from two different languages. It helps users to compare and find corresponding sentences or phrases, making it an invaluable tool for translators, linguists, and language learners.

## How It Works

BhashaAlign leverages a sophisticated machine learning model to calculate the semantic similarity between text segments. Here's a high-level overview of the process:

1.  **Text Input:** The user provides two blocks of text in different languages.
2.  **Sentence Segmentation:** Each block of text is split into individual sentences.
3.  **Feature Extraction:** A pre-trained sentence transformer model is used to generate a numerical representation (embedding) of each sentence.
4.  **Similarity Calculation:** The cosine similarity between the embeddings of the sentences from the two languages is calculated. This gives a score indicating how similar in meaning the two sentences are.
5.  **Alignment:** The sentences are then aligned based on their similarity scores, with the most similar sentences being paired together.

## Getting Started

To run BhashaAlign on your local machine, follow these steps:

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.x or later recommended)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/bhasha-align.git
    cd bhasha-align
    ```

2.  **Install the dependencies:**

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the application on `http://localhost:9003`. You can open this URL in your browser to see the application in action.

## Project Structure

Here's an overview of the key files and directories in the project:

-   **`/src/app`**: Contains the main application code, including the page layouts and routes.
    -   `page.tsx`: The main page of the application.
    -   `layout.tsx`: The root layout of the application.
-   **`/src/components`**: Contains the reusable React components used throughout the application.
-   **`/src/lib`**: Contains the core logic of the application, including:
    -   `actions.ts`: Handles the server-side actions, such as the text alignment process.
    -   `text-similarity.ts`: Contains the logic for calculating the text similarity.
-   **`/public`**: Contains the static assets, such as images and fonts.

## Deployment

This application is ready to be deployed to any hosting provider that supports Next.js, such as Vercel or Netlify. For more information, see the [Next.js deployment documentation](https://nextjs.org/docs/deployment).
