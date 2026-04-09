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

import { transformSearchResultUrl } from '../searchUrlTransform';

describe('transformSearchResultUrl', () => {
  // ── API docs → /developer-docs/api/ ─────────────────────────────
  describe('API docs (/docs/api/* → /developer-docs/api/*)', () => {
    it('rewrites an absolute API tag URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/api/dashboards/',
        ),
      ).toBe('https://superset.apache.org/developer-docs/api/dashboards/');
    });

    it('rewrites an absolute API endpoint URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/api/update-a-dashboard/',
        ),
      ).toBe(
        'https://superset.apache.org/developer-docs/api/update-a-dashboard/',
      );
    });

    it('rewrites an API URL with an anchor', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/api/security/#permissions',
        ),
      ).toBe(
        'https://superset.apache.org/developer-docs/api/security/#permissions',
      );
    });

    it('rewrites a relative /docs/api path', () => {
      expect(transformSearchResultUrl('/docs/api/dashboards/')).toBe(
        '/developer-docs/api/dashboards/',
      );
    });

    it('rewrites the bare /docs/api path', () => {
      expect(transformSearchResultUrl('/docs/api')).toBe('/developer-docs/api');
    });
  });

  // ── Contributing docs → /developer-docs/contributing/ ───────────
  describe('Contributing docs (/docs/contributing/* → /developer-docs/contributing/*)', () => {
    it('rewrites the contributing index', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/contributing/',
        ),
      ).toBe(
        'https://superset.apache.org/developer-docs/contributing/',
      );
    });

    it('rewrites a contributing sub-page with anchor', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/contributing/howtos/#contributing-to-documentation',
        ),
      ).toBe(
        'https://superset.apache.org/developer-docs/contributing/howtos/#contributing-to-documentation',
      );
    });

    it('rewrites a relative contributing path', () => {
      expect(
        transformSearchResultUrl('/docs/contributing/resources/'),
      ).toBe('/developer-docs/contributing/resources/');
    });
  });

  // ── Installation docs → /admin-docs/installation/ ───────────────
  describe('Installation docs (/docs/installation/* → /admin-docs/installation/*)', () => {
    it('rewrites an absolute installation URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/installation/installation-methods/',
        ),
      ).toBe(
        'https://superset.apache.org/admin-docs/installation/installation-methods/',
      );
    });

    it('rewrites the docker-compose page', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/installation/docker-compose/',
        ),
      ).toBe(
        'https://superset.apache.org/admin-docs/installation/docker-compose/',
      );
    });

    it('rewrites a relative installation path', () => {
      expect(
        transformSearchResultUrl('/docs/installation/kubernetes/'),
      ).toBe('/admin-docs/installation/kubernetes/');
    });
  });

  // ── Configuration docs → /admin-docs/configuration/ ─────────────
  describe('Configuration docs (/docs/configuration/* → /admin-docs/configuration/*)', () => {
    it('rewrites an absolute configuration URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/configuration/alerts-reports/',
        ),
      ).toBe(
        'https://superset.apache.org/admin-docs/configuration/alerts-reports/',
      );
    });

    it('rewrites a configuration URL with anchor', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/configuration/alerts-reports/#check-web-browser-and-webdriver-installation',
        ),
      ).toBe(
        'https://superset.apache.org/admin-docs/configuration/alerts-reports/#check-web-browser-and-webdriver-installation',
      );
    });

    it('rewrites a relative configuration path', () => {
      expect(
        transformSearchResultUrl('/docs/configuration/networking-settings/'),
      ).toBe('/admin-docs/configuration/networking-settings/');
    });
  });

  // ── Security docs → /admin-docs/security/ ───────────────────────
  describe('Security docs (/docs/security/* → /admin-docs/security/*)', () => {
    it('rewrites an absolute security URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/security/',
        ),
      ).toBe('https://superset.apache.org/admin-docs/security/');
    });

    it('rewrites a security sub-page', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/security/securing_superset/',
        ),
      ).toBe(
        'https://superset.apache.org/admin-docs/security/securing_superset/',
      );
    });

    it('rewrites a relative security path', () => {
      expect(transformSearchResultUrl('/docs/security/')).toBe(
        '/admin-docs/security/',
      );
    });
  });

  // ── Catch-all: general /docs/* → /user-docs/* ───────────────────
  describe('General docs (/docs/* → /user-docs/*)', () => {
    it('rewrites the docs intro page', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/intro/',
        ),
      ).toBe('https://superset.apache.org/user-docs/intro/');
    });

    it('rewrites a versioned docs URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/6.0.0/intro/',
        ),
      ).toBe('https://superset.apache.org/user-docs/6.0.0/intro/');
    });

    it('rewrites a docs URL with anchor', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/intro/#installation-and-configuration',
        ),
      ).toBe(
        'https://superset.apache.org/user-docs/intro/#installation-and-configuration',
      );
    });

    it('rewrites the databases page', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/databases/',
        ),
      ).toBe('https://superset.apache.org/user-docs/databases/');
    });

    it('rewrites a databases sub-page with anchor', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/databases/#contributing',
        ),
      ).toBe('https://superset.apache.org/user-docs/databases/#contributing');
    });

    it('rewrites a relative docs path', () => {
      expect(transformSearchResultUrl('/docs/quickstart')).toBe(
        '/user-docs/quickstart',
      );
    });

    it('rewrites the bare /docs/ path', () => {
      expect(transformSearchResultUrl('/docs/')).toBe('/user-docs/');
    });

    it('rewrites the bare /docs path (no trailing slash)', () => {
      expect(transformSearchResultUrl('/docs')).toBe('/user-docs');
    });
  });

  // ── URLs that should NOT be rewritten ───────────────────────────
  describe('URLs that should not be rewritten', () => {
    it('does not rewrite /user-docs/ URLs', () => {
      const url = 'https://superset.apache.org/user-docs/quickstart';
      expect(transformSearchResultUrl(url)).toBe(url);
    });

    it('does not rewrite /admin-docs/ URLs', () => {
      const url =
        'https://superset.apache.org/admin-docs/installation/docker-compose';
      expect(transformSearchResultUrl(url)).toBe(url);
    });

    it('does not rewrite /developer-docs/ URLs', () => {
      const url =
        'https://superset.apache.org/developer-docs/contributing/overview';
      expect(transformSearchResultUrl(url)).toBe(url);
    });

    it('does not rewrite non-docs URLs', () => {
      const url = 'https://superset.apache.org/community';
      expect(transformSearchResultUrl(url)).toBe(url);
    });

    it('does not rewrite external URLs', () => {
      const url = 'https://github.com/apache/superset';
      expect(transformSearchResultUrl(url)).toBe(url);
    });

    it('does not rewrite relative non-docs paths', () => {
      expect(transformSearchResultUrl('/community')).toBe('/community');
    });
  });

  // ── Edge cases ──────────────────────────────────────────────────
  describe('Edge cases', () => {
    it('handles URL with query parameters', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/api/dashboards/?version=6.0.0',
        ),
      ).toBe(
        'https://superset.apache.org/developer-docs/api/dashboards/?version=6.0.0',
      );
    });

    it('handles URL with both query and hash', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/intro/?ref=search#features',
        ),
      ).toBe(
        'https://superset.apache.org/user-docs/intro/?ref=search#features',
      );
    });

    it('handles relative path with query and hash', () => {
      expect(
        transformSearchResultUrl('/docs/intro?ref=search#features'),
      ).toBe('/user-docs/intro?ref=search#features');
    });

    it('handles empty string', () => {
      expect(transformSearchResultUrl('')).toBe('');
    });

    it('handles versioned installation URL', () => {
      expect(
        transformSearchResultUrl(
          'https://superset.apache.org/docs/6.0.0/installation/installation-methods/',
        ),
      ).toBe(
        'https://superset.apache.org/user-docs/6.0.0/installation/installation-methods/',
      );
    });

    it('does not double-rewrite already-correct URLs', () => {
      const url = '/admin-docs/security/';
      expect(transformSearchResultUrl(url)).toBe(url);
    });
  });
});
