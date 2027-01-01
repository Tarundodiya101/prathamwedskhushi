# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Run it on your own computer with Node.js 20.19+ or 22.12+.

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

Then open the address printed in the terminal (normally http://localhost:8080).

- Keep the `.env` file that comes with the project; it holds the public backend settings.
- Photos, the opening video and the music are stored on Lovable's media CDN. When the
  project runs locally they are fetched from the published site
  (`MEDIA_ORIGIN` in `vite.config.ts`), so an internet connection is needed and the site
  must stay published.
- On another host such as Vercel the same media is fetched from the published site
  (`vercel.json` and `src/server.ts`), so that site must stay published there too.
- Other commands: `npm run build` (production build), `npm test` (tests).

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
