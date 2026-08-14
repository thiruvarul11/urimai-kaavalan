export interface IntegrationResponse<T = unknown> {
  status: 'CONFIGURED' | 'NOT_CONFIGURED' | 'AUTHORIZATION_REQUIRED';
  provider: string;
  data: T | null;
  message: string;
  timestamp: string;
}

export interface ECourtsCaseStatus {
  cino: string;
  caseNumber: string;
  courtName: string;
  nextHearingDate?: string;
  status: string;
}

export interface ICJSRecord {
  policeStation: string;
  firNo: string;
  arrestDate: string;
  accusedName: string;
}

export interface EPrisonsRecord {
  prisonName: string;
  custodyNumber: string;
  admissionDate: string;
  status: string;
}

export interface ECourtsProvider {
  getCaseStatus(cino: string): Promise<IntegrationResponse<ECourtsCaseStatus>>;
}

export interface ICJSProvider {
  searchPerson(name: string, district: string): Promise<IntegrationResponse<ICJSRecord[]>>;
}

export interface EPrisonsProvider {
  getPrisonerRecord(custodyNo: string): Promise<IntegrationResponse<EPrisonsRecord>>;
}

export interface PoliceProvider {
  getFIRDetails(firNo: string, psCode: string): Promise<IntegrationResponse<unknown>>;
}

export interface DLSAProvider {
  getAssignedPanelLawyer(caseId: string): Promise<IntegrationResponse<unknown>>;
}
