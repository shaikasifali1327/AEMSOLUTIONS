# Professional Contact Form Code

Here is the code you requested based on the AEM Web Solutions brand. 

I've combined the HTML and CSS into a single file for easy testing, and provided the PHP script for Version B below.

## Version A: Formspree Integration (No-Code Backend)

Save this code as `index.html`. It uses Formspree to handle form submissions without a server backend.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AEM Web Solutions - Contact</title>
  <style>
    /* Global Reset */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    }

    /* Contact Section Styling */
    .contact-section {
      background-color: #0000FF; /* Royal Blue Background */
      padding: 80px 5%;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }

    .contact-heading {
      color: #FFFF00; /* Yellow */
      font-size: clamp(3rem, 6vw, 5rem);
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 50px;
      text-align: center;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
      align-items: center;
    }

    .contact-info {
      color: #FFFFFF;
      font-size: clamp(1.2rem, 3vw, 2rem);
      font-weight: bold;
      word-break: break-all;
    }
    
    .contact-info a {
      color: inherit;
      text-decoration: none;
    }

    /* Form Styling */
    .contact-form-box {
      background-color: #FFFFFF;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 15px;
      border: 1px solid #000000; /* Thin black borders */
      border-radius: 4px;
      font-family: inherit;
      font-size: 1rem;
    }

    .form-group textarea {
      resize: vertical;
      min-height: 120px;
    }

    .submit-btn {
      width: 100%;
      background-color: #000000; /* Black button */
      color: #FFFFFF; /* White text */
      font-size: 1.2rem;
      font-weight: bold;
      padding: 15px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-transform: uppercase;
      transition: background-color 0.3s;
    }

    .submit-btn:hover {
      background-color: #333333;
    }

    /* Responsive Mobile Layout */
    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr; /* Stack columns on mobile */
        gap: 30px;
      }
      
      .contact-info {
        text-align: center;
        margin-bottom: 20px;
      }
    }
  </style>
</head>
<body>

  <section class="contact-section">
    <div class="container">
      <h2 class="contact-heading">LET'S BUILD</h2>
      
      <div class="contact-grid">
        <!-- Left Side: Email -->
        <div class="contact-info">
          <a href="mailto:aem.solutions26@gmail.com">AEM.SOLUTIONS26@GMAIL.COM</a>
        </div>
        
        <!-- Right Side: Form -->
        <div class="contact-form-box">
          <!-- Setup Formspree: Replace the action URL with your unique Formspree endpoint -->
          <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
            
            <div class="form-group">
              <input type="text" name="name" placeholder="Your Name" required>
            </div>
            
            <div class="form-group">
              <input type="email" name="email" placeholder="Your Email" required>
            </div>
            
            <div class="form-group">
              <input type="tel" name="phone" placeholder="Your Phone">
            </div>
            
            <div class="form-group">
              <textarea name="message" placeholder="What do you want to build?" required></textarea>
            </div>
            
            <button type="submit" class="submit-btn">SEND IT</button>
            
          </form>
        </div>
      </div>
    </div>
  </section>

</body>
</html>
```

***

## Version B: PHP Mail Script (Server Backend)

If you have a PHP server and want to use a local script, use the exact same HTML above, but change the `<form>` HTML tag to:

```html
<form action="send_mail.php" method="POST">
```

Then create a file named `send_mail.php` in the same directory and include the following PHP code:

```php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and gather form inputs
    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($_POST["phone"]));
    $message = trim($_POST["message"]);

    // Recipient email
    $to = "aem.solutions26@gmail.com";

    // Validate inputs
    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Oops! There was a problem with your submission. Please complete the form and try again.";
        exit;
    }

    // Email Subject
    $subject = "New Project Inquiry from AEM Web Solutions: $name";

    // Build the email content
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Phone: $phone\n\n";
    $email_content .= "Message:\n$message\n";

    // Build the email headers
    $email_headers = "From: $name <$email>";

    // Send the email
    if (mail($to, $subject, $email_content, $email_headers)) {
        http_response_code(200);
        echo "Thank You! Your message has been sent.";
    } else {
        http_response_code(500);
        echo "Oops! Something went wrong and we couldn't send your message.";
    }
} else {
    // Not a POST request
    http_response_code(403);
    echo "There was a problem with your submission, please try again.";
}
?>
```
