# Technical Team - Medhat Talaat School

## Overview

This is a static website application for displaying and verifying technical team members from Medhat Talaat School. The application provides a grid-based team member directory with individual member verification pages. It's a client-side only application built with vanilla HTML, CSS, and JavaScript, using localStorage for data persistence between pages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
**Single Page Application (SPA) Pattern with Multi-Page Navigation**: The application uses a hybrid approach with multiple HTML pages (index.html, member.html) connected through JavaScript navigation and localStorage for state management. This provides a simple architecture without requiring a framework while maintaining user experience across page transitions.

**Rationale**: For a small team directory application, a vanilla JavaScript approach provides simplicity, fast load times, and zero build process overhead. No framework is needed for the limited interactivity requirements.

**Component Structure**:
- **Main Team Grid Page** (index.html + script.js): Displays all team members in a responsive grid layout
- **Member Verification Page** (member.html + member-details.js): Shows detailed information for individual members with verification context
- **Shared Styling** (styles.css): Centralized CSS with CSS custom properties for theming

### State Management
**localStorage-Based Navigation**: Member data is passed between pages using localStorage (`selectedMember` key). When a user selects a member from the grid, their data is serialized to JSON and stored in localStorage, then retrieved on the details page.

**Pros**:
- Simple implementation without routing libraries
- Works entirely client-side
- No backend required

**Cons**:
- Data persists in browser even after navigation away
- Not suitable for sensitive information
- Limited to ~5-10MB storage

**Alternative Considered**: URL parameters could be used instead, but would require parsing and expose data structure in URLs.

### Data Architecture
**Static JavaScript Data Objects**: Team member data is hardcoded as a JavaScript array of objects in script.js. Each member object contains: id, name, role, age, skills array, and photo path. The application includes 12 complete team member profiles with diverse technical roles.

**Default Avatar**: All members use a shared default "unknown" profile picture (default-avatar.svg), a self-contained SVG with a gradient background and generic silhouette design that matches the application's color scheme.

### Styling Architecture
**CSS Custom Properties (Variables)**: The application uses CSS variables for theming, allowing centralized control of colors, shadows, spacing, and transitions.

**Design System**: Implements a cohesive design with:
- Gradient background (purple/blue theme)
- Card-based layouts with shadows and rounded corners
- Responsive grid system
- Animation effects (fadeInDown on page header)
- Mobile-first responsive design

## External Dependencies

**None**: The application is built entirely with vanilla web technologies and has no external dependencies, build tools, or third-party libraries. All assets including the default avatar (default-avatar.svg) are local, self-contained files.