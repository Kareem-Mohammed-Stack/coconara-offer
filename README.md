# Coconara coupon sign-up

Arabic, right-to-left landing page where customers register a scratch-card coupon code with their name and phone. Built with the Next.js App Router and server actions; each code is stored once in a Postgres database through Drizzle ORM.

**Live:** [https://coconara-offer.vercel.app/](https://coconara-offer.vercel.app/)

![Coconara coupon sign-up screenshot](https://raw.githubusercontent.com/Kareem-Mohammed-Stack/Karieemmohamed/main/src/assets/projects/coconara-offer.jpg)

## Built with

- Next.js
- TypeScript
- Tailwind CSS
- Drizzle ORM
- Neon Postgres

## Run locally

```bash
bun install                      # or npm install
# create .env.local with DATABASE_URL=<your Postgres connection string>
bun run db:push                  # apply the Drizzle schema
bun run dev                      # http://localhost:3000
```

## Author

**Kareem Mohamed**, Shopify Developer & Front-End Developer

[Portfolio](https://kareem-mohammed-stack.github.io/Karieemmohamed/) · [LinkedIn](https://www.linkedin.com/in/kareem-mohamed-00b921356/) · [GitHub](https://github.com/Kareem-Mohammed-Stack) · [CV (PDF)](https://github.com/Kareem-Mohammed-Stack/professional-cv/raw/main/Kareem_Mohamed_CV.pdf)
