const { INodeType, INodeTypeDescription, INodeExecutionData, INodeProperties, NodeConnectionType, NodeCredentialType } from 'n8n-workflow';

export class BankAIAssistantNodeType implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Bank AI Assistant',
    name: 'bankAiAssistant',
    group: ['transform'],
    version: 1,
    description: 'Send messages to Bank AI Assistant and get responses',
    defaults: {
      name: 'Bank AI Assistant',
    },
    credentials: [
      {
        name: 'bankAiAssistant',
        required: true,
        type: NodeCredentialType.Basic,
        displayOptions: {
          show: {
            authentication: 'basic',
          },
        },
        fields: [
          {
            displayName: 'API URL',
            name: 'apiUrl',
            type: 'string',
            default: 'http://localhost:3000',
            required: true,
            description: 'The URL of the Bank AI Assistant API',
          },
          {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            default: '',
            required: false,
            typeOptions: {
              password: true,
            },
            description: 'Optional API key for authentication',
          },
        ],
      },
    ],
    inputs: [NodeConnectionType.Main],
    outputs: [NodeConnectionType.Main],
    properties: [
      {
        displayName: 'Action',
        name: 'action',
        type: 'options',
        options: [
          {
            name: 'Send Message',
            value: 'sendMessage',
          },
          {
            name: 'Get Health Status',
            value: 'health',
          },
        ],
        default: 'sendMessage',
        description: 'The action to perform',
      },
      {
        displayName: 'Message',
        name: 'message',
        type: 'string',
        default: '',
        displayOptions: {
          show: {
            action: 'sendMessage',
          },
        },
        description: 'The message to send to the AI assistant',
        required: true,
      },
      {
        displayName: 'Customer ID',
        name: 'customerId',
        type: 'string',
        default: '',
        displayOptions: {
          show: {
            action: 'sendMessage',
          },
        },
        description: 'The customer identifier',
      },
    ],
  };

  async execute(this: INodeType): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      try {
        const action = this.getNodeParameter('action', i) as string;
        const apiUrl = this.getCredentials('bankAiAssistant').apiUrl as string;
        const apiKey = this.getCredentials('bankAiAssistant').apiKey as string;

        const headers: { [key: string]: string } = {
          'Content-Type': 'application/json',
        };

        if (apiKey) {
          headers['Authorization'] = `Bearer ${apiKey}`;
        }

        let response: any;

        if (action === 'sendMessage') {
          const message = this.getNodeParameter('message', i) as string;
          const customerId = this.getNodeParameter('customerId', i) as string;

          const requestBody = {
            message,
            customerId: customerId || `customer-${Date.now()}`,
          };

          response = await axios.post(`${apiUrl}/chat`, requestBody, { headers });

        } else if (action === 'health') {
          response = await axios.get(`${apiUrl}/health`, { headers });
        }

        returnData.push({
          json: {
            success: true,
            response: response.data,
            timestamp: new Date().toISOString(),
          },
        });

      } catch (error) {
        returnData.push({
          json: {
            success: false,
            error: error.message,
            timestamp: new Date().toISOString(),
          },
        });
      }
    }

    return [returnData];
  }
}

import axios from 'axios';