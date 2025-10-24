import { User, Society, Post, Chat, Message } from './types';

export let users: User[] = [
    {
    id: '1',
    name: 'Anika Sharma',
    email: 'anika@example.com',
    flatNumber: 'A-101',
    avatarUrl: 'https://picsum.photos/seed/user1/200/200',
    societyId: 'S1',
    points: 150,
    language: 'en',
    mobileNumber: '9876543210',
    unlockedTiers: ['Tier 1 – “Helping Hero”'],
  },
  {
    id: '2',
    name: 'Rohan Gupta',
    email: 'rohan@example.com',
    flatNumber: 'B-204',
    avatarUrl: 'https://picsum.photos/seed/user2/200/200',
    societyId: 'S1',
    points: 210,
    language: 'hi',
    mobileNumber: '9876543211',
  },
  {
    id: '3',
    name: 'Priya Singh',
    email: 'priya@example.com',
    flatNumber: 'C-301',
    avatarUrl: 'https://picsum.photos/seed/user3/200/200',
    societyId: 'S1',
    points: 80,
    language: 'te',
    mobileNumber: '9876543212',
  },
  {
    id: '4',
    name: 'Arjun Verma',
    email: 'user@test.com', // Test user
    flatNumber: 'D-404',
    avatarUrl: 'https://picsum.photos/seed/user4/200/200',
    societyId: 'S1',
    points: 1650,
    language: 'en',
    mobileNumber: '9876543213',
    unlockedTiers: ['Tier 1 – “Helping Hero”', 'Tier 2 – “Community Star”'],
  },
  {
    id: '5',
    name: 'Aditya Kumar',
    email: 'aditya@example.com',
    flatNumber: 'A-102',
    avatarUrl: 'https://picsum.photos/seed/user5/200/200',
    societyId: 'S1',
    points: 120,
    language: 'te',
    mobileNumber: '9876543214',
  },
  {
    id: '6',
    name: 'Sophia Iyer',
    email: 'sophia@example.com',
    flatNumber: 'B-303',
    avatarUrl: 'https://picsum.photos/seed/user6/200/200',
    societyId: 'S1',
    points: 510,
    language: 'en',
    mobileNumber: '9876543215',
    unlockedTiers: ['Tier 1 – “Helping Hero”'],
  },
  {
    id: '7',
    name: 'Ishaan Patel',
    email: 'ishaan@example.com',
    flatNumber: 'C-101',
    avatarUrl: 'https://picsum.photos/seed/user7/200/200',
    societyId: 'S1',
    points: 2550,
    language: 'hi',
    mobileNumber: '9876543216',
    unlockedTiers: ['Tier 1 – “Helping Hero”', 'Tier 2 – “Community Star”', 'Tier 3 – “Neighbourhood Legend”'],
  },
  {
    id: '8',
    name: 'Diya Reddy',
    email: 'diya@example.com',
    flatNumber: 'A-401',
    avatarUrl: 'https://picsum.photos/seed/user8/200/200',
    societyId: 'S1',
    points: 320,
    language: 'en',
    mobileNumber: '9876543217',
  },
  {
    id: '9',
    name: 'Kabir Joshi',
    email: 'kabir@example.com',
    flatNumber: 'B-102',
    avatarUrl: 'https://picsum.photos/seed/user9/200/200',
    societyId: 'S1',
    points: 95,
    language: 'hi',
    mobileNumber: '9876543218',
  },
   {
    id: '10',
    name: 'Myra Khan',
    email: 'myra@example.com',
    flatNumber: 'C-202',
    avatarUrl: 'https://picsum.photos/seed/user10/200/200',
    societyId: 'S1',
    points: 480,
    language: 'te',
    mobileNumber: '9876543219',
  },
  {
    id: '11',
    name: 'Zara Begum',
    email: 'zara@example.com',
    flatNumber: 'D-101',
    avatarUrl: 'https://picsum.photos/seed/user11/200/200',
    societyId: 'S1',
    points: 200,
    language: 'en',
    mobileNumber: '9876543220',
  },
  {
    id: '12',
    name: 'Vivaan Mehta',
    email: 'vivaan@example.com',
    flatNumber: 'D-102',
    avatarUrl: 'https://picsum.photos/seed/user12/200/200',
    societyId: 'S1',
    points: 30,
    language: 'hi',
    mobileNumber: '9876543221',
  },
  {
    id: '13',
    name: 'Aarav Nair',
    email: 'aarav@example.com',
    flatNumber: 'E-201',
    avatarUrl: 'https://picsum.photos/seed/user13/200/200',
    societyId: 'S1',
    points: 88,
    language: 'te',
    mobileNumber: '9876543222',
  },
  {
    id: '14',
    name: 'Saanvi Rao',
    email: 'saanvi@example.com',
    flatNumber: 'E-202',
    avatarUrl: 'https://picsum.photos/seed/user14/200/200',
    societyId: 'S1',
    points: 420,
    language: 'en',
    mobileNumber: '9876543223',
  },
  {
    id: '15',
    name: 'Advik Desai',
    email: 'advik@example.com',
    flatNumber: 'F-301',
    avatarUrl: 'https://picsum.photos/seed/user15/200/200',
    societyId: 'S1',
    points: 125,
    language: 'hi',
    mobileNumber: '9876543224',
  },
];

