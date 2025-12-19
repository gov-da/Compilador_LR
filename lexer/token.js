export class Token {
  constructor(type, value, line) {
    this.type = type;
    this.value = value;
    this.line = line;
  }

  getType() {
    return this.type;
  }

  getValue() {
    return this.value;
  }

  getLine() {
    return this.line;
  }

  toString() {
    return `Token(${this.type}, "${this.value}", ${this.line})`
  }
}