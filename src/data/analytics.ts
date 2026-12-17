// Google Analytics 4. Het meet-ID is niet geheim. Overschrijf het met de
// repository-variabele GA_MEASUREMENT_ID. Is die leeg of ontbreekt ze, dan geldt dit standaard-ID.
export const gaMeasurementId: string = process.env.GA_MEASUREMENT_ID || 'G-9WCRNXQZNN';
