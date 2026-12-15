# Updating the upstream version

Upstream is the Docker image `sissbruecker/linkding`, pinned by tag and digest. The package uses the standard image, not the `-plus` image.

## Determining the upstream version

The current pin is `images.linkding.source.dockerTag` in `startos/manifest/index.ts`.

Find the latest stable release:

```sh
gh release view -R sissbruecker/linkding --json tagName -q .tagName
```

Git tags carry a leading `v` (`v1.47.0`). Docker Hub tags do not (`1.47.0`).

Look up that tag's digest on Docker Hub and confirm it includes `linux/amd64` and `linux/arm64`:

```sh
curl -fsSL "https://hub.docker.com/v2/repositories/sissbruecker/linkding/tags/<version>" \
  | jq '{digest, platforms: [.images[] | "\(.os)/\(.architecture)"]}'
```

## Applying the bump

Set `images.linkding.source.dockerTag` in `startos/manifest/index.ts` to `sissbruecker/linkding:<version>@<digest>`, where `<version>` is the Docker Hub tag (no leading `v`) and `<digest>` is the top-level manifest-list digest from the command above, not an individual architecture's digest.
