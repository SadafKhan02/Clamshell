export const abCableSizes = [10, 16, 25, 35, 50, 70, 95, 120] as const;

export type AbCableSize = (typeof abCableSizes)[number];

export type AbCableSizeSpecification = {
  size: AbCableSize;
  status: "custom" | "standard-reference" | "extended-review";
  phaseCount: number;
  messengerNeutralSize: number | null;
  phaseInsulationThickness: number | null;
  designation: string;
  standard: string;
  note: string;
};

const standardReference = "IS 14255:1995 reference combination supplied in the project brief; confirm current amendments and approved manufacturer specification before procurement.";
const customReference = "Custom design. This size is outside the supplied IS 14255 reference phase-size table; messenger, insulation and construction require technical approval.";
const extendedReference = "Extended design. This size is outside the supplied IS 14255 reference phase-size table; verify messenger, insulation and all construction details against an approved manufacturer specification.";

export const abCableSizeSpecifications: AbCableSizeSpecification[] = [
  {
    size: 10,
    status: "custom",
    phaseCount: 3,
    messengerNeutralSize: null,
    phaseInsulationThickness: null,
    designation: "3 × 10 mm² + messenger-cum-neutral size to be engineered",
    standard: "IS 14255:1995 reference not established for 10 mm² phase size",
    note: customReference,
  },
  {
    size: 16,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 25,
    phaseInsulationThickness: 1.2,
    designation: "3 × 16 + 1 × 25 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 25 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 25,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 25,
    phaseInsulationThickness: 1.2,
    designation: "3 × 25 + 1 × 25 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 25 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 35,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 25,
    phaseInsulationThickness: 1.2,
    designation: "3 × 35 + 1 × 25 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 25 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 50,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 35,
    phaseInsulationThickness: 1.5,
    designation: "3 × 50 + 1 × 35 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 35 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 70,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 50,
    phaseInsulationThickness: 1.5,
    designation: "3 × 70 + 1 × 50 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 50 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 95,
    status: "standard-reference",
    phaseCount: 3,
    messengerNeutralSize: 70,
    phaseInsulationThickness: 1.5,
    designation: "3 × 95 + 1 × 70 mm²",
    standard: standardReference,
    note: "Base reference construction uses a 70 mm² messenger-cum-neutral. A 16 mm² street-lighting core is optional and requires confirmation in the approved cable design.",
  },
  {
    size: 120,
    status: "extended-review",
    phaseCount: 3,
    messengerNeutralSize: null,
    phaseInsulationThickness: null,
    designation: "3 × 120 mm² + messenger-cum-neutral size to be verified",
    standard: "Extended design; compliance and construction require approved technical confirmation",
    note: extendedReference,
  },
];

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
