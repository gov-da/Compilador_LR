import { Token } from "./token.js";
import { TOKEN_DEFINITIONS } from "./token-definitions.js";

export class Lexer {
  constructor(input) {
    this.input = (input + '$').trim();
    this.line = 1;
  }

  getNextFragment() {
    let fragment = '';
    let pos;

    while (this.input.search(/\n/) === 0) {
      this.input = this.input.substring(1)
      this.line++;
    }

    pos = this.input.search(/ |,|;|\+|-|\*|=|\(|\)|\$|\t/);

    fragment = this.input.substring(0, pos === 0 ? 1 : pos);
    this.input = this.input.substring(pos === 0 ? 1 : pos).trim();

    return fragment;
  }

  analyzeFragment(fragment) {
    for (const def of TOKEN_DEFINITIONS) {
      if (def.pattern.test(fragment)) {
        const token = new Token(def.type, fragment, this.line);
        return token
      }
    }

    const token = new Token('UNKNOWN', fragment, this.line);
    return token;
  }

  getNextToken() {
    const fragment = this.getNextFragment();
    const token = this.analyzeFragment(fragment);

    if (token.getType() === 'UNKNOWN')
      throw new Error(`Token invalido en la línea ${token.getLine()}: ${token.getValue()}`);

    return token;
  }
}