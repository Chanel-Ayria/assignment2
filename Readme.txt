
Add GitHub URL link
https://chanel-ayria.github.io/assignment2/

Website Structure 
The website is organised into separate HTML pages so each page has its own purpose. 
The home page is named index.html and introduces the Ivanhoe Restaurant Discovery Platform. 
The restaurants.html page shows the six restaurants with their details, images, prices and deposit amounts. 
The recommend.html page lets users choose their dining preferences and get a restaurant recommendation. 
The register.html page has the user registration form,
and the reservation.html page has the booking form. 
The CSS file is stored in the css folder and controls the design of all pages. 
The JavaScript file is stored in the js folder and controls the form validation, recommendation logic, deposit updates and payment field behaviour. 
All website images are stored in the images folder.


Explanation of JavaScript validation logic. 
The JavaScript file is used to check the forms and control some interactive parts of the website.
On the recommendation page, the code gets the user’s dietary preference, budget range and dining purpose. 
It then uses simple rule based if statements to choose a suitable restaurant and shows the result on the page. 
The selected restaurant can then be passed to the reservation page, where it is automatically selected in the restaurant dropdown.
For the registration form, the code checks that all required details have been completed and follow the correct format.
This includes the username, email address, phone number, password, confirm password, gender, dietary preferences and country or region. 
If something is wrong, the website shows an alert message and stops the form from submitting until the problem is fixed. 
For the reservation form, the code checks that the customer details, restaurant choice, date, time, number of people and billing email are filled in correctly. 
It also checks that the date and time are not in the past, the number of people is more than zero, and the correct payment details are entered. 
The code also updates the deposit amount when a restaurant is selected and shows the correct payment section depending on whether the user chooses voucher or online payment. 
The reservation form uses the POST method and sends the form data to the required Mercury server address, which is http://mercury.swin.edu.au/it000000/cos10005/regtest.php.


Any known issues or limitations 
One limitation of this project is that I do not have much previous coding experience, so building the website was challenging for me. 
I used the lecture notes, workshop exercises and class examples to guide the HTML, CSS and JavaScript structure. 
I also used ChatGPT as a support tool to help me understand the code, fix issues and explain the logic in simpler language. 
I tried to keep the code based on the methods covered in class, especially for form validation and JavaScript events. 
Even though the website is working, some parts were difficult for me to fully understand at first, 
especially the JavaScript logic for validation, recommendation rules and passing the restaurant selection to the reservation page. 
I have spent time testing the website and learning how each section works so I can explain it more clearly.


Restaurant URL for referencing, Restaurants logos where taken from thier webpages. 
https://www.thailantern.com.au/
https://www.barrdwinebar.com.au/
https://cafesaffron.com.au/about/
https://www.damarose.com.au/
https://www.joia.com.au/
https://www.issho.com.au/
