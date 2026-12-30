export type AcsrProduct = {
  name: string;
  slug: string;
  nominalArea: number;
  aluminiumStrands: number;
  steelStrands: number;
  aluminiumWireDiameter: number;
  steelWireDiameter: number;
  overallDiameter: number;
  resistance: number;
  breakingLoad: number | null;
  conductorMass: null;
  standard: "To be confirmed";
  productImage: string;
  closeupImage: string;
  crossSectionImage: string;
  technicalDrawingImage: string;
};

export const acsrProducts: AcsrProduct[] = [
  {
    name: "Mole",
    slug: "mole",
    nominalArea: 10,
    aluminiumStrands: 6,
    steelStrands: 1,
    aluminiumWireDiameter: 1.5,
    steelWireDiameter: 1.5,
    overallDiameter: 4.5,
    resistance: 2.78,
    breakingLoad: 3.97,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/mole.png",
    closeupImage: "/images/conductors/products/mole/closeup.svg",
    crossSectionImage: "/images/conductors/products/mole/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/mole/technical-drawing.svg",
  },
  {
    name: "Squirrel",
    slug: "squirrel",
    nominalArea: 20,
    aluminiumStrands: 6,
    steelStrands: 1,
    aluminiumWireDiameter: 2.11,
    steelWireDiameter: 2.11,
    overallDiameter: 6.33,
    resistance: 1.394,
    breakingLoad: null,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/squirell.png",
    closeupImage: "/images/conductors/products/squirrel/closeup.svg",
    crossSectionImage: "/images/conductors/products/squirrel/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/squirrel/technical-drawing.svg",
  },
  {
    name: "Weasel",
    slug: "weasel",
    nominalArea: 30,
    aluminiumStrands: 6,
    steelStrands: 1,
    aluminiumWireDiameter: 2.59,
    steelWireDiameter: 2.59,
    overallDiameter: 7.77,
    resistance: 0.929,
    breakingLoad: 11.12,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/weasel.png",
    closeupImage: "/images/conductors/products/weasel/closeup.svg",
    crossSectionImage: "/images/conductors/products/weasel/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/weasel/technical-drawing.svg",
  },
  {
    name: "Rabbit",
    slug: "rabbit",
    nominalArea: 50,
    aluminiumStrands: 6,
    steelStrands: 1,
    aluminiumWireDiameter: 3.35,
    steelWireDiameter: 3.35,
    overallDiameter: 10.05,
    resistance: 0.552,
    breakingLoad: 18.25,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/rabbit.png",
    closeupImage: "/images/conductors/products/rabbit/closeup.svg",
    crossSectionImage: "/images/conductors/products/rabbit/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/rabbit/technical-drawing.svg",
  },
  {
    name: "Raccoon",
    slug: "raccoon",
    nominalArea: 80,
    aluminiumStrands: 6,
    steelStrands: 1,
    aluminiumWireDiameter: 4.09,
    steelWireDiameter: 4.09,
    overallDiameter: 12.27,
    resistance: 0.371,
    breakingLoad: 26.91,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/racconn.png",
    closeupImage: "/images/conductors/products/raccoon/closeup.svg",
    crossSectionImage: "/images/conductors/products/raccoon/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/raccoon/technical-drawing.svg",
  },
  {
    name: "Dog",
    slug: "dog",
    nominalArea: 100,
    aluminiumStrands: 6,
    steelStrands: 7,
    aluminiumWireDiameter: 4.72,
    steelWireDiameter: 1.57,
    overallDiameter: 14.15,
    resistance: 0.279,
    breakingLoad: 32.41,
    conductorMass: null,
    standard: "To be confirmed",
    productImage: "/dog.png",
    closeupImage: "/images/conductors/products/dog/closeup.svg",
    crossSectionImage: "/images/conductors/products/dog/cross-section.svg",
    technicalDrawingImage: "/images/conductors/products/dog/technical-drawing.svg",
  },
];
