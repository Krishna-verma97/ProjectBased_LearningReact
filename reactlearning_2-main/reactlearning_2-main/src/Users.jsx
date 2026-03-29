let Users = [
  {
    username: "codeWithJay",
    name: "Jay Sharma",
    bio: "Frontend Dev 🚀 | MERN Stack | JS Lover 💻 | Building projects one at a time 🔥",
    website: "https://jaydev.io",
    followers: 5280,
    following: 312,
    posts: 94,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=1",
    stories: ["New Project 🚀", "Daily JS Tip 💡", "Q&A 💬"],
    postsData: [
      {
        id: "jay1",
        type: "image",
        img: "https://picsum.photos/300/300?random=1",
        caption: "Built my new portfolio site with React + Tailwind 🚀",
      },
      {
        id: "jay2",
        type: "image",
        img: "https://picsum.photos/300/300?random=2",
        caption: "Dark mode toggle feature finally done 🔥",
      },
      {
        id: "jay3",
        type: "video",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        caption: "Checkout my new UI animation 🎬",
      }
    ]
  },
  {
    username: "devops.dreamer",
    name: "Ravi Kumar",
    bio: "Learning DevOps & Cloud ☁️ | Docker | Kubernetes | AWS | CI/CD 🚀",
    website: "",
    followers: 1380,
    following: 562,
    posts: 43,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=2",
    stories: ["#100DaysOfCloud", "DevOps Tools", "Cert Prep"],
    postsData: [
      {
        id: "ravi1",
        type: "image",
        img: "https://picsum.photos/300/300?random=3",
        caption: "Setup CI/CD with GitHub Actions ⚙️",
      },
      {
        id: "ravi2",
        type: "image",
        img: "https://picsum.photos/300/300?random=4",
        caption: "Deployed my app using Docker & Kubernetes 🐳",
      },
      {
        id: "ravi3",
        type: "video",
        video: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
        caption: "CI/CD Pipeline walkthrough 🎥",
      }
    ]
  },
  {
    username: "tailwind.ui.magic",
    name: "Tailwind Mastery",
    bio: "TailwindCSS Tips, Tricks & UI Magic ✨ | Learn. Build. Repeat.",
    website: "https://tailwindmagic.dev",
    followers: 9870,
    following: 109,
    posts: 210,
    isVerified: true,
    img: "https://i.pravatar.cc/150?img=3",
    stories: ["UI Showcase", "Tutorials", "Freebies"],
    postsData: [
      {
        id: "tailwind1",
        type: "image",
        img: "https://picsum.photos/300/300?random=5",
        caption: "Created a glassmorphism login UI 🔮",
      },
      {
        id: "tailwind2",
        type: "image",
        img: "https://picsum.photos/300/300?random=6",
        caption: "Animated navbar with Tailwind transitions 🔁",
      },
      {
        id: "tailwind3",
        type: "video",
        video: "https://media.w3.org/2010/05/sintel/trailer.mp4",
        caption: "Live Tailwind UI design session 🎨",
      }
    ]
  },
  {
    username: "entrepreneur.vibes",
    name: "Startup Hustle",
    bio: "Tech x Business | Building my dream company 🚀 | Sharing the journey 💼",
    website: "https://startupgrind.com",
    followers: 7820,
    following: 834,
    posts: 168,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=4",
    stories: ["Startup Life", "Motivation", "Behind the Scenes"],
    postsData: [
      {
        id: "startup1",
        type: "image",
        img: "https://picsum.photos/300/300?random=7",
        caption: "Pitched my startup to 3 VCs today 💼🔥",
      },
      {
        id: "startup2",
        type: "image",
        img: "https://picsum.photos/300/300?random=8",
        caption: "Building MVPs is underrated. Validate fast. 🚀",
      },
      {
        id: "startup3",
        type: "video",
        video: "https://media.w3.org/2010/05/bunny/movie.mp4",
        caption: "My startup journey vlog 💼📹",
      }
    ]
  },
  {
    username: "jsqueen",
    name: "Priya Patel",
    bio: "JavaScript 👑 | React Enthusiast | Cat person 🐱",
    website: "https://priyacodes.dev",
    followers: 4021,
    following: 387,
    posts: 76,
    isVerified: true,
    img: "https://i.pravatar.cc/150?img=5",
    stories: ["Mini Projects", "Life as Dev"],
    postsData: [
      {
        id: "priya1",
        type: "image",
        img: "https://picsum.photos/300/300?random=9",
        caption: "Created a React trivia quiz app 🎉",
      },
      {
        id: "priya2",
        type: "image",
        img: "https://picsum.photos/300/300?random=10",
        caption: "JS closures made easy — blog coming soon ✍️",
      },
      {
        id: "priya3",
        type: "video",
        video: "https://media.w3.org/2010/05/video/movie_300.mp4",
        caption: "My React component breakdown 💻🎬",
      }
    ]
  },
  {
    username: "thelinuxguy",
    name: "Aman Sinha",
    bio: "Linux user since 2012 🐧 | FOSS Advocate | Bash forever 💻",
    website: "",
    followers: 2100,
    following: 590,
    posts: 60,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=6",
    stories: ["Terminal Tricks", "System Tweaks"],
    postsData: [
      {
        id: "aman1",
        type: "image",
        img: "https://picsum.photos/300/300?random=11",
        caption: "Automated backups using cron & bash 🐚",
      },
      {
        id: "aman2",
        type: "image",
        img: "https://picsum.photos/300/300?random=12",
        caption: "My new i3 window manager setup ⚙️",
      },
      {
        id: "aman3",
        type: "video",
        video: "https://media.w3.org/2010/05/bunny/movie.mp4",
        caption: "Linux terminal customization 🎥🐧",
      }
    ]
  },
  {
    username: "pixel.crafter",
    name: "Megha Rao",
    bio: "UI/UX Designer | Pixel-perfect 💡 | Figma Wizard ✨",
    website: "https://meghaui.com",
    followers: 6720,
    following: 349,
    posts: 134,
    isVerified: true,
    img: "https://i.pravatar.cc/150?img=7",
    stories: ["My Design Process", "Live UI Builds"],
    postsData: [
      {
        id: "megha1",
        type: "image",
        img: "https://picsum.photos/300/300?random=13",
        caption: "Redesigned a fintech app dashboard 🔥",
      },
      {
        id: "megha2",
        type: "image",
        img: "https://picsum.photos/300/300?random=14",
        caption: "Designing with accessibility in mind 💡",
      },
      {
        id: "megha3",
        type: "video",
        video: "https://media.w3.org/2010/05/video/movie_300.mp4",
        caption: "Figma to code workflow demo ✨",
      }
    ]
  },
  {
    username: "cyber.securio",
    name: "Rohit Verma",
    bio: "Cyber Security Analyst 🔐 | Ethical Hacker | CTF addict",
    website: "",
    followers: 3780,
    following: 410,
    posts: 58,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=8",
    stories: ["Bug Bounties", "Hacker Vibes"],
    postsData: [
      {
        id: "rohit1",
        type: "image",
        img: "https://picsum.photos/300/300?random=15",
        caption: "Captured the flag in 20 mins 💀",
      },
      {
        id: "rohit2",
        type: "image",
        img: "https://picsum.photos/300/300?random=16",
        caption: "Discovered an XSS vulnerability on a live site ⚠️",
      },
      {
        id: "rohit3",
        type: "video",
        video: "https://media.w3.org/2010/05/video/movie_300.mp4",
        caption: "Live CTF solving recording 🔐",
      }
    ]
  },
  {
    username: "cloud.walker",
    name: "Sneha Reddy",
    bio: "AWS | Azure | Cloud Engineer ☁️ | Terraform magic ✨",
    website: "",
    followers: 6123,
    following: 401,
    posts: 89,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=9",
    stories: ["Infra as Code", "Cloud Certs"],
    postsData: [
      {
        id: "sneha1",
        type: "image",
        img: "https://picsum.photos/300/300?random=17",
        caption: "Automated AWS infra using Terraform 📦",
      },
      {
        id: "sneha2",
        type: "image",
        img: "https://picsum.photos/300/300?random=18",
        caption: "Deployed app across 3 regions 🌍",
      },
      {
        id: "sneha3",
        type: "video",
        video: "https://media.w3.org/2010/05/sintel/trailer.mp4",
        caption: "Multi-cloud setup demo ☁️💡",
      }
    ]
  },
  {
    username: "node.ninja",
    name: "Arjun Kapoor",
    bio: "Backend Dev 💾 | Node.js + Express | API King 👑",
    website: "",
    followers: 2980,
    following: 220,
    posts: 72,
    isVerified: false,
    img: "https://i.pravatar.cc/150?img=10",
    stories: ["REST API Tips", "MongoDB Hacks"],
    postsData: [
      {
        id: "arjun1",
        type: "image",
        img: "https://picsum.photos/300/300?random=19",
        caption: "Built a RESTful blog API with Express 📝",
      },
      {
        id: "arjun2",
        type: "image",
        img: "https://picsum.photos/300/300?random=20",
        caption: "Rate limiting with Redis + Express 💪",
      },
      {
        id: "arjun3",
        type: "video",
        video: "https://media.w3.org/2010/05/video/movie_300.mp4",
        caption: "Node.js API performance test video 🔥",
      }
    ]
  }
];

export default Users;
