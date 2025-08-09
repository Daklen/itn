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
    headline: 'Experienced Math & Science Tutor | Algebra, Calculus, Physics',
    subjects: ['Calculus', 'Algebra', 'Physics', 'Trigonometry'],
    rating: 4.9,
    reviewsCount: 124,
    pricePerHour: 250,
    bio: "I'm a passionate mathematician with over 8 years of experience helping students excel. I specialize in advanced mathematics and love helping students grasp complex concepts and achieve their academic goals.",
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
          'Highly recommend! Her real-world examples make math so much more understandable. She helped me ace my finals!',
      },
    ],
  },
  {
    id: '2',
    name: 'David Smith',
    avatarUrl: 'https://placehold.co/400x300.png',
    headline: 'Music & Production Instructor | Guitar, Piano, Ableton Live',
    subjects: ['Guitar', 'Music Theory', 'Piano', 'Music Production', 'Ableton Live'],
    rating: 4.8,
    reviewsCount: 98,
    pricePerHour: 220,
    bio: 'With a decade of experience as a professional musician and producer, I can help you unlock your musical creativity. From music theory to advanced production techniques, I cover the full spectrum of musical knowledge.',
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
          "David's knowledge of music theory is encyclopedic. He helped me write my first song. Amazing tutor.",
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
    headline: 'Language & Literature Expert | English, French, Creative Writing',
    subjects: ['English Literature', 'Creative Writing', 'French', 'Essay Writing', 'Grammar'],
    rating: 5.0,
    reviewsCount: 152,
    pricePerHour: 280,
    bio: 'I help students find their voice. As a published author and language lover, I can guide you through the nuances of literature, the art of creative writing, and the beauty of foreign languages.',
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
        comment: 'Sophia is the best! Her feedback on my essays was so insightful. I finally feel confident in my writing!',
      },
      {
        id: 'r6',
        userName: 'James Taylor',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment: "An absolute expert in her field. The creative writing exercises were challenging and incredibly rewarding. 10/10.",
      },
    ],
  },
  {
    id: '4',
    name: 'Daniel Levy',
    avatarUrl: 'https://placehold.co/400x300.png',
    headline: 'Game Design & Development | Unity, C#, 3D Modeling',
    subjects: ['Game Design', 'Unity', 'C#', 'Blender', '3D Modeling'],
    rating: 4.9,
    reviewsCount: 85,
    pricePerHour: 300,
    bio: 'As a senior game developer, I can teach you how to build your own games from scratch. We can cover everything from initial concept and game design principles to coding in C# with Unity and creating 3D assets in Blender.',
    availability: [
      { day: 'Tuesday', slots: ['18:00', '19:00', '20:00'] },
      { day: 'Thursday', slots: ['17:00', '18:00'] },
      { day: 'Sunday', slots: ['11:00', '12:00', '13:00'] },
    ],
    reviews: [
       {
        id: 'r7',
        userName: 'Ben Cohen',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment: 'Daniel is a fantastic teacher. He makes complex game development concepts easy to understand. I built my first game thanks to him!',
      },
       {
        id: 'r8',
        userName: 'Noa Levi',
        userAvatarUrl: 'https://placehold.co/40x40.png',
        rating: 5,
        comment: "Amazing experience! I learned so much about Unity and C#. Daniel is super patient and a real expert.",
      },
    ],
  },
];
