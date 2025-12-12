import { Resend } from 'resend'
import type {
	ContactApiRequest,
	ContactApiResponse,
} from '../src/types/contact'

const corsHeaders = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(data: object, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: {
			'Content-Type': 'application/json',
			...corsHeaders,
		},
	})
}

function handleOptions(): Response {
	return new Response(null, {
		status: 204,
		headers: corsHeaders,
	})
}

async function handleContact(request: Request, env: Env): Promise<Response> {
	try {
		const body = (await request.json()) as ContactApiRequest

		// Validate required fields
		if (!body.name || !body.email || !body.message) {
			return jsonResponse(
				{
					success: false,
					message:
						'Missing required fields: name, email, and message are required',
				},
				400
			)
		}

		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		if (!emailRegex.test(body.email)) {
			return jsonResponse(
				{
					success: false,
					message: 'Invalid email address format',
				},
				400
			)
		}

		// Initialize Resend
		const resend = new Resend(env.RESEND_API_KEY)

		// Send email
		const { data, error } = await resend.emails.send({
			from: 'Viola Influencers <onboarding@resend.dev>',
			to: env.SEND_TO_EMAIL,
			replyTo: body.email,
			subject: `New Contact: ${body.name}`,
			html: `
				<!DOCTYPE html>
				<html>
					<head>
						<meta charset="utf-8">
						<style>
							body {
								margin: 0;
								padding: 0;
								font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
								background-color: #f5f5f5;
							}
							.container {
								max-width: 600px;
								margin: 40px auto;
								background: #ffffff;
								border-radius: 8px;
								overflow: hidden;
								box-shadow: 0 2px 8px rgba(0,0,0,0.1);
							}
							.header {
								background: #6B46C1;
								padding: 32px 24px;
								text-align: center;
							}
							.header h1 {
								margin: 0;
								color: white;
								font-size: 20px;
								font-weight: 600;
							}
							.content {
								padding: 32px 24px;
							}
							.field {
								margin-bottom: 24px;
							}
							.field-label {
								font-size: 12px;
								font-weight: 600;
								color: #6B46C1;
								text-transform: uppercase;
								letter-spacing: 0.5px;
								margin-bottom: 8px;
							}
							.field-value {
								color: #1f2937;
								font-size: 15px;
								line-height: 1.5;
							}
							.field-value a {
								color: #6B46C1;
								text-decoration: none;
							}
							.message {
								background: #f9fafb;
								padding: 16px;
								border-radius: 6px;
								border-left: 3px solid #7FEFDA;
								color: #1f2937;
								font-size: 15px;
								line-height: 1.6;
								white-space: pre-wrap;
							}
							.footer {
								background: #f9fafb;
								padding: 16px 24px;
								text-align: center;
								font-size: 13px;
								color: #6b7280;
							}
						</style>
					</head>
					<body>
						<div class="container">
							<div class="header">
								<h1>New Contact Message</h1>
							</div>
							<div class="content">
								<div class="field">
									<div class="field-label">Name</div>
									<div class="field-value">${body.name}</div>
								</div>
								<div class="field">
									<div class="field-label">Email</div>
									<div class="field-value">
										<a href="mailto:${body.email}">${body.email}</a>
									</div>
								</div>
								${
									body.company
										? `
								<div class="field">
									<div class="field-label">Company</div>
									<div class="field-value">${body.company}</div>
								</div>`
										: ''
								}
								<div class="field">
									<div class="field-label">Message</div>
									<div class="message">${body.message}</div>
								</div>
							</div>
							<div class="footer">
								Viola Influencers - Creator Powered Marketing
							</div>
						</div>
					</body>
				</html>
			`,
			text: `
NEW CONTACT MESSAGE

Name: ${body.name}
Email: ${body.email}
${body.company ? `Company: ${body.company}` : ''}

Message:
${body.message}

---
Viola Influencers - Creator Powered Marketing
			`,
		})

		if (error) {
			console.error('Resend error:', error)
			return jsonResponse(
				{
					success: false,
					message: 'Failed to send email. Please try again later.',
					error: error.message,
				},
				500
			)
		}

		const response: ContactApiResponse = {
			success: true,
			message: 'Email sent successfully!',
			emailId: data?.id,
		}

		return jsonResponse(response)
	} catch (error) {
		console.error('Contact form error:', error)
		return jsonResponse(
			{
				success: false,
				message: 'An unexpected error occurred. Please try again later.',
				error: error instanceof Error ? error.message : 'Unknown error',
			},
			500
		)
	}
}

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url)

		// Handle CORS preflight
		if (request.method === 'OPTIONS') {
			return handleOptions()
		}

		// API routes
		if (url.pathname === '/api/contact' && request.method === 'POST') {
			return handleContact(request, env)
		}

		// 404 for unmatched API routes
		if (url.pathname.startsWith('/api/')) {
			return jsonResponse({ error: 'Not found' }, 404)
		}

		return new Response(null, { status: 404 })
	},
} satisfies ExportedHandler<Env>
