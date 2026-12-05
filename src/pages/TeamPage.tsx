import React from 'react';
import { ArrowRight, Linkedin } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/team';
import { MemberAvatar } from '../components/team/MemberAvatar';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  ScrollReveal,
  SectionHeading,
} from '../components/ui';

export const TeamPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            as="h1"
            eyebrow="Our Team"
            title="Student leaders behind ShieldSpark"
            description="Meet the core organizing leads guiding community learning, media outreach, technical infrastructure, and student events across Pakistan."
          />

          {/* Responsive Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, index) => (
              <ScrollReveal key={member.id} delay={index * 0.08}>
                <Card
                  padding="lg"
                  className="group relative overflow-hidden h-full flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#F26522]/55 hover:shadow-[0_0_32px_-8px_rgba(242,101,34,0.42),0_14px_30px_-12px_rgba(0,0,0,0.9)]"
                >
                  {/* Subtle burnt-orange hover aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 w-52 h-52 rounded-full bg-[#F26522]/14 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />

                  <div className="relative flex flex-col gap-5">
                    <CardHeader className="flex-row items-center gap-4 sm:gap-5">
                      <MemberAvatar
                        photoUrl={member.photoUrl}
                        name={member.name}
                        initials={member.initials}
                      />
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-xs font-medium text-[#F26522]">
                          {member.role}
                        </span>
                        <CardTitle className="text-xl sm:text-2xl truncate">
                          {member.name}
                        </CardTitle>
                      </div>
                    </CardHeader>

                    <CardContent className="mt-0 flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium text-zinc-400">
                          Responsibilities
                        </span>
                        <CardDescription className="text-zinc-300">
                          {member.responsibilities}
                        </CardDescription>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium text-zinc-400">
                          Skills
                        </span>
                        <p className="text-xs sm:text-sm text-[#FF8A4C] font-mono leading-relaxed">
                          {member.skills.map((skill, skillIdx) => (
                            <React.Fragment key={skill}>
                              <span>{skill}</span>
                              {skillIdx < member.skills.length - 1 && (
                                <span aria-hidden="true" className="mx-2 text-zinc-500">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                      </div>
                    </CardContent>
                  </div>

                  <CardFooter className="relative">
                    <span className="text-xs text-zinc-400">
                      ShieldSpark Leadership
                    </span>
                    <Button
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                      aria-label={`${member.name} LinkedIn profile`}
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      LinkedIn
                    </Button>
                  </CardFooter>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Volunteer / Campus Lead CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <ScrollReveal>
            <Card padding="lg" className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Interested in contributing to ShieldSpark?
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  We welcome motivated university students in Pakistan who want to mentor peers,
                  organize campus workshops, or support technical operations.
                </p>
              </div>
              <Button to="/contact" variant="primary" size="md" className="self-start md:self-auto">
                Get in Touch
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Card>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};
