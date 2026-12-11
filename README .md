# Recipe Finder

A simple Recipe Finder website built with plain HTML, CSS and JavaScript. No frameworks, no backend, no APIs. I built it to learn how the three work together.

## Features

- Home section with a title and short introduction
- Search recipes by name
- Filter by Breakfast, Lunch, Dinner and Snacks
- Recipe cards in a responsive grid
- Click a card to see ingredients and preparation steps
- Mark and unmark favourite recipes, and view them with the Favourites button

## Technologies

- **HTML** for the page structure
- **CSS** for colors, Flexbox, Grid, hover effects and responsive design
- **JavaScript (vanilla)** for search, filtering, details and favourites

## Project structure

```
recipe-finder/
├── index.html   # page structure
├── style.css    # styling and layout
├── script.js    # recipes data and all the logic
└── README.md
```

## How to run

1. Download or clone this project.
2. Open the `recipe-finder` folder.
3. Double-click `index.html`. It opens in your browser.

## Notes

- Favourites are stored in memory, so they reset when the page is refreshed.
- Food pictures are emojis. To use real photos, add an `image` link to a recipe in `script.js` and show it with an `<img>` tag in `createCard()`.

## Author

Archana — [GitHub](https://github.com/Archanakaliappan)
