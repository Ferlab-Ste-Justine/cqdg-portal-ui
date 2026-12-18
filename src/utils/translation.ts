import React from 'react';
import intl from 'react-intl-universal';
import { IDictionary as FiltersDict } from '@ferlab/ui/core/components/filters/types';
import { IProTableDictionary } from '@ferlab/ui/core/components/ProTable/types';
import { IDictionary as QueryBuilderDict } from '@ferlab/ui/core/components/QueryBuilder/types';
import { SET_ID_PREFIX } from '@ferlab/ui/core/data/sqon/types';
import { numberFormat } from '@ferlab/ui/core/utils/numberUtils';
import { ageCategoriesKeyLabel } from 'graphql/participants/models';

import { IUserSetOutput } from 'services/api/savedSet/models';

import { SET_FILTER_NAME_REGEX } from '../common/constants';

export const getEntityConsequenceDictionary = () => ({
  consequence: intl.get('entities.variant.consequences.consequence'),
  impactTag: {
    modifier: intl.get('entities.variant.consequences.impactTag.modifier'),
    low: intl.get('entities.variant.consequences.impactTag.low'),
    moderate: intl.get('entities.variant.consequences.impactTag.moderate'),
    high: intl.get('entities.variant.consequences.impactTag.high'),
  },
  aaColumnTooltip: intl.get('entities.variant.consequences.aaColumnTooltip'),
  aaColumn: intl.get('entities.variant.consequences.aaColumn'),
  cdnaChangeColumn: intl.get('entities.variant.consequences.cdnaChangeColumn'),
  strand: intl.get('entities.variant.consequences.strand'),
  vep: intl.get('entities.variant.consequences.vep'),
  'clinvar.clin_sig': {
    Conflicting_classifications_of_pathogenicity: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.conflicting_classifications_of_pathogenicity',
    ),
    Conflicting_interpretations_of_pathogenicity: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.conflicting_interpretations_of_pathogenicity',
    ),
    conflicting_data_from_submitters: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.conflicting_data_from_submitters',
    ),
    likely_pathogenic_low_penetrance: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.likely_pathogenic_low_penetrance',
    ),
    pathogenic_low_penetrance: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.pathogenic_low_penetrance',
    ),
    no_classification_for_the_single_variant: intl.get(
      'entities.variant.pathogenicity.clinVarLabel.no_classification_for_the_single_variant',
    ),
  },
  predictions: {
    predictions: intl.get('entities.variant.consequences.predictions.predictions'),
    sift: intl.get('entities.variant.consequences.predictions.sift'),
    polyphen2: intl.get('entities.variant.consequences.predictions.polyphen2'),
    fathmm: intl.get('entities.variant.consequences.predictions.fathmm'),
    cadd: intl.get('entities.variant.consequences.predictions.cadd'),
    dann: intl.get('entities.variant.consequences.predictions.dann'),
    lrt: intl.get('entities.variant.consequences.predictions.lrt'),
    revel: intl.get('entities.variant.consequences.predictions.revel'),
    caddRaw: intl.get('entities.variant.consequences.predictions.caddRaw'),
    caddPhred: intl.get('entities.variant.consequences.predictions.caddPhred'),
  },
  conservationColumn: intl.get('entities.variant.consequences.conservation'),
  transcript: intl.get('entities.variant.consequences.transcript'),
  canonical: intl.get('entities.variant.consequences.canonical'),
  refSeq: intl.get('entities.variant.consequences.refSeq'),
  geneConsequence: intl.get('entities.variant.consequences.geneConsequence'),
  gene: intl.get('entities.variant.gene'),
  omim: intl.get('entities.variant.consequences.omim'),
});

