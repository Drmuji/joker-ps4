# EMX Tweaks PS4 Host

EMX-branded PS4 host built from the open-source PSFree Enhanced dashboard
and the lightweight CSSFontFace host maintained in zecoxao.github.io.

- Target console firmware: PS4 11.00
- Compatible chain: CSSFontFace + Lapse
- Branding: EMX Tweaks neon purple and green
- Default page: static low-memory GoldHEN launcher
- Payload dashboard: `dashboard.html`
- Dashboard upstream: https://github.com/ArabPixel/PSFree-Enhanced
- Lightweight-chain upstream: https://github.com/zecoxao/zecoxao.github.io/tree/main/ntfonto

The default launcher deliberately avoids rendering the full payload catalog
before exploitation. Its offline cache is under 1 MB, automatic retries are
off by default, and a completion toast is displayed when GoldHEN is ready.
The complete PSFree Enhanced payload dashboard remains available from the
launcher after GoldHEN is active.

The custom `EMX Tweaks Neon` ItemzFlow theme is available at:
`downloads/EMX-Tweaks-ItemzFlow-Theme-v1.0.zip`.

The EMX presentation does not imply authorship of PSFree Enhanced,
CSSFontFace, Lapse, GoldHEN, or the included payloads. Original credits
and the AGPL license remain included.

Use only with a console you own.
