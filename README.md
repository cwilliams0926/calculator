# calculator
A simple scientific calculator website

# How it's made
**Tech Used**: HTML, CSS, Javascript

The HTML creates a div for the calculator, and buttons for each button on the calculator. In the javascript, functions are created for each operation (+, -, *, and /). An operate function is created that uses a switch statement on each operator and calls the operator functions, then returns a result. Each button is given a variable and click event listeners.

Clicking a number button concatenates that button onto the display string, unless the current string only holds "0", in which case it replaces 0. Clicking an operator button concatenates the operator and spaces to the display string (for example, clicking + will add " + " onto the string). 

The calculator only displays and evaluates statements between two numbers. For example, "8 + 2 / 5" is not allowed in this calculator. To enforce this, clicking an operator when there is already a "complete" statement will first evaluate the current statement, then it will concatenate the operator to the display string. If the display has "8 + 2" in it, and you click the / button, the calculator will evaluate it, update the display with "10" and then add the /, making the display be "10 /". To do this, each operator button's event listener calls a pressEqualsButton() function before concatenating.

The equals button itself has an event listener which calls the pressEqualsButton() function. This function takes the current statement and evaluates it if in valid form (firstNum Operator secondNum). If the form isn't valid it does nothing.

The delete button turns the display string into an array and removes the last element if it's a number. If it's not a number, meaning the last button pressed was an operator, then it removes three elements (removes the " + " part for example).

The decimal button adds a decimal if the current number doesn't include a decimal already. If the decimal button is pressed after an operator, it adds a 0 before it (i.e. "2 + 0.).

Dividing by zero updates the display with "ERROR" and clear or delete must be pressed to move forward.

# Lessons learned
I haven't done a web project in a while so this was a good refresher on CSS and event listeners and stuff. I wouldn't say I learned anything new, but figuring out the logic was challenging and rewarding.