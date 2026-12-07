export function validRecord(record) {
  return (
    !!record &&
    typeof record === 'object' &&
    typeof record.id === 'string' &&
    /^[a-z0-9-]{1,120}$/.test(record.id) &&
    Number.isSafeInteger(record.version) &&
    record.version > 0 &&
    typeof record.confirmed === 'boolean' &&
    typeof record.passed === 'boolean'
  );
}
export function parseBackup(text) {
  const parsed = JSON.parse(text);
  if (
    !parsed ||
    parsed.formatVersion !== 1 ||
    !Array.isArray(parsed.records) ||
    !parsed.records.every(validRecord)
  ) {
    throw new Error('This is not a supported progress file.');
  }
  return mergeRecords([], parsed.records);
}
export function mergeRecords(existing, incoming) {
  const merged = new Map();
  for (const record of [...existing, ...incoming]) {
    const key = `${record.id}:${record.version}`;
    const prior = merged.get(key);
    merged.set(key, {
      id: record.id,
      version: record.version,
      confirmed: record.confirmed || !!prior?.confirmed,
      passed: record.passed || !!prior?.passed,
    });
  }
  return [...merged.values()];
}
