---
name: secure-coding
description: Check code for common security problems (input validation, injection, authorization, secrets in code or logs, unsafe deserialization, path traversal, dependency risk, crypto misuse) and report each finding with its risk and a safe pattern to use instead. Use when the person asks for a security review, before merging code that handles user input, files, sign-in, money or personal data, or when a code review finds a risky spot.
---

# Secure coding

Find the ways that an attacker or a mistake can misuse the code, and show the safe way to write it.

## Inputs

- The code: a diff, files, or a folder. For a large codebase, ask where the entry points are, or find them: HTTP routes, command-line arguments, message handlers, file and network readers, IPC handlers.
- The exposure: who can reach this code (the public internet, signed-in users, admins only, local only) and what data it touches.
- The language, the framework, and the dependency manifest (package.json, requirements.txt, go.mod, pom.xml, or similar).

## Steps

1. Map the trust boundaries: where untrusted data enters, and where it reaches a sensitive sink (database, shell, file system, HTML output, redirects, deserializers, templates, eval).
2. Input validation: is every untrusted input checked for type, length, format, and allowed values at the boundary? Prefer allow-lists to deny-lists.
3. Injection: look for strings built from input and passed to SQL, shell commands, LDAP, XPath, template engines, regular expressions, or HTML. Safe pattern: parameterized queries, an argument array instead of a shell string, and output encoding for the context.
4. Authentication and authorization: does every sensitive action check who the user is, and that they may act on this specific object, not only that they are signed in? Look for IDs taken from the request with no ownership check.
5. Secrets: look for keys, passwords, tokens, and connection strings in code, config, tests, and logs. Check that logs and error messages do not print secrets or full personal data. Do not repeat a found secret in your report. Show only its location and its first 4 characters.
6. Unsafe deserialization: native object deserializers (for example pickle, Java serialization, or a YAML full loader) on untrusted data. Safe pattern: a data-only format with schema validation.
7. Path traversal and file handling: file paths built from input. Safe pattern: resolve the full path, then check that it stays inside the allowed root. Reject links where needed, and limit file size and type.
8. Server-side request forgery and open redirects: URLs from input that the server fetches or redirects to. Safe pattern: an allow-list of hosts.
9. Crypto misuse: home-made crypto, fast hashes for passwords (use a slow password hash such as bcrypt, scrypt, or Argon2), fixed IVs or nonces, a non-cryptographic random generator for tokens, disabled certificate checks.
10. Dependencies: unpinned or very old versions, and names close to popular packages. If an audit tool exists (`npm audit`, `pip-audit`, or the project's equivalent), ask the person before you run it.
11. Rate each finding by impact and by how easy it is to reach: Critical, High, Medium, or Low.

## Output format

```
# Security review: <scope>
Exposure: <who can reach the code>   Data: <kinds of data>

## Summary
<2 to 3 sentences: the biggest risk and the overall state>

## Findings
### 1. [Critical] <title> (<category, for example Injection>)
Location: <path>:<line>
Risk: <what an attacker or a mistake can do, and what they need first>
Evidence: <short code excerpt, secrets masked>
Safe pattern: <how to fix it, with a short code example>

## Checked, no finding
- <category>: <what you looked at>

## Not checked
- <category and reason>
```

## Checklist

- Every finding has a location, a realistic risk, and a safe pattern.
- Severity reflects both impact and reachability.
- No secret appears in full in the report.
- Categories that were not checked are listed. Nothing is called "secure" as a whole.
- No exploit ran against a live system, and no audit or scan tool ran without the person's agreement.

## Pitfalls

- A check in the browser or client is not a security control. Check the server side.
- Framework defaults protect only while they stay on. Look for raw query helpers and APIs named "unsafe", "raw", or "dangerously".
- A finding in test code matters only when that code ships or holds real secrets.
