# VeriScope AI review setup

Phase 4 adds an optional, evidence-grounded Google Gemini review after deterministic PDF text extraction.

Set these server-side Vercel environment variables (Preview and Production as appropriate):

- `VERISCOPE_AI_ENABLED=true`
- `GEMINI_API_KEY=<server-side API key>`
- `GEMINI_MODEL=gemini-2.5-flash` (optional; this is the default)

Keep the API key private: never prefix it with `NEXT_PUBLIC_`, expose it in browser code, or commit it to Git.

AI review runs only when the user explicitly checks the AI-processing consent box for that audit and the server feature flag and API key are configured. Without consent or configuration, the existing deterministic audit continues. AI findings are accepted only when their quoted evidence appears in the extracted document text. Provider errors do not erase deterministic findings.

The provider receives up to 32,000 characters of extracted document text and extracted field values. Enable the integration only after the product's privacy notice and applicable data-processing terms have been reviewed. Scanned-PDF OCR, complete tariff validation, and independent end-to-end testing are separate remaining work.
