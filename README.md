# Invitation Studio

Invitation Studio is a self-hosted wedding invitation builder. It uses PocketBase for content storage and authentication, with server-rendered HTML/CSS for public invitations.

## Features

- Admin dashboard for invitation content
- Editable couple, event, venue, QR map, guest message, and WhatsApp fields
- Image, music, decoration, and template library support
- Live invitation preview
- Standalone HTML export
- Responsive wedding invitation themes
- Local and Ubuntu Docker deployment scripts

## Requirements

- Windows: PocketBase executable
- Linux server: Docker and Docker Compose
- A modern web browser

## Run locally

1. Download the PocketBase executable for Windows and place it in this directory as `pocketbase.exe`.
2. Run `jalankan.bat`.
3. Enter an admin email and password when prompted.
4. Open `http://127.0.0.1:8090/admin.html`.

PocketBase applies migrations from `pb_migrations/` automatically.

## Run with Docker

See `deploy/.env.example`, `deploy/docker-compose.yml`, and `deploy/install-on-ubuntu.sh`.

## Open-source setup notes

- Do not commit `pb_data/`; it contains runtime databases and uploaded assets.
- Use your own domain in `Caddyfile`, `deploy/Caddyfile`, and `pb_public/admin.html`.
- Change the default admin credentials after the first local or production setup.

## License

MIT License. See `LICENSE`.
