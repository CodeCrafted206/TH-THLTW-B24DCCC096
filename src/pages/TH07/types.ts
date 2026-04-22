export type PostStatus = 'Nháp' | 'Đã đăng';

export interface TagItem {
	id: string;
	name: string;
}

export interface AuthorInfo {
	name: string;
	avatar: string;
	bio: string;
	skills: string[];
	socials: {
		label: string;
		url: string;
	}[];
}

export interface PostItem {
	id: string;
	title: string;
	slug: string;
	summary: string;
	content: string;
	thumbnail: string;
	tags: string[];
	status: PostStatus;
	views: number;
	createdAt: string;
	authorName: string;
}

export interface PostFormValues {
	title: string;
	slug: string;
	summary: string;
	content: string;
	thumbnail: string;
	tags: string[];
	status: PostStatus;
}

export type TH07TabKey = 'home' | 'detail' | 'about' | 'posts' | 'tags';
