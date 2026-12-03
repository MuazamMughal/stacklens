import type { TopicDefinition } from '@/types/curriculum';

export const SHARED_TOPICS: TopicDefinition[] = [
  {
    id: 6,
    slug: 'oauth2-oidc-pkce',
    track: 'shared',
    section: 'Authentication & Authorization',
    title: 'OAuth 2.0 / OIDC Flows (Authorization Code + PKCE)',
    summary:
      'Why implicit flow is dead, how PKCE cryptographically binds auth code requests to your SPA/mobile client, and how ID tokens differ from Access tokens.',
    priority: 'Core Must-Know',
    engine: 'LifecycleStepper',
    estimatedMinutes: 8,
    visual: {
      engine: 'LifecycleStepper',
      actors: ['SPA / Client', 'Auth Server (IdP)', 'Backend API'],
      steps: [
        {
          id: 'verifier',
          title: '1. Generate code_verifier & code_challenge',
          activeActor: 'SPA / Client',
          description:
            'Client generates a high-entropy random secret (code_verifier) kept in memory/sessionStorage, and hashes it with SHA-256 + Base64URL to create code_challenge.',
          codeHighlight: {
            language: 'ts',
            filename: 'pkce.ts',
            code: `const verifier = base64Url(crypto.getRandomValues(new Uint8Array(32)));
const challenge = base64Url(await crypto.subtle.digest('SHA-256', encode(verifier)));`,
          },
          stateSnapshot: {
            code_verifier: 'stored_locally_only',
            code_challenge_method: 'S256',
            tokensIssued: false,
          },
        },
        {
          id: 'authorize',
          title: '2. Redirect to /authorize with code_challenge',
          activeActor: 'Auth Server (IdP)',
          description:
            'Browser navigates to the IdP login screen with response_type=code, scope=openid profile, state, and code_challenge. IdP stores the challenge temporarily.',
          stateSnapshot: {
            redirect: '/authorize?response_type=code&code_challenge=...',
            userAuthenticated: true,
            stateVerified: true,
          },
        },
        {
          id: 'callback',
          title: '3. Return one-time Authorization Code',
          activeActor: 'SPA / Client',
          description:
            'IdP redirects back to redirect_uri with a short-lived ?code=... and ?state=... — never exposing access tokens in the browser URL fragment.',
          stateSnapshot: {
            authorization_code: 'ac_9f83a1... (expires in 60s)',
            exposedInUrlHistory: false,
          },
        },
        {
          id: 'exchange',
          title: '4. Exchange code + code_verifier at /oauth/token',
          activeActor: 'Auth Server (IdP)',
          description:
            'Client (or BFF) POSTs the code AND the original code_verifier. IdP computes SHA-256(code_verifier) === stored code_challenge before issuing tokens.',
          codeHighlight: {
            language: 'json',
            filename: 'token-response.json',
            code: `{
  "access_token": "eyJhbG... (for APIs, short TTL)",
  "id_token": "eyJhbG... (OIDC user identity claims)",
  "refresh_token": "rt_81a2..."
}`,
          },
          stateSnapshot: {
            pkceVerified: true,
            accessTokenTtlSec: 900,
            idTokenAudience: 'client_id',
          },
        },
        {
          id: 'api-call',
          title: '5. Call Resource API with Access Token (never ID Token)',
          activeActor: 'Backend API',
          description:
            'API validates Access Token signature, issuer (iss), audience (aud === api_identifier), expiration (exp), and scopes before returning protected data.',
          stateSnapshot: {
            tokenUsed: 'access_token',
            audValidated: true,
            httpStatus: 200,
          },
        },
      ],
    },
    gotcha: {
      title: 'Accepting an OIDC ID Token as an API Bearer Token (or skipping `aud` validation)',
      symptom:
        'Any client registered with the same Identity Provider (e.g., Google or Auth0 tenant) can send its token to your backend API and impersonate users.',
      rootCause:
        'Developers confuse OIDC id_token (meant only for the frontend client to read user profile claims) with access_token (scoped for your Resource Server), or forget to verify the `aud` claim.',
      badCode: {
        language: 'ts',
        filename: 'middleware/verifyAuth.ts',
        code: `// BAD: Verifies signature only, ignores audience & token_use
const payload = jwt.verify(bearerToken, jwksPublicKey);
req.userId = payload.sub;`,
      },
      goodCode: {
        language: 'ts',
        filename: 'middleware/verifyAuth.ts',
        code: `// GOOD: Enforce issuer, exact API audience, and RS256/ES256 algorithms
const payload = jwt.verify(bearerToken, jwksPublicKey, {
  algorithms: ['RS256'],
  issuer: 'https://auth.example.com/',
  audience: 'https://api.example.com',
});
req.userId = payload.sub;`,
      },
      takeaway:
        'Always require an Access Token on backend APIs and strictly validate `alg`, `iss`, `aud`, and `exp`.',
    },
    stackBridge: {
      mern: {
        toolOrPattern: 'Auth.js / Passport OIDC / express-oauth2-jwt-bearer',
        summary:
          'SPA uses PKCE (or Next.js BFF route handlers) and Express validates JWTs via `jwks-rsa` + `express-oauth2-jwt-bearer` checking `audience` and `issuerBaseURL`.',
      },
      laravelVue: {
        toolOrPattern: 'Laravel Socialite + Passport (PKCE) / Sanctum BFF',
        summary:
          'Vue SPA runs PKCE against Laravel Passport (`Passport::tokensExpireIn`) or delegates OAuth to Laravel Socialite on the backend and uses Sanctum HTTP-only session cookies.',
      },
    },
    handsOnChecklist: [
      'Inspect the Network tab during an OAuth login and verify `code_challenge` and `code_challenge_method=S256` on `/authorize`.',
      'Confirm the `/oauth/token` exchange fails with `400 invalid_grant` if `code_verifier` is altered by 1 character.',
      'Check your API JWT middleware for explicit `audience` (`aud`) and `issuer` (`iss`) assertions.',
    ],
    interviewQuestions: [
      {
        question: 'Why did OAuth 2.1 deprecate the Implicit Flow in favor of Authorization Code + PKCE?',
        whatInterviewersLookFor:
          'Token leakage in URL fragments, browser history, Referer headers, and lack of sender-constrained code exchange.',
        modelAnswer:
          'Implicit flow returned the access token directly in the URL `#fragment`, exposing it to browser history, extensions, and open-redirect leaks without refresh token support. Authorization Code + PKCE returns only a one-time code and proves the token exchanger is the exact client that started the flow via the SHA-256 `code_verifier` check.',
      },
      {
        question: 'What is the difference between an OAuth Access Token and an OIDC ID Token?',
        whatInterviewersLookFor:
          'Clear separation of authorization (Access Token for APIs) vs authentication identity assertion (ID Token for client).',
        modelAnswer:
          'The ID Token is always a JWT meant for the client app (`aud = client_id`) proving *who* authenticated. The Access Token is meant for the Resource Server (`aud = api_identifier`), grants *what* the client can access via scopes, and does not even have to be a JWT (it can be opaque).',
      },
    ],
    relatedSlugs: ['session-vs-jwt-rotation', 'cors-csrf-xss-samesite'],
  },
];
