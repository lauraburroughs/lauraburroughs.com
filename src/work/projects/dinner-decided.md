---
title: "Dinner Decided: A Database-Driven Meal Discovery Application"
summary: Independently designed, developed, and deployed a full-stack web application addressing dinner decision fatigue. Dinner Decided combines relational database design, dynamic SQL filtering, asynchronous client-server communication, and responsive interface design to help users discover meals based on their individual preferences.
category: Technology
type: major
order: 4
placeholder: true
competencies:
  - Full-Stack Development
  - Relational Database Design
  - SQL
  - Application Architecture
  - Responsive Web Design
metadata:
  - label: Institution
    value: Auburn University
  - label: Program
    value: Computer Science
  - label: Course
    value: Web Development II
sections:
  - id: introduction
    label: Introduction
  - id: context-and-challenge
    label: Context and Challenge
  - id: approach-and-reasoning
    label: Approach and Reasoning
  - id: execution
    label: Execution
  - id: outcomes-and-impact
    label: Outcomes and Impact
  - id: key-takeaways
    label: Key Takeaways
---

<h2 id="introduction">Introduction</h2>

Dinner Decided is a full-stack web application designed to simplify dinner planning. Rather than requiring users to search for specific recipes, the application helps them discover meals based on whatever preferences they already have. I independently designed, developed, tested, and deployed the application, from its relational database to its interactive user interface.

<h2 id="context-and-challenge">Context and Challenge</h2>

Dinner planning often begins with incomplete information. Someone may know which protein they have available, how much time they can spend cooking, or which cooking method they prefer without knowing what meal they want to prepare.

I developed Dinner Decided to accommodate these different starting points. Users can search using individual criteria, combine multiple preferences, or allow the application to make a selection for them through a Surprise Me feature.

The project also presented a technical challenge: integrating frontend development, server-side processing, relational database design, and asynchronous communication into a cohesive application while developing proficiency in several of these technologies.

<h2 id="approach-and-reasoning">Approach and Reasoning</h2>

I began with the application's functional requirements and used them to guide the database design.

I created a relational MySQL database consisting of five tables representing meals, proteins, cooking methods, ingredients, and meal–ingredient relationships. This structure supports flexible retrieval while minimizing unnecessary duplication.

I deliberately limited searchable ingredients to meaningful meal components rather than common pantry staples. The initial dataset contains 30 meals across six protein categories, five cooking methods, and 46 searchable ingredients.

Before developing the interface, I populated the database and validated its retrieval capabilities through direct SQL testing. This database-first approach established a functional foundation for subsequent application development.

<h2 id="execution">Execution</h2>

### Application architecture

I developed the frontend using HTML, CSS, and JavaScript, with PHP providing server-side processing and MySQL supporting persistent data storage.

Search options are populated directly from database records. JavaScript collects user selections and sends asynchronous requests to a PHP endpoint using the Fetch API. The backend retrieves matching records and returns JSON responses, which JavaScript uses to dynamically construct meal cards without requiring a full page reload.

### Dynamic search functionality

To support different combinations of user preferences, I implemented conditional SQL query construction. The backend evaluates supplied search parameters and assembles the appropriate filtering conditions, including keyword matching, calculated total preparation time, and ingredient relationships.

The Surprise Me feature extends this architecture by retrieving a single randomly selected meal while respecting any active search filters.

### Interface and deployment

I developed responsive layouts using CSS Grid and media queries, incorporated meal imagery generated with Google Gemini, and created individual meal detail pages containing descriptions, ingredients, preparation times, and serving suggestions.

The application provides feedback during searches and handles empty results, invalid meal identifiers, and retrieval errors.

I tested functionality throughout development and deployed the completed application to Auburn University's student web hosting environment.

<h2 id="outcomes-and-impact">Outcomes and Impact</h2>

Dinner Decided successfully delivered a functioning meal discovery application incorporating six optional search criteria, dynamic results, individual meal details, and randomized meal selection.

The completed project met its academic requirements and earned a grade of 100%, with positive instructor feedback on both the application and its presentation.

Beyond the completed product, the project strengthened my practical understanding of how frontend interactions, backend logic, and relational data structures work together.

The initial application was deliberately limited in scope. Future development could expand the meal collection, introduce additional meal categories and cuisines, refine the interface, and strengthen testing and security practices.

<h2 id="key-takeaways">Key Takeaways</h2>

Dinner Decided demonstrates how a practical user problem can guide technical architecture and implementation.

Developing the application independently reinforced the importance of requirements-driven database design, appropriate separation of application responsibilities, iterative testing, and realistic scope management. It also provided an opportunity to apply newly acquired programming and database knowledge within a complete, deployed software solution.
