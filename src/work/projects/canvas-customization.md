---
title: Customizing Canvas for Institutional Syllabus Management
summary: Developed a custom Canvas interface solution using JavaScript and CSS to distinguish native functionality from the university's designated syllabus management system, addressing platform limitations while supporting institutional procedures and accreditation requirements.
category: Technology
type: supporting
order: 7
placeholder: true
competencies:
  - JavaScript
  - CSS
  - Enterprise SaaS
  - LMS Administration
metadata:
  - label: Organization
    value: Athens State University
  - label: Year
    value: "2026"
  - label: Technologies
    value: JavaScript, CSS, DOM Manipulation, MutationObserver, Canvas LMS
---

## Context & Challenge

Athens State University uses Simple Syllabus as its institutional syllabus management repository. However, the presence of both native Canvas syllabus functionality and the Simple Syllabus integration created confusion among faculty, resulting in inconsistent adoption of established syllabus management procedures.

Academic leadership requested that the native Syllabus navigation item be disabled, but Canvas did not provide a native administrative setting to accomplish this.

## Approach & Execution

Recognizing that the underlying objective was to distinguish the two functions rather than necessarily eliminate native functionality, I investigated Canvas theme customization capabilities.

Through iterative JavaScript and CSS development, I explored alternative approaches to modifying navigation elements, accounting for dynamically rendered content, accessibility considerations, and compatibility with existing integrations.

The resulting solution incorporated DOM manipulation and a MutationObserver to rename the native Syllabus navigation item to Summary.

Throughout development, I collaborated with academic leadership to refine requirements, determine appropriate terminology, and align the customization with institutional practices.

## Outcomes & Impact

The customized interface was successfully developed and tested, receiving positive feedback from academic leadership and technical colleagues.

The solution is scheduled for formal campus-wide adoption in Spring 2027, with subsequent monitoring to assess faculty adoption and support needs.

## Key Takeaways

This project demonstrates the value of investigating underlying stakeholder objectives rather than treating platform limitations as definitive barriers.

It also strengthened my practical experience with enterprise application customization, dynamic interface behavior, accessibility, and iterative technical problem-solving.
