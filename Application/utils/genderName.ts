export function genderName(gender: number): string {
  if (gender === 1) {
    return "مرد";
  }
  if (gender === 2) {
    return "زن";
  }
  return "";
}
