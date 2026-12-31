import { WaveText } from "@/app/components/WaveText";
import type { Metadata } from "next";
import { ShadowBox } from "@/app/components/ShadowBox";
import { NewsletterSignUp } from "@/app/components/NewsletterSignUp";
import { Button } from "@/app/components/Button";
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@/app/components/Tabs";
import { Photo } from "@/app/components/Photo";
import { GridWrapper } from "@/app/components/GridWrapper";
import { AnimatedMobilePhotos } from "@/app/components/AnimatedMobilePhotos";
import { PageSection } from "../components/PageSection";
import { ContentLink } from "../components/ContentLink";
import { VideoCard } from "../components/VideoCard";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Talks and presentations by John Doe. Conference talks, workshops, and videos.",
};

interface Talk {
  title: string;
  description: string;
  event: string;
  url?: string;
}

const talksAndPresentations: Talk[] = [
  {
    title: "Behind the Scenes of Tailwind CSS",
    description:
      "Ever peeked into Tailwind's source code? You'll see exactly how thousands of utility classes get generated, the purging techniques that scan your templates to slash bundle sizes, and how JIT compilation delivers unlimited arbitrary values without tanking performance.",
    event: "Stir Trek 2025",
    url: "https://youtu.be/qx_t3uae1o4?si=uvU6dITj1UjbBELf",
  },
  {
    title: "What's New in Tailwind CSS v4?",
    description:
      "Tailwind CSS v4 brings numerous enhancements to the developer experience. In this session, we'll explore the key changes and new features to help you prepare for the official release of v4.",
    event: "Commit Your Code Conference",
    url: "https://www.youtube.com/live/Ils_dA_fHmY?si=Jk-2MDczcxbE95La&t=15711",
  },
  {
    title: "The Power of a Second Brain in a Developer's Workflow",
    description:
      "Instead of using AI to solve a problem and forgetting the solution moments later, use a Second Brain to enhance memory retention and discover related information in context of your past experiences. ",
    event: "C3 Dev Fest",
    url: "https://gitnation.com/contents/the-power-of-a-second-brain-in-a-developers-workflow",
  },
  {
    title: "Choosing Blog Topics and Boosting Content with SEO",
    description:
      "Learn the art of selecting high-traffic article topics and mastering effective writing and formatting techniques to maximize engagement and readership.",
    event: "THAT Conference",
    url: "https://www.youtube.com/watch?v=VS01DHSnGV0&t",
  },
  {
    title: "The Nest Big Thing in CSS: An Introduction to Native Class Nesting",
    description:
      "Let's explore native class nesting in CSS! We'll cover the fundamentals of nesting, its benefits, and browser support.",
    event: "Dallas Software Developer Meetup",
    url: "https://www.youtube.com/watch?v=4lNEn9bY-GE",
  },
  {
    title:
      "Reactivity Without the Headache - An Introduction to Angular Signals",
    description:
      "Learn how Angular Signals introduce a new reactive way to track state across your application. We'll refactor real code to use this new reactive pattern to simplify and minimize the codebase.",
    event: "Lunch & Learn",
  },
  {
    title: "Application Confidence - An Introduction to Testing React",
    description:
      "An introducing to testing React Applications with the React Testing Library!",
    event: "Dallas Software Developer Meetup",
  },
  {
    title: "Live Link Previews with Next.js",
    description:
      "Learn how to display a preview of an externally linked site in your Next.js application!",
    event: "Dallas Software Developer Meetup",
  },
  {
    title: "FullStack <development /> Chat",
    description:
      "I was invited by a Shashi Lo to be a speaker on his Twitter Space discussing Fullstack development.",
    event: "Twitter Space",
    url: "https://x.com/shashiwhocodes/status/1620965070183305216",
  },
];

