# BMI Calculator with Routing in Node.js

## 1. Student Information

- **Name:** Assylzhan Kishibayeva
- **Group:** SE-2512

## 2. Project Description

The BMI Calculator is a web application developed using Node.js and Express.js. Its main purpose is to calculate a user's Body Mass Index (BMI) based on their weight and height.

The application accepts user input through an HTML form, processes the information on the server, calculates BMI, and displays the result with the corresponding weight category.

## 3. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web framework used to create the server and handle HTTP requests.
- **HTML** – Used to create the user interface and input form.
- **CSS** – Used to style the application and make it responsive.
- **npm** – Used to initialize the project and install dependencies.

## 4. Implementation Steps

### Step 1. Project Initialization and Installing Express.js

A new Node.js project was created using the following command:

```bash
npm init -y
```

This command generated the `package.json` file, which contains project information and dependencies.
Express.js was installed using:

```bash
npm install express
```

Express.js was used to create the web server and manage application routes.

### Step 2. Creating the Project Structure

The following files were created:

- `server.js` – Contains server configuration, routing, validation, and BMI calculation logic.
- `index.html` – Contains the HTML form for entering weight and height.
- `style.css` – Contains styling for the calculator and result page.
- `package.json` – Contains project information and dependencies.
- `package-lock.json` – Stores the exact dependency versions.

**Screenshot:**

<img width="298" height="246" alt="Screenshot 2026-12-13 at 19 56 18" src="https://github.com/user-attachments/assets/c66a92f1-a646-4f2e-8632-340d3fa76f82" />

### Step 3. Configuring the Express Server

The Express application was configured to listen on port 3000.

The following middleware was added:

```javascript
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
```

The first middleware allows the server to access data submitted through HTML forms using `req.body`.

The second middleware serves static files such as CSS.

### Step 4. Creating the HTML Form and Implementing BMI Calculation and Validation

An HTML form was created to collect two values from the user (weight in kilograms, height in meters)
The form uses the POST method to send the submitted information to the `/calculate-bmi` endpoint. HTML attributes such as `required`, `min`, and `step` help validate user input.

The POST `/calculate-bmi` route receives the submitted weight and height.The server checks that both values are present, finite numbers, and greater than zero. BMI is calculated using the following formula:

**BMI = Weight (kg) / Height² (m)**

The application determines the BMI category:

| BMI Range | Category |
|---|---|
| BMI < 18.5 | Underweight |
| 18.5 ≤ BMI < 25 | Normal weight |
| 25 ≤ BMI < 30 | Overweight |
| BMI ≥ 30 | Obese |

The calculated BMI is displayed with two decimal places.

### Step 5. Designing the User Interface

CSS was added to improve the appearance of the application.

The design includes:
- A purple gradient background.
- A white card with rounded corners.
- Styled input fields and buttons.
- Color-coded BMI categories.
- Responsive layout for smaller screens.
  
Different colors are used to distinguish BMI categories:
- Blue – Underweight.
- Green – Normal weight.
- Yellow – Overweight.
- Red – Obese.

### Step 6. Running and Testing the Application

The application was tested using different weight and height values to check the BMI calculation and category selection.

**Main Calculator Page:**

<img width="901" height="604" alt="Screenshot 2026-12-13 at 19 38 29" src="https://github.com/user-attachments/assets/c843b5d0-e9b0-49ee-875e-bd4c8b2d6f9c" />

**BMI Result: Normal**

<img width="1004" height="604" alt="Screenshot 2026-12-13 at 19 32 11" src="https://github.com/user-attachments/assets/aadb2831-b590-4bcb-b7b8-77275083204b" />

**Other BMI Categories:**

<img width="901" height="604" alt="Screenshot 2026-12-13 at 19 37 45" src="https://github.com/user-attachments/assets/92f08aa3-59bf-4aac-8f72-05c074dc94a9" />

<img width="901" height="604" alt="Screenshot 2026-12-13 at 19 38 34" src="https://github.com/user-attachments/assets/1d9cd6f0-b46c-4a87-96ed-42752c2a0d81" />

<img width="901" height="604" alt="Screenshot 2026-12-13 at 19 38 48" src="https://github.com/user-attachments/assets/a5536dc7-4964-4a0d-8900-99a085c68199" />

## Project Structure

```text
bmi-calculator/
│
├── node_modules/
├── server.js
├── index.html
├── style.css
├── package.json
├── package-lock.json
└── README.md
```

## Final Reflection

During this assignment, I learned how to create a basic web server using Node.js and Express.js.
I gained practical experience with HTTP GET and POST requests, middleware, form data processing, server-side validation, and routing. I also learned how to connect HTML and CSS with a backend application and display dynamically generated results.
Overall, this assignment helped me understand the fundamentals of server-side programming and how frontend and backend components work together in a web application.
