export const abCableSizes = [10, 16, 25, 35, 50, 70, 95, 120] as const;

export type AbCableSize = (typeof abCableSizes)[number];

export type AbCableConfiguration = {
  id: string;
  name: string;
  designation: string;
  conductorCount: number;
  phaseSize: string;
  neutralSize: string;
  messengerSize: string;
  streetLightSize: string;
  insulation: string;
  application: string;
};

export const abCableConfigurations: AbCableConfiguration[] = [
  {
    id: "single-phase",
    name: "Single-phase ABC",
    designation: "Project-specific designation",
    conductorCount: 2,
    phaseSize: "Select phase size",
    neutralSize: "Select neutral size",
    messengerSize: "Separate / shared function",
    streetLightSize: "Not applicable",
    insulation: "Insulated phase and neutral construction",
    application: "Single-phase low-voltage service distribution",
  },
  {
    id: "three-phase-messenger",
    name: "Three-phase ABC with messenger",
    designation: "3 × Phase + 1 × Messenger",
    conductorCount: 4,
    phaseSize: "Select phase size",
    neutralSize: "Messenger may serve neutral where approved",
    messengerSize: "Select messenger size",
    streetLightSize: "Not applicable",
    insulation: "Insulated phase conductors; messenger option as specified",
    application: "Three-phase low-voltage distribution with an integrated support conductor",
  },
  {
    id: "separate-neutral",
    name: "Three-phase ABC with separate neutral and messenger",
    designation: "3 × Phase + 1 × Neutral + 1 × Messenger",
    conductorCount: 5,
    phaseSize: "Select phase size",
    neutralSize: "Select neutral size",
    messengerSize: "Select messenger size",
    streetLightSize: "Not applicable",
    insulation: "Insulated phase conductors; insulation to be specified for neutral/messenger",
    application: "Three-phase distribution requiring mechanically and electrically distinct conductors",
  },
  {
    id: "street-light",
    name: "Three-phase ABC with separate neutral, messenger and street lighting",
    designation: "3 × Phase + 1 × Neutral + 1 × Messenger + 1 × Street-light",
    conductorCount: 6,
    phaseSize: "Select phase size",
    neutralSize: "Select neutral size",
    messengerSize: "Select messenger size",
    streetLightSize: "Select street-light size",
    insulation: "Insulation arrangement to be confirmed from approved construction",
    application: "Distribution and street-lighting infrastructure with an additional conductor",
  },
];
