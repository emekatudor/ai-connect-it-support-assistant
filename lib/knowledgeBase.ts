export interface SupportIssue {
  id: string;
  title: string;
  category: string;
  symptoms: string[];
  possibleCauses: string[];
  resolutionSteps: string[];
  escalation: string;
}

export const SUPPORT_KNOWLEDGE: SupportIssue[] = [
  {
    id: 'NET-001',
    title: 'No Internet Connectivity',
    category: 'Network',
    symptoms: [
      'Computer connects to Wi-Fi but cannot access the internet.',
      'Websites fail to load.',
    ],
    possibleCauses: [
      'Router or network outage.',
      'Incorrect network configuration.',
      'Faulty network adapter or cable.',
      'DHCP configuration problem.',
    ],
    resolutionSteps: [
      'Check whether other devices on the same network can access the internet.',
      'If no devices can connect, report a possible network or ISP outage.',
      'If only one device is affected, check its Wi-Fi connection or Ethernet cable.',
      'Restart the network adapter and reconnect to the network.',
      'Run the Windows network troubleshooter.',
      'If the problem continues, collect the device name and error details for IT support.',
    ],
    escalation:
      'Escalate persistent connectivity issues to the network support team.',
  },
  {
    id: 'ACC-001',
    title: 'Windows Sign-in Failure',
    category: 'Account Access',
    symptoms: [
      'User cannot sign in to Windows.',
      'Windows reports an incorrect username or password.',
    ],
    possibleCauses: [
      'Incorrect username or password.',
      'Keyboard layout or Caps Lock issue.',
      'Expired password.',
      'Domain connectivity problem.',
    ],
    resolutionSteps: [
      'Verify the username and check the keyboard layout.',
      'Check Caps Lock and Num Lock.',
      'Confirm that the device is connected to the organization network.',
      'Check whether the user can sign in on another authorized device.',
      'If the password is expired, follow the organization-approved password reset process.',
      'Refer persistent failures to an authorized IT administrator.',
    ],
    escalation:
      'Escalate repeated sign-in failures to the IT administrator for account and domain checks.',
  },
  {
    id: 'ACC-002',
    title: 'Active Directory Account Lockout',
    category: 'Account Access',
    symptoms: [
      'User receives an account locked message.',
      'Correct credentials are rejected after repeated failed attempts.',
    ],
    possibleCauses: [
      'Repeated incorrect password attempts.',
      'Old credentials saved in a service or application.',
      'Mapped network drives using outdated credentials.',
      'Multiple devices attempting authentication with an old password.',
    ],
    resolutionSteps: [
      'Confirm the user identity through the approved verification process.',
      'Ask whether the user recently changed their password.',
      'Check whether other devices or applications may be using old credentials.',
      'Refer the account lockout to an authorized Active Directory administrator.',
      'The administrator can review relevant security events and unlock the account if appropriate.',
      'Verify successful sign-in after the authorized action.',
    ],
    escalation:
      'Account unlocking and Active Directory changes must be performed by an authorized administrator.',
  },
  {
    id: 'NET-002',
    title: 'DNS Name Resolution Failure',
    category: 'Network',
    symptoms: [
      'Websites or internal services cannot be reached by hostname.',
      'A service works by IP address but not by its hostname.',
    ],
    possibleCauses: [
      'Incorrect DNS server configuration.',
      'DNS server unavailable.',
      'Incorrect or outdated DNS records.',
      'DNS cache issues.',
    ],
    resolutionSteps: [
      'Check whether the device has the correct organizational DNS server configured.',
      'Confirm that the device has network connectivity.',
      'Ask whether the problem affects other devices.',
      'An authorized technician can use nslookup to investigate name resolution.',
      'If appropriate, the technician can flush the local DNS cache.',
      'Escalate persistent failures to the network administrator.',
    ],
    escalation:
      'Escalate suspected DNS server or record problems to the network administrator.',
  },
  {
    id: 'SYS-001',
    title: 'Slow Computer Performance',
    category: 'System Performance',
    symptoms: [
      'Windows starts slowly.',
      'Applications freeze or take a long time to open.',
      'The computer responds slowly to user input.',
    ],
    possibleCauses: [
      'Too many applications running.',
      'Insufficient available memory or disk space.',
      'Background processes consuming system resources.',
      'Pending updates.',
    ],
    resolutionSteps: [
      'Ask when the performance problem started.',
      'Check Task Manager for unusually high CPU, memory, or disk usage.',
      'Close unnecessary applications.',
      'Check available disk space.',
      'Review pending Windows updates.',
      'Restart the computer if appropriate and check whether performance improves.',
      'Escalate persistent performance problems for further diagnosis.',
    ],
    escalation:
      'Escalate persistent issues to desktop support for hardware and software diagnostics.',
  },
];

export function searchSupportIssues(query: string): SupportIssue[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  if (terms.length === 0) {
    return SUPPORT_KNOWLEDGE;
  }

  return SUPPORT_KNOWLEDGE
    .map((issue) => {
      const searchableText = [
        issue.id,
        issue.title,
        issue.category,
        ...issue.symptoms,
        ...issue.possibleCauses,
      ].join(' ').toLowerCase();

      const score = terms.reduce(
        (total, term) => total + (searchableText.includes(term) ? 1 : 0),
        0,
      );

      return { issue, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.issue);
}
