import { Resend } from 'resend';
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
        const { email, name, company, type } = await req.json();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // 1. Save to Supabase
        const { error: supabaseError } = await supabase.from('waitlist').insert([
            {
                email,
                full_name: name,
                company,
                type,
                created_at: new Date().toISOString()
            }
        ]);

        if (supabaseError) {
            if (supabaseError.code === '23505') {
                return NextResponse.json({ error: 'Email already on waitlist' }, { status: 400 });
            }
            throw supabaseError;
        }

        // 2. Send Emails
        const ticketId = `CSV-${Math.floor(100000 + Math.random() * 900000)}`;

        try {
            // Confirmation to User
            await resend.emails.send({
                from: 'Cosavu <onboarding@resend.dev>',
                to: email,
                subject: `Welcome to the Waitlist! (Ticket #${ticketId})`,
                html: `
                    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 40px; border-radius: 20px;">
                        <h2 style="color: #000; margin-bottom: 24px;">Welcome to the future of prompting, ${name || 'there'}!</h2>
                        <p style="color: #444; line-height: 1.6;">Thanks for joining the Cosavu waitlist. Your spot has been reserved.</p>
                        
                        <div style="background: #f9f9f9; padding: 20px; border-radius: 12px; margin: 30px 0;">
                            <p style="margin: 0; color: #666; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Your Waitlist Ticket (${type})</p>
                            <p style="margin: 5px 0 0 0; color: #000; font-size: 24px; font-weight: bold;">#${ticketId}</p>
                        </div>

                        <p style="color: #444; line-height: 1.6;">We are rolling out access in waves to ensure the best experience. We'll notify you as soon as your spot is ready.</p>
                        
                        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="margin: 0; color: #888; font-size: 14px;">Cosavu Team</p>
                        </div>
                    </div>
                `
            });

            // 3. Send Notification to Support
            await resend.emails.send({
                from: 'Cosavu Waitlist <onboarding@resend.dev>',
                to: 'support@cosavu.com',
                subject: `New Waitlist Registration (#${ticketId})`,
                html: `
                    <div style="font-family: sans-serif;">
                        <h2>New User Registered</h2>
                        <p><strong>Ticket ID:</strong> #${ticketId}</p>
                        <p><strong>Type:</strong> ${type}</p>
                        <p><strong>Name:</strong> ${name || 'N/A'}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Company:</strong> ${company || 'N/A'}</p>
                        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                    </div>
                `
            });
        } catch (emailError) {
            console.error('Failed to send email:', emailError);
            // We don't fail the request if email fails but DB succeeded
        }

        return NextResponse.json({ success: true });

    } catch (error: any) {
        console.error('Waitlist API Error:', error);
        return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
    }
}
