# 📌 Movie App – Technical Specification

## 1. Overview

The Movie App is a front-end web application that displays a list of movies in a card-based UI using static data.

---

## 2. Functional Requirements

### 2.1 Movie Display
- The app SHALL display movies as cards
- Each card SHALL include:
  - Movie poster image
  - Movie title
  - Movie rating

### 2.2 Rendering
- Movies SHALL be rendered dynamically using JavaScript
- Movie data SHALL be stored in a JavaScript array

---

## 3. Non-Functional Requirements

- The app MUST run in modern browsers
- The app MUST be responsive on different screen sizes
- The UI SHOULD be clean and readable
- No external frameworks required

---

## 4. UI Specifications

### 4.1 Layout
- Grid layout using CSS Grid
- Cards adjust automatically based on screen width

### 4.2 Card Design
- Rounded corners
- Hover animation (lift + shadow)
- Dark theme background

---

## 5. Data Structure

Example movie object:
```js
{
  title: "Inception",
  rating: 8.8,
  image: "image_url"
}
