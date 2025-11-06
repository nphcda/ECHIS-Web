interface YesNoCount {
  yes: number;
  no: number;
}
interface AverageCount {
  count: number;
  total: number;
}

interface GenderCount {
  male: number;
  female: number;
}

interface StateData {
  state: string;
  count: number;
  total: number;
}

export interface AnalyticsData {
  consent: YesNoCount;
  numberOfWomenAged15to49InHousehold: AverageCount;
  numberOfPregnantWomenInHousehold: AverageCount;
  numberOfU5ChildrenInTheHousehold: AverageCount;
  numberOfGirlsAged9to14InTheHousehold: AverageCount;
  sexOfChild: GenderCount;
  receivedPolioVaccineBefore: YesNoCount;
  receivedRoutineVaccineBefore: YesNoCount;
  hasRIVaccinationCard: YesNoCount;
  ieVstates: StateData[];
}
