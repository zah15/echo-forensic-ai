const REQUIRED_COLUMNS = [
  'timestamp', 'speed_kmh', 'rpm', 'brake_pressure', 'steering_angle', 'lat', 'lon',
];

export function parseAndValidate(csvText) {
  const lines = csvText.trim().split('\n').filter(l => l.trim());
  if (lines.length < 3) {
    return { valid: false, error: 'CSV too short — need at least 2 data rows.' };
  }

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter(col => !headers.includes(col));
  if (missing.length > 0) {
    return { valid: false, error: `Missing columns: ${missing.join(', ')}` };
  }

  const rows = lines.slice(1)
    .map(line => {
      const values = line.split(',').map(v => v.trim());
      const row = {};
      headers.forEach((h, i) => { row[h] = parseFloat(values[i]); });
      return row;
    })
    .filter(row => !isNaN(row.timestamp));

  if (rows.length < 2) {
    return { valid: false, error: 'Not enough valid data rows.' };
  }

  // Tampering hints
  const tamperingHints = [];
  for (let i = 1; i < rows.length; i++) {
    if (rows[i].timestamp - rows[i - 1].timestamp > 30) {
      tamperingHints.push(`Gap > 30s at T=${rows[i].timestamp}`);
    }
  }
  rows.forEach(r => {
    if (r.speed_kmh > 300) tamperingHints.push(`Impossible speed: ${r.speed_kmh} km/h`);
  });
  const timestamps = rows.map(r => r.timestamp);
  if (new Set(timestamps).size !== timestamps.length) {
    tamperingHints.push('Duplicate timestamps detected');
  }

  return {
    valid: true,
    rowCount: rows.length,
    durationSeconds: Math.abs(rows[rows.length - 1].timestamp - rows[0].timestamp),
    csvClean: csvText.trim(),
    tamperingHints,
  };
}
