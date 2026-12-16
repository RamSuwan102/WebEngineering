# Security Report – Users API

This report describes the security controls implemented in the Users API.
The assessment uses the OWASP Top 10 (2021) categories.

| OWASP Category | How the Users API addresses it |
|---|---|
| A01: Broken Access Control | Authentication, role-based permissions and ownership checks restrict access to protected resources. |
| A02: Cryptographic Failures | Passwords are securely hashed and JWT secrets are kept in environment variables; HTTPS should be used in production. |
| A03: Injection | Request validation rejects unexpected data types and invalid input, reducing injection risks. |
| A04: Insecure Design | Authentication, authorization, input validation and rate limiting are included in the API design. |
| A05: Security Misconfiguration | Security headers, CSP, HSTS and restricted CORS origins help reduce configuration risks. |
| A06: Vulnerable and Outdated Components | Dependencies are checked using `npm audit` and vulnerabilities are addressed. |
| A07: Identification and Authentication Failures | Password verification, JWT authentication, refresh-token protection and login rate limiting protect authentication. |
| A08: Software and Data Integrity Failures | Input validation and controlled handling of user data reduce unauthorized data modification risks. |
| A09: Security Logging and Monitoring Failures | Request IDs and request logging help identify and investigate API requests. |
| A10: Server-Side Request Forgery (SSRF) | The current API does not provide arbitrary user-controlled server-side URL fetching, so this risk is not directly applicable yet. |

## Remaining Weakness

The API does not currently provide multi-factor authentication (MFA).
If an attacker obtains a user's password, they may still be able to authenticate.
This can be improved by implementing MFA using time-based one-time passwords (TOTP)
or another secure second authentication factor.

## Security Testing

The API was tested against seven security attack scenarios, including NoSQL
injection, XSS, mass assignment, CSRF, CORS misuse and brute-force login attempts.
Automated tests were also executed, and dependency security was checked using
`npm audit`.
