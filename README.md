# Conceptalize

Conceptalize: Understanding the understanding.

Conceptalize sees any input as a request with instructions for a task to be accomplished. 

It interactively analyzes the known and unknown topics and concepts needed for "understanding" the request and for resolving it.

A control strip at the top allows the user to toggle between views. 

In this header area there is also a summary of the overall state of understanding of the request and the response.

The bottom strip is a status strip that shows the status of the analysis.

The main screen is of three columns: 

**Discussion column:** The column on the left is the discussion column, where the user interacts with the program in a chat like interface. 

**Analysis column:** The column in the middle is the analysis column, where the program shows the nodes created in the analysis of the user's request as determined and evolved in the discussion, and the analysis of the program's intended response.

**Concepts column:** The column on the right is the concepts column, where the program shows Lists of concepts grouped into topics and actions, the certainty of their being understood, (starting initially at 0%), and the importance of the concept for resoving the request (-1 avoid, 0 ignore, 1 insignificant, 2 minor, 3 good, 4 important, 5 critical).

The views in the main column can be hidden or shown from the control strip. 


## Project Structure

- `src/` - Source code directory
- `public/` - Static assets
- `docs/` - Documentation

## Development

This project uses GitFlow workflow for version control.

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## License

MIT License
