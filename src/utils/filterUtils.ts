import { FilterInfo } from 'components/uiKit/FilterList/types';

/**
 * Returns false when the facet is listed in a group's `noDataOption` (the "No Data"
 * checkbox must be hidden for this facet), otherwise undefined (default behaviour).
 * Keeps the facet opened from the query builder in sync with the sidebar facet.
 */
export const getNoDataOptionValue = (
  field: string,
  filterGroups: { [type: string]: FilterInfo },
): boolean | undefined => {
  for (const filterInfo of Object.values(filterGroups)) {
    const groupWithField = filterInfo.groups.find((group) =>
      (group.facets as unknown[]).includes(field),
    );
    if (groupWithField?.noDataOption?.includes(field)) {
      return false;
    }
  }

  return undefined;
};
