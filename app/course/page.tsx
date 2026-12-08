import type { Metadata } from 'next'
import { PageHero } from '@/components/section'
import { CourseDetails } from '@/components/course'
import { course } from '@/lib/content'

export const metadata: Metadata = {
  title: course.title,
  description: course.summary,
}

export default function CoursePage() {
  return (
    <>
      <PageHero label="Certificate Course" title={course.title} description={course.tagline} />
      <CourseDetails />
    </>
  )
}
