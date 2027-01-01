import { apiGet } from '../lib/api'
import type { Profile, Project, Skill } from '../types/profile'

export function getProfile() {
  return apiGet<Profile>('profile/')
}

export function getProjects() {
  return apiGet<Project[]>('projects/')
}

export function getSkills() {
  return apiGet<Skill[]>('skills/')
}