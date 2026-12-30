---
title: Designing a Relational Database for Hospital Operations
summary: Designed and implemented a relational database modeling complex hospital operations. Translated operational requirements into an interconnected data architecture, incorporated data integrity constraints, and integrated a MySQL database with a Java application supporting 21 analytical queries.
category: Technology
type: supporting
order: 6
placeholder: true
competencies:
  - Relational Database Design
  - SQL
  - Data Integrity
  - Requirements Analysis
  - Java
metadata:
  - label: Institution
    value: Auburn University
  - label: Program
    value: Computer Science
  - label: Technologies
    value: MySQL, SQL, Java
---

## Introduction

As part of my computer science studies at Auburn University, I developed a relational database modeling hospital operations. The project explored the translation of complex operational requirements into a coherent data architecture, with particular attention to relationships, business rules, data integrity, and application integration.

## Context and challenge

Hospital operations involve interconnected activities spanning patient admissions, room occupancy, employee responsibilities, doctor assignments, and treatment delivery.

The challenge was designing a database that could accurately represent these relationships while supporting operational constraints and meaningful information retrieval. Individual design decisions needed to account for their effects on other components of the system.

## Approach and implementation

I began with requirements analysis and entity-relationship modeling, using the assignment's required analytical queries to help evaluate the proposed architecture.

The final MySQL database contained ten relational tables. Key design considerations included:

- Distinguishing treatment orders from actual treatment administration events.
- Representing many-to-many relationships between doctors and admissions, and between employees and treatment administration events.
- Enforcing selected employee-role and doctor-assignment requirements through composite foreign keys.
- Preventing conflicting active room assignments through a generated column and uniqueness constraint.

The architecture evolved through multiple development checkpoints, incorporating instructor feedback and additional integrity considerations.

The AI-assisted implementation also included a Java application with separate interface, query execution, and database connectivity components.

## Outcomes

The completed academic prototype supported 21 analytical queries covering rooms, patients, diagnoses and treatments, and employees.

The final submission included the relational schema, representative sample data, SQL queries, Java application, entity-relationship diagram, and technical documentation.

## Key takeaways

The most valuable aspect of this project was understanding how interconnected technical components must be designed to support operational requirements without introducing conflicts.

It reinforced the importance of requirements-driven architecture, dependency analysis, and data integrity, as well as the distinction between a functioning prototype and a production-ready system.

These considerations extend beyond database development to the design and implementation of complex enterprise technology systems.
