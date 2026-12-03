export interface BlogPost {
  slug: string
  title: string
  summary: string
  category: 'Tech & Meet' | 'Hackathon' | 'Behind the website'
  published: boolean
  date?: string // YYYY-MM-DD; the event date for session reflections
  event?: {
    speaker?: string
    name?: string
    location?: string
    challenge?: string
    team?: string
    teammate?: string
    techStack?: string[]
    format: 'In person' | 'Online'
  }
  photo?: {
    src: string // Path relative to public/, e.g. images/blog/my-session.jpg
    alt: string
    caption: string
  }
  sections: {
    heading: string
    paragraphs: string[]
  }[]
}

// Add posts here. Copy docs/session-template.txt to get started.
// Drafts (published: false) are excluded from all public pages.
export const posts: BlogPost[] = [
  {
    slug: 'ot-security-of-critical-infrastructure',
    title: 'OT security: protecting the systems we depend on',
    summary: 'Nick Foulon and Tijl Deneut on real attack paths, industrial cyber defence and the physical consequences of compromised OT systems.',
    category: 'Tech & Meet',
    published: true,
    date: '2026-12-01',
    event: {
      name: 'OT Security of Critical Infrastructure',
      speaker: 'Nick Foulon — NVISO Security; Tijl Deneut — e-BO Enterprises',
      format: 'In person'
    },
    photo: {
      src: 'images/blog/ot-security-critical-infrastructure.jpeg',
      alt: 'A speaker addressing an audience beside a projected slide about the Active Cyber Defense Cycle for ICS and OT operations.',
      caption: 'The Active Cyber Defense Cycle: connecting threat intelligence, monitoring and incident response to resilient industrial operations.'
    },
    sections: [
      {
        heading: 'When a cyberattack reaches the physical world',
        paragraphs: [
          'On 1 December, I attended the Tech & Meet evening on OT Security of Critical Infrastructure. Operational technology controls physical processes, from energy production to chemical plants. The session made clear why protecting these systems is different from securing an ordinary application: a cyberattack can interrupt essential services or affect equipment, not just compromise data.',
          'As industrial environments connect to digital networks, cloud services and remote access platforms, their security depends on understanding those connections. For me, the central question was not simply whether a system is protected, but which routes could still lead an attacker to the process it controls.'
        ]
      },
      {
        heading: 'Reconstructing the attack in Poland',
        paragraphs: [
          'Nick Foulon, Senior OT Analyst at NVISO Security, examined the coordinated attacks against Polish energy infrastructure on 29 December 2025, drawing on the Polish CERT incident report. The targets included wind and solar farms, a manufacturing company and a combined heat and power plant supplying heat to nearly half a million customers.',
          'His analysis followed how attackers shut down a steam turbine and a water treatment system, and how investigators reconstructed the attack path. The private APN used to reach the OT network particularly stood out. My takeaway was that a connection described as private should not automatically be treated as trustworthy. Its access controls and place in the wider network still need scrutiny.'
        ]
      },
      {
        heading: 'From incident analysis to defence',
        paragraphs: [
          'Tijl Deneut, Solutions Architect at e-BO Enterprises and guest professor at Howest and Ghent University, complemented that real-world case with a simulated cyberattack on a chemical plant. This connected the discussion of attack paths to the practical challenge of defending systems that control an industrial process.',
          'The Active Cyber Defense Cycle shown in my photo provided a useful framework: threat intelligence, network security monitoring, incident response and adapting the environment belong together. I found that continuous approach more convincing than treating security as a one-time configuration exercise.'
        ]
      },
      {
        heading: 'What I take into my own work',
        paragraphs: [
          'This evening reinforced the importance of mapping connections and questioning trust assumptions. In my own projects, especially when connecting AI or software services to external systems, I want to examine access paths, limit permissions and consider how failures would be detected. The consequences depend on the environment, but the habit carries over: understand what a system can affect before deciding how to secure it.'
        ]
      }
    ]
  },
  {
    slug: 'hack-the-future-2026-crisis-in-oakhaven',
    title: 'Hack the Future 2026: Crisis in Oakhaven',
    summary: 'Taking on Crisis in Oakhaven in Antwerp with Bradley Velle as team IEnumerables: a full-stack challenge, fierce competition and great company.',
    category: 'Hackathon',
    published: true,
    date: '2026-11-24',
    event: {
      name: 'Hack the Future 2026',
      location: 'Antwerp',
      challenge: 'Crisis in Oakhaven',
      team: 'IEnumerables',
      teammate: 'Bradley Velle',
      techStack: ['Node.js', 'TypeScript', 'AI-assisted development', 'Docker'],
      format: 'In person'
    },
    photo: {
      src: 'images/blog/hack-the-future-2026.jpg',
      alt: 'A group of hackathon attendees gathered around a table with drinks and pastries.',
      caption: 'Great company at Hack the Future in Antwerp.'
    },
    sections: [
      {
        heading: 'An impressive setting for a challenge',
        paragraphs: [
          'On 24 November 2026, I attended Hack the Future 2026 in Antwerp. Bradley Velle and I took part as team IEnumerables, tackling the challenge Crisis in Oakhaven. The organisation immediately stood out to me: professional, impressive and a fitting setting for a day of competitive development.',
          'The competition was fierce, and the company made the experience especially enjoyable. Being surrounded by people taking on their own challenges added to the atmosphere, and sharing the day with Bradley made it even better.'
        ]
      },
      {
        heading: 'A nice change of pace',
        paragraphs: [
          'As an AI student, I enjoyed the variation that Crisis in Oakhaven offered. The challenge centred on full-stack development, making it a nice change of pace from my usual studies and a chance to put a different set of skills to use.',
          'Our stack brought together Node.js, TypeScript, AI-assisted development and Docker. It was enjoyable to work with these tools on a full-stack challenge, with AI supporting the development process rather than being the main subject of the project.'
        ]
      },
      {
        heading: 'Taking it on together',
        paragraphs: [
          'Working with Bradley was the highlight of the hackathon. He performed brilliantly, and taking on the challenge together was both fun and fulfilling.',
          'It was also a chance for us to bond. Sharing a demanding challenge gave us more than a technical exercise; it gave us an experience to look back on together. That sense of connection mattered just as much to me as the development work.'
        ]
      },
      {
        heading: 'What I take away',
        paragraphs: [
          'What stayed with me most was the combination of an impressively organised event, strong competition and great teamwork. The full-stack focus was a welcome variation on my AI studies, and sharing the experience with Bradley made it especially rewarding.'
        ]
      }
    ]
  },
  {
    slug: 'threat-modeling-where-ai-meets-ot',
    title: 'Threat modeling where AI meets OT',
    summary: 'Nathan Pembe and Maxime Tisseghem on tracing trust boundaries when an AI assistant gains the ability to influence physical processes.',
    category: 'Tech & Meet',
    published: true,
    date: '2026-11-26',
    event: {
      speaker: 'Nathan Pembe and Maxime Tisseghem',
      format: 'In person'
    },
    photo: {
      src: 'images/blog/threat-modeling-ai-ot.jpg',
      alt: 'Nathan Pembe and Maxime Tisseghem standing in front of the audience beside the closing slide of their session.',
      caption: 'Nathan Pembe and Maxime Tisseghem concluding the session on threat modeling AI in industrial environments.'
    },
    sections: [
      {
        heading: 'When advice becomes an action',
        paragraphs: [
          'An AI assistant that explains an overheating pump sounds useful. An assistant that can change how that pump operates raises a different set of questions. Nathan Pembe and Maxime Tisseghem built their session around this transition, using an industrial environment where modern software meets machines that may have been running for decades. Their example made the connection between AI security and operational technology, or OT, immediately concrete.',
          'The assistant initially reads measurements from a historian and drafts maintenance work orders. A later release lets it propose new setpoints to a SCADA system, with human approval required. That change in capability was the key point for me: a feature that looks incremental in a release plan can significantly change the consequences of a security failure.'
        ]
      },
      {
        heading: 'The risk is not only a software vulnerability',
        paragraphs: [
          'The speakers explained why an attacker would not necessarily need a known vulnerability or CVE. A language model can encounter attacker-influenced text in work orders, logs or supplier documents. If it treats instructions embedded in that material as authoritative, information supplied for analysis can end up steering its behaviour. The problem is a misplaced trust boundary, not simply an unpatched component.',
          'In this setting, the consequences extend beyond exposing information. An inappropriate temperature or pressure setting could interrupt production, damage equipment or put people at risk. Human approval matters, but I took away that it should not be treated as a complete defence. A reviewer needs reliable context and a meaningful way to assess the proposed action.'
        ]
      },
      {
        heading: 'Making the threat model useful',
        paragraphs: [
          'The interactive format turned those concerns into a repeatable process. The speakers mapped data flows, marked trust boundaries, considered threat actors and their objectives, and developed concrete scenarios with the audience. I found this more useful than discussing prompt injection as an isolated model problem: the diagram connects the model to its inputs, permissions and downstream systems.',
          'The next step was to turn the threat model into an attack plan. My takeaway was that a scenario should be specific enough to test under controlled, authorised conditions. Otherwise, it risks remaining a warning in a document rather than informing engineering decisions.'
        ]
      },
      {
        heading: 'What I will apply',
        paragraphs: [
          'For my own projects, I want to map trust boundaries before adding tools or actions to an assistant. I would separate recommendations from execution, limit permissions and examine what the approver actually sees. This session reinforced that connecting AI to physical processes requires system-level thinking, not just confidence in the model.'
        ]
      }
    ]
  },
  {
    slug: 'ai-literacy-with-wim-casteels',
    title: 'AI literacy: looking behind the mask',
    summary: 'Wim Casteels on understanding AI beyond the interface, from everyday choices to privacy, work and sustainability.',
    category: 'Tech & Meet',
    published: true,
    date: '2026-11-17',
    event: {
      speaker: 'Wim Casteels — author of Het masker van AI',
      format: 'In person'
    },
    photo: {
      src: 'images/blog/ai-literacy-wim-casteels.jpg',
      alt: 'A slide about water use for cooling a Google data centre, photographed from the audience during the AI literacy session.',
      caption: 'A concrete example from the session: the physical resources behind digital services.'
    },
    sections: [
      {
        heading: 'Beyond knowing how to prompt',
        paragraphs: [
          'Knowing how to use an AI tool is not the same as understanding its impact. That distinction stayed with me after this Tech & Meet session with Wim Casteels, author of Het masker van AI. Rather than offering a technical deep dive, he explored what sits behind the convenient interfaces we increasingly rely on. Chatbots, copilots and recommendation systems are not isolated tools: they are part of wider social and economic systems.'
        ]
      },
      {
        heading: 'The choices behind our choices',
        paragraphs: [
          'One theme was how algorithms influence what we see and the decisions we make. Recommendations can be useful, but they also shape which information receives our attention. For me, this connects AI literacy with democratic participation: understanding a system means asking not only whether its output is relevant, but also whose priorities determine what gets shown.',
          'The discussion of Big Tech added another layer. A useful service can also create dependence on the company providing it. I took away the importance of asking who controls the infrastructure, what data a service collects and what incentives guide its design. An easy-to-use interface does not make those questions disappear.'
        ]
      },
      {
        heading: 'AI has a physical and human footprint',
        paragraphs: [
          'The sustainability example visible in my photo made the subject tangible. The slide showed a report about water used to cool a Google data centre. It reminded me that digital services depend on physical infrastructure, energy and cooling. I would not use one example to measure the footprint of every AI application, but it challenges the impression that software operates without material costs.',
          'Privacy and work were also part of the broader picture. AI can help people complete tasks, yet that convenience deserves scrutiny when personal information or consequential decisions are involved. Thinking about work, I found it more useful to consider which tasks change and who benefits than to reduce the discussion to whether AI will replace entire professions.'
        ]
      },
      {
        heading: 'Using AI more deliberately',
        paragraphs: [
          'My main takeaway is that AI literacy is a habit of questioning, not simply a collection of tool skills. In my own projects, I want to look beyond accuracy and convenience: is AI necessary, what information should stay out of the system, and who might be affected? The session encouraged me to remain curious about AI while being more deliberate about when, why and how I use it.'
        ]
      }
    ]
  },
  {
    slug: 'ai-security-with-niels-rogge',
    title: 'AI security: looking beyond the headlines',
    summary: 'Niels Rogge on cybersecurity risks, open models and why claims about AI capabilities deserve a closer look.',
    category: 'Tech & Meet',
    published: true,
    date: '2026-10-27',
    event: {
      speaker: 'Niels Rogge — AI researcher and engineer',
      format: 'In person'
    },
    photo: {
      src: 'images/blog/ai-security-niels-rogge.jpg',
      alt: 'Niels Rogge addressing an audience beside a slide about Anthropic and public arguments around AI risks.',
      caption: 'Niels Rogge discussing the debate around AI capabilities, security and the positions of leading AI companies.'
    },
    sections: [
      {
        heading: 'Putting the headlines in perspective',
        paragraphs: [
          'AI security is a topic where dramatic headlines can easily overshadow the technical details. In this Tech & Meet session, AI researcher and engineer Niels Rogge took a critical look at the risks attributed to advanced models and the arguments surrounding open-source AI. Using the Mythos case as a starting point, he explored a question that stayed with me: how much of the debate reflects demonstrated capabilities, and how much reflects the way those capabilities are presented?'
        ]
      },
      {
        heading: 'Finding vulnerabilities is not the whole story',
        paragraphs: [
          'One theme was the ability of modern AI models to identify software vulnerabilities. This matters for both defenders reviewing code and attackers searching for weaknesses. However, identifying a potential bug is not automatically the same as successfully exploiting it. Context, verification and the conditions of an evaluation matter when interpreting a claim about cybersecurity performance.',
          'My takeaway was to ask more precise questions before accepting a headline. What information did the model receive? What tools or assistance were available? Was the result independently checked? These questions help distinguish a useful technical advance from a broad claim that AI has fundamentally changed every aspect of cybersecurity.'
        ]
      },
      {
        heading: 'Open models and competing interests',
        paragraphs: [
          'Niels also examined what open models are already capable of, challenging the idea that meaningful security capabilities belong exclusively to a few closed systems. For me, this made comparisons important: a claim about a frontier model is more informative when placed alongside what other available models and existing tools can do.',
          'Another important thread was that discussions about safety, regulation and openness do not happen outside commercial interests. Companies have strategic reasons for how they describe their systems and the risks associated with them. That does not make every warning wrong, but it does make evidence and scrutiny essential. I found it useful to separate the technical question of what a model can do from the policy question of who should control access to it.'
        ]
      },
      {
        heading: 'A more critical engineering mindset',
        paragraphs: [
          'The session encouraged me to approach AI security with neither blind optimism nor automatic alarm. In my own projects, I want to verify model-generated findings, compare alternatives and document limitations. AI can support security work, but confident output is not proof. The most valuable habit I took away was to look beyond the announcement and examine the evidence behind it.'
        ]
      }
    ]
  },
  {
    slug: 'european-ai-act-with-olivier-sustronck',
    title: 'The European AI Act: from legislation to development practice',
    summary: 'A practical session with Olivier Sustronck on AI risk, accountability and what responsible development looks like beyond the model.',
    category: 'Tech & Meet',
    published: true,
    date: '2026-10-13',
    event: {
      speaker: 'Olivier Sustronck — privacy and AI specialist',
      format: 'In person'
    },
    photo: {
      src: 'images/blog/european-ai-act.jpg',
      alt: 'Olivier Sustronck speaking beside a slide outlining AI compliance steps for a bank, with the audience in the foreground.',
      caption: 'Olivier Sustronck presenting a practical banking example during the session.'
    },
    sections: [
      {
        heading: 'More than a legal question',
        paragraphs: [
          'AI tools are becoming part of everyday software development, but building something that works is only one part of the job. In this session, privacy and AI specialist Olivier Sustronck connected the European AI Act to the practical decisions developers and organisations face. What stayed with me was the shift from asking whether we can build an AI application to asking how we can justify, explain and oversee its use.'
        ]
      },
      {
        heading: 'Start with the use case',
        paragraphs: [
          'A central idea was that AI compliance starts with understanding the application and your role in it. The AI Act takes a risk-based approach: not every system carries the same obligations. A conversational assistant and a system influencing access to credit raise different concerns. Certain practices are prohibited, while high-risk uses face stricter requirements. The intended purpose matters, rather than simply whether a project uses an impressive model.',
          'The banking example made this concrete. Olivier’s slide started with identifying each AI use case and the organisation’s role, followed by classification and an action plan. I found that sequence useful because it turns an abstract regulation into questions a project team can address before deployment.'
        ]
      },
      {
        heading: 'Accountability needs engineering',
        paragraphs: [
          'The same example brought together several practical responsibilities: making clear when a chatbot is AI, developing AI literacy and internal policies, and setting clear agreements with the software supplier. It also highlighted data protection and fundamental-rights impact assessments before use, where applicable. Buying a system from another company does not remove the need to understand how it will affect people.',
          'Other points on the slide felt especially relevant to development work: organising genuine human oversight, informing customers and explaining decisions, checking data quality, bias and privacy, and keeping logs while monitoring the system and reporting incidents. These are not features that can all be added with a disclaimer at the end. They influence architecture, testing, access controls and operational processes.'
        ]
      },
      {
        heading: 'What I take into my projects',
        paragraphs: [
          'My main takeaway is that responsible AI involves more than model performance. In future projects, I want to document intended use, limitations and data choices earlier, and think explicitly about who reviews outputs and handles failures. The session gave me a practical way to connect legal responsibilities with engineering decisions, without treating compliance as a substitute for critical thinking. I also see a reason to discuss these questions with teammates before choosing a tool: an accurate prediction is not automatically a fair decision, and a human reviewer needs enough information to challenge the output.'
        ]
      }
    ]
  },
  {
    slug: 'how-i-built-this-portfolio',
    title: 'How I built this portfolio',
    summary: 'The tools, design and publishing workflow behind my online portfolio.',
    category: 'Behind the website',
    published: true,
    sections: [
      {
        heading: 'A code-based portfolio',
        paragraphs: [
          'I built this portfolio with Nuxt and Vue, using TypeScript and CSS. It is a code-based website rather than a CMS such as WordPress. The project also includes Nuxt UI and Tailwind CSS. The design uses a paper-coloured background, strong typography and blue accents to keep the focus on the content.',
          'The homepage presents my academic projects, with links to their GitHub repositories. A separate About page introduces me, while the blog brings together reflections on tech talks and meetups, alongside notes about the website itself.'
        ]
      },
      {
        heading: 'Adding reflections',
        paragraphs: [
          'Posts are stored in app/data/posts.ts. Each post has a title, summary and sections of text. For a Tech & Meet reflection, I can also add the event date, speaker and a photograph with a caption. A reusable template lets me start a new reflection without changing the page layout.',
          'A post stays hidden while its published field is false. When it is ready, I can publish it by changing that field to true and deploying the updated site. The same layout keeps event details, reflections and photographs together in one place.'
        ]
      },
      {
        heading: 'Hosting and domain',
        paragraphs: [
          'I host this portfolio and its domain on Vercel, making the website publicly accessible online.'
        ]
      }
    ]
  }
]

export const publishedPosts = posts
  .filter(post => post.published)
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}
