export interface Submission {
    sn: string;
    houseNumber: string;
    state: string;
    lga: string;
    dateForm: string;
  }
  
  export type SubmissionUser = {
    sn: string;
    enumeratorName: string;
    phoneNumber: string;
    gender: string;
    userID: string;
    id: string;
    password: string;
    dateCreated: string;
    houseNumber?: string;
    state?: string;
    lga?: string;
      dateForm?: string;
      action?: string;
  };
  export interface SubmissionCredential {
      sn: string;
      enumeratorName: string;
    phoneNumber: string;
    gender: string;
    userID: string;
    enumerator: string;
    userId: string;
    password: string;
    state: string;
    lga: string;
    dateForm: string;
  }
  
  
  export interface DashboardStats {
    totalSubmissions: number;
    totalPregnantWomen: number;
    totalHouseholds: number;
    totalEnumerators: number;
  }