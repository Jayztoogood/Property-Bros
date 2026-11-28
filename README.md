# Property Bros 210 website

This complete project uses HTML, CSS, JavaScript, and a small Node.js server. No extra packages are required.

This is the refreshed project folder named **Better website**. It has no photo gallery. The matching logo files are `assets/property-bros-210.png`, `assets/mow-bros-210.png`, and `assets/pw-bros-210.png`, cropped from the supplied visual reference.

## Open it in Visual Studio Code

1. Extract the ZIP into a folder.
2. In VS Code, choose **File → Open Folder** and select the extracted folder.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Run `npm start`.
5. Open the address printed in the terminal, usually `http://127.0.0.1:4173`.

The website needs its server running for reviews to save and appear to everyone visiting that same hosted site. Opening `index.html` directly will show the design, but the review service will not work.

## What’s in it

- Lawn Care keeps the green-and-black style from the Mow Bros 210 reference site.
- The header keeps the Property Bros 210 parent logo. The hero switches to Mow Bros 210 or PW Bros 210 with the selected service.
- Pressure Washing has a separate blue, black, and white look, story, services, reviews, and contact heading.
- Tabs switch between the two services while keeping the Property Bros 210 shared brand.
- The original lawn prices come from the supplied Mow Bros 210 theme.
- Pressure-washing cards use tentative local comparison ranges: driveway $90–$225, patio $90–$225, and sidewalk add-on $45–$95. One published San Antonio estimate lists typical driveway jobs at $90–$225 and sidewalks added to a driveway at $45–$95; these are market estimates, not your confirmed prices. Review the actual service scope, equipment, and pricing with a parent or guardian before advertising the service. Source: https://www.pressurewashprofessionals.com/pressure-washing-cost/texas/san-antonio

## Reviews

When a visitor posts a review, it is immediately saved to `data/reviews.json` and shown in that service’s public review list. Reviews are shared between visitors using the same running website server. A visitor must agree that their display name and review will be public; the form asks for a first name or initials and warns against including private contact details. The form does not ask for the reviewer’s email or phone.

Because reviews publish immediately, check the review file occasionally and remove spam entries if needed. For a public launch, host this project on a Node.js service with persistent file storage; some hosting providers erase local files when the server restarts. A database would be more reliable for a larger site.

## Before you publish

- Ask a parent or guardian to add a public business phone/email contact method. Personal contact details for someone under 18 should not be posted publicly.
- Confirm the Property Bros 210 business name and service details.
- Confirm the lawn prices remain current.
- Confirm pressure-washing prices and that the offered jobs are appropriate for the equipment and supervision available.
