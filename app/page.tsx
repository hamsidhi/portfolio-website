import { Hero } from '@/components/home/hero'
import { VoiceAgentFeature } from '@/components/home/voice-agent-feature'
import { AgmisFeature } from '@/components/home/agmis-feature'
import { WhyHireMe } from '@/components/home/why-hire-me'
import { SelectedProjects } from '@/components/home/selected-projects'
import { SpeakingHighlight } from '@/components/speaking'
import { CourseHighlight } from '@/components/course'
import {
  ExperienceHighlight,
  CertificationsHighlight,
  AboutPreview,
  ContactCta,
} from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <VoiceAgentFeature />
      <div className="section-rule" aria-hidden />
      <AgmisFeature />
      <div className="section-rule" aria-hidden />
      <WhyHireMe />
      <SelectedProjects />
      <div className="section-rule" aria-hidden />
      <ExperienceHighlight />
      <SpeakingHighlight />
      <CourseHighlight />
      <CertificationsHighlight />
      <AboutPreview />
      <ContactCta />
    </>
  )
}
