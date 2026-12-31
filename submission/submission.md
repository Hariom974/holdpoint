# MACHINE AGE — HoldPoint
Tagline: Agent acts. Human decides.
## Inspiration
At 9:04am Maya's agent tried to pay a new vendor $12,000. Agents are fast; trust is the bottleneck.
## What it does
Demo app with 60 labelled cases. Every agent action passes one gate: AUTO, HOLD for human approval, or REFUSED. Approve/reject/escalate, copyable audit.
## How we built it
React, TypeScript, Vite. Policy rule engine, measured proof table. AI tools assisted, disclosed.
## Proof
60 held-out cases: 36 held, 6 refused, 0 gate errors vs 23 unsafe without gate. Reproduce: npm test.
## What's next
Real agent connectors, team policies, Slack approval.
Built with: react, typescript, vite
