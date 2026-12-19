import type { ComponentType } from 'react'
import type { ProjectSlug } from '../../../data/work'
import { AcademyDesktop, AcademyMobile } from './Academy'
import { BeautyDesktop, BeautyMobile } from './Beauty'
import { ClinicDesktop, ClinicMobile } from './Clinic'
import { EstatesDesktop, EstatesMobile } from './Estates'
import { FitnessDesktop, FitnessMobile } from './Fitness'
import { RestaurantDesktop, RestaurantMobile } from './Restaurant'

/** Design widths the screens are authored at. */
export const DESKTOP_W = 1200
export const MOBILE_W = 390

/** Preview screens per project — register new projects here. */
export const projectScreens: Record<ProjectSlug, { Desktop: ComponentType; Mobile: ComponentType }> = {
  'brightpath-academy': { Desktop: AcademyDesktop, Mobile: AcademyMobile },
  'ironcore-fitness': { Desktop: FitnessDesktop, Mobile: FitnessMobile },
  'the-urban-plate': { Desktop: RestaurantDesktop, Mobile: RestaurantMobile },
  'aura-skin-beauty': { Desktop: BeautyDesktop, Mobile: BeautyMobile },
  'medicare-clinic': { Desktop: ClinicDesktop, Mobile: ClinicMobile },
  'prime-estates': { Desktop: EstatesDesktop, Mobile: EstatesMobile },
}
