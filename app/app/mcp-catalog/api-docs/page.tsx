import type { Metadata } from 'next';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

import constants from '@constants';

export const metadata: Metadata = {
  title: 'MCP Catalog API Documentation',
  description:
    'Interactive OpenAPI documentation for the Archestra MCP Catalog API: search MCP servers, fetch server details, categories, and quality badges.',
  alternates: {
    canonical: `${constants.website.urls.mcpCatalog}/api-docs`,
  },
};

export default function ApiDocsPage() {
  return <SwaggerUI url="/mcp-catalog/api/docs" tryItOutEnabled={true} filter={true} />;
}
