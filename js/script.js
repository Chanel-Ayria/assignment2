/*
	Assignment 2 JavaScript file
	This file controls three main parts of the website:
	1. Restaurant Recommendation logic
	2. Registration form validation
	3. Reservation form behaviour and validation

	The code uses simple JavaScript methods from class, such as:
	getElementById, value, checked, onclick, onsubmit, if statements and alert messages.
*/

function showRecommendation() {
	var dietaryPreference = document.getElementById("dietaryPreference").value;
	var budgetRange = document.getElementById("budgetRange").value;
	var diningPurpose = document.getElementById("diningPurpose").value;

	var recommendationMessage = document.getElementById("recommendationMessage");
	var recommendedRestaurant = document.getElementById("recommendedRestaurant");

	var errMsg = "";
	var restaurant = "";

	if (dietaryPreference == "") {
		errMsg += "Dietary preference must be selected.\n";
	}

	if (budgetRange == "") {
		errMsg += "Budget range must be selected.\n";
	}

	if (diningPurpose == "") {
		errMsg += "Dining purpose must be selected.\n";
	}

	if (errMsg != "") {
		alert(errMsg);
		return false;
	}

	/* Rule based recommendation logic */
	if (dietaryPreference == "vegan") {
		if (diningPurpose == "date") {
			restaurant = "Joia Cucina";
		} else {
			restaurant = "Dama Rose";
		}
	} else if (dietaryPreference == "glutenFree") {
		if (diningPurpose == "date") {
			restaurant = "Barr'd";
		} else {
			restaurant = "Dama Rose";
		}
	} else if (dietaryPreference == "vegetarian") {
		if (budgetRange == "low") {
			restaurant = "Cafe Saffron";
		} else if (diningPurpose == "date") {
			restaurant = "Joia Cucina";
		} else {
			restaurant = "Cafe Saffron";
		}
	} else if (dietaryPreference == "halal") {
		restaurant = "Dama Rose";
	} else {
		if (budgetRange == "low" && diningPurpose == "family") {
			restaurant = "Thai Lantern";
		} else if (budgetRange == "low") {
			restaurant = "Cafe Saffron";
		} else if (budgetRange == "medium" && diningPurpose == "date") {
			restaurant = "Barr'd";
		} else if (budgetRange == "medium" && diningPurpose == "business") {
			restaurant = "ISSHO Japanese";
		} else if (budgetRange == "high" && diningPurpose == "date") {
			restaurant = "Joia Cucina";
		} else if (budgetRange == "high") {
			restaurant = "Dama Rose";
		} else {
			restaurant = "Thai Lantern";
		}
	}

	recommendedRestaurant.value = restaurant;

	recommendationMessage.innerHTML = "Recommended restaurant: " + restaurant + ". You can now continue to the reservation page.";

	return true;
}

function continueToReservation() {
	var recommendedRestaurant = document.getElementById("recommendedRestaurant").value;

	if (recommendedRestaurant == "") {
		alert("Please select a recommended restaurant before continuing.\n");
		return false;
	}

	if (recommendedRestaurant == "Thai Lantern") {
		location.href = "reservation.html#thaiLantern";
	} else if (recommendedRestaurant == "Barr'd") {
		location.href = "reservation.html#barrd";
	} else if (recommendedRestaurant == "Cafe Saffron") {
		location.href = "reservation.html#cafeSaffron";
	} else if (recommendedRestaurant == "Dama Rose") {
		location.href = "reservation.html#damaRose";
	} else if (recommendedRestaurant == "Joia Cucina") {
		location.href = "reservation.html#joiaCucina";
	} else if (recommendedRestaurant == "ISSHO Japanese") {
		location.href = "reservation.html#isshoJapanese";
	}

	return true;
}

