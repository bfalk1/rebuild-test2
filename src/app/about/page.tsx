import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — TestCorp",
  description:
    "Learn about TestCorp's history, mission, and the team behind our technology solutions.",
};

const team = [
  {
    name: "Sarah Chen",
    role: "Chief Executive Officer",
    bio: "Sarah founded TestCorp in 2012 after a decade at leading enterprise software companies. She's passionate about making technology accessible and driving digital transformation for businesses of all sizes.",
    avatar: "https://picsum.photos/seed/sarah/200/200",
  },
  {
    name: "Marcus Johnson",
    role: "Head of Engineering",
    bio: "Marcus brings 15 years of experience in full-stack development and cloud architecture. He leads our engineering team in building scalable, reliable solutions that our clients depend on every day.",
    avatar: "https://picsum.photos/seed/marcus/200/200",
  },
  {
    name: "Emily Rodriguez",
    role: "Director of Client Services",
    bio: "Emily ensures every client engagement runs smoothly from kickoff to delivery. Her background in project management and customer success helps our teams consistently exceed expectations.",
    avatar: "https://picsum.photos/seed/emily/200/200",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#2563eb] to-blue-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4">About TestCorp</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            We&apos;re a team of technologists, strategists, and problem-solvers
            dedicated to helping businesses thrive in the digital age.
          </p>
        </div>
      </section>

      {/* Company story */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              TestCorp was founded in 2012 in San Francisco with a simple
              mission: help businesses harness the power of technology without
              the complexity. What started as a two-person consulting practice
              has grown into a full-service technology firm with over 50 team
              members across three offices.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Over the past decade, we&apos;ve partnered with more than 200
              companies — from early-stage startups to Fortune 500 enterprises —
              delivering custom software, cloud migrations, and strategic
              technology roadmaps. Our client-first approach means we measure our
              success by the outcomes we deliver, not the hours we bill.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, TestCorp continues to expand its capabilities in cloud
              infrastructure, AI-driven analytics, and modern web platforms. We
              remain committed to our founding principle: technology should
              empower people, not overwhelm them.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-10 text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="w-28 h-28 rounded-full mx-auto mb-5 object-cover"
                />
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-[#2563eb] text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
