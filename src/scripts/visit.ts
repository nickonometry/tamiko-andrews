/** Shows only the steps that belong to the chosen services. */
export function showVisitSteps(chosen: string[]) {
  document.querySelectorAll<HTMLElement>('[data-visit-steps]').forEach((block) => {
    block.querySelectorAll<HTMLElement>('li').forEach((step) => {
      const { service = '', unless = '' } = step.dataset;
      step.hidden = !chosen.includes(service) || chosen.includes(unless);
    });
    block.hidden = !chosen.length;
  });
}

export const visitFromUrl = () => new URLSearchParams(window.location.search).getAll('visit');

/** Carries a first name and the visit to the thank-you page. Stays in this browser tab. */
export const SENT_KEY = 'sent-message';
