/**
 * Tripura Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Tripura)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI Tripura General Administration Department',
    items: [
      'RTI Tripura General Administration Department',
      'RTI Tripura Home Department',
      'RTI Tripura Police Department',
      'RTI Tripura Law Department',
      'RTI Tripura Election Department',
    ]},
  {
    category: 'RTI Tripura Finance Department',
    items: [
      'RTI Tripura Finance Department',
      'RTI Tripura Revenue Department',
      'RTI Tripura Registration & Stamps Department',
    ]},
  {
    category: 'RTI Tripura Education Department',
    items: [
      'RTI Tripura Education Department',
      'RTI Tripura Higher Education Department',
      'RTI Tripura Technical Education Department',
      'RTI Tripura Youth Affairs & Sports Department',
    ]},
  {
    category: 'RTI Tripura Health & Medical Services',
    items: [
      'RTI Tripura Health & Family Welfare Department',
    ]},
  {
    category: 'RTI Tripura Infrastructure & Development',
    items: [
      'RTI Tripura Public Works Department',
      'RTI Tripura Urban Development Department',
      'RTI Tripura Transport Department',
      'RTI Tripura Rural Development Department',
    ]},
  {
    category: 'RTI Tripura Agriculture & Rural Economy',
    items: [
      'RTI Tripura Agriculture & Farmers Welfare Department',
      'RTI Tripura Horticulture Department',
    ]},
  {
    category: 'RTI Tripura Industries, Commerce & Tourism',
    items: [
      'RTI Tripura Industries & Commerce Department',
      'RTI Tripura Tourism Department',
    ]},
  {
    category: 'RTI Tripura Social Welfare & Employment',
    items: [
      'RTI Tripura Social Welfare & Social Education Department',
    ]},
  {
    category: 'RTI Tripura Information Technology & Culture',
    items: [
      'RTI Tripura Information Technology Department',
    ]}];

// Export for Rajasthan (using Tripura structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

