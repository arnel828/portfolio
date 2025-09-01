import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";

const Team = () => {
  const teamMembers = [
    {
      name: "Ikta Sollork",
      role: "Founder / Data Analyst",
      image: team1
    },
    {
      name: "Gwen Chase",
      role: "AI Strategist", 
      image: team2
    },
    {
      name: "James Bond",
      role: "Automation Engineer",
      image: team3
    },
    {
      name: "Jenny Will",
      role: "SEO / Others",
      image: team2
    },
    {
      name: "Jan Wink",
      role: "Integration Specialist",
      image: team1
    },
    {
      name: "Lilli Math",
      role: "Client Manager",
      image: team3
    }
  ];

  return (
    <section id="team" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            OUR AMAZING TEAM
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get to Know Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to collaborate, create, and scale, all in one place.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="card-gradient rounded-2xl p-8 text-center group hover:scale-105 smooth-transition animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Profile Image */}
              <div className="w-24 h-24 rounded-full mx-auto mb-6 overflow-hidden group-hover:scale-110 smooth-transition">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name and Role */}
              <h4 className="text-xl font-semibold text-foreground mb-2">
                {member.name}
              </h4>
              <p className="text-primary font-medium">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;