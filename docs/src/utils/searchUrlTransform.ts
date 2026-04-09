/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * Transforms stale Algolia search result URLs from the old /docs/ path
 * structure to the current multi-section routing paths.
 *
 * The Algolia DocSearch index may contain URLs crawled before the docs
 * were restructured into separate sections:
 *   - /user-docs/   (general user documentation)
 *   - /admin-docs/  (installation, configuration, security)
 *   - /developer-docs/ (contributing, API, extensions)
 *
 * This function rewrites those stale /docs/* URLs so that search result
 * links resolve correctly instead of producing 404 errors.
 */

// Prefixes that map old /docs/<section>/... paths to new route bases.
// Order matters: more specific prefixes must come before the catch-all.
const PATH_REWRITES: ReadonlyArray<{ prefix: string; target: string }> = [
  // API docs moved to developer-docs
  { prefix: '/docs/api/', target: '/developer-docs/api/' },
  { prefix: '/docs/api', target: '/developer-docs/api' },

  // Contributing docs moved to developer-docs
  { prefix: '/docs/contributing/', target: '/developer-docs/contributing/' },
  { prefix: '/docs/contributing', target: '/developer-docs/contributing' },

  // Installation docs moved to admin-docs
  { prefix: '/docs/installation/', target: '/admin-docs/installation/' },
  { prefix: '/docs/installation', target: '/admin-docs/installation' },

  // Configuration docs moved to admin-docs
  { prefix: '/docs/configuration/', target: '/admin-docs/configuration/' },
  { prefix: '/docs/configuration', target: '/admin-docs/configuration' },

  // Security docs moved to admin-docs
  { prefix: '/docs/security/', target: '/admin-docs/security/' },
  { prefix: '/docs/security', target: '/admin-docs/security' },

  // Everything else under /docs/ goes to /user-docs/
  { prefix: '/docs/', target: '/user-docs/' },
  { prefix: '/docs', target: '/user-docs' },
];

/**
 * Rewrites a single URL path from the old /docs/ structure to the new
 * multi-section paths. Returns the original path unchanged if it does
 * not start with /docs/ or if it already uses the new structure.
 */
export function transformSearchResultUrl(url: string): string {
  // Extract the pathname from absolute URLs
  let pathname: string;
  let origin = '';

  try {
    const parsed = new URL(url);
    pathname = parsed.pathname;
    origin = parsed.origin;
    // Preserve hash and search params
    const suffix = parsed.search + parsed.hash;

    for (const { prefix, target } of PATH_REWRITES) {
      if (pathname === prefix || pathname.startsWith(prefix)) {
        const rest = pathname.slice(prefix.length);
        return origin + target + rest + suffix;
      }
    }
    return url;
  } catch {
    // Not an absolute URL, treat as a relative path
    pathname = url;
  }

  // Handle relative paths
  const hashIdx = pathname.indexOf('#');
  const searchIdx = pathname.indexOf('?');
  const suffixStart = Math.min(
    hashIdx >= 0 ? hashIdx : pathname.length,
    searchIdx >= 0 ? searchIdx : pathname.length,
  );
  const basePath = pathname.slice(0, suffixStart);
  const suffix = pathname.slice(suffixStart);

  for (const { prefix, target } of PATH_REWRITES) {
    if (basePath === prefix || basePath.startsWith(prefix)) {
      const rest = basePath.slice(prefix.length);
      return target + rest + suffix;
    }
  }

  return url;
}
