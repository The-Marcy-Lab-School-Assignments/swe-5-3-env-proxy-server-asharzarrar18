# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**It is unsafe to make requests to a third-party API directly from frontend JavaScript because the API key becomes visible to anyone using the application. Since frontend code runs in the browser, users can inspect the code or network requests using developer tools and easily find the key. A malicious user could steal the API key and use it to spam requests, exceed usage limits, or make requests pretending to be the original application owner. This can lead to the API key being abused, rate-limited, or even disabled by the API provider.**

---

## Question 2:

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**The proxy server strategy means that the frontend sends requests to its own backend server instead of directly to the third-party API. The backend server stores the API key securely in an environment variable and then makes the request to the external API on behalf of the frontend. This helps avoid exposing the API key because the browser never sees it. The frontend only communicates with the backend routes, while the server handles the sensitive authentication details privately.**

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**An environment variable is a value stored outside of the source code that can be accessed by the application while it is running. API keys are stored in a .env file instead of directly in source code so sensitive information is kept separate and more secure. The .gitignore file prevents the .env file from being uploaded to GitHub when pushing code to a repository. If the .env file were accidentally committed to GitHub, other people could access the API keys and misuse them, which could result in unauthorized requests, exceeded quotas, or compromised accounts.**

---
