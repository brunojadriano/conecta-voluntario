export type Role = 'ORGANIZATION' | 'VOLUNTEER';

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
};

export type Opportunity = {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  volunteersNeeded: number;
  contact: string;
};

export type Interest = {
  id: string;
  opportunityId: string;
  volunteerId: string;
};
