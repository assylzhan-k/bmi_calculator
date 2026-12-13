const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
// get
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
// post
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    if (req.body.weight === '' || req.body.height === '' ||
        !Number.isFinite(weight) || !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {
        return res.status(400).send('Please enter valid positive numbers.');
    }
    const bmi = weight / (height * height);
    let category;
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }
    let categoryClass;

if (category === 'Underweight') {
    categoryClass = 'underweight';
} else if (category === 'Normal weight') {
    categoryClass = 'normal';
} else if (category === 'Overweight') {
    categoryClass = 'overweight';
} else {
    categoryClass = 'obese';
}
res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <link rel="stylesheet" href="http://localhost:3000/style.css">
    </head>
    <body>
        <div class="container result-card">
            <h1>Your BMI Result</h1>

            <div class="bmi-value ${categoryClass}">
                ${bmi.toFixed(2)}
            </div>

            <h2 class="${categoryClass}">
                ${category}
            </h2>

            <p>Your Body Mass Index calculation is complete!</p>

            <a href="/" class="back-button">Calculate again</a>
        </div>
    </body>
    </html>
`);
});
// start
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
