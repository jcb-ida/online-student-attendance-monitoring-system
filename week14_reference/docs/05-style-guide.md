# Style Guide

Colours follow the Partido State University website header (`#06345C`, sampled from parsu.edu.ph) and the PARSU seal.

## Palette (light mode)
| Role | Hex | Use |
|---|---|---|
| Primary / PARSU blue | `#06345C` | Top bar, left menu, buttons, headings |
| Page background | `#F4F7FA` | Behind the cards |
| Card background | `#FFFFFF` | Cards, tables, inputs |
| Main text | `#0B1F2E` | Body text |
| Muted text | `#4A5D6D` | Hints, small labels |
| Border | `#D5DEE7` | Cards, inputs, table rules |
| Highlight (sky) | `#6FB1E0` | Stripe beside the current menu item |

### Attendance status colours (always shown with a text label, never colour alone)
| Status | Text | Background |
|---|---|---|
| Present | `#1F7A4D` | `#E1F2E8` |
| Late | `#5B2E91` | `#EFE5FB` |
| Absent | `#B3261E` | `#FBE6E3` |
| Excused | `#8A5A00` | `#FFF0CC` |

Contrast (checked): text on page 15.6:1; white on PARSU blue 12.7:1; muted text on page 6.3:1; status badges 4.6:1 to 7.7:1.

## Dark mode
Three choices in the menu (Appearance): **Light**, **Dark**, **Auto** (follows the device). A sun/moon button in the top bar switches quickly. Dark palette: background `#09151F`, cards `#0F2433`, text `#E4EEF6`, accent `#6FB1E0`. The top bar and left menu stay PARSU blue.

## Typography
- Headings: Georgia (serif), bold.
- Body and controls: system font stack, 16px base.
- Small labels: 14px.

## Layout and navigation
- Top bar with hamburger button, PARSU logo and “Attendance System”.
- Left menu slides in from the left and pushes the page; it holds Today, Class, Records, Reports, My Week, Schedules, Admin and the Appearance switch.
- On phones the page slides over by the menu width; tapping the dimmed area or the X button closes it.

## Components
- Primary button: PARSU blue background, white text, 10px radius, 44px minimum height.
- Secondary (ghost) button: transparent, blue border and text.
- Status buttons on the Class page: four large buttons per student (Present, Late, Absent, Excused); the chosen one fills with its status colour.
- Status badge: small rounded pill in the status colours above.
- Inputs/selects: white background, 1px border, 10px radius, visible focus outline.
- Remarks box: appears only for Late, Absent and Excused.
- Dock: sticky bar at the bottom of the Class page with progress (“3 of 5 marked”) and the Save button.

- Sign-in form: instructor select, password field with show/hide button, one primary button.
- Back to dashboard: small ghost button at the top of inner pages.

## CSS variables
See the `:root` variables at the top of the `<style>` block in `prototype/index.html`.
