// Date-only arithmetic in the configured timezone; not an actual hospital record.
// UTC midnight is used only to subtract calendar dates, not as the reporting timezone.
export function calculateDeliveryCount(config, now = new Date()) {
  const start = Date.parse(config.startDate + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(config.startDate) || !Number.isFinite(start) || new Date(start).toISOString().slice(0,10) !== config.startDate || !Number.isSafeInteger(config.startValue) || config.startValue < 0) throw new RangeError('Invalid delivery counter baseline');
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: config.timeZone, calendar: 'gregory', numberingSystem: 'latn', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = type => parts.find(entry => entry.type === type)?.value;
  const today = Date.parse(part('year') + '-' + part('month') + '-' + part('day') + 'T00:00:00Z');
  const elapsedDays = Math.max(0, Math.floor((today - start) / 86400000));
  return config.startValue + elapsedDays * 5;
}
