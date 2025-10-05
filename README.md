# Chicks Gold - Challenge 2 - Water Jug Challenge.
## Front-End / Full Stack Software Engineering
Name: Federico Palorma.

### Description:
This is a React proyect built in Vite.

### Installation:

Clone the repository
Install dependecies `npm i`
Run the proyect `npm run dev`
It should be running on http://localhost:5173/

### About the proyect
This program was developed to solve the Water Jug Riddle.
The Water Jug Challenge function takes the capacities of two jugs (for example, 3 and 5) and a target amount of water you want to measure. It then runs a step-by-step algorithm to determine whether it’s possible to reach the target using the two jugs. If a solution exists, it returns each action needed, such as filling, emptying, or pouring one jug into the other, until the target amount is achieved. If it’s not possible, the function clearly explains why the challenge cannot be solved.
The function is based on the **Breadth-First Search (BFS)** algorithm.  
It systematically explores all possible states (combinations of water levels in both jugs) to find the **shortest sequence of steps** that leads to the target amount.
For styles I used Tailwind and Daisy UI components.
Also, I managed my form using react-hook-form.

### Tests

I used vitest to manage my tests.
For running the tests:

    npm run test

### Deploy
This program is also deployed at: https://challenge-2-palorma.netlify.app/