function loadRecommendedRestaurant() {
	var pageLocation = location.href;
	var restaurantSelection = document.getElementById("restaurantSelection");

	if (pageLocation.indexOf("#thaiLantern") >= 0) {
		restaurantSelection.value = "Thai Lantern";
	} else if (pageLocation.indexOf("#barrd") >= 0) {
		restaurantSelection.value = "Barr'd";
	} else if (pageLocation.indexOf("#cafeSaffron") >= 0) {
		restaurantSelection.value = "Cafe Saffron";
	} else if (pageLocation.indexOf("#damaRose") >= 0) {
		restaurantSelection.value = "Dama Rose";
	} else if (pageLocation.indexOf("#joiaCucina") >= 0) {
		restaurantSelection.value = "Joia Cucina";
	} else if (pageLocation.indexOf("#isshoJapanese") >= 0) {
		restaurantSelection.value = "ISSHO Japanese";
	}
}








/* Registration form validation */

function validateRegister() {
	var username = document.getElementById("username").value;
	var email = document.getElementById("email").value;
	var phone = document.getElementById("phone").value;
	var password = document.getElementById("password").value;
	var confirmPassword = document.getElementById("confirmPassword").value;
	var country = document.getElementById("country").value;

	var male = document.getElementById("male").checked;
	var female = document.getElementById("female").checked;
	var other = document.getElementById("other").checked;

	var vegetarian = document.getElementById("vegetarian").checked;
	var vegan = document.getElementById("vegan").checked;
	var glutenFree = document.getElementById("glutenFree").checked;
	var halal = document.getElementById("halal").checked;
	var noPreference = document.getElementById("noPreference").checked;

	var errMsg = "";
	var result = true;

	var usernamePattern = /^[a-zA-Z0-9_]+$/;
	var phonePattern = /^[0-9]+$/;

	/* Check empty fields */
	if (username == "") {
		errMsg += "Username cannot be empty.\n";
	}

	if (email == "") {
		errMsg += "Email address cannot be empty.\n";
	}

	if (phone == "") {
		errMsg += "Phone number cannot be empty.\n";
	}

	if (password == "") {
		errMsg += "Password cannot be empty.\n";
	}

	if (confirmPassword == "") {
		errMsg += "Confirm password cannot be empty.\n";
	}

	if (country == "") {
		errMsg += "Country or region must be selected.\n";
	}

	/* Username validation */
	if (username != "" && username.length < 5) {
		errMsg += "Username must be at least 5 characters.\n";
	}

	if (username != "" && !username.match(usernamePattern)) {
		errMsg += "Username can only contain letters, numbers and underscores.\n";
	}

	/* Email validation */
	if (email != "" && email.indexOf("@") == 0) {
		errMsg += "Email address cannot start with an @ symbol.\n";
	}

	if (email != "" && email.indexOf("@") < 0) {
		errMsg += "Email address must contain an @ symbol.\n";
	}

	/* Phone validation */
	if (phone != "" && !phone.match(phonePattern)) {
		errMsg += "Phone number must contain digits only.\n";
	}

	if (phone != "" && (phone.length < 8 || phone.length > 15)) {
		errMsg += "Phone number must be 8 to 15 digits.\n";
	}

	/* Password validation */
	if (password != "" && password.length < 10) {
		errMsg += "Password must be at least 10 characters.\n";
	}

	if (password != "" && !password.match(/[A-Z]/)) {
		errMsg += "Password must contain at least one uppercase letter.\n";
	}

	if (password != "" && !password.match(/[a-z]/)) {
		errMsg += "Password must contain at least one lowercase letter.\n";
	}

	if (password != "" && !password.match(/[0-9]/)) {
		errMsg += "Password must contain at least one number.\n";
	}

	if (password != "" && !password.match(/[^a-zA-Z0-9]/)) {
		errMsg += "Password must contain at least one special character.\n";
	}

	/* Confirm password validation */
	if (password != confirmPassword) {
		errMsg += "Confirm password must match password.\n";
	}

	/* Gender validation */
	if (!male && !female && !other) {
		errMsg += "Gender must be selected.\n";
	}

	/* Dietary preference validation */
	if (!vegetarian && !vegan && !glutenFree && !halal && !noPreference) {
		errMsg += "At least one dietary preference must be selected.\n";
	}

	/* Display errors */
	if (errMsg != "") {
		alert(errMsg);
		result = false;
	}

	return result;
}






