# AI Connect IT Support Assistant

An AI-powered IT Support Assistant built with **TensorPass AI Connect**, Next.js, React, TypeScript, and the Model Context Protocol (MCP).

**Live Demo:** https://ai-connect-it-support-assistant.vercel.app/

**GitHub Repository:** https://github.com/emekatudor/ai-connect-it-support-assistant

## Project Overview

This project demonstrates an AI-powered IT service desk assistant for EmekaTech Solutions.

Users describe their technical problems in natural language. The AI assistant searches a structured IT troubleshooting knowledge base through an MCP tool and provides guided troubleshooting recommendations.

The assistant is designed to make technical support guidance accessible while maintaining appropriate security boundaries.

It does not directly access or modify user devices or accounts.

## Key Features

- AI-powered conversational IT support.
- TensorPass AI Connect integration.
- Model Context Protocol (MCP) server endpoint.
- Searchable IT troubleshooting knowledge base.
- Guided troubleshooting recommendations.
- Security-conscious support instructions.
- Escalation guidance for issues requiring administrator intervention.
- Responsive web interface.
- Production deployment using Vercel.

## Supported IT Scenarios

| ID | Category | Support Scenario |
|---|---|---|
| NET-001 | Networking | No Internet Connectivity |
| ACC-001 | Account Management | Windows Sign-in Failure |
| ACC-002 | Account Management | Active Directory Account Lockout |
| NET-002 | Networking | DNS Name Resolution Failure |
| SYS-001 | System Support | Slow Computer Performance |

Each knowledge-base entry contains symptoms, possible causes, resolution steps, and escalation guidance.

## How It Works

1. A user describes an IT problem in the chat interface.
2. TensorPass AI Connect manages the AI conversation.
3. The assistant invokes the `search_support_knowledge` MCP tool.
4. The MCP endpoint searches the IT troubleshooting knowledge base.
5. Relevant results are returned to the assistant.
6. The assistant explains the findings and provides troubleshooting guidance.

## Architecture

```text
User
  |
  v
Next.js Web Application
  |
  v
TensorPass AI Connect
  |
  v
MCP Endpoint (/api/m

## Application Screenshots

### Application Homepage

![AI Connect IT Support Assistant Homepage](public/support-assistant-homepage.png)

### AI-Powered Knowledge Search

This screenshot demonstrates the assistant searching its IT support knowledge base through the MCP tool integration.

![AI Connect IT Support Assistant Knowledge Search](public/support-assistant-mcp-search.png)