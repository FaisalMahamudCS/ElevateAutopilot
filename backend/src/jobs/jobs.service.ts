import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Job, JobDocument } from './job.schema';

@Injectable()
export class JobsService {
    constructor(@InjectModel(Job.name) private jobModel: Model<JobDocument>) { }

    async findAll(query: {
        search?: string;
        location?: string;
        remote?: boolean;
        type?: string;
        page?: number;
        limit?: number;
    }): Promise<{ jobs: JobDocument[]; total: number; page: number; pages: number }> {
        const { search, location, remote, type, page = 1, limit = 20 } = query;
        const filter: any = {};

        if (search) {
            filter.$text = { $search: search };
        }
        if (location) {
            filter.location = { $regex: location, $options: 'i' };
        }
        if (remote !== undefined) {
            filter.remote = remote;
        }
        if (type) {
            filter.type = type;
        }

        const total = await this.jobModel.countDocuments(filter);
        const jobs = await this.jobModel
            .find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .exec();

        return {
            jobs,
            total,
            page,
            pages: Math.ceil(total / limit),
        };
    }

    async findById(id: string): Promise<JobDocument | null> {
        return this.jobModel.findById(id).exec();
    }

    async create(data: Partial<Job>): Promise<JobDocument> {
        return this.jobModel.create(data);
    }

    async createMany(data: Partial<Job>[]): Promise<JobDocument[]> {
        return this.jobModel.insertMany(data) as any;
    }

    async seed(): Promise<JobDocument[]> {
        const count = await this.jobModel.countDocuments();
        if (count > 0) return [];

        const sampleJobs: Partial<Job>[] = [
            {
                title: 'Senior Full Stack Developer',
                company: 'TechCorp Global',
                location: 'San Francisco, CA',
                salary: '$150,000 - $200,000',
                description: 'We are looking for a Senior Full Stack Developer to join our team. You will be working on cutting-edge AI-powered applications using React, Node.js, and Python. Experience with cloud infrastructure (AWS/GCP) is a plus.',
                skills: ['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'PostgreSQL'],
                source: 'LinkedIn',
                sourceUrl: 'https://linkedin.com/jobs/123',
                type: 'full-time',
                remote: true,
                experienceLevel: 'Senior',
                postedAt: new Date('2026-02-20'),
            },
            {
                title: 'AI/ML Engineer',
                company: 'DataMind AI',
                location: 'New York, NY',
                salary: '$160,000 - $220,000',
                description: 'Join our AI research team to build next-generation machine learning models. Deep experience with PyTorch, transformers, and NLP required. You will lead model training pipelines and deploy models at scale.',
                skills: ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'MLOps', 'Docker'],
                source: 'Indeed',
                sourceUrl: 'https://indeed.com/jobs/456',
                type: 'full-time',
                remote: false,
                experienceLevel: 'Mid-Senior',
                postedAt: new Date('2026-02-18'),
            },
            {
                title: 'Frontend Engineer - React',
                company: 'DesignFlow Studio',
                location: 'Austin, TX',
                salary: '$120,000 - $160,000',
                description: 'Build beautiful, performant user interfaces for our design collaboration platform. Strong React and CSS skills required. Experience with Next.js and design systems is highly valued.',
                skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'Figma', 'Storybook'],
                source: 'Company Website',
                sourceUrl: 'https://designflow.io/careers',
                type: 'full-time',
                remote: true,
                experienceLevel: 'Mid',
                postedAt: new Date('2026-02-22'),
            },
            {
                title: 'Backend Engineer (Go)',
                company: 'CloudScale Systems',
                location: 'Seattle, WA',
                salary: '$140,000 - $190,000',
                description: 'Design and build high-performance distributed systems in Go. You will work on our core API platform serving millions of requests per day. Kubernetes and microservices experience required.',
                skills: ['Go', 'Kubernetes', 'Docker', 'gRPC', 'PostgreSQL', 'Redis'],
                source: 'LinkedIn',
                sourceUrl: 'https://linkedin.com/jobs/789',
                type: 'full-time',
                remote: false,
                experienceLevel: 'Senior',
                postedAt: new Date('2026-02-19'),
            },
            {
                title: 'DevOps / Platform Engineer',
                company: 'InfraHero Inc.',
                location: 'Remote',
                salary: '$130,000 - $175,000',
                description: 'Own our cloud infrastructure and CI/CD pipelines. Work with Terraform, AWS, and Kubernetes to ensure 99.99% uptime. You will mentor junior engineers and establish DevOps best practices.',
                skills: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD', 'Linux', 'Python'],
                source: 'Indeed',
                sourceUrl: 'https://indeed.com/jobs/101',
                type: 'full-time',
                remote: true,
                experienceLevel: 'Senior',
                postedAt: new Date('2026-02-21'),
            },
            {
                title: 'Product Designer (UI/UX)',
                company: 'CraftPixel',
                location: 'Los Angeles, CA',
                salary: '$110,000 - $145,000',
                description: 'Design intuitive and delightful user experiences for our SaaS platform. You will lead user research, create wireframes, and build high-fidelity prototypes in Figma.',
                skills: ['Figma', 'UI/UX', 'Design Systems', 'User Research', 'Prototyping'],
                source: 'Company Website',
                sourceUrl: 'https://craftpixel.com/careers',
                type: 'full-time',
                remote: true,
                experienceLevel: 'Mid',
                postedAt: new Date('2026-02-23'),
            },
            {
                title: 'Data Engineer',
                company: 'ByteStream Analytics',
                location: 'Chicago, IL',
                salary: '$135,000 - $180,000',
                description: 'Build and maintain our data pipeline infrastructure. Work with Apache Spark, Airflow, and BigQuery to process terabytes of data daily. Strong SQL and Python skills required.',
                skills: ['Python', 'SQL', 'Apache Spark', 'Airflow', 'BigQuery', 'dbt'],
                source: 'LinkedIn',
                sourceUrl: 'https://linkedin.com/jobs/202',
                type: 'full-time',
                remote: false,
                experienceLevel: 'Mid-Senior',
                postedAt: new Date('2026-02-17'),
            },
            {
                title: 'Mobile Developer (React Native)',
                company: 'AppVenture Labs',
                location: 'Miami, FL',
                salary: '$115,000 - $155,000',
                description: 'Build cross-platform mobile apps with React Native. Experience with native modules, push notifications, and app store deployment required. You will own the entire mobile experience.',
                skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'Redux', 'Firebase'],
                source: 'Indeed',
                sourceUrl: 'https://indeed.com/jobs/303',
                type: 'full-time',
                remote: true,
                experienceLevel: 'Mid',
                postedAt: new Date('2026-02-24'),
            },
        ];

        return this.createMany(sampleJobs);
    }
}
