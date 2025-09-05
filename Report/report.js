$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/BottomPageLinks.feature");
formatter.feature({
  "name": "To verify bottom link functionality on the Inmakes home page",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "To validate the bottom links are present and working on the Inmakes home page",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "to launch the browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "BottomPageLinks.to_launch_the_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of the Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "BottomPageLinks.to_launch_the_url_of_the_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to verify the presence of the bottom links",
  "keyword": "And "
});
formatter.match({
  "location": "BottomPageLinks.to_verify_the_presence_of_the_bottom_links()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to click each link one by one and verify navigation",
  "keyword": "And "
});
formatter.match({
  "location": "BottomPageLinks.to_click_each_link_one_by_one_and_verify_navigation()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To close the entire browser",
  "keyword": "Then "
});
formatter.match({
  "location": "BottomPageLinks.to_close_the_entire_browser()"
});
formatter.result({
  "status": "passed"
});
formatter.uri("file:src/test/resources/SearchAndAddToCart.feature");
formatter.feature({
  "name": "To validate search and add to cart functionality in the LMS application",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "To validate adding \u0027Software Testing Internship\u0027 course to the cart",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "the user is on the homepage",
  "keyword": "Given "
});
formatter.match({
  "location": "SearchAndAddToCart.the_user_is_on_the_homepage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the user clicks the search box",
  "keyword": "When "
});
formatter.match({
  "location": "SearchAndAddToCart.the_user_clicks_the_search_box()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "searches for \"Software Testing\"",
  "keyword": "And "
});
formatter.match({
  "location": "SearchAndAddToCart.searches_for(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "clicks on \"Add to cart\" for the Software Testing Internship course",
  "keyword": "And "
});
formatter.match({
  "location": "SearchAndAddToCart.clicks_on_for_the_Software_Testing_Internship_course(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the button should change to \"Remove from cart\"",
  "keyword": "Then "
});
formatter.match({
  "location": "SearchAndAddToCart.the_button_should_change_to(String)"
});
formatter.result({
  "status": "passed"
});
formatter.uri("file:src/test/resources/UserLogin.feature");
formatter.feature({
  "name": "To validate the Login functionality of Inmkaes home page",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "To verify the login page title of Inmakes home page",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "user launches the login page",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.user_launches_the_login_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "the page title should be \"Home | INMAKES LEARNING HUB\"",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.the_page_title_should_be(String)"
});
formatter.result({
  "status": "passed"
});
formatter.scenarioOutline({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.step({
  "name": "user has to pass the data \"\u003cemaildatas\u003e\" in email field",
  "keyword": "And "
});
formatter.step({
  "name": "user has to pass the data \"\u003cpassworddatas\u003e\"in password field",
  "keyword": "And "
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "emaildatas",
        "passworddatas"
      ]
    },
    {
      "cells": [
        "inmakes@gmail.com",
        "password"
      ]
    },
    {
      "cells": [
        "ram@gmail.com",
        "123"
      ]
    },
    {
      "cells": [
        "brother@gmail.com",
        "456"
      ]
    },
    {
      "cells": [
        "testing@gmail.com",
        "2525"
      ]
    },
    {
      "cells": [
        "devil@gmail.com",
        "93546"
      ]
    }
  ]
});
formatter.scenario({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.to_launch_the_chrome_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "UserLogin.to_launch_the_url_of_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"inmakes@gmail.com\" in email field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_email_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"password\"in password field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_password_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.user_has_to_close_the_browser()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.to_launch_the_chrome_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "UserLogin.to_launch_the_url_of_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"ram@gmail.com\" in email field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_email_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"123\"in password field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_password_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.user_has_to_close_the_browser()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.to_launch_the_chrome_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "UserLogin.to_launch_the_url_of_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"brother@gmail.com\" in email field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_email_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"456\"in password field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_password_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.user_has_to_close_the_browser()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.to_launch_the_chrome_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "UserLogin.to_launch_the_url_of_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"testing@gmail.com\" in email field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_email_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"2525\"in password field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_password_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.user_has_to_close_the_browser()"
});
formatter.result({
  "status": "passed"
});
formatter.scenario({
  "name": "To validate login with invalid credentials",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To launch the chrome browser and maximize the window",
  "keyword": "Given "
});
formatter.match({
  "location": "UserLogin.to_launch_the_chrome_browser_and_maximize_the_window()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "to launch the url of Inmakes home page",
  "keyword": "When "
});
formatter.match({
  "location": "UserLogin.to_launch_the_url_of_Inmakes_home_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"devil@gmail.com\" in email field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_email_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to pass the data \"93546\"in password field",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_pass_the_data_in_password_field(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to click the login button",
  "keyword": "And "
});
formatter.match({
  "location": "UserLogin.user_has_to_click_the_login_button()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user has to close the browser",
  "keyword": "Then "
});
formatter.match({
  "location": "UserLogin.user_has_to_close_the_browser()"
});
formatter.result({
  "status": "passed"
});
});