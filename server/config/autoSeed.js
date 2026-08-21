import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Program from "../models/Program.js";
import Trainer from "../models/Trainer.js";
import Membership from "../models/Membership.js";
import Gallery from "../models/Gallery.js";
import Booking from "../models/Booking.js";

const samplePrograms = [
  {
    title: "Strength & Muscle Building",
    description: "Build raw muscular power and sculpted definition with progressive overload resistance training.",
    duration: "12 Weeks",
    difficulty: "Intermediate",
    trainer: "Rahul Sharma",
    price: 1499,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  },
  {
    title: "High Intensity Cardio & Fat Loss",
    description: "Torch calories, build cardiovascular stamina, and shred body fat with high-energy interval training.",
    duration: "8 Weeks",
    difficulty: "Beginner",
    trainer: "Priya Nair",
    price: 999,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
  },
  {
    title: "Yoga, Flexibility & Mindfulness",
    description: "Enhance mobility, core balance, joint health, and mental wellness through guided asanas and breathwork.",
    duration: "6 Weeks",
    difficulty: "Beginner",
    trainer: "Anjali Verma",
    price: 799,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
  },
  {
    title: "CrossFit & Functional Conditioning",
    description: "Athletic conditioning incorporating olympic lifting, plyometrics, kettlebells, and bodyweight agility.",
    duration: "10 Weeks",
    difficulty: "Advanced",
    trainer: "Arjun Mehta",
    price: 1999,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
  },
  {
    title: "Personalized VIP Body Transformation",
    description: "1-on-1 dedicated coaching, tailored weekly nutrition regimens, and daily progress accountability.",
    duration: "16 Weeks",
    difficulty: "Intermediate",
    trainer: "Vikram Singh",
    price: 2999,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
  },
];

const sampleTrainers = [
  {
    name: "Rahul Sharma",
    specialization: "Strength & Bodybuilding",
    experience: 8,
    certification: "CSCS / ACE Certified Master Trainer",
    phone: "+91 98765 01001",
    email: "rahul@fitzone.com",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Over 8 years transforming physiques and mentoring competitive athletes.",
  },
  {
    name: "Anjali Verma",
    specialization: "Yoga & Holistic Mobility",
    experience: 6,
    certification: "500-hr Registered Yoga Teacher (RYT)",
    phone: "+91 98765 01002",
    email: "anjali@fitzone.com",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Specialist in posture correction, breathing techniques, and flexibility training.",
  },
  {
    name: "Priya Nair",
    specialization: "Cardio & HIIT Specialist",
    experience: 7,
    certification: "ISSA Certified Fitness Coach",
    phone: "+91 98765 01003",
    email: "priya@fitzone.com",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    bio: "Passionate about high-energy workouts and sustainable lifestyle transformations.",
  },
  {
    name: "Vikram Singh",
    specialization: "Elite Personal Training",
    experience: 10,
    certification: "NSCA Certified Personal Trainer",
    phone: "+91 98765 01004",
    email: "vikram@fitzone.com",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    bio: "Dedicated to helping busy professionals reach peak fitness and nutrition goals.",
  },
  {
    name: "Arjun Mehta",
    specialization: "CrossFit & Athletic Conditioning",
    experience: 9,
    certification: "CrossFit Level 2 Trainer",
    phone: "+91 98765 01005",
    email: "arjun@fitzone.com",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    bio: "Olympic weightlifting enthusiast focused on explosive power and speed.",
  },
];

const sampleGallery = [
  {
    title: "Heavy Lifting Zone",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
    category: "Gym",
    description: "Olympic barbells, bumper plates, and power racks for serious lifters.",
  },
  {
    title: "Cardio & Stamina Arena",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=900",
    category: "Workout",
    description: "State-of-the-art treadmills, rowers, assault bikes, and stairmasters.",
  },
  {
    title: "Peaceful Yoga Studio",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    category: "Yoga",
    description: "Calm, naturally lit space dedicated to mind-body wellness.",
  },
  {
    title: "CrossFit Rig & Turf",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
    category: "Equipment",
    description: "Spacious functional turf with battle ropes, sleds, and plyo boxes.",
  },
  {
    title: "Personal Coaching Pods",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
    category: "Gym",
    description: "Dedicated private zones for one-on-one personal training sessions.",
  },
];

const sampleMemberships = [
  {
    fullName: "Rohan Sharma",
    email: "rohan@example.com",
    phone: "+91 9988776655",
    plan: "Premium",
    duration: "6 Months",
    amount: 9999,
    paymentStatus: "Paid",
  },
  {
    fullName: "Ananya Patel",
    email: "ananya@example.com",
    phone: "+91 9988776644",
    plan: "Elite",
    duration: "12 Months",
    amount: 19999,
    paymentStatus: "Paid",
  },
  {
    fullName: "Sneha Reddy",
    email: "sneha@example.com",
    phone: "+91 9988776633",
    plan: "Basic",
    duration: "3 Months",
    amount: 2999,
    paymentStatus: "Pending",
  },
];

export const autoSeedData = async () => {
  try {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await User.create({
        fullName: "FitZone Admin",
        email: "admin@fitzone.com",
        phone: "+91 9876543210",
        password: hashedPassword,
        role: "admin",
      });
      console.log("🌱 Auto-seeded Admin Account: admin@fitzone.com / admin123");
    }

    const memberCount = await User.countDocuments({ role: "member" });
    if (memberCount === 0) {
      const hashedMemberPassword = await bcrypt.hash("member123", 10);
      await User.create({
        fullName: "Sample Member",
        email: "member@fitzone.com",
        phone: "+91 9876500000",
        password: hashedMemberPassword,
        role: "member",
      });
    }

    const programCount = await Program.countDocuments();
    if (programCount === 0) {
      await Program.insertMany(samplePrograms);
      console.log(`🌱 Auto-seeded ${samplePrograms.length} workout programs.`);
    }

    const trainerCount = await Trainer.countDocuments();
    if (trainerCount === 0) {
      await Trainer.insertMany(sampleTrainers);
      console.log(`🌱 Auto-seeded ${sampleTrainers.length} certified trainers.`);
    }

    const galleryCount = await Gallery.countDocuments();
    if (galleryCount === 0) {
      await Gallery.insertMany(sampleGallery);
    }

    const membershipCount = await Membership.countDocuments();
    if (membershipCount === 0) {
      await Membership.insertMany(sampleMemberships);
    }
  } catch (error) {
    console.warn("⚠️ Auto-seed note:", error.message);
  }
};