/* Reservation form validation */

function updateDepositAmount() {
	var restaurantSelection = document.getElementById("restaurantSelection").value;
	var depositAmount = document.getElementById("depositAmount");

	if (restaurantSelection == "Thai Lantern" || restaurantSelection == "Cafe Saffron") {
		depositAmount.value = "$10 per person";
	} else if (restaurantSelection == "Barr'd" || restaurantSelection == "Dama Rose" || restaurantSelection == "Joia Cucina" || restaurantSelection == "ISSHO Japanese") {
		depositAmount.value = "$15 per person";
	} else {
		depositAmount.value = "";
	}
}

function updatePaymentSections() {
	var voucherMethod = document.getElementById("voucherMethod").checked;
	var onlineMethod = document.getElementById("onlineMethod").checked;

	var voucherSection = document.getElementById("voucherSection");
	var onlinePaymentSection = document.getElementById("onlinePaymentSection");

	if (voucherMethod) {
		voucherSection.style.display = "block";
		onlinePaymentSection.style.display = "none";
	}

	if (onlineMethod) {
		voucherSection.style.display = "none";
		onlinePaymentSection.style.display = "block";
	}
}

function copyBillingEmail() {
	var sameAsEmail = document.getElementById("sameAsEmail").checked;
	var reservationEmail = document.getElementById("reservationEmail").value;
	var billingEmail = document.getElementById("billingEmail");

	if (sameAsEmail) {
		billingEmail.value = reservationEmail;
	} else {
		billingEmail.value = "";
	}
}

function getTodayDate() {
	var today = new Date();

	var year = today.getFullYear();
	var month = today.getMonth() + 1;
	var day = today.getDate();

	if (month < 10) {
		month = "0" + month;
	}

	if (day < 10) {
		day = "0" + day;
	}

	return year + "-" + month + "-" + day;
}

function getCurrentTime() {
	var today = new Date();

	var hour = today.getHours();
	var minute = today.getMinutes();

	if (hour < 10) {
		hour = "0" + hour;
	}

	if (minute < 10) {
		minute = "0" + minute;
	}

	return hour + ":" + minute;
}

