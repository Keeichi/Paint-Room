# One-time setup for the live style

The live stylesheet is published to npm (a free public package registry) as
`paint-room`, and jsDelivr serves it from there. Publishing needs an npm
account once; after that GitHub publishes by itself.

1. **Create an npm account** at <https://www.npmjs.com/signup> (free). Turn on
   two-factor sign-in when it asks.
2. **Give GitHub a one-week key for the first publish.** On npmjs.com: your
   avatar → *Access Tokens* → *Generate New Token* → *Granular Access Token*.
   Name it `paint-room first publish`, expiry 7 days, tick
   *Bypass two-factor authentication*, Packages and scopes: *Read and write*,
   *All packages*. Copy the token.
3. **Store it in the repo.** On GitHub: Paint-Room → *Settings* →
   *Secrets and variables* → *Actions* → *New repository secret*. Name
   `NPM_TOKEN`, paste the token, save.
4. **Run the publish.** GitHub: *Actions* → *Publish live style* →
   *Run workflow*. When it turns green, the package exists.
5. **Switch to password-free publishing.** On npmjs.com open the `paint-room`
   package → *Settings* → *Trusted Publisher* → *GitHub Actions*:
   owner `Keeichi`, repository `Paint-Room`, workflow `publish-live.yml`,
   no environment. Save.
6. **Delete the key.** Remove the `NPM_TOKEN` secret on GitHub and the token on
   npmjs.com. From now on, every change to `live.json` or a design on `main`
   publishes by itself.
