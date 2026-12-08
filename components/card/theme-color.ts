/** The browser chrome colour for the card's two themes: --bg of each palette
    (app/styles/tokens.css). Not in a client module, so the page's inline
    script (app/card/abhigyan/page.tsx) can read the values on the server. */
export const CARD_THEME_COLOR = { light: "#F8FAFD", dark: "#000000" } as const;
