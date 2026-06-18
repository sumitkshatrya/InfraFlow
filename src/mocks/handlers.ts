import { rest } from 'msw';
import type { AppGraphPayload, AppSummary } from '../types';

const apps: AppSummary[] = [
  {
    id: 'app-01',
    name: 'Customer Portal',
    description: 'Public-facing storefront and user dashboard.',
    owner: 'Design System'
  },
  {
    id: 'app-02',
    name: 'Orders API',
    description: 'Order processing and fulfillment service mesh.',
    owner: 'Platform Team'
  },
  {
    id: 'app-03',
    name: 'Billing Engine',
    description: 'Payments, invoicing, and metrics pipeline.',
    owner: 'Finance Squad'
  }
];

const graphs: Record<string, AppGraphPayload> = {
  'app-01': {
    nodes: [
      {
        id: 'frontend',
        position: { x: 0, y: 0 },
        type: 'service',
        data: {
          id: 'frontend',
          name: 'Frontend',
          status: 'Healthy',
          value: 28,
          description: 'Client web portal responsible for rendering customer journeys.'
        }
      },
      {
        id: 'gateway',
        position: { x: 260, y: 80 },
        type: 'service',
        data: {
          id: 'gateway',
          name: 'API Gateway',
          status: 'Degraded',
          value: 60,
          description: 'Proxy for service authorization, routing, and rate limits.'
        }
      },
      {
        id: 'database',
        position: { x: 520, y: 160 },
        type: 'service',
        data: {
          id: 'database',
          name: 'Database',
          status: 'Healthy',
          value: 14,
          description: 'Primary transactional database with read replicas.'
        }
      }
    ],
    edges: [
      { id: 'e-frontend-gateway', source: 'frontend', target: 'gateway', animated: true },
      { id: 'e-gateway-database', source: 'gateway', target: 'database', animated: true }
    ]
  },
  'app-02': {
    nodes: [
      {
        id: 'ingest',
        position: { x: 0, y: 40 },
        type: 'service',
        data: {
          id: 'ingest',
          name: 'Ingest Service',
          status: 'Healthy',
          value: 42,
          description: 'Accepts external orders and routes them to fulfillment logic.'
        }
      },
      {
        id: 'processor',
        position: { x: 280, y: 120 },
        type: 'service',
        data: {
          id: 'processor',
          name: 'Processor',
          status: 'Down',
          value: 73,
          description: 'Processes orders, payments, and inventory validation.'
        }
      },
      {
        id: 'cache',
        position: { x: 560, y: 40 },
        type: 'service',
        data: {
          id: 'cache',
          name: 'Cache',
          status: 'Degraded',
          value: 19,
          description: 'Fast in-memory cache for order lookups and session data.'
        }
      }
    ],
    edges: [
      { id: 'e-ingest-processor', source: 'ingest', target: 'processor', animated: true },
      { id: 'e-processor-cache', source: 'processor', target: 'cache' }
    ]
  },
  'app-03': {
    nodes: [
      {
        id: 'collector',
        position: { x: 20, y: 20 },
        type: 'service',
        data: {
          id: 'collector',
          name: 'Collector',
          status: 'Healthy',
          value: 33,
          description: 'Telemetry ingestion and billing event capture.'
        }
      },
      {
        id: 'processor',
        position: { x: 300, y: 120 },
        type: 'service',
        data: {
          id: 'processor',
          name: 'Billing Processor',
          status: 'Healthy',
          value: 57,
          description: 'Calculates invoices and service usage charges.'
        }
      },
      {
        id: 'report',
        position: { x: 580, y: 220 },
        type: 'service',
        data: {
          id: 'report',
          name: 'Reporting',
          status: 'Degraded',
          value: 11,
          description: 'Generates financial reports and CSV exports.'
        }
      }
    ],
    edges: [
      { id: 'e-collector-processor', source: 'collector', target: 'processor' },
      { id: 'e-processor-report', source: 'processor', target: 'report', animated: true }
    ]
  }
};

export const handlers = [
  rest.get('/api/apps', (req, res, ctx) => {
    return res(
      ctx.delay(400),
      ctx.status(200),
      ctx.json(apps)
    );
  }),

  rest.get('/api/apps/:appId/graph', (req, res, ctx) => {
    const { appId } = req.params;
    
    if (!appId) {
      return res(
        ctx.status(400),
        ctx.json({ error: 'App ID is required' })
      );
    }
    
    const graph = graphs[appId as string];
    if (!graph) {
      return res(
        ctx.status(404),
        ctx.json({ error: 'Graph not found', appId })
      );
    }
    
    return res(
      ctx.delay(400),
      ctx.status(200),
      ctx.json(graph)
    );
  })
];
