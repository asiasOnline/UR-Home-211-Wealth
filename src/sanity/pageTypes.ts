// Convenience aliases for each page section, derived from the generated query types.
// Regenerate the source types with `pnpm typegen` after changing a schema or query.
import type { ABOUT_PAGE_QUERY_RESULT, HOME_PAGE_QUERY_RESULT, SERVICE_PAGE_QUERY_RESULT, } from "./types"

type HomePage = NonNullable<HOME_PAGE_QUERY_RESULT>

export type HeroData = NonNullable<HomePage["hero"]>
export type MissionData = NonNullable<HomePage["mission"]>
export type StatsData = NonNullable<HomePage["stats"]>
export type HowWeHelpData = NonNullable<HomePage["howWeHelp"]>
export type QualificationsData = NonNullable<HomePage["qualifications"]>
export type DoTodayData = NonNullable<HomePage["doToday"]>
export type SupportData = NonNullable<HomePage["support"]>
export type ReferralPartnersData = NonNullable<HomePage["referralPartners"]>
export type SocialFeedData = NonNullable<HomePage["socialFeed"]>

type AboutPage = NonNullable<ABOUT_PAGE_QUERY_RESULT>

export type AboutHeroData = NonNullable<AboutPage["hero"]>
export type MissionVisionData = NonNullable<AboutPage["missionVision"]>
export type HowWeStartedData = NonNullable<AboutPage["howWeStarted"]>
export type ParentOrgData = NonNullable<AboutPage["parentOrg"]>
export type ValuesData = NonNullable<AboutPage["values"]>
export type WorkWithData = NonNullable<AboutPage["workWith"]>
export type FoundersData = NonNullable<AboutPage["founders"]>
export type FutureCommitmentData = NonNullable<AboutPage["futureCommitment"]>

type ServicePage = NonNullable<SERVICE_PAGE_QUERY_RESULT>

export type ServiceHeroData = NonNullable<ServicePage["hero"]>