export const getProTableDictionary = (): IProTableDictionary => ({
  numberFormat,
  table: {
    emptyText: intl.get('global.proTable.noResults'),
  },
  itemCount: {
    result: intl.get('global.proTable.result'),
    results: intl.get('global.proTable.results'),
    noResults: intl.get('global.proTable.noResults'),
    of: intl.get('global.proTable.of'),
    selected: intl.get('global.proTable.selected'),
    selectedPlural: intl.get('global.proTable.selectedPlural'),
    selectAllResults: intl.get('global.proTable.selectAllResults'),
    clear: intl.get('global.proTable.clear'),
    clearFilters: intl.get('global.proTable.clearFilters'),
  },
  tooltips: {
    tableExport: intl.get('global.proTable.tableExport'),
  },
  columnSelector: {
    reset: intl.get('global.proTable.reset'),
    tooltips: {
      columns: intl.get('global.proTable.columns'),
    },
  },
  pagination: {
    first: intl.get('global.proTable.first'),
    previous: intl.get('global.proTable.previous'),
    next: intl.get('global.proTable.next'),
    view: intl.get('global.proTable.view'),
  },
});

export const getFiltersDictionary = (): FiltersDict => ({
  actions: {
    all: intl.get('global.filters.actions.all'),
    apply: intl.get('global.filters.actions.apply'),
    clear: intl.get('global.filters.actions.clear'),
    less: intl.get('global.filters.actions.less'),
    more: intl.get('global.filters.actions.more'),
    none: intl.get('global.filters.actions.none'),
    dictionary: intl.get('global.filters.actions.dictionary'),
  },
  operators: {
    allOf: intl.get('global.filters.operators.allOf'),
    anyOf: intl.get('global.filters.operators.anyOf'),
    noneOf: intl.get('global.filters.operators.noneOf'),
    between: intl.get('global.filters.operators.between'),
    lessThan: intl.get('global.filters.operators.lessthan'),
    lessThanOfEqual: intl.get('global.filters.operators.lessthanorequal'),
    greaterThan: intl.get('global.filters.operators.greaterthan'),
    greaterThanOrEqual: intl.get('global.filters.operators.greaterthanorequal'),
  },
  range: {
    from: intl.get('global.filters.range.from'),
    to: intl.get('global.filters.range.to'),
    actualInterval: intl.get('global.filters.range.actualInterval'),
    is: intl.get('global.filters.range.is'),
    min: 'min',
    max: 'max',
    noData: intl.get('global.filters.range.noData'),
  },
  checkBox: {
    noData: intl.get('api.noData'),
    searchPlaceholder: intl.get('global.filters.checkbox.placeholder'),
  },
  messages: {
    errorNoData: intl.get('global.filters.messages.empty'),
  },
  quickFilter: {
    emptyMessage: intl.get('global.quickFilter.emptyMessage'),
    menuTitle: intl.get('global.quickFilter.menuTitle'),
    placeholder: intl.get('global.quickFilter.placeholder'),
    results: intl.get('global.quickFilter.results'),
  },
});

