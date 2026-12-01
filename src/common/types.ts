import { ProColumnType } from '@ferlab/ui/core/components/ProTable/types';

export type AlterTypes = 'success' | 'info' | 'warning' | 'error';

export interface IProColumnExport extends ProColumnType {
  exportValue?: (row: any) => string;
  /** Shown in the table, but left out of the local TSV export. */
  excludeFromExport?: boolean;
}
