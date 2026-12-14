import { Typography } from 'antd';

import { TABLE_EMPTY_PLACE_HOLDER } from 'common/constants';

const { Text } = Typography;

// Race and ethnicity values can be a single string or a list: show them all, comma separated.
export const joinMultiValues = (values?: string | string[] | null): string => {
  const list = (Array.isArray(values) ? values : [values]).filter((v): v is string => !!v);
  return list.length ? list.join(', ') : TABLE_EMPTY_PLACE_HOLDER;
};

const titleAndCodeExtractor = (
  value: string,
  codeSubstring: string,
): { title: string; code: string } => {
  if (!value) return { title: '', code: '' };

  const regexTitle = /.*(?= \()/g;
  const title = value.match(regexTitle)?.[0] || '';

  const regexCode = new RegExp(`.*${codeSubstring}([a-zA-Z0-9-_.]+)`);
  const code = value.match(regexCode)?.[1] || '';

  return { title, code };
};

// Format is like: Sleep apnea (MONDO:0010535)
export const extractMondoTitleAndCode = (mondo: string) => titleAndCodeExtractor(mondo, 'MONDO:');

export const formatMondoTitleAndCode = (mondo: string) => {
  const mondoInfo = extractMondoTitleAndCode(mondo);
  return (
    <Text>
      {mondoInfo?.title} <Text style={{ fontSize: '12px' }}>(MONDO:{mondoInfo?.code})</Text>
    </Text>
  );
};

// Format is like: Alzheimer disease (HP:0002511)
export const extractPhenotypeTitleAndCode = (phenotype: string) =>
  titleAndCodeExtractor(phenotype, 'HP:');

export const formatHpoTitleAndCode = (phenotype: string) => {
  const phenotypeInfo = extractPhenotypeTitleAndCode(phenotype);
  return (
    <Text>
      {phenotypeInfo?.title} <Text style={{ fontSize: '12px' }}>(HP:{phenotypeInfo?.code})</Text>
    </Text>
  );
};

// Format is like: Feces (NCIT:C13234)
export const extractNcitTissueTitleAndCode = (ncit: string) => titleAndCodeExtractor(ncit, 'NCIT:');

// Format is like: General (DUO:0000042)
export const extractDuoTitleAndCode = (duo: string) => titleAndCodeExtractor(duo, 'DUO:');

// Format is like: Unspecified cataract (H26.9) or Type 1 diabetes mellitus (E10)
export const extractIcdTitleAndCode = (icd: string) => titleAndCodeExtractor(icd, '\\(');

export const normalizeSexGender = (value: string) => {
  switch (value.toLocaleLowerCase()) {
    case 'female':
    case 'woman':
      return 'female';
    case 'male':
    case 'man':
      return 'male';
    default:
      return value;
  }
};
