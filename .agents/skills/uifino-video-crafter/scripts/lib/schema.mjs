// Minimal JSON Schema validator for the subset entry.schema.json uses:
// type, enum, const, pattern, minLength, minimum/maximum, exclusiveMinimum, minItems,
// uniqueItems, items, properties, required, additionalProperties:false, $ref to #/$defs.
// Kept dependency-free on purpose (no ajv on the Windows box).

const typeOf = (v) => {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v;
};
const typeMatches = (v, t) => (t === 'number' ? typeof v === 'number' : typeOf(v) === t);

export function validate(schema, data) {
  const errors = [];
  const resolveRef = (ref) => {
    if (!ref.startsWith('#/')) throw new Error(`unsupported $ref ${ref}`);
    return ref.slice(2).split('/').reduce((o, k) => o[k], schema);
  };
  const walk = (s, v, path) => {
    if (s.$ref) s = { ...resolveRef(s.$ref), ...Object.fromEntries(Object.entries(s).filter(([k]) => k !== '$ref')) };
    const here = path || '(root)';
    if (s.type) {
      const types = Array.isArray(s.type) ? s.type : [s.type];
      if (!types.some((t) => typeMatches(v, t))) {
        errors.push(`${here}: expected ${types.join('|')}, got ${typeOf(v)}`);
        return;
      }
    }
    if (s.const !== undefined && v !== s.const) errors.push(`${here}: must equal ${JSON.stringify(s.const)}`);
    if (s.enum && !s.enum.includes(v)) errors.push(`${here}: must be one of ${s.enum.join(', ')} (got ${JSON.stringify(v)})`);
    if (typeof v === 'string') {
      if (s.pattern && !new RegExp(s.pattern).test(v)) errors.push(`${here}: "${v}" does not match ${s.pattern}`);
      if (s.minLength !== undefined && v.length < s.minLength) errors.push(`${here}: must not be empty`);
    }
    if (typeof v === 'number') {
      if (s.minimum !== undefined && v < s.minimum) errors.push(`${here}: ${v} < minimum ${s.minimum}`);
      if (s.maximum !== undefined && v > s.maximum) errors.push(`${here}: ${v} > maximum ${s.maximum}`);
      if (s.exclusiveMinimum !== undefined && v <= s.exclusiveMinimum) errors.push(`${here}: ${v} must be > ${s.exclusiveMinimum}`);
    }
    if (Array.isArray(v)) {
      if (s.minItems !== undefined && v.length < s.minItems) errors.push(`${here}: needs at least ${s.minItems} item(s)`);
      if (s.uniqueItems && new Set(v.map((x) => JSON.stringify(x))).size !== v.length) errors.push(`${here}: items must be unique`);
      if (s.items) v.forEach((x, i) => walk(s.items, x, `${path}[${i}]`));
    }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const k of s.required || []) if (!(k in v)) errors.push(`${path ? path + '.' : ''}${k}: required field missing`);
      const props = s.properties || {};
      for (const [k, x] of Object.entries(v)) {
        const p = path ? `${path}.${k}` : k;
        if (props[k]) walk(props[k], x, p);
        else if (s.additionalProperties === false) errors.push(`${p}: unknown field`);
      }
    }
  };
  walk(schema, data, '');
  return errors;
}
