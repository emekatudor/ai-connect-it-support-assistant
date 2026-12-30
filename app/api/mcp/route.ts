import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  WebStandardStreamableHTTPServerTransport,
} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { checkToolResult } from '@tensorpass/aiconnect/guards';
import { z } from 'zod';
import { searchSupportIssues } from '../../../lib/knowledgeBase';
import { chatPolicy } from '../../../lib/chatPolicy';

const MAX_BODY_BYTES = 16_384;
const READ_ONLY = {
  readOnlyHint: true,
  openWorldHint: false,
};

const text = (value: string, isError = false) => ({
  content: [{ type: 'text' as const, text: value }],
  isError,
});

const checked = (value: string) => (
  checkToolResult(value, chatPolicy).ok
    ? text(value)
    : text('This result is not available.', true)
);

function supportServer(): McpServer {
  const server = new McpServer({
    name: 'emekatech-it-support',
    version: '0.1.0',
  });

  server.registerTool(
    'search_support_knowledge',
    {
      title: 'Search IT troubleshooting knowledge',
      description:
        'Search the EmekaTech Solutions IT support knowledge base. '
        + 'Returns matching issue titles, symptoms, possible causes, '
        + 'resolution steps and escalation guidance as JSON. '
        + 'Always search before giving troubleshooting advice. '
        + 'Use a concise description of the reported problem.',
      inputSchema: {
        query: z.string()
          .trim()
          .min(2)
          .max(300)
          .describe('A short description of the IT problem or symptoms.'),
      },
      annotations: READ_ONLY,
    },
    async ({ query }) => {
      const results = searchSupportIssues(query);
      return checked(JSON.stringify(results));
    },
  );

  return server;
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(
    request.headers.get('content-length') || 0,
  );

  if (contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { error: 'Request body too large' },
      { status: 413 },
    );
  }

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });

  await supportServer().connect(transport);
  return transport.handleRequest(request);
}

function methodNotAllowed(): Response {
  return Response.json(
    { error: 'Method not allowed' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
