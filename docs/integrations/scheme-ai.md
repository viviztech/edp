# Optional scheme finder assistant

The assistant proposes business fields from a user's own description. It does not
choose schemes or determine eligibility. The user reviews and applies proposals
before running the existing rules-based finder. The endpoint requires a signed-in
session and explicit consent for each request; it has a database-backed limit of
five requests per account and 100 overall per 15-minute window.

The service is disabled by default. To enable it, configure the API process with
`SCHEME_AI_ENABLED=true`, a dedicated `SCHEME_AI_OPENAI_API_KEY`, and an explicitly
chosen `SCHEME_AI_OPENAI_MODEL` that supports Responses structured outputs. Restart
the API after updating its environment. The inherited `OPENAI_API_KEY` is not used.
Keep the dedicated key server-side and out of source control. Requests use OpenAI's
Responses API with `store: false`; the application does not store the description
or model response. OpenAI receives the description when a user consents, so review
provider terms, privacy notice and data-handling arrangements before enabling it for
real users. Do not include identity numbers or contact details in descriptions.

The model can misunderstand a description or omit details. Structured output is
validated, but users still need to check the proposed values. Refused, incomplete,
invalid and failed provider responses are treated as unavailable, with manual entry
remaining available. No response invents a scheme or changes its match status.
