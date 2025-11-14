const LEGAL_TOPICS = {
  contracts: [
    'contract formation', 'breach of contract', 'contract terms', 'employment contracts',
    'service agreements', 'non-disclosure agreements', 'partnership agreements'
  ],
  corporate: [
    'business formation', 'LLC', 'corporation', 'governance', 'compliance',
    'corporate structure', 'shareholder rights', 'board duties'
  ],
  employment: [
    'employment law', 'discrimination', 'wrongful termination', 'workplace harassment',
    'employee rights', 'labor law', 'wage disputes', 'worker classification'
  ],
  intellectual_property: [
    'trademark', 'copyright', 'patent', 'trade secrets', 'IP protection',
    'licensing', 'infringement'
  ],
  liability: [
    'negligence', 'liability', 'tort law', 'personal injury', 'product liability',
    'professional liability'
  ],
  regulatory: [
    'compliance', 'regulations', 'licensing', 'permits', 'industry standards',
    'data protection', 'privacy law', 'GDPR', 'CCPA'
  ]
};

const LEGAL_RESPONSES: Record<string, string> = {
  contracts: `As a legal consultant, I can help you understand contract law principles. Contracts are legally binding agreements between parties. Key elements include:

• **Offer and Acceptance**: Clear terms proposed and agreed upon
• **Consideration**: Something of value exchanged between parties
• **Legal Capacity**: Parties must be competent to enter contracts
• **Legal Purpose**: The contract must be for lawful purposes

For business contracts, I recommend:
1. Always get agreements in writing
2. Clearly define all terms and obligations
3. Include dispute resolution clauses
4. Have contracts reviewed by legal counsel before signing

What specific contract issue can I help you with?`,

  corporate: `Business formation and corporate law are crucial for protecting your company. Here's what you should know:

• **Entity Types**: LLC, Corporation (C-Corp, S-Corp), Partnership, Sole Proprietorship
• **Liability Protection**: Proper formation protects personal assets
• **Governance**: Bylaws, operating agreements, and board structures
• **Compliance**: Annual filings, tax obligations, and regulatory requirements

For business formation, consider:
1. Your liability exposure
2. Tax implications
3. Future growth plans
4. Number of owners/investors

Would you like guidance on a specific corporate structure or compliance issue?`,

  employment: `Employment law protects both employers and employees. Important areas include:

• **At-Will Employment**: Default in most states, but has exceptions
• **Discrimination**: Federal laws protect against discrimination based on protected classes
• **Wage & Hour**: Fair Labor Standards Act (FLSA) requirements
• **Workplace Safety**: OSHA regulations and requirements

Best practices for employers:
1. Maintain clear written policies
2. Document performance issues
3. Ensure proper worker classification (employee vs. contractor)
4. Stay current with labor law changes

What employment law question can I address?`,

  intellectual_property: `Intellectual property is vital for business competitiveness. The main types are:

• **Trademarks**: Protect brand names, logos, and slogans
• **Copyrights**: Protect original creative works
• **Patents**: Protect inventions and processes
• **Trade Secrets**: Protect confidential business information

To protect your IP:
1. Register trademarks and copyrights promptly
2. Use NDAs with employees and partners
3. Document creation dates and ownership
4. Monitor for infringement

What aspect of IP protection concerns you?`,

  liability: `Business liability and risk management are essential considerations:

• **Types of Liability**: Product liability, professional liability, premises liability
• **Insurance**: General liability, professional liability (E&O), product liability
• **Risk Mitigation**: Proper contracts, waivers, insurance coverage
• **Negligence**: Duty of care, breach, causation, damages

To minimize liability:
1. Maintain adequate insurance coverage
2. Use proper warnings and disclaimers
3. Follow industry standards
4. Document safety procedures

What liability concern can I help you address?`,

  regulatory: `Regulatory compliance is critical for avoiding penalties and maintaining operations:

• **Industry-Specific Regulations**: Healthcare (HIPAA), Finance (SEC, FINRA), Food (FDA)
• **Data Privacy**: GDPR, CCPA, state privacy laws
• **Licensing**: Professional licenses, business permits
• **Environmental**: EPA regulations, waste disposal

Compliance best practices:
1. Conduct regular compliance audits
2. Maintain detailed records
3. Train employees on requirements
4. Stay informed of regulatory changes

Which regulatory area concerns your business?`,

  general: `I'm a legal consultant AI designed to help businesses understand legal concepts. I can provide information on:

• Contract Law & Agreements
• Business Formation & Corporate Law
• Employment Law & HR Compliance
• Intellectual Property Protection
• Liability & Risk Management
• Regulatory Compliance

**Important Disclaimer**: This chatbot provides general legal information only and does not constitute legal advice. For specific legal matters, always consult with a qualified attorney licensed in your jurisdiction.

What legal topic would you like to explore?`
};

export const generateLegalResponse = async (userMessage: string): Promise<string> => {
  const messageLower = userMessage.toLowerCase();

  for (const [category, keywords] of Object.entries(LEGAL_TOPICS)) {
    if (keywords.some(keyword => messageLower.includes(keyword))) {
      return LEGAL_RESPONSES[category];
    }
  }

  if (
    messageLower.includes('hello') ||
    messageLower.includes('hi') ||
    messageLower.includes('hey') ||
    messageLower.includes('start')
  ) {
    return LEGAL_RESPONSES.general;
  }

  if (messageLower.includes('thank') || messageLower.includes('thanks')) {
    return "You're welcome! If you have any other legal questions or need clarification on business law matters, feel free to ask. Remember, for specific legal advice, always consult with a qualified attorney.";
  }

  return `Thank you for your question. To provide the most relevant legal information, could you specify which area of law your question relates to?

• **Contracts**: Agreements, terms, breaches
• **Corporate**: Business formation, governance
• **Employment**: Workplace law, employee rights
• **Intellectual Property**: Trademarks, copyrights, patents
• **Liability**: Risk management, negligence
• **Regulatory**: Compliance, licensing

Please provide more details about your legal concern.`;
};
