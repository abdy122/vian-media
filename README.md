# VIANS MEDIA Website

VIANS MEDIA is a modern media production website that presents company information, professional services, equipment rentals, a project portfolio, and a booking experience. Built with React and Vite, the website is designed to provide fast navigation and a clean, responsive interface for customers and visitors.

## Features

- Explore media production and photography services
- View and search the available equipment catalog
- Filter and browse the project portfolio
- Submit service or equipment booking requests
- Learn about the company's profile, vision, and mission
- Contact the VIANS MEDIA team through the contact page
- Navigate between pages through a responsive React Router interface

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Tailwind CSS 4
- Axios
- ESLint

## Prerequisites

Before starting, make sure the following tools are installed:

- Node.js version 20 or newer
- pnpm

To install pnpm globally, run:

```bash
npm install -g pnpm
```

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Enter the project directory:

```bash
cd vian-media
```

3. Install the dependencies:

```bash
pnpm install
```

## Running the Project

Start the local development server:

```bash
pnpm dev
```

The application will usually be available at `http://localhost:5173`.

## Available Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start the development server         |
| `pnpm build`   | Create a production build            |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint`    | Run ESLint checks                    |

## Application Routes

- `/` — Home page
- `/Layanan` — Media production services
- `/Peralatan` — Equipment catalog
- `/Portofolio` — Project portfolio
- `/Profil` — Company profile
- `/Booking` — Booking form
- `/Kontak` — Contact information

## Project Structure

```text
vian-media/
├── pages/                  # Application route pages
├── public/                 # Public static assets
├── src/
│   ├── assets/             # Fonts and media assets
│   ├── components/         # Reusable interface components
│   ├── services/           # API and external service configuration
│   ├── App.jsx             # Application routes
│   └── main.jsx            # React entry point
├── eslint.config.js
├── package.json
└── vite.config.js
```

## API Configuration

The Axios instance is configured in `src/services/api.js`. The default development base URL is:

```text
http://127.0.0.1/api
```

Update this value when connecting the application to another backend environment.

## Production Build

Create and prepare the application for deployment:

```bash
pnpm build
```

The optimized production files will be generated in the `dist` directory. This directory can be deployed to a Vite-compatible static hosting service.

## Contributing

Contributions are welcome. Please fork the repository, create a dedicated feature branch, and submit a pull request with a clear description of your changes.

## License

License information has not been specified for this project.

## Contact

For project inquiries, service requests, or support, please use the contact page in the application or the contact information that we provide.
