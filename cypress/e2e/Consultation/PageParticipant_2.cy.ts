/// <reference types="cypress"/>
import '../../support/commands';

describe('Page d\'un participant - Vérifier les informations affichées', () => {
  const setupTest = () => {
    cy.login();
    cy.visitParticipantEntity('PT0000817');
  };

  it('Titre', () => {
    setupTest();
    cy.get('[class*="EntityTitle"]').contains('PT0000817');
  });

  it('Panneau Summary', () => {
    setupTest();
    cy.get('[data-cy="SummaryHeader_Studies_Button"]').contains(/^1$/);
    cy.get('[data-cy="SummaryHeader_Studies_Button"]').contains('Study');
    cy.get('[data-cy="SummaryHeader_Biospecimens_Button"]').contains(/^1$/);
    cy.get('[data-cy="SummaryHeader_Biospecimens_Button"]').contains(/^Biospecimen$/);
    cy.get('[data-cy="SummaryHeader_Files_Button"]').contains(/^6$/);
    cy.get('[data-cy="SummaryHeader_Files_Button"]').contains('Files');
    cy.get('[id="summary"] [class="ant-collapse-header"]').contains('Summary').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-label"]').eq(0).contains('ID').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(0).contains('PT0000817').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-label"]').eq(1).contains('External Participant ID').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(1).contains('HSJ-1625-577').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-label"]').eq(2).contains('Study').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(2).contains('Developmental and epileptic encephalopathies (T-DEE)').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-label"]').eq(3).contains('Family Type').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(3).contains('Case-parent trio').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(3).find('[class*="ant-tag-cyan"]').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-label"]').eq(4).contains('Family Position').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(4).contains('Proband').should('exist');
    cy.get('[id="summary"] [class="ant-descriptions-item-content"]').eq(4).find('[class*="ant-tag-purple"]').should('exist');
  });

  it('Panneau Profile', () => {
    setupTest();
    cy.get('[id="profile"] [class*="EntityDescriptions_title"]').contains('Profile').should('exist');
    cy.get('[id="profile"] [class="ant-collapse-header"]').contains('Profile').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(0).contains('Sex').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(0).contains('Male').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(0).find('[class*="ColorTag_genderMale"]').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(1).contains('Gender').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(1).contains('Man').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(2).contains('Race').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(2).contains('Another Racial Category').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(3).contains('Race (Other)').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(3).contains('Fluff').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(4).contains(/^Ethnicity$/).should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(4).contains('-').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(5).contains('Ethnicity (Other)').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(5).contains('-').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(6).contains('Age at Recruitment').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(6).contains('-').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(7).contains('Vital Status').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(7).contains('Missing - Unknown').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(7).find('[class*="ant-tag-red"]').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(8).contains('Age at Death').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(8).contains('-').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-label"]').eq(9).contains('Cause of Death').should('exist');
    cy.get('[id="profile"] [class="ant-descriptions-item-content"]').eq(9).contains('-').should('exist');
  });
  
  it('Panneau Family (sans famille)', () => {
    setupTest();
    cy.visitParticipantEntity('PT0000603');
    cy.get('[id="family"]').should('not.exist');
  });

  it('Panneau Family (avec famille)', () => {
    setupTest();
    cy.resetColumns('family');
    cy.get('[id="family"] [class*="EntityTable_title"]').contains('Family').should('exist');
    cy.get('[id="family"] [class="ant-collapse-header"]').contains('Family ( ').should('exist');
    cy.get('[id="family"] [class="ant-collapse-header"]').contains('FM0000540').should('exist');
    cy.get('[id="family"] [class="ant-collapse-header"]').contains(' )').should('exist');
    cy.get('[id="family"] thead th[class="ant-table-cell"]').eq(0).contains('Participant').should('exist');
    cy.get('[id="family"] thead th[class="ant-table-cell"]').eq(1).contains('Family Position').should('exist');
    cy.get('[id="family"] thead th[class="ant-table-cell"]').eq(2).contains('Disease Status').should('exist');
    cy.get('[data-row-key="PT0000817"] td[class="ant-table-cell"]').eq(0).contains('PT0000817').should('exist');
    cy.get('[data-row-key="PT0000817"] td[class="ant-table-cell"]').eq(1).contains('Proband').should('exist');
    cy.get('[data-row-key="PT0000817"] td[class="ant-table-cell"]').eq(2).contains('Yes').should('exist');
    cy.get('[data-row-key="PT0001177"] td[class="ant-table-cell"]').eq(0).contains('PT0001177').should('exist');
    cy.get('[data-row-key="PT0001177"] td[class="ant-table-cell"]').eq(1).contains('Father').should('exist');
    cy.get('[data-row-key="PT0001177"] td[class="ant-table-cell"]').eq(2).contains('No').should('exist');
    cy.get('[data-row-key="PT0000964"] td[class="ant-table-cell"]').eq(0).contains('PT0000964').should('exist');
    cy.get('[data-row-key="PT0000964"] td[class="ant-table-cell"]').eq(1).contains('Mother').should('exist');
    cy.get('[data-row-key="PT0000964"] td[class="ant-table-cell"]').eq(2).contains('No').should('exist');
  });

  it('Panneau Data Access', () => {
    setupTest();
    cy.get('[id="data_access"] [class*="EntityDescriptions_title"]').contains('Data Access').should('exist');
    cy.get('[id="data_access"] [class="ant-collapse-header"]').contains('Data Access').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-label"]').eq(0).contains('Access Limitations').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(0).contains('health or medical or biomedical research').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(0).contains('DUO:').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(0).contains('0000006').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-label"]').eq(1).contains('Access Requirements').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(1).contains('genetic studies only').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(1).contains('DUO:').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(1).contains('0000016').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(1).contains('See more').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-label"]').eq(2).contains('Access Authority').should('exist');
    cy.get('[id="data_access"] [class="ant-descriptions-item-content"]').eq(2).contains('toto@gov.org').should('exist');
  });
  
  it('Panneau Diagnoses', () => {
    setupTest();
    cy.resetColumns('diagnosis');
    cy.get('[id="diagnosis"] [class*="EntityTable_title"]').contains('Diagnosis').should('exist');
    cy.get('[id="diagnosis"] [class="ant-collapse-header"]').contains('Diagnoses').should('exist');
    cy.get('[id="diagnosis"] [class="ant-collapse-header"]').contains('(1)').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(0).contains('Diagnosis (MONDO)').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(1).contains('Diagnosis (ICD-10)').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(2).contains('Diagnosis (Source Text)').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(3).contains('Age').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(4).contains('Cancer').should('exist');
    cy.get('[id="diagnosis"] thead th[class="ant-table-cell"]').eq(5).contains('MONDO Term').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(0).contains('epilepsy').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(0).contains('MONDO:').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(0).contains('0005027').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(1).contains('Generalized idiopathic epilepsy and epileptic syndromes, intractable').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(1).contains('G40.31').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(2).contains('Intractable Epilepsy').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(3).contains('-').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(4).contains('-').should('exist');
    cy.get('[id="diagnosis"] td[class="ant-table-cell"]').eq(5).contains(/21\d{1}/).should('exist');
  });
  
  it('Panneau Phenotypes', () => {
    setupTest();
    cy.resetColumns('phenotype');
    cy.get('[id="phenotype"] [class*="EntityTable_title"]').contains('Phenotype').should('exist');
    cy.get('[id="phenotype"] [class="ant-collapse-header"]').contains('Phenotypes').should('exist');
    cy.get('[id="phenotype"] [class="ant-collapse-header"]').contains('(1)').should('exist');
    cy.get('[id="phenotype"] thead th[class="ant-table-cell"]').eq(0).contains('Phenotype (HPO)').should('exist');
    cy.get('[id="phenotype"] thead th[class="ant-table-cell"]').eq(1).contains('Phenotype (Source Text)').should('exist');
    cy.get('[id="phenotype"] thead th[class="ant-table-cell"]').eq(2).contains('Interpretation').should('exist');
    cy.get('[id="phenotype"] thead th[class="ant-table-cell"]').eq(3).contains('Age').should('exist');
    cy.get('[id="phenotype"] thead th[class="ant-table-cell"]').eq(4).contains('HPO Term').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(0).contains('Seizure').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(0).contains('HP').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(0).contains('0001250').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(1).contains('Intractable seizures').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(2).contains('Observed').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(3).contains('Neonatal').should('exist');
    cy.get('[data-row-key="PH0000417"] td[class="ant-table-cell"]').eq(4).contains('206').should('exist');
  });
  
  it('Panneau Biospecimens', () => {
    setupTest();
    cy.resetColumns('biospecimen');
    cy.showColumn('Cancer Tissue Type');
    cy.showColumn('Tumor Type (NCIt)');
    cy.showColumn('Tumor Type (Source Text)');
    cy.showColumn('Tumor Location (NCIt)');
    cy.showColumn('Tumor Location (Source Text)');
    cy.get('[id="biospecimen"] [class*="EntityTable_title"]').contains('Biospecimen').should('exist');
    cy.get('[id="biospecimen"] [class="ant-collapse-header"]').contains('Biospecimens').should('exist');
    cy.get('[id="biospecimen"] [class="ant-collapse-header"]').contains('(1)').should('exist');
    cy.get('[id="biospecimen"] [class="ant-collapse-header"]').contains('View in Data Explorer').should('exist');
    cy.get('[id="biospecimen"] [class="ant-collapse-header"] svg[class="anticon"]').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(0).contains('Sample').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(1).contains('Biospecimen').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(2).contains('Sample Type').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(3).contains('Tissue').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(4).contains('Cancer Tissue Type').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(5).contains('Age').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(6).contains('Tumor Status').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(7).contains('Tumor Type (NCIt)').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(8).contains('Tumor Type (Source Text)').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(9).contains('Tumor Location (NCIt)').should('exist');
    cy.get('[id="biospecimen"] thead th[class*="ant-table-cell"]').eq(10).contains('Tumor Location (Source Text)').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(0).contains('SR0000215').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(1).contains('SP0000824').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(2).contains('DNA').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(2).contains('NCIT:').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(2).contains('C449').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(3).contains('Blood').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(3).contains('NCIT:').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(3).contains('C12434').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(4).contains('-').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(5).contains('-').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(6).contains('Not applicable').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(7).contains('-').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(8).contains('-').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(9).contains('-').should('exist');
    cy.get('[id="biospecimen"] td[class="ant-table-cell"]').eq(10).contains('-').should('exist');
  });
  
  it('Panneau Files', () => {
    setupTest();
    cy.get('[id="data_file"] [class*="EntityTable_title"]').contains('Data File').should('exist');
    cy.get('[id="data_file"] [class="ant-collapse-header"]').contains('Data Files').should('exist');
    cy.get('[id="data_file"] [class="ant-collapse-header"]').contains('(6)').should('exist');
    cy.get('[id="data_file"] [class="ant-collapse-header"]').contains('View in Data Explorer').should('exist');
    cy.get('[id="data_file"] [class="ant-collapse-header"] svg[class="anticon"]').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_subTitle"]').eq(0).contains('File counts by Data Type').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(0).find('thead th[class="ant-table-cell"]').eq(0).contains('Data Type').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(0).find('thead th[class="ant-table-cell"]').eq(1).contains('Files').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(0).find('thead th[class="ant-table-cell"]').eq(2).contains('(n=6)').should('exist');
    cy.get('[id="data_file"] [data-row-key="Copy Number Variations (CNVs)"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Copy Number Variations (CNVs)"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');
    cy.get('[id="data_file"] [data-row-key="Single Nucleotide Variants (SNVs)"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Single Nucleotide Variants (SNVs)"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');
    cy.get('[id="data_file"] [data-row-key="Quality Control Metrics"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Quality Control Metrics"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');
    cy.get('[id="data_file"] [data-row-key="Structural Variations (SVs)"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Structural Variations (SVs)"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');
    cy.get('[id="data_file"] [data-row-key="Aligned Reads"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Aligned Reads"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');
    cy.get('[id="data_file"] [data-row-key="Annotated SNV"] td[class="ant-table-cell"]').eq(1).contains(/^1$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="Annotated SNV"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 16.6"]').should('exist');

    cy.get('[id="data_file"] [class*="EntityTable_subTitle"]').eq(1).contains('File counts by Strategy').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(1).find('thead th[class="ant-table-cell"]').eq(0).contains('Strategy').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(1).find('thead th[class="ant-table-cell"]').eq(1).contains('Files').should('exist');
    cy.get('[id="data_file"] [class*="EntityTable_contentTable"]').eq(1).find('thead th[class="ant-table-cell"]').eq(2).contains('(n=6)').should('exist');
    cy.get('[id="data_file"] [data-row-key="WGS"] td[class="ant-table-cell"]').eq(1).contains(/^6$/).should('exist');
    cy.get('[id="data_file"] [data-row-key="WGS"] td[class="ant-table-cell"]').eq(2).find('[style*="width: 100%"]').should('exist');
  });
});
