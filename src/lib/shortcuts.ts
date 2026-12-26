export function canDeleteFromButton(target: { classList: Pick<DOMTokenList, 'contains'>; ariaPressed: string | null }) {
  return target.classList.contains('clip') && target.ariaPressed === 'true'
}