export default function SpeakingPage() {
  return (
    <div className="relative">
      <div className="relative space-y-16">
        <GridWrapper>
          <h1 className="max-w-3/5 mx-auto mt-16 text-balance text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
            <WaveText text="Ideas shared through talks, podcasts & video." />
          </h1>
              <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-text-secondary">A collection of demo talks and conversations about building for the web.</p>
        </GridWrapper>

        <div className="text-center">
          <GridWrapper className="py-4">
            <Button
              variant="primary"
              href="https://www.arnobmahmud.com/" target="_blank" rel="noopener noreferrer"
            >
              Invite me to speak
            </Button>
          </GridWrapper>
        </div>

        <div>
          {/* Photos */}
          <div className="mb-8 mt-16 hidden items-center justify-center space-x-12 lg:flex">
            <div className="relative">
              <ShadowBox width={278} height={278}></ShadowBox>
              <span className="absolute left-1 top-2 rotate-[-8deg]">
                <Photo
                  width={270}
                  height={270}
                  src="/showcase/speaker-one.webp"
                  alt="Illustrated speaker portrait"
                  direction="right"
                />
              </span>
            </div>

            <div className="relative">
              <ShadowBox width={412} height={278}></ShadowBox>
              <span className="absolute left-1 top-1 rotate-[8deg]">
                <Photo
                  width={404}
                  height={270}
                  src="/showcase/speaker-two.webp"
                  alt="Illustrated speaker portrait"
                  direction="left"
                />
              </span>
            </div>

            <div className="relative">
              <ShadowBox width={188} height={278}></ShadowBox>
              <span className="absolute left-1 top-1 rotate-[-8deg]">
                <Photo
                  width={180}
                  height={270}
                  src="/showcase/speaker-three.webp"
                  alt="Illustrated speaker portrait"
                  direction="right"
                />
              </span>
            </div>
          </div>
          {/* Mobile Photos */}
          <AnimatedMobilePhotos delay={0.1} images={["/showcase/speaker-one.webp", "/showcase/speaker-two.webp", "/showcase/speaker-three.webp"]} />
        </div>

        <div className="relative space-y-32">
          <div className="space-y-16">
            <PageSection title={<h2><WaveText text="Talks & Presentations" /></h2>}>
              <p className="text-sm/8 text-text-primary">
                Illustrative topics for talks and presentations in this portfolio demo.
              </p>
              <div className="mt-8 max-w-2xl space-y-10 text-balance">
                {talksAndPresentations.map((talk) => (
                  <ContentLink
                    key={talk.title}
                    title={talk.title}
                    description={talk.description}
                    href={talk.url ? "https://www.arnobmahmud.com/" : undefined}
                  />
                ))}
              </div>
            </PageSection>

            <PageSection title={<h2><WaveText text="Videos & Podcasts" /></h2>}>
              <p className="text-sm/8 text-text-primary">
                Illustrative podcast and video concepts from this portfolio demo.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                <VideoCard
                  title="Designing for the curious web"
                  subtitle="Video concept"
                  url="https://www.arnobmahmud.com/"
                  target="_blank"
                  thumbnailUrl="/showcase/podcast-one.webp"
                />
                <VideoCard
                  title="Conversations about creative code"
                  subtitle="Podcast concept"
                  url="https://www.arnobmahmud.com/"
                  target="_blank"
                  thumbnailUrl="/showcase/podcast-two.webp"
                />
              </div>
            </PageSection>
          </div>

          {/* Biography */}
          <GridWrapper>
            <section className="relative px-4">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="relative flex flex-col space-y-8 lg:col-span-7">
                  {/* Title */}
                  <div className="col-span-5 flex w-3/4 flex-col items-start space-y-3 text-balance">
                    <div className="text-left text-sm font-medium text-indigo-600">
                      <span>Biography</span>
                    </div>
                    <h2 className="text-3xl font-semibold text-text-primary"><WaveText text="Here are a few options for speaker bios" /></h2>
                  </div>

                  <Tabs defaultTab="first-person">
                    <TabList>
                      <Tab id="first-person" label="First person" />
                      <Tab id="third-person" label="Third person" />
                    </TabList>
                    <TabPanels className="mt-8">
                      <TabPanel id="first-person">
                        <p className="text-base leading-7 text-text-secondary">
                          I am John Doe, a Senior Frontend Engineer at
                          LogicGate, where I play a key role in developing an
                          automated Governance, Risk, and Compliance (GRC)
                          platform. As a creative developer, blogger, and
                          designer, I enjoy tinkering and sharing my projects
                          with the public. I live in Texas with my wife and two
                          daughters.
                        </p>
                      </TabPanel>
                      <TabPanel id="third-person">
                        <p className="text-base leading-7 text-text-secondary">
                          John Doe is a Senior Frontend Engineer at
                          LogicGate, where he plays a key role in developing an
                          automated Governance, Risk, and Compliance (GRC)
                          platform. As a creative developer, blogger, and
                          designer, he enjoys tinkering and sharing his projects
                          with the public. John Doe lives in Texas with his wife
                          and two daughters.
                        </p>
                      </TabPanel>
                    </TabPanels>
                  </Tabs>
                </div>
                <div className="flex flex-col items-start space-y-8 lg:col-span-5">
                  <div className="flex flex-col items-start space-y-4">
                    <div className="text-left text-sm font-medium text-indigo-600">
                      <span>Headshots</span>
                    </div>
                    <h2 className="text-3xl font-semibold text-text-primary"><WaveText text="A variety of photos great for speaker headshots" /></h2>
                  </div>
                  <div className="mt-12 flex w-full flex-wrap gap-4">
                    <div className="relative">
                      <ShadowBox width={200} height={200}></ShadowBox>
                      <img
                        className="absolute left-1 top-2 h-[186px] w-[186px] rotate-[9deg] rounded-lg object-cover shadow"
                        src="/showcase/speaker-one.webp"
                        alt=""
                      />
                    </div>

                    <div className="relative">
                      <ShadowBox width={200} height={200}></ShadowBox>
                      <img
                        className="absolute left-1 top-2 h-[186px] w-[186px] rotate-[-8deg] rounded-lg object-cover shadow"
                        src="/showcase/speaker-three.webp"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </GridWrapper>
        </div>

        {/* Newsletter */}
        <NewsletterSignUp />
      </div>
    </div>
  );
}