export let societies: Society[] = [
  { id: 'S1', name: 'Harmony Apartments', inviteCode: 'HARMONY123' },
];

export let posts: Post[] = [
  {
    id: 'P1',
    requesterId: '1',
    title: 'Need help buying groceries',
    description: "I'm unable to go out today. Can someone please help me buy some essential groceries? List will be provided in chat.",
    category: 'Errand',
    urgency: 'Normal',
    status: 'Open',
    imageUrl: 'https://picsum.photos/seed/post1/600/400',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P2',
    requesterId: '3',
    title: 'Leaky faucet in the kitchen',
    description: "My kitchen sink faucet is dripping constantly. Need someone with basic plumbing skills to take a look.",
    category: 'Repair',
    urgency: 'Urgent',
    status: 'In Progress',
    volunteerId: '2',
    chatId: 'C1',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P3',
    requesterId: '5',
    title: 'Dog needs a walk',
    description: "I'm stuck in meetings all day and my dog, Buddy, needs his evening walk. He's very friendly!",
    category: 'Other',
    status: 'Completed',
    volunteerId: '1',
    chatId: 'C2',
    rating: 5,
    urgency: 'Normal',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P4',
    requesterId: '6',
    title: 'Need someone to pick up a package',
    description: 'A package was delivered to the main gate. Can someone please pick it up for me? I am in Tower B, flat 303.',
    category: 'Errand',
    urgency: 'Normal',
    status: 'Open',
    imageUrl: 'https://picsum.photos/seed/post4/600/400',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P5',
    requesterId: '7',
    title: 'Watering plants during vacation',
    description: 'I will be out of town for a week starting tomorrow. Looking for someone to water my balcony plants every two days.',
    category: 'Other',
    urgency: 'Normal',
    status: 'In Progress',
    volunteerId: '4',
    chatId: 'C3',
    createdAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P6',
    requesterId: '8',
    title: 'Help with assembling a new chair',
    description: "I just bought a new office chair and the instructions are confusing. Would appreciate some help putting it together.",
    category: 'Other',
    urgency: 'Normal',
    status: 'Open',
    imageUrl: 'https://picsum.photos/seed/post6/600/400',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P7',
    requesterId: '9',
    title: 'Need a ride to the clinic',
    description: "I have a doctor's appointment tomorrow morning at 10 AM and my car won't start. Is anyone available to give me a ride?",
    category: 'Health',
    urgency: 'Urgent',
    status: 'Open',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P8',
    requesterId: '10',
    title: 'Wifi router not working',
    description: "My internet has been down for hours. I think there's an issue with the wifi router. Can someone tech-savvy help?",
    category: 'Repair',
    urgency: 'Normal',
    status: 'Completed',
    volunteerId: '6',
    chatId: 'C4',
    rating: 4,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P9',
    requesterId: '11',
    title: 'Need help moving a heavy table',
    description: "I need to move a heavy dining table from the living room to the study. It's a two-person job.",
    category: 'Other',
    urgency: 'Normal',
    status: 'Open',
    imageUrl: 'https://picsum.photos/seed/post9/600/400',
    createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P10',
    requesterId: '12',
    title: 'Medicine pickup from pharmacy',
    description: "I'm down with a fever and need someone to pick up my prescription from the pharmacy.",
    category: 'Health',
    urgency: 'Urgent',
    status: 'In Progress',
    volunteerId: '14',
    chatId: 'C5',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P11',
    requesterId: '13',
    title: 'Need someone to receive a delivery',
    description: "I have a package arriving this afternoon but I won't be home. Can someone receive it for me?",
    category: 'Errand',
    urgency: 'Normal',
    status: 'Open',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P12',
    requesterId: '15',
    title: 'Fix a broken light switch',
    description: "The light switch in my bedroom is not working. Need someone who knows basic electrical work.",
    category: 'Repair',
    urgency: 'Normal',
    status: 'Open',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P13',
    requesterId: '1',
    title: 'Help with gardening',
    description: "I have some new plants and need help with potting them this weekend.",
    category: 'Other',
    urgency: 'Normal',
    status: 'Completed',
    volunteerId: '15',
    chatId: 'C6',
    rating: 5,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

export let chats: Chat[] = [
  { id: 'C1', postId: 'P2', participants: ['3', '2'] },
  { id: 'C2', postId: 'P3', participants: ['5', '1'] },
  { id: 'C3', postId: 'P5', participants: ['7', '4'] },
  { id: 'C4', postId: 'P8', participants: ['10', '6'] },
  { id: 'C5', postId: 'P10', participants: ['12', '14'] },
  { id: 'C6', postId: 'P13', participants: ['1', '15'] },
];

export let messages: Message[] = [
  {
    id: 'M1',
    chatId: 'C1',
    senderId: '3',
    text: 'Hi Rohan, thanks for helping! When can you come?',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 59 * 1000).toISOString(),
  },
  {
    id: 'M2',
    chatId: 'C1',
    senderId: '2',
    text: "Hi Priya, I can come around 5 PM today. Does that work?",
    translatedText: "नमस्ते प्रिया, मैं आज शाम 5 बजे के आसपास आ सकता हूँ। क्या यह चलेगा?",
    isTranslated: true,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 58 * 1000).toISOString(),
  },
   {
    id: 'M3',
    chatId: 'C1',
    senderId: '3',
    text: 'Yes, 5 PM is perfect. See you then!',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 57 * 1000).toISOString(),
  },
  {
    id: 'M4',
    chatId: 'C3',
    senderId: '7',
    text: 'Hey Arjun! Thanks for offering to water the plants.',
    translatedText: 'नमस्ते अर्जुन! पौधों को पानी देने की पेशकश के लिए धन्यवाद।',
    isTranslated: true,
    timestamp: new Date(Date.now() - 21 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'M5',
    chatId: 'C3',
    senderId: '4',
    text: 'No problem, Ishita. Just leave the key with security. Have a great trip!',
    timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'M6',
    chatId: 'C4',
    senderId: '10',
    text: 'Thanks for fixing the router, Sophia!',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 55 * 1000).toISOString(),
  },
  {
    id: 'M7',
    chatId: 'C4',
    senderId: '6',
    text: 'You\'re welcome, Mia! Glad I could help.',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 54 * 1000).toISOString(),
  },
  {
    id: 'M8',
    chatId: 'C5',
    senderId: '12',
    text: 'Thank you so much for getting my medicine!',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'M9',
    chatId: 'C5',
    senderId: '14',
    text: 'Happy to help, Vivaan! Hope you feel better soon.',
    timestamp: new Date(Date.now() - 2 * 60 * 59 * 1000).toISOString(),
  },
  {
    id: 'M10',
    chatId: 'C6',
    senderId: '1',
    text: 'Thanks for the gardening help, Advik. My balcony looks great!',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 55 * 1000).toISOString(),
  },
  {
    id: 'M11',
    chatId: 'C6',
    senderId: '15',
    text: 'It was my pleasure, Anika!',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 54 * 1000).toISOString(),
  },
];

