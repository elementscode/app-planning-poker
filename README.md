![Planning Poker: A story on the table with a face-down card for each person and the cards to pick from below.](.github/planning-poker.png)

# Planning Poker

An open source planning poker app for a software team, with rooms joined from a link, face-down cards, a reveal with the average and spread, and a CSV of the estimates. Use the planning poker app as it is, or ask an AI agent such as Claude Code for each change your team needs.

**[Run the planning poker app on your machine](https://elements.dev/apps/planning-poker)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Rooms.** A facilitator names a room and shares its link. A teammate opens the link, types a name and joins the table.
- **Face-down cards.** Each person picks a card from 1 to 21, a question mark or a coffee. The card stays face down, and everyone sees who has voted.
- **Reveal.** The facilitator turns every card up at once. The room sees each person's card, the average and how far apart the cards are.
- **Revote.** The facilitator clears the cards and starts another round on the same story when the cards disagree.
- **Story list.** The facilitator adds stories with a link to the ticket, picks the next one to estimate and saves a final estimate for each.
- **CSV export.** Each estimated story downloads with its estimate, average and vote count as a CSV file.

## Elements

You continue building the planning poker app with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This planning poker app is built with these parts of Elements:

- **Live tables.** Participants, stories and votes update on every open copy of the room when someone joins, votes or reveals.
- **Sign-in and sessions.** A teammate who joins with a name gets a session that keeps the same seat at the table.
- **RPC functions.** The browser calls server functions directly to add a story, cast a vote, reveal the cards and save an estimate.
- **Migrations.** SQL files define the tables and seed a room with five people and seven stories.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
