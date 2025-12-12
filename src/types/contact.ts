export interface ContactFormData {
	name: string
	email: string
	company: string
	message: string
}

export interface ContactApiRequest {
	name: string
	email: string
	company: string
	message: string
}

export interface ContactApiResponse {
	success: boolean
	message: string
	emailId?: string
}

export interface ContactApiError {
	success: false
	message: string
	error?: string
}