// Mock database operations
export const findUserByEmail = (email: string) => users.find(u => u.email === email);
export const findUserById = (id: string) => users.find(u => u.id === id);
export const findSocietyById = (id: string) => societies.find(s => s.id === id);
export const findSocietyByCode = (code: string) => societies.find(s => s.inviteCode === code);
export const getPostsForSociety = (societyId: string) => posts.filter(p => findUserById(p.requesterId)?.societyId === societyId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
export const getPostById = (id: string) => posts.find(p => p.id === id);
export const getChatById = (id:string) => chats.find(c => c.id === id);
export const getMessagesByChatId = (chatId: string) => messages.filter(m => m.chatId === chatId).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
export const createPost = (post: Omit<Post, 'id' | 'createdAt' | 'status'>) => {
    const newPost: Post = {
        ...post,
        id: `P${posts.length + 1}`,
        createdAt: new Date().toISOString(),
        status: 'Open'
    }
    posts.unshift(newPost);
    return newPost;
}
export const createMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
        ...message,
        id: `M${messages.length + 1}`,
        timestamp: new Date().toISOString()
    }
    messages.push(newMessage);
    return newMessage;
}
export const updatePost = (id: string, updates: Partial<Post>) => {
    const postIndex = posts.findIndex(p => p.id === id);
    if(postIndex !== -1) {
        posts[postIndex] = {...posts[postIndex], ...updates};
        return posts[postIndex];
    }
    return null;
}

export const updateUser = (id: string, updates: Partial<User>) => {
    const userIndex = users.findIndex(u => u.id === id);
    if(userIndex !== -1) {
        users[userIndex] = {...users[userIndex], ...updates};
        return users[userIndex];
    }
    return null;
}

export const createChat = (postId: string, participants: [string, string]) => {
  const newChat : Chat = {
    id: `C${chats.length + 1}`,
    postId,
    participants,
  }
  chats.push(newChat);
  return newChat;
}

export const getUsersSortedByPoints = (societyId: string) => {
    return users
        .filter(u => u.societyId === societyId)
        .sort((a, b) => b.points - a.points);
}

export const createSociety = (name: string) => {
    const newSociety: Society = {
        id: `S${societies.length + 1}`,
        name,
        inviteCode: `${name.substring(0,4).toUpperCase()}${Math.floor(100 + Math.random() * 900)}`
    }
    societies.push(newSociety);
    return newSociety;
}
