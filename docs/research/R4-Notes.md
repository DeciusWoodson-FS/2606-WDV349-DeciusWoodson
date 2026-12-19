# Project & Portfolio

- **Research Notes - Milestone 4**
- **Woodson Decius**
- **06.26.2026**

<br>

## Topic - Frontend Development & Thinking in React

This document contains general notes related to Frontend development, thinking in React and file structure. This research serves as the basis for the thought process and structure moviing forward as I focus on creating the frontend for Sovereign.

<br>

## Sub-Topic 1 - Thinking in React

Research here was conducted on the React, and the mental model a dev should take when approaching this technology.

# Key findings:

- Breaking UI into a component hierarchy is the first step in React development. Drawing the boxes around your mockup into distinct components is crucial, and using the "single responsibilty principle" will help in understanding what each component does on it's own.

- Build static first, add state last. Rather than initially worrying about interactivity, building a static version of the application with mock data aids in knowing where things are supposed to be and how they should show up. Once that much is done, then you can worry about adding state to handle minimal data like a search query for example.

<br>

## Sub-Topic 2 - File Structure in Development

Research here was conducted on file structure, organization, configuration, and documentation within a project.

# Key findings:

- The best practice is to keep the file structure clear, consistent, and scalable. While there is no true "perfect" layout, it should at least be accessible and easy to navigate for future maintainers, or people who just want to check out your work. This sets a strong foundation for collabrative development.

<br>

## Sub-Topic 3 - Designing in CSS

Research here was conducted on designing complex shapes using modern CSS, this was done as the skill tree within Sovereign contains hexagons for the nodes on the page. A bit of research was also done creating a skill tree with connecting nodes as well.

# Key findings:

- Replicating a gaming interfaces requires clear visual cues. Using CSS to dynamically style the nodes—such as greying out locked skills, adding glowing borders to accessible ones, or visually connecting the tiers is crucial for helping users instantly understand their progression options.

- While the visual aspect of a skill tree is important, the logic behind it is far more integral. The core challenge is writing JavaScript to track things like EXP gained per skill unlocked, node investments, and when the next node should even be available.

<br>

## Reference Links

**Resource 1: Title**  
[Thinking in React](https://react.dev/learn/thinking-in-react)

**Resource 2: Title**  
[File Structure in Development](https://gist.github.com/eMediaLab/d2fc4989959234766926c7b618fa1b01)

**Resource 3: Title**
[Skill Tree tutorial](https://www.freecodecamp.org/news/create-a-borderlands-style-skill-tree-in-5-minutes/)

**Resource 4: Title**
[Hexagons with CSS and Tailwind](https://medium.com/@dimterion/hexagons-with-css-and-tailwind-5686a089f176)

<br>

**Note:**

Of the material researched this week, I found both resources to be helpful. I personally have a preference for React as my technology of choice, and thinking in React is precisely how I operate. Piecing the interface together, separating things into components and determining their functions, it's like putting together your own puzzle. As for the File Structure, over the course of this month I've learned the value of keeping things organized, clean, and isolated in certain branches, I've found that this is my new preferred way to work on projects.
