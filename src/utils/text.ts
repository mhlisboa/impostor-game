export const MAX_NAME_LENGTH = 24
export const MAX_TEXT_LENGTH = 80

/** Remove espaços extras nas pontas e duplicados no meio. */
export function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

/** Chave de comparação: ignora maiúsculas, acentos e espaços extras. */
export function textKey(value: string): string {
  return cleanText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
}
