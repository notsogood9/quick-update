import { pageMetadata } from '@/lib/seo';
import React from 'react'
import AboutHero from '../componets/aboutHero'
import MissionVision from '../componets/missionVision'
import TimelineSection from '../componets/timelineSection'
import TeamSection from '../componets/teamSection'
import ServiceAreas from '../componets/serviceAreas'
import TestimonialSection from '../componets/testimonialSection'
import WhatWeDo from '../componets/whatWeDo'
import BecomeClientCTA from '../componets/becomeClientCTA'
import AddressLocation from '../componets/addressLocation'


function AboutUs() {
  return (
    <div className='w-full overflow-x-hidden'>
      <AboutHero />
      <WhatWeDo />
      <MissionVision />
      <TimelineSection />
      <TeamSection />

      <AddressLocation />
      <ServiceAreas />
      <BecomeClientCTA />
      <TestimonialSection />
    </div>
  )
}

export default AboutUs

export const metadata = pageMetadata("About Ashmiti Enterprise in Vadodara", "Learn about Ashmiti Enterprise, a printing and IT service provider in Vadodara since 2002. Explore our cartridge, equipment and maintenance services.", "/aboutus");
