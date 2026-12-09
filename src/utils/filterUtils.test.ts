import en from 'locales/en';
import fr from 'locales/fr';

import { FilterInfo } from 'components/uiKit/FilterList/types';

import { getNoDataOptionValue } from './filterUtils';

// getNoDataOptionValue decides whether the facet opened from a query builder pill
// shows the "No Data" checkbox, so it matches the same facet in the sidebar.
describe('Show or hide the "No Data" checkbox (getNoDataOptionValue)', () => {
  const filterGroups: { [type: string]: FilterInfo } = {
    variant: {
      groups: [
        {
          facets: ['variant_class', 'start'],
          noDataOption: ['start'],
        },
      ],
    },
    frequency: {
      groups: [
        {
          facets: ['clinvar__clin_sig'],
        },
        {
          title: 'Predictions',
          facets: ['genes__gnomad__pli', 'genes__gnomad__loeuf'],
          noDataOption: ['genes__gnomad__pli'],
        },
      ],
    },
  };

  it('hides the checkbox (false) for a facet listed in noDataOption', () => {
    expect(getNoDataOptionValue('start', filterGroups)).toBe(false);
  });

  it('hides the checkbox for a facet listed in a group other than the first one', () => {
    expect(getNoDataOptionValue('genes__gnomad__pli', filterGroups)).toBe(false);
  });

  it('keeps the default (undefined) for a facet of a group with noDataOption but not listed in it', () => {
    expect(getNoDataOptionValue('variant_class', filterGroups)).toBeUndefined();
    expect(getNoDataOptionValue('genes__gnomad__loeuf', filterGroups)).toBeUndefined();
  });

  it('keeps the default for a facet of a group without noDataOption', () => {
    expect(getNoDataOptionValue('clinvar__clin_sig', filterGroups)).toBeUndefined();
  });

  it('keeps the default for a field that is not in any group', () => {
    expect(getNoDataOptionValue('unknown_field', filterGroups)).toBeUndefined();
  });

  it('keeps the default when there are no filter groups', () => {
    expect(getNoDataOptionValue('start', {})).toBeUndefined();
  });

  it('expects the field with "__" separators, as the sidebar facets use', () => {
    expect(getNoDataOptionValue('genes.gnomad.pli', filterGroups)).toBeUndefined();
  });

  it('finds the facet when the group also contains disabled (false) entries', () => {
    const groups = {
      participant: {
        groups: [{ facets: [false, 'age_at_recruitment'], noDataOption: ['age_at_recruitment'] }],
      },
    } as unknown as { [type: string]: FilterInfo };

    expect(getNoDataOptionValue('age_at_recruitment', groups)).toBe(false);
  });
});

describe('"No Data" checkbox label of numeric facets', () => {
  it('is "Aucune valeur" in French', () => {
    expect(fr.global.filters.range.noData).toBe('Aucune valeur');
  });

  it('is "No Data" in English', () => {
    expect(en.global.filters.range.noData).toBe('No Data');
  });
});