function validateReservation() {
	var fullName = document.getElementById("fullName").value;
	var reservationEmail = document.getElementById("reservationEmail").value;
	var reservationPhone = document.getElementById("reservationPhone").value;
	var restaurantSelection = document.getElementById("restaurantSelection").value;
	var reservationDate = document.getElementById("reservationDate").value;
	var reservationTime = document.getElementById("reservationTime").value;
	var numberOfPeople = document.getElementById("numberOfPeople").value;
	var billingEmail = document.getElementById("billingEmail").value;

	var voucherMethod = document.getElementById("voucherMethod").checked;
	var onlineMethod = document.getElementById("onlineMethod").checked;
	var creditCardNumber = document.getElementById("creditCardNumber").value;

	var errMsg = "";
	var result = true;

	var phonePattern = /^[0-9]+$/;
	var cardPattern = /^[0-9]+$/;

	var todayDate = getTodayDate();
	var currentTime = getCurrentTime();

	/* Check required fields */
	if (fullName == "") {
		errMsg += "Full name cannot be empty.\n";
	}

	if (reservationEmail == "") {
		errMsg += "Email address cannot be empty.\n";
	}

	if (reservationPhone == "") {
		errMsg += "Phone number cannot be empty.\n";
	}

	if (restaurantSelection == "") {
		errMsg += "Restaurant must be selected.\n";
	}

	if (reservationDate == "") {
		errMsg += "Reservation date cannot be empty.\n";
	}

	if (reservationTime == "") {
		errMsg += "Reservation time cannot be empty.\n";
	}

	if (numberOfPeople == "") {
		errMsg += "Number of people cannot be empty.\n";
	}

	if (billingEmail == "") {
		errMsg += "Billing email address cannot be empty.\n";
	}

	/* Email validation using the simple workshop style */
	if (reservationEmail != "" && reservationEmail.indexOf("@") == 0) {
		errMsg += "Email address cannot start with an @ symbol.\n";
	}

	if (reservationEmail != "" && reservationEmail.indexOf("@") < 0) {
		errMsg += "Email address must contain an @ symbol.\n";
	}

	if (billingEmail != "" && billingEmail.indexOf("@") == 0) {
		errMsg += "Billing email address cannot start with an @ symbol.\n";
	}

	if (billingEmail != "" && billingEmail.indexOf("@") < 0) {
		errMsg += "Billing email address must contain an @ symbol.\n";
	}

	/* Phone validation */
	if (reservationPhone != "" && !reservationPhone.match(phonePattern)) {
		errMsg += "Phone number must contain digits only.\n";
	}

	if (reservationPhone != "" && reservationPhone.length < 10) {
		errMsg += "Phone number must contain at least 10 digits.\n";
	}

	/* Date and time validation */
	if (reservationDate != "" && reservationDate < todayDate) {
		errMsg += "Reservation date must not be in the past.\n";
	}

	if (reservationDate == todayDate && reservationTime != "" && reservationTime < currentTime) {
		errMsg += "Reservation time must not be in the past.\n";
	}

	/* Number of people validation */
	if (numberOfPeople != "" && numberOfPeople <= 0) {
		errMsg += "Number of people must be greater than 0.\n";
	}

	/* Payment method validation */
	if (!voucherMethod && !onlineMethod) {
		errMsg += "Deposit method must be selected.\n";
	}

	if (onlineMethod) {
		if (creditCardNumber == "") {
			errMsg += "Credit card number cannot be empty for online payment.\n";
		}

		if (creditCardNumber != "" && !creditCardNumber.match(cardPattern)) {
			errMsg += "Credit card number must contain digits only.\n";
		}

		if (creditCardNumber != "" && creditCardNumber.length != 15 && creditCardNumber.length != 16) {
			errMsg += "Credit card number must be 15 digits for Amex or 16 digits for Visa or Mastercard.\n";
		}
	}

	/* Display errors */
	if (errMsg != "") {
		alert(errMsg);
		result = false;
	}

	return result;
}



/* Link forms to JavaScript */

/* Link HTML elements to JavaScript */

function init() {
	var registerForm = document.getElementById("registerForm");

	if (registerForm != null) {
		registerForm.onsubmit = validateRegister;
	}

	var reservationForm = document.getElementById("reservationForm");

	if (reservationForm != null) {
		reservationForm.onsubmit = validateReservation;

		var reservationDate = document.getElementById("reservationDate");

	if (reservationDate != null) {
		reservationDate.min = getTodayDate();
	}
	
		var restaurantSelection = document.getElementById("restaurantSelection");
		var voucherMethod = document.getElementById("voucherMethod");
		var onlineMethod = document.getElementById("onlineMethod");
		var sameAsEmail = document.getElementById("sameAsEmail");

		restaurantSelection.onchange = updateDepositAmount;
		voucherMethod.onclick = updatePaymentSections;
		onlineMethod.onclick = updatePaymentSections;
		sameAsEmail.onclick = copyBillingEmail;

		loadRecommendedRestaurant();
		updateDepositAmount();
		updatePaymentSections();
	}

	var recommendButton = document.getElementById("recommendButton");

	if (recommendButton != null) {
		recommendButton.onclick = showRecommendation;
	}

	var reservationButton = document.getElementById("reservationButton");

	if (reservationButton != null) {
		reservationButton.onclick = continueToReservation;
	}
}

window.onload = init;