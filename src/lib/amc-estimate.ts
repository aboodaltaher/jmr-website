// AMC estimator maths for /ac-amc-dubai. Reads only the plan's `from` (AED per machine, per visit,
// excl. VAT) and `visits` (scheduled visits a year) from prices.amcPlans — no other figure.

export interface AmcPlanPrice {
  name: string;
  visits: string;
  from: number;
}

export interface AmcEstimate {
  machines: number;
  plan: string;
  visits: number;
  perVisit: number;
  /** machines × visits × perVisit, AED per year, excl. VAT. */
  total: number;
}

export const MAX_MACHINES = 100;

/** Window event the AMC form listens for, so the estimator's "Request this AMC" fills in machines and plan. */
export const AMC_PREFILL_EVENT = "amc:prefill";
export type AmcPrefill = { machines: number; plan: string; visits: number };

/** Annual "from" price for a number of machines on a plan; null for an invalid input. */
export function estimateAmc(plans: AmcPlanPrice[], planName: string, machines: number): AmcEstimate | null {
  const plan = plans.find((p) => p.name === planName);
  const visits = Number(plan?.visits);
  if (!plan || !Number.isInteger(visits) || visits < 1) return null;
  if (!Number.isInteger(machines) || machines < 1 || machines > MAX_MACHINES) return null;
  return { machines, plan: plan.name, visits, perVisit: plan.from, total: machines * visits * plan.from };
}

/** 3840 → "3,840" (fixed locale so server and client render the same text). */
export const formatAed = (n: number): string => new Intl.NumberFormat("en-US").format(n);
