import { TOKEN_TYPE } from "./token-type.js";

export const TOKEN_DEFINITIONS = [
  {
    type: TOKEN_TYPE.INT,
    pattern: /^int\b/
  },
  {
    type: TOKEN_TYPE.FLOAT,
    pattern: /^float\b/
  },
  {
    type: TOKEN_TYPE.CHAR,
    pattern: /^char\b/
  },
  {
    type: TOKEN_TYPE.COMA,
    pattern: /^,/
  },
  {
    type: TOKEN_TYPE.SEMI_COLON,
    pattern: /^;/
  },
  {
    type: TOKEN_TYPE.PLUS,
    pattern: /^\+/
  },
  {
    type: TOKEN_TYPE.MINUS,
    pattern: /^-/
  },
  {
    type: TOKEN_TYPE.MULTIPLICATION,
    pattern: /^\*/
  },
  {
    type: TOKEN_TYPE.DIVISION,
    pattern: /^\//
  },
  {
    type: TOKEN_TYPE.ASSIGMENT,
    pattern: /^\=/
  },
  {
    type: TOKEN_TYPE.PARENTHESIS_OPEN,
    pattern: /^\(/
  },
  {
    type: TOKEN_TYPE.PARENTHESIS_CLOSE,
    pattern: /^\)/
  },
  {
    type: TOKEN_TYPE.END_OF_INPUT,
    pattern: /^\$/
  },
  {
    type: TOKEN_TYPE.IDENTIFIER,
    pattern: /^[a-zA-Z_][a-zA-Z0-9_]*/
  },
  {
    type: TOKEN_TYPE.NUMBER,
    pattern: /^\d+/
  }
]
