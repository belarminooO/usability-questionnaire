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
    <li>
      <a href="#how-it-works">How It Works</a>
      <ul>
        <li><a href="#from-the-answers-to-the-results">From the Answers to the Results</a></li>
        <li><a href="#how-the-sus-score-is-calculated">How the SUS Score Is Calculated</a></li>
      </ul>
    </li>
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

**Usability Questionnaire** is a complete tool to evaluate how easy a website is to use. A participant answers three pages, and the researcher immediately sees the results in a table, in charts and in one number: the **System Usability Scale (SUS)** score.

SUS is a standard questionnaire with ten sentences, used since the 1980s to compare the usability of products. Its calculation is not obvious, because odd and even questions have opposite meanings, so the project does it automatically and tests it.

The project was developed from scratch in **2024** for the *Multimedia Content Production (Produção de Conteúdos Multimédia)* course at **[ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)**. It was used to evaluate an image gallery made in the same course, the [Image Search Engine](https://github.com/belarminooO/image-search-engine). Everything runs in the browser: the answers are never sent to a server.

<div align="center">
  <a href="preview/questionnaire.mp4"><img src="preview/questionnaire.webp" alt="Usability Questionnaire: the three pages and the results" width="800"></a>
  <br>
  <a href="preview/questionnaire.mp4">Click here to watch/download the video demo »</a>
</div>

### Built With

* ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
* ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
* ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
* ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
* ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
* ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Features & Key Highlights

**Three-page Form:** profile, tasks and SUS, with validation in each page.

<div align="center">
  <table>
    <tr>
      <td align="center"><img src="preview/page-1-profile.png" alt="1. Profile of the participant" width="390"><br><em>1. Profile of the participant</em></td>
      <td align="center"><img src="preview/page-2-tasks.png" alt="2. Tasks and difficulties" width="390"><br><em>2. Tasks and difficulties</em></td>
    </tr>
  </table>
</div>

<div align="center">
  <img src="preview/page-3-sus.png" alt="3. System Usability Scale and semantic scale" width="640">
  <br>
  <em>3. System Usability Scale and semantic scale</em>
</div>

**SUS Score:** calculated from 0 to 100 for each participant, with the average of all answers.

**Results Page:** a table with every answer and charts with the profile and the scores.

<div align="center">
  <img src="preview/results.png" alt="Results page with sample answers" width="800">
  <br>
  <em>Results page with sample answers</em>
</div>

**Export and Import:** the answers can be saved and loaded as JSON, to join the results of several computers.

**Private by Design:** the answers stay in the browser until someone exports them.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- HOW IT WORKS -->
## How It Works

### From the Answers to the Results

```mermaid
flowchart LR
    P1[Page 1: profile] --> P2[Page 2: tasks] --> P3[Page 3: SUS]
    P1 & P2 -. partial answers .-> S[(sessionStorage)]
    P3 --> L[(localStorage)]
    L --> R[Results and charts]
    L <--> J[JSON export and import]
```

### How the SUS Score Is Calculated

```mermaid
flowchart LR
    A[Ten answers from 1 to 5] --> O[Odd questions: answer - 1]
    A --> E[Even questions: 5 - answer]
    O & E --> S[Sum] --> M[x 2.5] --> R[Score from 0 to 100]
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- LESSONS LEARNED -->
## Lessons Learned

* **Untrusted input:** answers are written with `textContent`, so text typed by a user never runs as HTML.
* **Two kinds of storage:** `sessionStorage` keeps an unfinished form and `localStorage` keeps the final answers.
* **Test the data and not only the formula:** the calculation was right, but one option of the form had a wrong value. A test now checks the ten questions.
* **Odd and even questions:** half of the SUS sentences are negative, so their points are inverted before the sum.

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

Belarmino Sacate

<img src="https://skillicons.dev/icons?i=linkedin" width="20" alt="LinkedIn"/> [LinkedIn Profile](https://www.linkedin.com/in/belarmino-sacate-1b830037b/)

<img src="https://skillicons.dev/icons?i=gmail" width="20" alt="Email"/> [belarmino.s.bs@gmail.com](mailto:belarmino.s.bs@gmail.com)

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
