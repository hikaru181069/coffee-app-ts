export type Option = { id: number; name: string; nameEn: string };
export type Options = {
  origins: Option[];
  varieties: Option[];
  processes: Option[];
  roastLevels: Option[];
  flavors: Option[];
};

export function optionName(option: Option, language: string) {
  return language === "en" ? option.nameEn : option.name;
}
