let navigateFn: (path: string) => void;

export const setNavigate = (navFn: (path: string) => void) => {
  navigateFn = navFn;
};

export const navigate = (path: string) => {
  if (!navigateFn) throw new Error("Navigate function not set yet");
  navigateFn(path);
};