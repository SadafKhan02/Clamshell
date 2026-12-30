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
    messengerNeutralSize: 95,
    phaseInsulationThickness: 1.5,
    designation: "3 × 120 + 1 × 95 mm²*",
    standard: "Extended design; compliance and construction require approved technical confirmation",
    note: "The 95 mm² messenger and 1.5 mm insulation are proposed values shown in the supplied design reference only. Verify these values and the complete construction against an approved manufacturer specification before use.",
  },
];
