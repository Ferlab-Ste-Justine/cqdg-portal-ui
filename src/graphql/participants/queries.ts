import { gql } from '@apollo/client';

export const GET_PARTICIPANTS = gql`
  query getParticipants($sqon: JSON, $first: Int, $offset: Int, $sort: [Sort], $searchAfter: JSON) {
    Participant {
      hits(filters: $sqon, first: $first, offset: $offset, sort: $sort, searchAfter: $searchAfter) {
        total
        edges {
          searchAfter
          node {
            id
            participant_id
            participant_2_id
            age_at_recruitment
            age_of_death
            cause_of_death
            ethnicities {
              display
              another_category
            }
            race {
              display
              another_category
            }
            gender {
              display
            }
            sex_at_birth {
              display
            }
            sex
            is_a_proband
            is_affected
            vital_status
            submitter_participant_id
            family_id
            family_type
            relationship_to_proband
            files {
              hits {
                total
                edges {
                  node {
                    file_id
                    data_type
                    sequencing_experiment {
                      experimental_strategies
                      type_of_sequencing
                    }
                  }
                }
              }
            }
            family_relationships {
              hits {
                total
                edges {
                  node {
                    focus_participant_id
                    participant_id
                    family_id
                    family_type
                    focus_participant_id
                    relationship_to_proband
                    submitter_family_id
                    submitter_participant_id
                    is_affected
                  }
                }
              }
            }
            biospecimens {
              hits {
                total
                edges {
                  node {
                    sample_id
                    biospecimen_id
                    sample_type
                    biospecimen_tissue_source
                    cancer_biospecimen_type
                    age_biospecimen_collection
                    tumor_normal_designation
                    tumor_histological_type {
                      display
                      text
                    }
                    cancer_anatomic_location {
                      display
                      text
                    }
                  }
                }
              }
            }
            study_code
            study {
              study_code
              name
              population
              domain
              data_access_codes {
                access_limitations
                access_requirements
              }
              access_authority {
                type
                value
              }
              programs {
                hits {
                  edges {
                    node {
                      program_id
                    }
                  }
                }
              }
            }
            icd_tagged {
              hits {
                edges {
                  node {
                    age_at_event
                    is_leaf
                    is_tagged
                    name
                    parents
                    internal_phenotype_id
                  }
                }
              }
            }
            mondo {
              hits {
                edges {
                  node {
                    age_at_event
                    is_leaf
                    is_tagged
                    name
                    parents
                  }
                }
              }
            }
            mondo_tagged {
              hits {
                edges {
                  node {
                    age_at_event
                    is_leaf
                    is_tagged
                    name
                    parents
                    internal_phenotype_id
                    source_text
                  }
                }
              }
            }
            phenotypes_tagged {
              hits {
                total
                edges {
                  node {
                    age_at_event
                    is_leaf
                    is_tagged
                    name
                    internal_phenotype_id
                    source_text
                    is_observed
                  }
                }
              }
            }
            observed_phenotypes {
              hits {
                total
                edges {
                  node {
                    age_at_event
                    is_leaf
                    is_tagged
                    name
                    parents
                  }
                }
              }
            }
            observed_phenotype_tagged {
              hits {
                total
                edges {
                  node {
                    age_at_event
                    internal_phenotype_id
                    is_leaf
                    is_tagged
                    name
                    parents
                    source_text
                  }
                }
              }
            }
            diagnoses {
              hits {
                total
                edges {
                  node {
                    fhir_id
                    diagnosis_ICD_code
                    diagnosis_mondo_code
                    diagnosis_source_text
                    age_at_diagnosis
                    diagnosis_icd_display
                    diagnosis_mondo_display
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const MATCH_PARTICIPANTS = gql`
  query matchParticipants($sqon: JSON, $first: Int, $offset: Int) {
    Participant {
      hits(filters: $sqon, first: $first, offset: $offset) {
        total
        edges {
          node {
            id
            participant_id
            submitter_participant_id
            study_code
          }
        }
      }
    }
  }
`;

export const GET_PARTICIPANTS_COUNT = gql`
  query getParticipantsCount($sqon: JSON) {
    Participant {
      hits(filters: $sqon) {
        total
      }
    }
  }
`;

export const GET_PARTICIPANT_BY_ID = gql`
  query getParticipantById($sqon: JSON) {
    Participant {
      hits(filters: $sqon) {
        edges {
          node {
            id
            participant_id
          }
        }
      }
    }
  }
`;
