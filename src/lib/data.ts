export type Review = {
  id: string;
  userName: string;
  userAvatarUrl: string;
  rating: number;
  comment: string;
};

export type Availability = {
  day: string;
  slots: string[];
};

export type Tutor = {
  id: string;
  name: string;
  avatarUrl: string;
  headline: string;
  subjects: string[];
  rating: number;
  reviewsCount: number;
  pricePerHour: number;
  bio: string;
  availability: Availability[];
  reviews: Review[];
};

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatarUrl: 'https://placehold.co/400x300.png',
    headline: 'Senior Frontend Developer | React & TypeScript Expert',
    subjects: ['React', 'TypeScript', 'Next.js', 'JavaScript'],
    rating: 4.9,
    reviewsCount: 124,
    pricePerHour: 85,
    bio: "I'm a passionate frontend developer with over 8 years of experience building scalable web applications. I specialize in the React ecosystem and love helping students grasp complex concepts and build amazing projects.",
    availability: [
      { day: 'Monday', slots: ['18:00', '19:00', '20:00'] },
      { day: 'Wednesday', slots: ['17:00', '18:00', '19:00'] },
      { day: 'Friday', slots: ['16:00', '17:00'] },
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Michael Brown',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment:
          'Alice is an incredible tutor! She explains things so clearly and is extremely patient. I learned more in a few sessions with her than in months of self-study.',
      },
      {
        id: 'r2',
        userName: 'Jessica Williams',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment:
          'Highly recommend! Her real-world experience is invaluable. She helped me prepare for a technical interview and I got the job!',
      },
    ],
  },
  {
    id: '2',
    name: 'David Smith',
    avatarUrl: 'https://placehold.co/400x300.png',
    headline: 'Backend & DevOps Engineer | Python, Docker, AWS',
    subjects: ['Python', 'Django', 'Docker', 'AWS', 'CI/CD'],
    rating: 4.8,
    reviewsCount: 98,
    pricePerHour: 75,
    bio: 'With a decade of experience in backend development and DevOps, I can help you understand how to build robust systems and deploy them efficiently. From database design to cloud infrastructure, I cover the full stack.',
    availability: [
      { day: 'Tuesday', slots: ['19:00', '20:00'] },
      { day: 'Thursday', slots: ['18:00', '19:00', '20:00'] },
      { day: 'Saturday', slots: ['10:00', '11:00', '12:00'] },
    ],
    reviews: [
      {
        id: 'r3',
        userName: 'Emily Davis',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment:
          "David's knowledge of AWS is encyclopedic. He helped me set up a full CI/CD pipeline for my personal project. Amazing tutor.",
      },
      {
        id: 'r4',
        userName: 'Chris Miller',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 4,
        comment: 'Great sessions, very informative. Sometimes goes a bit fast, but always willing to go back and explain again.',
      },
    ],
  },
  {
    id: '3',
    name: 'Sophia Chen',
    avatarUrl: 'https://placehold.co/400x300.png',
    headline: 'Data Scientist & ML Engineer | Python, TensorFlow',
    subjects: ['Data Science', 'Machine Learning', 'Python', 'Pandas', 'TensorFlow'],
    rating: 5.0,
    reviewsCount: 152,
    pricePerHour: 95,
    bio: 'I transform data into insights. As a data scientist at a major tech company, I work with machine learning models daily. I can guide you through the theory and practical application of ML concepts.',
    availability: [
      { day: 'Monday', slots: ['20:00', '21:00'] },
      { day: 'Wednesday', slots: ['20:00', '21:00'] },
      { day: 'Sunday', slots: ['14:00', '15:00', '16:00'] },
    ],
    reviews: [
      {
        id: 'r5',
        userName: 'Olivia Wilson',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment: 'Sophia is the best! Her explanations of complex ML algorithms are so intuitive. I finally understand neural networks!',
      },
      {
        id: 'r6',
        userName: 'James Taylor',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment: "An absolute expert in her field. The projects we worked on were challenging and incredibly rewarding. 10/10.",
      },
    ],
  },
];
