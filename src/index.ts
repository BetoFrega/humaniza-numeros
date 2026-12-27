const escalaCurta = [
  '', //n*10^0*3
  'Mil', //n*10^1*3
  'Milhão', //n*^2*3
  'Bilhão', //...
  'Trilhão',
  'Quadrilhão',
  'Quintilhão',
];

/**
 * Abrevia números de acordo com a escala usada no Brasil.
 *
 * @param {number} input Número a ser abreviado.
 * @param {number} [decimals=0] Número máximo de casas decimais, sem completar com zeros.
 * @returns {string} Valor arredondado com vírgula decimal, seguido de um espaço e da escala.
 *
 * @example
 * humanizaNumeros(1234567); // '1 Milhão'
 * humanizaNumeros(1234567, 1); // '1,2 Milhão'
 */
function humanizaNumeros(input: number, decimals = 0): string {
  const indexEscala = Math.ceil(input.toString().length / 3) - 1;
  const divisor = Math.pow(10, 3 * indexEscala);
  const base = input / divisor;
  const escala =
    base <= 2
      ? escalaCurta[indexEscala]
      : escalaCurta[indexEscala].replace('ão', 'ões');
  const baseRound =
    Math.round(base * Math.pow(10, decimals)) / Math.pow(10, decimals);

  return `${baseRound.toString().replace('.', ',')} ${escala}`;
}

export default humanizaNumeros;
