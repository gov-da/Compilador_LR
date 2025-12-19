import { PRODUCTION_TYPE } from "./production-type.js"

export const PRODUCTIONS = [
  {
    left: PRODUCTION_TYPE.P0,
    right: ['P'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P1,
    right: ['Tipo', 'id', 'V'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P2,
    right: ['A'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P3,
    right: ['int'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P4,
    right: ['float'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P5,
    right: ['char'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P6,
    right: [',', 'id', 'V'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P7,
    right: [';', 'P'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P8,
    right: ['id', '=', 'S', ';'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P9,
    right: ['+', 'E'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P10,
    right: ['-', 'E'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P11,
    right: ['E'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P12,
    right: ['E', '+', 'T'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P13,
    right: ['E', '-', 'T'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P14,
    right: ['T'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P15,
    right: ['T', '*', 'F'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P16,
    right: ['T', '/', 'F'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P17,
    right: ['F'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P18,
    right: ['(', 'E', ')'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P19,
    right: ['id'],
    first: ''
  },
  {
    left: PRODUCTION_TYPE.P20,
    right: ['num'],
    first: ''
  }
]
