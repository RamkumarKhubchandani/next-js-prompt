import fs from 'node:fs';
import path from 'node:path';
import { notFound } from 'next/navigation';
import { safeJsonLd } from '@/app/lib/schema-helpers';
import { TRAINING_PROGRAMS, getTrainingBySlug } from '@/app/lib/training-data';
import TrainingLanding from '@/app/components/training/TrainingLanding';
import MatchedExpertsSection from '@/app/components/experts/MatchedExpertsSection';

export const dynamicParams = false;
export const revalidate = 2592000;

export async function generateStaticParams() {
  return TRAINING_PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export function buildTrainingJsonLd(program) {
  const url = `https://www.outlinedev.com/training/${program.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        '@id': `${url}#course`,
        name: program.h1,
        description: program.metaDescription,
        url,
        courseMode: 'online',
        provider: {
          '@type': 'Organization',
          name: 'OutlineDev',
          url: 'https://www.outlinedev.com',
        },
        hasCourseInstance: [
          {
            '@type': 'CourseInstance',
            courseMode: 'online',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: program.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.outlinedev.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Training',
            item: 'https://www.outlinedev.com/training',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: program.shortName,
            item: url,
          },
        ],
      },
    ],
  };
}

function readGoogleReviews() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'google-reviews.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = getTrainingBySlug(slug);
  if (!program) return {};

  const canonical = `https://www.outlinedev.com/training/${program.slug}`;

  return {
    title: program.metaTitle,
    description: program.metaDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: program.metaTitle,
      description: program.metaDescription,
      url: canonical,
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function TrainingDetailPage({ params }) {
  const { slug } = await params;
  const program = getTrainingBySlug(slug);

  if (!program) {
    notFound();
  }

  const jsonLd = buildTrainingJsonLd(program);
  const reviewsData = readGoogleReviews();
  const googleProfileUrl = process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL || '';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <TrainingLanding
        program={program}
        reviewsData={reviewsData}
        googleProfileUrl={googleProfileUrl}
        matchedExpertsSection={
          <MatchedExpertsSection
            skillId={program.skillId}
            locationId="online"
            intent="mentor"
          />
        }
      />
    </>
  );
}
