# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
Create an Express.js server that serves separate HTML files (`public/index.html`, `public/about.html`, `public/contact.html`) for `/`, `/about`, and `/contact` using the `fs` module, and returns `404` for unknown routes.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit `http://localhost:3000/`, `http://localhost:3000/about`, `http://localhost:3000/contact`, and `http://localhost:3000/services`.

## Result
The Express server serves the corresponding HTML pages for `/`, `/about`, and `/contact`, and returns `404 Page not found` for unknown routes.
