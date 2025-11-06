import { ISuccessResponse } from "../general.interface";

export interface IIEVSurveyPayload {
  enumerator: {
    name: string;
    phoneNumber: string;
    teamCode: string;
  };
  settlement: {
    state: string;
    lga: string;
    ward: string;
    settlement: string;
  };
  household: {
    houseNumber: string;
    houseHoldNumber: string;
    consent: string;
    reasonForNonConsent: string;
    nameofHouseHoldHead: string;
    houseHoldHeadPhoneNumber: string;
    numberOfWomenAged15to49InHousehold: number;
    numberOfPregnantWomenInHousehold: number;
    numberOfGirlsAged9to14InTheHousehold: number;
    numberOfU5ChildrenInTheHousehold: number;
  };
  children: {
    name: string;
    dateOfBirth: string; // ISO format date string
    age: string;
    sex: string;
    receivedPolioVaccineBefore: string;
    receivedRoutineVaccineBefore: string;
    hasRIVaccinationCard: string;
    antigensReceived: string[];
    howManyVisitsHasChildHad: number;
    lastVaccinationSites: string[];
    primaryCareGiverName: string;
    relationshipOfCaregiverToChild: string;
    careGiverPhoneNumber: string;
  }[];
  pregnantWomen: {
    name: string;
    hasTheWomanVisitedHealthFacilityForANC: string;
    numberOFAncVisits: number;
    phoneNumberOfPregnantWoman: string;
  }[];
  latitude: number;
  longitude: number;
  submittedBy: string; // UUID
}
interface IPaginationData {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}
export type GetAllIEVSurveyResponse = {
  result: IIEVSurveyPayload[];
  pagination: IPaginationData;
} & ISuccessResponse;
