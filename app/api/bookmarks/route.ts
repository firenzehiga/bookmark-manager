import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase with SERVICE ROLE KEY to bypass RLS
// This is safe for server-side API routes
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Helper: Get first available user ID from bookmarks table
async function getTestUserId() {
    const { data } = await supabase
        .from('bookmarks')
        .select('user_id')
        .limit(1)
        .maybeSingle();

    return data?.user_id || null;
}

export async function POST(request: NextRequest) {
    try {
        console.log('📥 API: Received save bookmark request');

        // Parse request body
        const body = await request.json();
        const { title, url, description, tags } = body;

        console.log('📝 Data:', { title, url });

        // Validate
        if (!title || !url) {
            console.error('❌ Missing required fields');
            return NextResponse.json(
                { success: false, error: 'Title and URL are required' },
                { status: 400 }
            );
        }

        // Try to get user ID from auth token first
        let userId = null;
        const authHeader = request.headers.get('authorization');

        if (authHeader?.startsWith('Bearer ')) {
            const token = authHeader.replace('Bearer ', '');
            const { data: { user } } = await supabase.auth.getUser(token);
            userId = user?.id;
            console.log('👤 User from token:', userId);
        }

        // FALLBACK: If no token, use existing user from database (for testing)
        if (!userId) {
            userId = await getTestUserId();
            console.log('👤 Using test user ID:', userId);
        }

        if (!userId) {
            return NextResponse.json(
                { success: false, error: 'No user found. Please login to web app first to create a user.' },
                { status: 401 }
            );
        }

        // Prepare data
        const bookmarkData = {
            title: title.trim(),
            url: url.trim(),
            description: description?.trim() || null,
            tags: Array.isArray(tags) ? tags : [],
            user_id: userId,
            created_at: new Date().toISOString()
        };

        console.log('💾 Saving to Supabase with user_id:', userId);

        // Save to database (RLS is bypassed with service role key)
        const { data, error } = await supabase
            .from('bookmarks')
            .insert(bookmarkData)
            .select()
            .single();

        if (error) {
            console.error('❌ Supabase error:', error);
            return NextResponse.json(
                { success: false, error: error.message },
                { status: 500 }
            );
        }

        console.log('✅ Saved! ID:', data.id);

        return NextResponse.json({
            success: true,
            id: data.id,
            message: 'Bookmark saved successfully!'
        }, { status: 201 });

    } catch (error) {
        console.error('❌ API error:', error);
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}
