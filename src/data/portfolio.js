import {
  FaBootstrap,
  FaCss3Alt,
  FaDocker,
  FaEnvelope,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaInstagram,
  FaJs,
  FaLinkedin,
  FaLinux,
  FaNetworkWired,
  FaReact,
  FaCode,
} from 'react-icons/fa';
import {
  SiGithubactions,
  SiNginx,
  SiCloudflare,
} from 'react-icons/si';
import { TbCloudComputing } from 'react-icons/tb';

export const socialLinks = [
  { label: 'GitHub', icon: FaGithub, href: 'https://github.com/' },
  { label: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/' },
  { label: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/' },
  { label: 'Email', icon: FaEnvelope, href: 'mailto:rizky@example.com' },
];

export const profileStats = [
  { label: 'Years Learning', value: 3, suffix: '+' },
  { label: 'Projects Completed', value: 18, suffix: '+' },
  { label: 'Certificates', value: 9, suffix: '+' },
  { label: 'Happy Clients', value: 6, suffix: '+' },
];

export const techStack = [
  { name: 'HTML', icon: FaHtml5 },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'JavaScript', icon: FaJs },
  { name: 'React', icon: FaReact },
  { name: 'Bootstrap', icon: FaBootstrap },
  { name: 'Git', icon: FaGitAlt },
  { name: 'GitHub', icon: FaGithub },
  { name: 'Linux', icon: FaLinux },
  { name: 'Docker', icon: FaDocker },
  { name: 'Nginx', icon: SiNginx },
  { name: 'Cloud', icon: TbCloudComputing },
  { name: 'DevOps', icon: SiCloudflare },
  { name: 'Networking', icon: FaNetworkWired },
  { name: 'CI/CD', icon: SiGithubactions },
  { name: 'GitHub Actions', icon: SiGithubactions },
  { name: 'VS Code', icon: FaCode },
];

export const skills = [
  { name: 'Frontend', value: 88, detail: 'React, Bootstrap, responsive UI' },
  { name: 'Backend', value: 62, detail: 'API concepts, Node fundamentals' },
  { name: 'Cloud', value: 76, detail: 'Deployment, networking, monitoring' },
  { name: 'DevOps', value: 80, detail: 'Docker, Nginx, CI/CD pipelines' },
  { name: 'Networking', value: 72, detail: 'TCP/IP, DNS, routing basics' },
  { name: 'Soft Skills', value: 90, detail: 'Communication, learning, teamwork' },
];

export const journey = [
  { year: '2023', title: 'Started Programming', description: 'Built fundamentals with HTML, CSS, JavaScript, and Git.' },
  { year: '2024', title: 'Learn React', description: 'Created component-based interfaces and reusable frontend patterns.' },
  { year: '2025', title: 'Docker', description: 'Containerized web apps and practiced repeatable deployments.' },
  { year: '2025', title: 'Cloud Computing', description: 'Studied cloud services, Linux servers, and public deployment workflows.' },
  { year: '2026', title: 'DevOps', description: 'Connected CI/CD, observability, Nginx, and production-minded workflows.' },
  { year: 'Future', title: 'Cloud Architect', description: 'Design reliable, secure, scalable cloud-native systems.' },
];

export const experiences = [
  {
    company: 'Campus Cloud Lab',
    position: 'Cloud Computing Student',
    duration: '2025 - Present',
    description: 'Practicing Linux administration, container deployment, Nginx reverse proxy, and cloud infrastructure basics.',
  },
  {
    company: 'Freelance Web Projects',
    position: 'Frontend Developer',
    duration: '2024 - Present',
    description: 'Designing responsive websites for small businesses with React, Bootstrap, and performance-focused delivery.',
  },
  {
    company: 'Student DevOps Circle',
    position: 'Project Collaborator',
    duration: '2024 - 2025',
    description: 'Collaborated on Git workflows, automated builds, Docker packaging, and team code reviews.',
  },
];

export const projects = [
  {
    title: 'Cloud Portfolio Platform',
    category: 'Cloud',
    description: 'A Docker-ready portfolio deployed behind Nginx with clean CI/CD documentation.',
    tech: ['React', 'Docker', 'Nginx'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'DevOps Pipeline Demo',
    category: 'DevOps',
    description: 'A GitHub Actions workflow for linting, building, and previewing frontend releases.',
    tech: ['GitHub Actions', 'Vite', 'CI/CD'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Linux Server Dashboard',
    category: 'DevOps',
    description: 'Monitoring interface concept for server health, service status, and deployment notes.',
    tech: ['Linux', 'Bootstrap', 'Charts'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Campus Event Website',
    category: 'Web',
    description: 'Responsive event landing page with animated sections and mobile-first navigation.',
    tech: ['React', 'AOS', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Network Topology Visualizer',
    category: 'Networking',
    description: 'Interactive UI concept for mapping hosts, switches, routers, and subnet notes.',
    tech: ['Networking', 'React', 'UX'],
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Student Task Manager',
    category: 'Web',
    description: 'Clean productivity app prototype for tracking study milestones and project deadlines.',
    tech: ['JavaScript', 'LocalStorage', 'UI'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
  },
];

export const certificates = [
  { title: 'Cloud Computing Fundamentals', issuer: 'Campus Program', date: '2025' },
  { title: 'Docker for Beginners', issuer: 'Online Academy', date: '2025' },
  { title: 'Git & GitHub Essentials', issuer: 'Developer Workshop', date: '2024' },
  { title: 'Linux Server Basics', issuer: 'Community Lab', date: '2024' },
];

export const testimonials = [
  {
    name: 'Aulia Rahman',
    role: 'Student Collaborator',
    quote: 'Rizky turns complex deployment steps into clear workflows that the whole team can follow.',
  },
  {
    name: 'Dr. Nanda Putri',
    role: 'Lecturer',
    quote: 'His portfolio demonstrates strong curiosity, disciplined structure, and practical cloud readiness.',
  },
  {
    name: 'Bima Studio',
    role: 'Client',
    quote: 'The final website felt fast, modern, and easy to maintain after handoff.',
  },
];
