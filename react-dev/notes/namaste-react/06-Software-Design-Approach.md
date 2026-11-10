## PART 1

## Monolithic Architecture - Traditional Software Design Approach

- In this approach, all components of an application are tightly integrated into a single unit or codebase.

## Micro-Frontend Architecture - Modern Software Design Approach

- Follows the SRP principle (Separation of Concerns), where each microservice performs its specific function independently.
- Each microservice can be written in different languages, such as React, Angular, Python, Node.js, etc.
- Each microservice may be deployed on different port numbers, and all these ports can be mapped to a domain name.
- How do these microservices communicate with each other?

## PART - 2

## useEffect()

- Loads → API → UI Renders
- Loads → Render UI (Like Shimmer UI / Loading spinner) → API → UI Re-renders w/ actual data (Better UX)
- React renders fastly [because of its renders lifecycle] - One of the best characteristics of React

## CORS

- Allow CORS Chrome Extension - just to bypass CORS termporarily

CORS (Cross-Origin Resource Sharing) is a mechanism that allows web applications running at one origin (domain) to request resources from a different origin. This is particularly important when you're working with React in the frontend and trying to make API requests to a server that resides on a different domain.

By default, browsers block requests from one origin (e.g., http://localhost:3000) to a different origin (e.g., https://api.example.com) unless the target server explicitly allows it via CORS headers.

## PART - 3

- Search Fuctionality Implementation
