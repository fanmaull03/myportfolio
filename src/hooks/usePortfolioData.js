import { projects } from '../data/projects'
import { certifications } from '../data/certifications'

// Data is static (see src/data/projects.js and src/data/certifications.js).
// Keeps the { data, loading, error } shape so consuming components don't
// need to change.
export function useProjects() {
  return { projects, loading: false, error: null }
}

export function useCertifications() {
  return { certifications, loading: false, error: null }
}
