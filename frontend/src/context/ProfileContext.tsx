import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getProfile, getProjects, getSkills } from '../services/profile'
import type { Profile, Project, Skill } from '../types/profile'

type ProfileContextType = {
  profile: Profile | null
  projects: Project[]
  skills: Skill[]
  loading: boolean
  error: string | null
}

const ProfileContext = createContext<ProfileContextType | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getProfile(), getProjects(), getSkills()])
      .then(([nextProfile, nextProjects, nextSkills]) => {
        setProfile(nextProfile)
        setProjects(nextProjects)
        setSkills(nextSkills)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load portfolio data.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <ProfileContext.Provider value={{ profile, projects, skills, loading, error }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)

  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider')
  }

  return context
}