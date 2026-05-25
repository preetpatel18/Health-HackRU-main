# CureBytes

**Group 2 - Rutgers Health Hack Fall 2024**

## Team Members
- Abhinav Ramidi
- Beomseok Park
- Shariar Uddin
- Preet Patel
- Nikhil Shukla
- Azra Bano
- Wanzhao Yang
- Naveen Gedupoori
- Manav Vohra
- Rishabh Dhingra
- Sumedh Sinha

## Overview
CureBytes is an application designed to aid medical schools in enhancing the student experience through innovative tools and resources. This project leverages artificial intelligence and a user-friendly interface to support students in their educational journey. 

The application has been deployed on AWS using Amplify, with the current deployment link set to expire on **October 27, 2024**:  
[https://newr.dv3r7ksuvk0b0.amplifyapp.com/](https://newr.dv3r7ksuvk0b0.amplifyapp.com/)

## Resources
- **YouTube Walkthrough**: [Watch Here](https://youtu.be/iOtvVrJdf8Q)
- **Backend Walkthrough**: [Watch Here](https://youtu.be/elpSzzkKbf4)
## Getting Started
To get started with the project, ensure you have Node.js installed, and then run:

```bash
npm install
npm start
```

`npm start` launches both the Express API and the React app. If the default ports are already being used, it automatically picks the next available ports and prints the URLs in the terminal.

To use Gemini feedback generation, create a local `.env` file from `.env.example` and add your Gemini key:

```bash
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
```

The `.env` file is ignored by Git so secrets are not uploaded to GitHub. The backend uses `gemini-2.5-flash` by default. To use a different Gemini model, change `GEMINI_MODEL`.

Note: This project has been copied into my personal Git Repo. The original Should be on this link: https://github.com/sumedhsinha/health-hack-2024 
