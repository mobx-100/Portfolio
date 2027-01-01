export type Profile = {
  name: string
  role: string
  bio: string
  email: string
  github: string
  linkedin: string
  resume_url: string | null
}

export type Project = {
  title: string
  slug: string
  description: string
  tech_stack: string[]
  github_url: string
  live_url: string | null
  image_url: string | null
  featured: boolean
}

export type Skill = {
  category: string
  items: string[]
}