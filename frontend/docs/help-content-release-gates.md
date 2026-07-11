# Help content release gates

Public help pages describe the latest tagged Cotabby release, not the application
repository's development branch. The source of truth is
`app/lib/product-facts.ts`.

## Before documenting a newly released capability

1. Confirm the capability appears in a signed public Cotabby release.
2. Update `SHIPPED_RELEASE` and the matching gate in `product-facts.ts`.
3. Verify requirements, defaults, labels, and menu paths against that release.
4. Update affected help pages, metadata, sitemap dates, and release notes.
5. Run the full frontend test and build suite.

## OpenAI-compatible endpoint release

The endpoint backend on the application development branch changes the privacy
contract because a configured LAN or public HTTPS server can receive typed text
and enabled context. When that feature ships, update all of these surfaces in the
same pull request:

- Homepage hero and root description.
- Homepage privacy FAQ and structured FAQ data.
- `/privacy`, including network activity and third parties.
- `/security`, including local, LAN, and public endpoint data flow.
- `/cotypist-alternative` privacy and engine comparison.
- `/help/engines-and-models` and `/help/writing-and-context`.
- App-repository `README.md` and `FAQ.md`.

Do not describe every endpoint as local. The application permits loopback, local
network, and public HTTPS hosts and displays different privacy warnings for each.
