import { Lexer } from "../lexer/lexer.js";
import { PARSING_TABLE } from "./parsing-table.js";
import { PRODUCTIONS } from "./productions.js";

export class Parser {
  constructor(input) {
    this.stack = ['$', 'I0'];
    this.lexer = new Lexer(input);
  }

  nextToken() {
    return this.lexer.getNextToken();
  }

  shift(token_type, status) {
    this.stack.push(token_type);
    this.stack.push(status);
  }

  reduce(production_number) {
    const production = PRODUCTIONS[production_number];

    for (let i = 0; i < production.right.length; i++) {
      this.stack.pop();
      this.stack.pop();
    }

    const current_status = this.stack[this.stack.length - 1];

    this.stack.push(production.left);

    const row = this.findRow(current_status);
    const column = this.findColumn(production.left);

    this.stack.push(PARSING_TABLE[row][column].trim());
  }

  parse() {
    let token = this.nextToken();
    let row;
    let column;
    let value;

    do {
      row = this.findRow(this.stack[this.stack.length - 1]);
      column = this.findColumn(token.getType());
      value = PARSING_TABLE[row][column].trim();

      console.log(`Token: ${token.getType()} \nEstado: ${value} \nPila: ${this.stack} `);

      if (value !== '') {
        if (value.charAt(0) === 'I') {
          this.shift(token.getType(), value);
          token = this.nextToken();
        }
        else {
          if (value !== 'P0') {
            this.reduce(Number(value.substring(1)));
          }
          else {
            break;
          }
        }

      }
      else {
        throw new Error(
          `Error sintáctico en al línea ${token.getLine()}: el token ${token.getType()} no está permitido en el estado ${this.stack[this.stack.length - 1]}`);
        break;
      }
    } while (true);
  }

  findRow(value) {
    return PARSING_TABLE.findIndex(row => row[0].trim() === value);
  }

  findColumn(value) {
    return PARSING_TABLE[0].map(column => column.trim()).indexOf(value);
  }
}