export const getQueryBuilderDictionary = (
  facetResolver: (key: string) => React.ReactNode,
  savedSets?: IUserSetOutput[],
): QueryBuilderDict => ({
  queryBuilderHeader: {
    modal: {
      edit: {
        title: intl.get('components.querybuilder.header.modal.edit.title'),
        okText: intl.get('components.querybuilder.header.modal.edit.okText'),
        cancelText: intl.get('components.querybuilder.header.modal.edit.cancelText'),
        content: '',
        input: {
          label: intl.get('components.querybuilder.header.modal.edit.input.label'),
          placeholder: intl.get('components.querybuilder.header.modal.edit.input.placeholder'),
          maximumLength: intl.get('components.querybuilder.header.modal.edit.input.maximumLength'),
        },
      },
      saveThisFilter: intl.get('components.querybuilder.header.modal.saveThisFilter'),
      confirmUnsaved: {
        title: intl.get('components.querybuilder.header.modal.confirmUnsaved.title'),
        openSavedFilter: {
          okText: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.openSavedFilter.okText',
          ),
          cancelText: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.openSavedFilter.cancelText',
          ),
          content: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.openSavedFilter.content',
          ),
        },
        createNewFilter: {
          okText: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.createNewFilter.okText',
          ),
          cancelText: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.createNewFilter.cancelText',
          ),
          content: intl.get(
            'components.querybuilder.header.modal.confirmUnsaved.createNewFilter.content',
          ),
        },
      },
    },
    form: {
      error: {
        fieldRequired: intl.get('global.forms.errors.requiredField'),
      },
      pattern: {
        message: intl.get('components.querybuilder.pattern'),
        regex: SET_FILTER_NAME_REGEX,
      },
    },
    popupConfirm: {
      delete: {
        title: intl.get('components.querybuilder.header.popupConfirm.delete.title'),
        okText: intl.get('components.querybuilder.header.popupConfirm.delete.okText'),
        cancelText: intl.get('components.querybuilder.header.popupConfirm.delete.cancelText'),
        content: intl.get('components.querybuilder.header.popupConfirm.delete.content'),
      },
    },
    tooltips: {
      newQueryBuilder: intl.get('components.querybuilder.header.tooltips.newQueryBuilder'),
      save: intl.get('components.querybuilder.header.tooltips.save'),
      saveChanges: intl.get('components.querybuilder.header.tooltips.saveChanges'),
      delete: intl.get('components.querybuilder.header.tooltips.delete'),
      duplicateQueryBuilder: intl.get(
        'components.querybuilder.header.tooltips.duplicateQueryBuilder',
      ),
      share: intl.get('components.querybuilder.header.tooltips.share'),
      shareDisabled: intl.get('components.querybuilder.header.tooltips.shareDisabled'),
      saveDisabled: intl.get('components.querybuilder.header.tooltips.saveDisabled'),
      setAsDefaultFilter: intl.get('components.querybuilder.header.tooltips.setAsDefaultFilter'),
      unsetDefaultFilter: intl.get('components.querybuilder.header.tooltips.unsetDefaultFilter'),
      undoChanges: intl.get('components.querybuilder.header.tooltips.undoChanges'),
      noSavedFilters: intl.get('components.querybuilder.header.tooltips.noSavedFilters'),
    },
    myFiltersDropdown: {
      title: intl.get('components.querybuilder.header.myFiltersDropdown.title'),
      manageMyFilter: intl.get('components.querybuilder.header.myFiltersDropdown.manageMyFilter'),
    },
    manageFilters: {
      modalTitle: intl.get('components.querybuilder.header.myFiltersDropdown.manageMyFilter'),
      okText: intl.get('components.querybuilder.header.myFiltersDropdown.okText'),
      lastSavedAt: intl.get('screen.dashboard.cards.lastSaved'),
    },
    duplicateFilterTitleSuffix: intl.get(
      'components.querybuilder.header.duplicateFilterTitleSuffix',
    ),
  },
  query: {
    combine: {
      and: intl.get('components.querybuilder.query.combine.and'),
      or: intl.get('components.querybuilder.query.combine.or'),
    },
    noQuery: intl.get('components.querybuilder.query.noQuery'),
    facet: facetResolver,
    setNameResolver: (setId: string) => {
      const set = savedSets?.find((set) => set.id === setId.replace(SET_ID_PREFIX, ''));
      return set ? set.tag : setId;
    },
    facetValueMapping: {
      age_at_recruitment: ageCategoriesKeyLabel,
      'mondo_tagged.age_at_event': ageCategoriesKeyLabel,
      age_biospecimen_collection: ageCategoriesKeyLabel,
      'biospecimens.age_biospecimen_collection': ageCategoriesKeyLabel,
      variant_external_reference: {
        DBSNP: intl.get('facets.options.variant_external_reference.DBSNP'),
        Clinvar: intl.get('facets.options.variant_external_reference.Clinvar'),
        Cosmic: intl.get('facets.options.variant_external_reference.Cosmic'),
      },
      'genes.consequences.predictions.sift_pred': {
        T: intl.get('facets.options.genes__consequences__predictions__sift_pred.T'),
        D: intl.get('facets.options.genes__consequences__predictions__sift_pred.D'),
      },
      'genes.consequences.predictions.polyphen2_hvar_pred': {
        B: intl.get('facets.options.genes__consequences__predictions__polyphen2_hvar_pred.B'),
        D: intl.get('facets.options.genes__consequences__predictions__polyphen2_hvar_pred.D'),
        P: intl.get('facets.options.genes__consequences__predictions__polyphen2_hvar_pred.P'),
      },
      'genes.consequences.predictions.fathmm_pred': {
        T: intl.get('facets.options.genes__consequences__predictions__fathmm_pred.T'),
        D: intl.get('facets.options.genes__consequences__predictions__fathmm_pred.D'),
      },
      'genes.consequences.predictions.lrt_pred': {
        N: intl.get('facets.options.genes__consequences__predictions__lrt_pred.N'),
        D: intl.get('facets.options.genes__consequences__predictions__lrt_pred.D'),
        U: intl.get('facets.options.genes__consequences__predictions__lrt_pred.U'),
      },
      'clinvar.clin_sig': {
        Conflicting_classifications_of_pathogenicity: intl.get(
          'entities.variant.pathogenicity.clinVarLabel.conflicting_classifications_of_pathogenicity',
        ),
        Conflicting_interpretations_of_pathogenicity: intl.get(
          'entities.variant.pathogenicity.clinVarLabel.conflicting_interpretations_of_pathogenicity',
        ),
        no_classification_for_the_single_variant: intl.get(
          'entities.variant.pathogenicity.clinVarLabel.no_classification_for_the_single_variant',
        ),
      },
      'studies.zygosity': {
        HET: intl.get('facets.options.studies__zygosity.HET'),
        WT: intl.get('facets.options.studies__zygosity.WT'),
        HOM: intl.get('facets.options.studies__zygosity.HOM'),
        UNK: intl.get('facets.options.studies__zygosity.UNK'),
      },
    },
  },
  actions: {
    new: intl.get('components.querybuilder.actions.new'),
    addQuery: intl.get('components.querybuilder.actions.addQuery'),
    compare: intl.get('screen.analytics.setOperations.selectSet.compare'),
    compareLessTooltips: intl.get('screen.analytics.setOperations.selectSet.compareLessTooltips'),
    compareGreaterTooltips: intl.get(
      'screen.analytics.setOperations.selectSet.compareGreaterTooltips',
    ),
    combine: intl.get('components.querybuilder.actions.combine'),
    labels: intl.get('components.querybuilder.actions.labels'),
    changeOperatorTo: intl.get('components.querybuilder.actions.changeOperatorTo'),
    delete: {
      title: intl.get('components.querybuilder.actions.delete.title'),
      cancel: intl.get('components.querybuilder.actions.delete.cancel'),
      confirm: intl.get('components.querybuilder.actions.delete.confirm'),
    },
    clear: {
      title: intl.get('components.querybuilder.actions.clear.title'),
      cancel: intl.get('components.querybuilder.actions.clear.cancel'),
      confirm: intl.get('components.querybuilder.actions.clear.confirm'),
      buttonTitle: intl.get('components.querybuilder.actions.clear.buttonTitle'),
      description: intl.get('components.querybuilder.actions.clear.description'),
    },
  },
});

