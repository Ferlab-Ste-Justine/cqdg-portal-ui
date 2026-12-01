import {
  expandBundleColumnKeys,
  getBundledFieldTitle,
  getExportableHeaders,
  withExportJsonPath,
} from './exportColumns';

jest.mock('react-intl-universal', () => ({ get: (key: string) => key }));

describe('withExportJsonPath', () => {
  it('adds a jsonPath walking the array for array-of-objects fields', () => {
    const column = {
      field: 'sequencing_experiment.experimental_strategies_1.display',
      accessor: 'sequencing_experiment.experimental_strategies_1.display',
      jsonPath: null,
    };

    expect(withExportJsonPath(column)).toEqual({
      ...column,
      jsonPath: '$.sequencing_experiment.experimental_strategies_1[*].display',
    });
  });

  it('leaves other columns untouched', () => {
    const column = { field: 'file_format', accessor: 'file_format', jsonPath: null };

    expect(withExportJsonPath(column)).toBe(column);
  });
});

// Tests which fields the TSV export requests for the visible table columns.
// Expected: the `contacts` key is replaced, at the same position, by `contact_names`,
// `contact_institutions` and `contact_emails`; every other key is kept as is.
describe('expandBundleColumnKeys', () => {
  it('replaces the contacts column by its three fields, at the same position', () => {
    expect(expandBundleColumnKeys(['study_code', 'contacts', 'domain'])).toEqual([
      'study_code',
      'contact_names',
      'contact_institutions',
      'contact_emails',
      'domain',
    ]);
  });

  it('leaves other keys untouched', () => {
    expect(expandBundleColumnKeys(['study_code', 'domain'])).toEqual(['study_code', 'domain']);
  });
});

// Tests the TSV header given to each field exported in place of the `contacts` column.
// Expected: each contact field returns its own translation key; any other field returns
// undefined, so its header keeps coming from the table column title.
describe('getBundledFieldTitle', () => {
  it('returns the title of each bundled contact field', () => {
    expect(getBundledFieldTitle('contact_names')).toBe('entities.study.contact_names');
    expect(getBundledFieldTitle('contact_institutions')).toBe(
      'entities.study.contact_institutions',
    );
    expect(getBundledFieldTitle('contact_emails')).toBe('entities.study.contact_emails');
  });

  it('returns undefined for a field that is not bundled', () => {
    expect(getBundledFieldTitle('study_code')).toBeUndefined();
  });
});

// Tests which table columns become columns of the local TSV export.
// Expected: only visible columns are kept, in header order, and a column flagged
// `excludeFromExport` (e.g. MONDO Term, HPO Term) is left out even when visible.
describe('getExportableHeaders', () => {
  const headers = [
    { key: 'diagnosis_mondo_display' },
    { key: 'cancer' },
    { key: 'mondo_term', excludeFromExport: true },
  ];

  it('keeps visible columns and drops the ones excluded from the export', () => {
    const cols = [
      { key: 'diagnosis_mondo_display', visible: true },
      { key: 'cancer', visible: true },
      { key: 'mondo_term', visible: true },
    ];

    expect(getExportableHeaders(headers, cols)).toEqual([
      { key: 'diagnosis_mondo_display' },
      { key: 'cancer' },
    ]);
  });

  it('drops hidden columns', () => {
    const cols = [
      { key: 'diagnosis_mondo_display', visible: true },
      { key: 'cancer', visible: false },
      { key: 'mondo_term', visible: false },
    ];

    expect(getExportableHeaders(headers, cols)).toEqual([{ key: 'diagnosis_mondo_display' }]);
  });
});
