import {
  ECourtsProvider,
  ECourtsCaseStatus,
  ICJSProvider,
  ICJSRecord,
  EPrisonsProvider,
  EPrisonsRecord,
  IntegrationResponse
} from '@urimai-kaavalan/types';

export class MockECourtsProvider implements ECourtsProvider {
  async getCaseStatus(cino: string): Promise<IntegrationResponse<ECourtsCaseStatus>> {
    return {
      status: 'NOT_CONFIGURED',
      provider: 'eCourts National Judicial Data Grid (NJDG)',
      data: {
        cino,
        caseNumber: 'Crl.OP/2026/1029',
        courtName: 'Principal Sessions Court, Chennai',
        nextHearingDate: '2026-08-20',
        status: 'HEARING_SCHEDULED',
      },
      message: 'OFFICIAL INTEGRATION NOT CONFIGURED — AUTHORIZATION REQUIRED',
      timestamp: new Date().toISOString(),
    };
  }
}

export class MockICJSProvider implements ICJSProvider {
  async searchPerson(name: string): Promise<IntegrationResponse<ICJSRecord[]>> {
    return {
      status: 'NOT_CONFIGURED',
      provider: 'Inter-operable Criminal Justice System (ICJS)',
      data: [
        {
          policeStation: 'B-1 North Beach PS, Chennai',
          firNo: 'FIR-2026-00421',
          arrestDate: '2026-08-01',
          accusedName: name,
        },
      ],
      message: 'OFFICIAL INTEGRATION NOT CONFIGURED — AUTHORIZATION REQUIRED',
      timestamp: new Date().toISOString(),
    };
  }
}

export class MockEPrisonsProvider implements EPrisonsProvider {
  async getPrisonerRecord(custodyNo: string): Promise<IntegrationResponse<EPrisonsRecord>> {
    return {
      status: 'NOT_CONFIGURED',
      provider: 'ePrisons National Portal',
      data: {
        prisonName: 'Central Prison Puzhal, Chennai',
        custodyNumber: custodyNo,
        admissionDate: '2026-08-02',
        status: 'JUDICIAL_CUSTODY',
      },
      message: 'OFFICIAL INTEGRATION NOT CONFIGURED — AUTHORIZATION REQUIRED',
      timestamp: new Date().toISOString(),
    };
  }
}
