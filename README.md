<a id="readme-top"></a>

<!-- PROJECT HEADER -->
<div align="center">
  <h3 align="center">Usability Questionnaire</h3>

  <p align="center">
    A questionnaire that calculates the System Usability Scale and shows the results in charts
    <br />
    <a href="#about-the-project"><strong>Explore the Documentation »</strong></a>
    <br />
    <br />
    <a href="https://github.com/belarminooO/usability-questionnaire/issues">Report Bug</a>
    ·
    <a href="https://github.com/belarminooO/usability-questionnaire/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#features--key-highlights">Features & Key Highlights</a></li>
      </ul>
    </li>
    <li><a href="#architecture">Architecture</a></li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation--running-locally">Installation & Running Locally</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

<!-- ABOUT THE PROJECT -->
## About The Project

<div align="center">
  <a href="preview/questionnaire.mp4"><img src="preview/questionnaire.gif" alt="Questionnaire demo" width="800"></a>
  <br>
  <a href="preview/questionnaire.mp4">Click here to watch/download the video demo »</a>
</div>

This repository contains **Usability Questionnaire**, an academic project developed from scratch in **2024** for the *Multimedia Content Production (Produção de Conteúdos Multimédia)* course at **[ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)**.

The primary goal of this project is to collect answers in several pages, validate them and turn them into useful results, only with browser technologies.

> [!NOTE]
> The project was revised after the course: the SUS score, safer rendering of the answers and automated tests were added.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Built With

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Features & Key Highlights

**Three-page Form:** profile, tasks and SUS, with validation in each page.

**SUS Score:** calculated from 0 to 100, with the average of all answers.

**Results Page:** charts with the profile of the participants.

<div align="center">
  <img src="preview/questionnaire-results.png" alt="Results page with sample answers" width="800">
  <br>
  <em>Results page with sample answers</em>
</div>

**Export and Import:** the answers can be saved and loaded as JSON.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ARCHITECTURE -->
## Architecture

```mermaid
flowchart LR
    P1[Page 1: profile] --> P2[Page 2: tasks] --> P3[Page 3: SUS]
    P1 & P2 -. partial answers .-> S[(sessionStorage)]
    P3 --> L[(localStorage)]
    L --> R[Results and charts]
    L <--> J[JSON export and import]
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- LESSONS LEARNED -->
## Lessons Learned

* **Untrusted input:** answers are written with `textContent`, so text typed by a user never runs as HTML.
* **Two kinds of storage:** `sessionStorage` keeps an unfinished form and `localStorage` keeps the final answers.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* A modern browser
* Python 3, to serve the files
* Node.js 22 or later, only for the tests

### Installation & Running Locally

1. Clone the repository
   ```bash
   git clone https://github.com/belarminooO/usability-questionnaire.git
   cd usability-questionnaire
   ```
2. Start a local server
   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```
3. Open `http://localhost:8000` in the browser.
4. Run the tests (optional)
   ```bash
   npm test
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- USAGE -->
## Usage

Open the questionnaire, answer the three pages and see the results page. The answers stay only in your browser.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- CONTACT -->
## Contact

Belarmino Sacate - [LinkedIn Profile](https://www.linkedin.com/in/belarmino-sacate-1b830037b/) - [GitHub Profile](https://github.com/belarminooO)

Project Link: [https://github.com/belarminooO/usability-questionnaire](https://github.com/belarminooO/usability-questionnaire)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)
* [Bootstrap](https://getbootstrap.com/)
* [Chart.js](https://www.chartjs.org/)
* [MDN Web Docs](https://developer.mozilla.org/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
