export interface CardTilt {
  rotateX: number;
  rotateY: number;
  spotX: number;
  spotY: number;
}

export interface ToolProductionNote {
  name: string;
  category: string;
  roles: string[];
  summary: string;
}

const DEFAULT_TILT: CardTilt = {
  rotateX: 0,
  rotateY: 0,
  spotX: 50,
  spotY: 50,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundToTwo(value: number): number {
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Computes subtle 3D tilt angles and normalized specular spotlight coordinates
 * for a pointer position inside a card's bounding box.
 */
export function computeCardTilt(
  x: number,
  y: number,
  width: number,
  height: number,
  maxDeg = 7
): CardTilt {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return {...DEFAULT_TILT};
  }
  const nx = clamp(x / width, 0, 1);
  const ny = clamp(y / height, 0, 1);
  const rotateY = (nx - 0.5) * 2 * maxDeg;
  const rotateX = (0.5 - ny) * 2 * maxDeg;
  return {
    rotateX: roundToTwo(rotateX),
    rotateY: roundToTwo(rotateY),
    spotX: roundToTwo(nx * 100),
    spotY: roundToTwo(ny * 100),
  };
}

/**
 * Toggles the active tool selection: clicking the currently selected tool
 * closes the note panel; clicking another tool switches to it.
 */
export function toggleSelectedTool(current: string | null, clicked: string): string | null {
  return current === clicked ? null : clicked;
}

/**
 * Grounded production usage notes derived directly from Nirmal's career experience.
 */
export const TOOL_PRODUCTION_NOTES: Record<string, ToolProductionNote> = {
  AWS: {
    name: 'AWS',
    category: 'Cloud Platform',
    roles: ['Cryptoworth', 'Sysco LABS'],
    summary:
      'Operated production workloads across EC2, RDS, and SQS, investigated reliability incidents, and structured environment-aware monitoring between prod and non-prod accounts.',
  },
  Azure: {
    name: 'Azure',
    category: 'Cloud Platform',
    roles: ['Sitecore', 'IFS'],
    summary:
      'Troubleshoots SaaS production infrastructure and Kubernetes clusters in Azure, and provisioned cloud resources declaratively with Terraform.',
  },
  Python: {
    name: 'Python',
    category: 'Automation & Scripting',
    roles: ['IFS', 'Sitecore'],
    summary:
      'Built automation scripts to upgrade Prometheus exporters, trigger CI/CD deployment pipelines, and eliminate repetitive operational toil.',
  },
  Terraform: {
    name: 'Terraform',
    category: 'Infrastructure as Code',
    roles: ['IFS', 'Sysco LABS'],
    summary:
      'Automated Azure infrastructure provisioning and codified Datadog monitoring resources so alert definitions stay version-controlled and repeatable.',
  },
  Helm: {
    name: 'Helm',
    category: 'Kubernetes Packaging',
    roles: ['Sitecore', 'Cloud Projects'],
    summary:
      'Packages, configures, and manages versioned Kubernetes application releases and observability stacks across environments.',
  },
  Nutanix: {
    name: 'Nutanix',
    category: 'Infrastructure & Monitoring',
    roles: ['Sysco LABS'],
    summary:
      'Integrated Nutanix cluster and IPMI metrics into Datadog through custom SNMP MIB mapping for full-stack hardware and cluster visibility.',
  },
  Docker: {
    name: 'Docker',
    category: 'Containers',
    roles: ['Sitecore', 'IFS'],
    summary:
      'Builds, inspects, and troubleshoots containerized services and runtime images supporting reliable SaaS deployments.',
  },
  ServiceNow: {
    name: 'ServiceNow',
    category: 'Incident & Change Operations',
    roles: ['Sitecore', 'IFS'],
    summary:
      'Coordinates Level 2/Level 3 incident response, change tracking, and SLA-aligned escalation workflows across cross-functional engineering teams.',
  },
  Ansible: {
    name: 'Ansible',
    category: 'Configuration Management',
    roles: ['IFS'],
    summary:
      'Automated Nagios NCPA monitoring agent rollouts across server fleets to standardize setup and cut manual deployment effort.',
  },
  Kubernetes: {
    name: 'Kubernetes',
    category: 'Container Orchestration',
    roles: ['Sitecore'],
    summary:
      'Monitors and troubleshoots production SaaS workloads, pod health, rollouts, and cluster-level operational issues in Azure.',
  },
  Prometheus: {
    name: 'Prometheus',
    category: 'Metrics & Alerting',
    roles: ['IFS'],
    summary:
      'Maintained central platform monitoring, automated exporter version upgrades, expanded coverage, and managed customer environment offboarding.',
  },
  Linux: {
    name: 'Linux',
    category: 'Systems Administration',
    roles: ['Sitecore', 'Cryptoworth', 'IFS', 'Sysco LABS'],
    summary:
      'Daily foundation for server diagnostics, log collection pipelines, shell troubleshooting, and production performance investigation.',
  },
  Datadog: {
    name: 'Datadog',
    category: 'Observability & APM',
    roles: ['Sysco LABS'],
    summary:
      'Engineered dashboards, network performance monitors, synthetic browser tests, Nutanix SNMP integrations, and Database Monitoring evaluations.',
  },
  Grafana: {
    name: 'Grafana',
    category: 'Visualization & Dashboards',
    roles: ['IFS', 'Cloud Projects'],
    summary:
      'Builds actionable time-series dashboards pairing Prometheus metrics and logs to spot regressions quickly during incident triage.',
  },
};

export function getToolNote(toolName: string): ToolProductionNote | null {
  return TOOL_PRODUCTION_NOTES[toolName] ?? null;
}