export const getFacetsDictionary = () => ({
  sex_at_birth: {
    display: intl.get('entities.participant.sex'),
  },
  gender: {
    display: intl.get('entities.participant.gender'),
  },
  race: {
    display: intl.get('entities.participant.race'),
  },
  vital_status: intl.get('entities.participant.vital_status'),
  study_code: intl.get('entities.study.study_code'),
  domain: intl.get('entities.study.domain'),
  biospecimen_id: intl.get('entities.biospecimen.biospecimen_id'),
  file_id: intl.get('entities.file.file_id'),
  file_2_id: intl.get('entities.file.file_id'),
  stable_file_id: intl.get('entities.file.file_id'),
  locus: intl.get('entities.variant.variant_id'),
  sources: intl.get('entities.variant.sources'),
  participant_id: intl.get('entities.participant.participant_id'),
  participant_2_id: intl.get('entities.participant.participant_id'),
  sample_id: intl.get('entities.biospecimen.sample_id'),
  sample_2_id: intl.get('entities.biospecimen.sample_id'),
  data_access_codes: {
    access_limitations: intl.get('entities.study.data_access_codes.access_limitations'),
    access_requirements: intl.get('entities.study.data_access_codes.access_requirements'),
  },
  study_designs: intl.get('entities.study.design'),
  data_categories: {
    data_category: intl.get('entities.study.data_category'),
  },
  data_collection_methods: intl.get('entities.study.data_collection_methods'),
  study: {
    study_code: intl.get('entities.study.study_code'),
    name: intl.get('entities.study.name'),
    external_id: 'dbGaP Accession Number',
    programs: {
      name_en: intl.get('entities.program.program_name'),
      name_fr: intl.get('entities.program.program_name'),
      program_id: intl.get('entities.program.program'),
    },
  },
  programs: {
    name_en: intl.get('entities.program.program_name'),
    name_fr: intl.get('entities.program.program_name'),
    program_id: intl.get('entities.program.program'),
  },
  studies: {
    study_code: intl.get('entities.study.study_code'),
    zygosity: intl.get('entities.variant.zygosity'),
    transmission: intl.get('entities.variant.transmission'),
  },
  start: 'Position',
  acl: 'ACL',
  transmissions: 'Transmission',
  controlled_access: 'Access',
  is_harmonized: 'Harmonized Data',
  is_proband: 'Proband',
  diagnosis: {
    affected_status: 'Clinical Status',
    age_at_event_days: 'Age at Diagnosis',
    mondo_id_diagnosis: 'Diagnosis (MONDO)',
    ncit_id_diagnosis: 'Diagnosis (NCIT)',
    source_text: 'Diagnosis (Source Text)',
    source_text_tumor_location: 'Tumor Location (Source Text)',
  },
  diagnoses: {
    diagnosis_source_text: intl.get('entities.participant.diagnosis_source_text'),
  },
  observed_phenotypes: {
    name: intl.get('entities.participant.phenotype_hpo'),
  },
  observed_phenotype_tagged: {
    source_text: intl.get('entities.participant.phenotype_source_text'),
  },
  phenotypes_tagged: {
    source_text: intl.get('entities.participant.phenotype_source_text'),
  },
  icd_tagged: {
    name: intl.get('entities.participant.diagnosis_icd10'),
  },
  sex: intl.get('entities.participant.sex'),
  age_at_recruitment: intl.get('entities.participant.age_at_recruitment'),
  ethnicity: {
    display: intl.get('entities.participant.ethnicity'),
  },
  mondo_tagged: {
    name: intl.get('entities.participant.diagnosis_mondo'),
    source_text: intl.get('entities.participant.diagnosis_source_text'),
    age_at_event: intl.get('entities.participant.age_at_diagnosis'),
  },
  mondo: {
    name: intl.get('entities.participant.diagnosis_mondo'),
  },
  sample_type: intl.get('entities.biospecimen.sample_type'),
  biospecimen_tissue_source: intl.get('entities.biospecimen.biospecimen_tissue_source'),
  age_biospecimen_collection: intl.get('entities.biospecimen.age_biospecimen_collection'),
  cancer_biospecimen_type: intl.get('entities.biospecimen.cancer_biospecimen_type'),
  tumor_normal_designation: intl.get('entities.biospecimen.tumor_normal_designation'),
  tumor_histological_type: {
    display: intl.get('entities.biospecimen.tumor_histological_type.display'),
    text: intl.get('entities.biospecimen.tumor_histological_type.text'),
  },
  cancer_anatomic_location: {
    display: intl.get('entities.biospecimen.cancer_anatomic_location.display'),
    text: intl.get('entities.biospecimen.cancer_anatomic_location.text'),
  },
  biospecimens: {
    biospecimen_tissue_source: intl.get('entities.biospecimen.biospecimen_tissue_source'),
    age_biospecimen_collection: intl.get('entities.biospecimen.age_biospecimen_collection'),
  },
  files: {
    dataset: intl.get('entities.file.dataset'),
    data_category: intl.get('entities.file.data_category'),
    data_type: intl.get('entities.file.data_type'),
    file_format: intl.get('entities.file.file_format'),
    sequencing_experiment: {
      experimental_strategies: intl.get('entities.file.strategy'),
    },
  },
  clinvar: {
    clin_sig: 'ClinVar',
  },
  data_category: intl.get('entities.file.data_category'),
  data_type: intl.get('entities.file.data_type'),
  file_format: intl.get('entities.file.file_format'),
  dataset: intl.get('entities.file.dataset'),
  sequencing_experiment: {
    experimental_strategies: intl.get('entities.file.strategy'),
    analysis_id: intl.get('entities.file.sequencing_experiment.analysis_id'),
    experimental_strategies_1: {
      display: intl.get('entities.file.strategy'),
    },
    profiling_resolutions: intl.get('entities.file.sequencing_experiment.profiling_resolution'),
    platforms: intl.get('entities.file.sequencing_experiment.platform'),
    bio_informatic_analysis: intl.get(
      'entities.file.sequencing_experiment.bio_informatic_analysis',
    ),
    selection: {
      display: intl.get('entities.file.sequencing_experiment.selection'),
    },
  },
  variant_class: intl.get('entities.variant.variant_class'),
  variant_external_reference: intl.get('entities.variant.variant_external_reference'),
  consequences: {
    consequence: intl.get('entities.variant.consequences.consequence'),
    consequences: intl.get('entities.variant.consequences.consequences'),
    biotype: intl.get('entities.variant.geneType'),
    vep_impact: 'VEP',
    predictions: {
      sift_pred: 'SIFT',
      polyphen2_hvar_pred: 'PolyPhen-2 HVAR',
      fathmm_pred: 'FATHMM',
      cadd_rankscore: 'CADD',
      lrt_pred: 'LRT',
      revel_rankscore: 'REVEL',
      dann_rankscore: 'DANN',
    },
  },
  genes: {
    symbol: intl.get('entities.variant.gene'),
    consequences: {
      consequence: intl.get('entities.variant.consequences.consequence'),
      consequences: intl.get('entities.variant.consequences.consequences'),
      biotype: intl.get('entities.variant.geneType'),
      vep_impact: 'VEP',
      predictions: {
        cadd_score: 'CADD (Raw)',
        cadd_phred: 'CADD (Phred)',
        dann_score: 'DANN',
        fathmm_pred: 'FATHMM',
        lrt_pred: 'LRT',
        polyphen2_hvar_pred: 'PolyPhen-2 HVAR',
        revel_score: 'REVEL',
        sift_pred: 'SIFT',
      },
    },
    biotype: intl.get('entities.variant.geneType'),
    gnomad: {
      pli: 'gnomAD pLI',
      loeuf: 'gnomAD LOEUF',
    },
    spliceai: {
      ds: 'SpliceAI',
    },
    hpo: {
      hpo_term_label: 'HPO',
    },
    orphanet: {
      panel: 'ORPHANET',
    },
    omim: {
      name: 'OMIM',
    },
    ddd: {
      disease_name: 'DDD',
    },
    cosmic: {
      tumour_types_germline: 'COSMIC',
    },
  },
  external_frequencies: {
    gnomad_genomes_2_1_1: { af: 'gnomAD Genome 2.1' },
    gnomad_genomes_3: { af: 'gnomAD Genome 3.1.2' },
    gnomad_exomes_2_1_1: { af: 'gnomAD Exome 2.1' },
    topmed_bravo: { af: 'TopMed' },
    thousand_genomes: { af: '1000 Genomes' },
  },
  internal_frequencies_wgs: {
    total: {
      af: intl.get('entities.variant.frequencies.internal_frequencies_wgs_af'),
      pf: intl.get('entities.variant.frequencies.internal_frequencies_wgs_pf'),
    },
  },
  frequencies: {
    internal: {
      upper_bound_kf: {
        af: 'KF Allele Frequency',
      },
    },
    gnomad_genomes_2_1: {
      af: 'gnomAD Genome 2.1',
    },
    gnomad_genomes_3_0: {
      af: 'gnomAD Genome 3.0',
    },
    gnomad_genomes_3_1_1: {
      af: 'gnomAD Genome 3.1',
    },
    gnomad_exomes_2_1: {
      af: 'gnomAD Exome 2.1',
    },
    topmed: {
      af: 'TopMed',
    },
    one_thousand_genomes: {
      af: '1000 Genomes',
    },
  },
  tooltips: {
    genes: {
      hpo: {
        hpo_term_label: 'Human Phenotype Ontology',
      },
      orphanet: {
        panel: 'ORPHANET',
      },
      omim: {
        name: 'Online Mendelian Inheritance in Man ',
      },
      ddd: {
        disease_name: 'Deciphering Developmental Disorders',
      },
      cosmic: {
        tumour_types_germline: 'Catalogue Of Somatic Mutations In Cancer',
      },
      consequences: {
        vep_impact: 'Ensembl Variant Effect Predictor',
        predictions: {
          cadd_score: 'Combined Annotation Dependent Depletion',
          cadd_phred: 'Combined Annotation Dependent Depletion PHRED',
          dann_score: 'Deleterious Annotation of genetic variants using Neural Networks',
          fathmm_pred: 'Functional Analysis Through Hidden Markov Models',
          lrt_pred: 'Likelihood Ratio Test',
          polyphen2_hvar_pred: 'Polymorphism Phenotyping v2 HumVar',
          revel_score: 'Rare Exome Variant Ensemble Learner',
          sift_pred: 'Sorting Intolerant From Tolerant',
        },
      },
    },
    study_designs: intl.get('entities.study.design_tooltip'),
    data_collection_methods: intl.get('entities.study.data_collection_methods_tooltip'),
  },
  chromosome: intl.get('entities.variant.chromosome'),
  zygosity: intl.get('entities.variant.zygosity'),
  gene_external_reference: intl.get('entities.variant.variant_external_reference'),
  gene: {
    panels: intl.get('entities.variant.panels'),
  },
  population: intl.get('entities.study.population'),
  family_id: intl.get('entities.participant.family_id'),
  relationship_to_proband: intl.get('entities.participant.family_position'),
  family_type: intl.get('entities.participant.family_type'),
});

export const getResizableGridDictionary = () => ({
  download: {
    fileNameTemplate: intl.get('screen.dataExploration.tabs.summary.download.fileNameTemplate'),
    fileNameDateFormat: intl.get('screen.dataExploration.tabs.summary.download.fileNameDateFormat'),
    download: intl.get('screen.dataExploration.tabs.summary.download.download'),
    data: intl.get('screen.dataExploration.tabs.summary.download.data'),
    svg: intl.get('screen.dataExploration.tabs.summary.download.svg'),
    png: intl.get('screen.dataExploration.tabs.summary.download.png'),
    removeChart: intl.get('screen.dataExploration.tabs.summary.download.removeChart'),
    preview: intl.get('screen.dataExploration.tabs.summary.download.preview'),
  },
  columnSelector: {
    reset: intl.get('screen.dataExploration.tabs.summary.columnSelector.reset'),
    tooltip: intl.get('screen.dataExploration.tabs.summary.columnSelector.tooltip'),
  },
});
