import themeFile from "./project-details.theme.json";

const tokenKeyToCssVar = (tokenKey) => `--${tokenKey.replace(/\./g, "-")}`;

const resolveTokenValue = (tokenMap, tokenKey, mode, visited = new Set()) => {
  if (visited.has(tokenKey)) return "";
  visited.add(tokenKey);

  const record = tokenMap[tokenKey];
  if (!record || typeof record !== "object") return "";

  const raw = record[mode];
  if (typeof raw !== "string") return "";

  const aliasMatch = raw.match(/^\{(.+)\}$/);
  if (!aliasMatch) return raw;

  return resolveTokenValue(tokenMap, aliasMatch[1], mode, visited);
};

export const applyProjectDetailsTheme = ({
  mode = "light",
  target = document.documentElement,
} = {}) => {
  const resolvedMode = themeFile.meta.modes.includes(mode) ? mode : "light";
  const tokenMap = themeFile.tokens;

  Object.keys(tokenMap).forEach((tokenKey) => {
    const value = resolveTokenValue(tokenMap, tokenKey, resolvedMode);
    if (value) {
      target.style.setProperty(tokenKeyToCssVar(tokenKey), value);
    }
  });

  target.setAttribute("data-theme-mode", resolvedMode);
  return resolvedMode;
};

export const projectDetailsTheme = themeFile;
