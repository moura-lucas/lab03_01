const greeting = "world";

export const hello = function (world: string = greeting): string {
  if (world == "WebAcademy") {
    return "Hi WebAcademy!";
  }
  return `Hello ${world}!`;
};
