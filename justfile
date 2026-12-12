set quiet

# List available tasks.
default:
    just --list

# Install the pinned tools, dependencies, and Git hooks.
install:
    mise install
    npm ci --prefix web
    npx --prefix web playwright install chromium
    npm ci --prefix infra/pulumi
    lefthook install

# Run the local development server.
dev:
    npm run dev --prefix web

# Stop the local development server.
dev-stop:
    npm run dev:stop --prefix web

# Run the pre-commit checks on tracked files.
hooks:
    lefthook run pre-commit --all-files

# Check the site, workflow syntax, and working tree for secrets.
check:
    npm run format:check --prefix web
    npm run check --prefix web
    npm test --prefix web
    npm run build --prefix web
    npm run test:e2e --prefix web
    npm run typecheck --prefix infra/pulumi
    npm test --prefix infra/pulumi
    actionlint
    gitleaks dir --redact --no-banner
