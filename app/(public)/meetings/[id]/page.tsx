import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import MeetingDetail from '@/components/MeetingDetail';
import { getMeetingById } from '@/lib/meetings-db';
import type { Metadata } from 'next';

interface MeetingPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: MeetingPageProps): Promise<Metadata> {
    const { id } = await params;
    const meetingId = Number(id);

    if (!Number.isInteger(meetingId) || meetingId < 1) {
        return { title: 'Meeting not found' };
    }

    const meeting = await getMeetingById(meetingId);

    if (!meeting) {
        return { title: 'Meeting not found' };
    }

    // 'YYYY-MM-DD' parses as UTC, so format in UTC to avoid an off-by-one day
    const formattedDate = new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(meeting.date));

    return {
        title: `Meeting on ${formattedDate}`,
        description: `Sacrament meeting program for ${formattedDate}. Presiding: ${meeting.presiding}. Conducting: ${meeting.conducting}.`,
    };
}

async function MeetingContent({ params }: MeetingPageProps) {
    const { id } = await params;

    const meeting = await getMeetingById(Number(id));

    if (!meeting) {
        notFound();
    }

    return (
        <div className="px-6 py-10">
            <MeetingDetail meeting={meeting} />
        </div>
    );
}

export default function MeetingPage({ params }: MeetingPageProps) {
    return (
        <Suspense fallback={<p className="p-6">Loading meeting...</p>}>
            <MeetingContent params={params} />
        </Suspense>
    );
}