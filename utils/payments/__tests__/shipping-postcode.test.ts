import locations from "@/public/locationSelection.json";
import {
  OPTIONAL_POSTCODE_DESTINATIONS,
  hasValidShippingPostcode,
  isShippingPostcodeRequired,
} from "../shipping-postcode";

// Every destination on the UPU list of countries which do not require postal
// codes (Universal POST*CODE DataBase, Sep. 2025), with the name the country
// picker uses, or null when the picker does not offer it.
// https://www.upu.int/UPU/media/upu/documents/PostCode/General-Addressing-Issues.pdf#page=4
const UPU_NO_POSTCODE_LIST: Array<[string, string | null]> = [
  ["Angola", "Angola"],
  ["Antarctica", null],
  ["Antigua and Barbuda", "Antigua & Barbuda"],
  ["Aruba", "Aruba"],
  ["Ashmore and Cartier Islands", null],
  ["Australian Antarctic Territory", null],
  ["Bahamas", "Bahamas"],
  ["Belize", "Belize"],
  ["Benin", "Benin"],
  ["Bolivia", "Bolivia"],
  ["Bonaire, Saint Eustatius and Saba", "Bonaire"],
  ["Bonaire, Saint Eustatius and Saba", "St Eustatius"],
  ["Botswana", "Botswana"],
  ["Bouvet Island", null],
  ["Burkina Faso", "Burkina Faso"],
  ["Burundi", "Burundi"],
  ["Cameroon", "Cameroon"],
  ["Central African Rep.", "Central African Republic"],
  ["Chad", "Chad"],
  ["Comoros", "Comoros"],
  ["Congo (Rep.)", "Congo"],
  ["Cook Islands", "Cook Islands"],
  ["Côte d'Ivoire", "Cote D'Ivoire"],
  ["Curaçao", "Curacao"],
  ["Dominica", "Dominica"],
  ["Equatorial Guinea", "Equatorial Guinea"],
  ["Eritrea", "Eritrea"],
  ["Fiji", "Fiji"],
  ["Gabon", "Gabon"],
  ["Gambia", "Gambia"],
  ["Grenada", "Grenada"],
  ["Jamaica", "Jamaica"],
  ["Korea (Dem. Rep.)", "Korea North"],
  ["Libya (State of)", "Libya"],
  ["Mali", "Mali"],
  ["Mauritania", "Mauritania"],
  ["Qatar", "Qatar"],
  ["Queen Maud Land and Peter I Island", null],
  ["Ross Dependency", null],
  ["Rwanda", "Rwanda"],
  ["Sao Tomé and Principe", "Sao Tome & Principe"],
  ["Seychelles", "Seychelles"],
  ["Sierra Leone", "Sierra Leone"],
  ["Sint Maarten (Dutch part)", "St Maarten"],
  ["Solomon Islands", "Solomon Islands"],
  ["Somalia", "Somalia"],
  ["South Sudan", null],
  ["Suriname", "Suriname"],
  ["Syria", "Syria"],
  ["Togo", "Togo"],
  ["Tokelau", "Tokelau"],
  ["Tonga", "Tonga"],
  ["Tuvalu", "Tuvalu"],
  ["U.S. Minor Outlying Islands", null],
  ["United Arab Emirates", "United Arab Emirates"],
  ["Vanuatu", "Vanuatu"],
  ["Yemen", "Yemen"],
  ["Zimbabwe", "Zimbabwe"],
];

const UPU_NO_POSTCODE_PICKER_COUNTRIES = UPU_NO_POSTCODE_LIST.flatMap(
  ([, picker]) => (picker ? [picker.toLowerCase()] : [])
);

// A sample for the per-country checks below
const NO_POSTCODE_COUNTRIES = [
  "Angola",
  "Antigua & Barbuda",
  "Bahamas",
  "Bolivia",
  "Cote D'Ivoire",
  "Fiji",
  "Jamaica",
  "Qatar",
  "St Maarten",
  "United Arab Emirates",
  "Zimbabwe",
];

describe("shipping postcode", () => {
  it.each(NO_POSTCODE_COUNTRIES)(
    "does not require a postcode for %s",
    (country) => {
      expect(isShippingPostcodeRequired(country)).toBe(false);
      expect(hasValidShippingPostcode(country, "")).toBe(true);
    }
  );

  it.each([
    "United States of America",
    "Korea South",
    "Dominican Republic",
    "Ireland",
  ])("requires a postcode for %s", (country) => {
    expect(isShippingPostcodeRequired(country)).toBe(true);
    expect(hasValidShippingPostcode(country, "")).toBe(false);
    expect(hasValidShippingPostcode(country, "12345")).toBe(true);
  });

  it("matches the UPU list, spelled as the country picker spells it", () => {
    expect([...OPTIONAL_POSTCODE_DESTINATIONS].sort()).toEqual(
      [...UPU_NO_POSTCODE_PICKER_COUNTRIES].sort()
    );
  });

  it("only lists countries that the country picker offers", () => {
    const pickerCountries = new Set(
      locations.countries.map(({ country }) => country.toLowerCase())
    );
    for (const country of OPTIONAL_POSTCODE_DESTINATIONS) {
      expect(pickerCountries.has(country)).toBe(true);
    }
  });
});
