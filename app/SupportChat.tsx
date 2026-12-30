'use client';

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import {
  AiChatPanel,
  AiConnectProvider,
} from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '../lib/chatPolicy';

function createClient() {
  return new AiConnect({
    siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY,
  });
}

export function SupportChat() {
  const [client] = useState(createClient);

  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPanel
        mcp="/api/mcp"
        system={chatPolicy.instructions}
        guards={chatPolicy}
        title="EmekaTech IT Support Assistant"
        suggestions={chatPolicy.sampleQuestions}
        toolLabels={{
          search_support_knowledge: 'Searching IT support knowledge',
        }}
        credit
      />
    </AiConnectProvider>
  );
}
