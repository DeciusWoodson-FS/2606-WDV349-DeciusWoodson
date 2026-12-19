# Designs

### Links

- [Figma Wireframe](https://www.figma.com/design/sr0hEqJC0iwQD6QE2GzpOP/Sovereign?node-id=0-1&t=l0Yw8IqlSDMP48ve-1)
- [Wireframe notes](./wireframe.md)

<br>

# Visual Style

Sovereign's look is inspired by RPG game menus: a dark, high-contrast interface where each panel is framed like a technical drawing.

- **Colors:** near-black backgrounds (Tailwind `neutral-900` and `neutral-950`), blue for actions and unlocked skills (`blue-500` to `blue-800`), green for XP and completed quests (`green-400`), and gold for the final skill on a tree.
- **Fonts:** Frontage for the Sovereign logo, Abril Fatface for headings, and Cambria for body text.
- **Drafting boxes:** panels have a blurred dark fill with thin construction lines that run past the corners, defined as `.drafting-box` in `dev/sovereign-app/src/index.css`.
- **Skill nodes:** hexagons, colored by status: gray when locked, blue when available, white when mastered and gold for the mastered final skill.

<br>

# Graphics

The final graphics are in [`dev/sovereign-app/public`](../../dev/sovereign-app/public):

| File | Used for |
| --- | --- |
| `Tree.png` | The figure and branch art behind the skill tree |
| `name-plate.png` | The brushstroke behind the username on the dashboard |
| `favicon.svg` | The browser tab icon |
| `fonts/frontage-bold.otf` | The Sovereign logo font |

<br>

# From Wireframe to Final

The Figma wireframe set out the layout: a profile header with level and XP, panels on either side and the skill tree in the center. The final app kept that layout and added the drafting-box style, the hexagon skill nodes, and the skill tree background art. After beta testing, daily quests moved to the center of the dashboard, since testers saw them as the main daily activity.
