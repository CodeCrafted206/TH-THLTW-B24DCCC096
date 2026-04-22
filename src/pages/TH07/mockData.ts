import type { AuthorInfo, PostItem, TagItem } from './types';

export const initialAuthor: AuthorInfo = {
	name: 'Nguyen Van A',
	avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
	bio: 'Mình là một người yêu thích viết blog về học tập, công nghệ và chia sẻ trải nghiệm cá nhân.',
	skills: ['ReactJS', 'UmiJS', 'Ant Design', 'JavaScript', 'HTML/CSS'],
	socials: [
		{ label: 'Facebook', url: 'https://facebook.com' },
		{ label: 'GitHub', url: 'https://github.com' },
		{ label: 'LinkedIn', url: 'https://linkedin.com' },
	],
};

export const initialTags: TagItem[] = [
	{ id: 'tag-1', name: 'ReactJS' },
	{ id: 'tag-2', name: 'UmiJS' },
	{ id: 'tag-3', name: 'Ant Design' },
	{ id: 'tag-4', name: 'JavaScript' },
	{ id: 'tag-5', name: 'Học tập' },
	{ id: 'tag-6', name: 'Kinh nghiệm' },
];

export const initialPosts: PostItem[] = [
	{
		id: 'post-1',
		title: 'Bắt đầu làm blog cá nhân với ReactJS',
		slug: 'bat-dau-lam-blog-ca-nhan-voi-reactjs',
		summary: 'Một vài bước cơ bản để tạo giao diện blog cá nhân bằng ReactJS cho người mới học.',
		content: `# Bắt đầu làm blog cá nhân với ReactJS

ReactJS là một thư viện phổ biến để xây dựng giao diện người dùng.

## Vì sao nên chọn ReactJS?

- Dễ chia giao diện thành component
- Cộng đồng lớn
- Kết hợp tốt với Ant Design

## Một số lưu ý khi mới học

**Không nên** làm ứng dụng quá phức tạp ngay từ đầu.

Hãy bắt đầu từ:

- Danh sách bài viết
- Trang chi tiết
- Form thêm bài viết

> Học từng phần nhỏ sẽ dễ hiểu hơn.
`,
		thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80',
		tags: ['ReactJS', 'Học tập'],
		status: 'Đã đăng',
		views: 15,
		createdAt: '2026-04-10',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-2',
		title: 'Tổ chức route trong UmiJS đơn giản',
		slug: 'to-chuc-route-trong-umijs-don-gian',
		summary: 'Chia sẻ cách khai báo route trong UmiJS theo cách dễ hiểu và dễ quản lý.',
		content: `# Tổ chức route trong UmiJS

UmiJS cho phép khai báo route khá rõ ràng trong file cấu hình.

## Gợi ý

- Mỗi bài thực hành nên để trong một thư mục riêng
- Tên route nên dễ nhớ
- Không nên sửa các module cũ nếu không cần

**Mục tiêu** là dễ đọc và dễ chấm bài.
`,
		thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80',
		tags: ['UmiJS', 'Học tập'],
		status: 'Đã đăng',
		views: 9,
		createdAt: '2026-04-11',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-3',
		title: 'Sử dụng Card và Tag của Ant Design',
		slug: 'su-dung-card-va-tag-cua-ant-design',
		summary: 'Card và Tag là hai component rất hữu ích khi hiển thị bài viết blog.',
		content: `# Card và Tag trong Ant Design

Ant Design có nhiều component phù hợp để làm blog.

## Một số component nên dùng

- Card
- Tag
- Pagination
- Table
- Modal

Bạn có thể kết hợp các component này để làm ứng dụng đúng đề bài.
`,
		thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
		tags: ['Ant Design', 'ReactJS'],
		status: 'Đã đăng',
		views: 22,
		createdAt: '2026-04-12',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-4',
		title: 'Kinh nghiệm chia component cho người mới',
		slug: 'kinh-nghiem-chia-component-cho-nguoi-moi',
		summary: 'Chia component vừa đủ sẽ giúp code rõ hơn mà không bị quá nhiều file.',
		content: `# Kinh nghiệm chia component

Khi mới học, nhiều bạn hay để tất cả code trong một file.

## Cách làm dễ hơn

- Tách trang chủ
- Tách trang chi tiết
- Tách phần quản lý

Như vậy code vẫn gọn và dễ hiểu hơn.
`,
		thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&q=80',
		tags: ['Kinh nghiệm', 'Học tập'],
		status: 'Đã đăng',
		views: 7,
		createdAt: '2026-04-13',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-5',
		title: 'JavaScript cơ bản cho form xử lý dữ liệu',
		slug: 'javascript-co-ban-cho-form-xu-ly-du-lieu',
		summary: 'Một số thao tác cơ bản như map, filter, find rất hay dùng trong bài thực hành.',
		content: `# JavaScript cơ bản cho form

Khi làm CRUD, bạn sẽ thường dùng:

- \`map()\`
- \`filter()\`
- \`find()\`

## Ví dụ

**filter()** thường dùng để tìm kiếm hoặc xóa dữ liệu.
`,
		thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80',
		tags: ['JavaScript', 'Học tập'],
		status: 'Đã đăng',
		views: 31,
		createdAt: '2026-04-14',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-6',
		title: 'Lưu ý khi đặt slug cho bài viết',
		slug: 'luu-y-khi-dat-slug-cho-bai-viet',
		summary: 'Slug nên ngắn gọn, dễ đọc và không bị trùng với các bài khác.',
		content: `# Lưu ý khi đặt slug

Slug là một phần quan trọng của bài viết.

## Nguyên tắc

- Viết thường
- Dùng dấu gạch ngang
- Không để trùng
`,
		thumbnail: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&q=80',
		tags: ['Kinh nghiệm', 'JavaScript'],
		status: 'Nháp',
		views: 4,
		createdAt: '2026-04-15',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-7',
		title: 'Cách làm tìm kiếm có debounce 300ms',
		slug: 'cach-lam-tim-kiem-co-debounce-300ms',
		summary: 'Debounce giúp tránh lọc dữ liệu liên tục khi người dùng đang gõ.',
		content: `# Debounce 300ms

Debounce là kỹ thuật trì hoãn xử lý trong một khoảng thời gian ngắn.

## Tác dụng

- Trải nghiệm mượt hơn
- Giảm số lần xử lý
- Dễ áp dụng với ô tìm kiếm
`,
		thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1200&q=80',
		tags: ['ReactJS', 'JavaScript'],
		status: 'Đã đăng',
		views: 18,
		createdAt: '2026-04-16',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-8',
		title: 'Thiết kế bảng quản lý bài viết bằng Ant Design',
		slug: 'thiet-ke-bang-quan-ly-bai-viet-bang-ant-design',
		summary: 'Table của Ant Design đủ mạnh để làm phần quản lý bài viết trong bài thực hành.',
		content: `# Bảng quản lý bài viết

Table giúp hiển thị dữ liệu rõ ràng hơn.

## Cột nên có

- Tiêu đề
- Trạng thái
- Thẻ
- Lượt xem
- Ngày tạo
`,
		thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
		tags: ['Ant Design', 'UmiJS'],
		status: 'Đã đăng',
		views: 26,
		createdAt: '2026-04-17',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-9',
		title: 'Viết nội dung blog bằng Markdown cơ bản',
		slug: 'viet-noi-dung-blog-bang-markdown-co-ban',
		summary: 'Markdown giúp viết nội dung nhanh hơn với tiêu đề, danh sách, in đậm, in nghiêng.',
		content: `# Markdown cơ bản

Markdown hỗ trợ viết nội dung nhanh và gọn.

## Một số cú pháp

- \`#\` cho tiêu đề
- \`**chữ đậm**\`
- \`*chữ nghiêng*\`
- \`- danh sách\`
`,
		thumbnail: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=1200&q=80',
		tags: ['Học tập', 'Kinh nghiệm'],
		status: 'Đã đăng',
		views: 12,
		createdAt: '2026-04-18',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-10',
		title: 'Quản lý tag trong blog cá nhân',
		slug: 'quan-ly-tag-trong-blog-ca-nhan',
		summary: 'Tag giúp nhóm các bài viết có cùng chủ đề để người đọc dễ lọc hơn.',
		content: `# Quản lý tag

Tag có vai trò phân loại nội dung.

## Chức năng nên có

- Thêm tag
- Sửa tag
- Xóa tag
- Đếm số bài đang sử dụng tag
`,
		thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
		tags: ['Ant Design', 'Kinh nghiệm'],
		status: 'Đã đăng',
		views: 20,
		createdAt: '2026-04-19',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-11',
		title: 'Cách chọn dữ liệu mẫu cho bài thực hành',
		slug: 'cach-chon-du-lieu-mau-cho-bai-thuc-hanh',
		summary: 'Dữ liệu mẫu nên vừa đủ nhiều để thể hiện rõ các chức năng tìm kiếm, lọc và phân trang.',
		content: `# Dữ liệu mẫu

Khi làm bài thực hành, dữ liệu mẫu rất quan trọng.

## Gợi ý

- Có cả bài nháp và bài đã đăng
- Có nhiều thẻ khác nhau
- Có số lượt xem để hiển thị
`,
		thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80',
		tags: ['Học tập', 'Kinh nghiệm'],
		status: 'Đã đăng',
		views: 16,
		createdAt: '2026-04-20',
		authorName: 'Nguyen Van A',
	},
	{
		id: 'post-12',
		title: 'Tổng kết một bài blog cá nhân cơ bản',
		slug: 'tong-ket-mot-bai-blog-ca-nhan-co-ban',
		summary: 'Một bài blog cá nhân cơ bản có thể kết hợp phần người dùng đọc bài và phần quản trị nội dung.',
		content: `# Tổng kết

Một ứng dụng blog cá nhân cơ bản có thể gồm 5 phần chính:

- Trang chủ
- Chi tiết bài viết
- Giới thiệu
- Quản lý bài viết
- Quản lý thẻ

Đây cũng chính là cấu trúc phù hợp với đề bài.
`,
		thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
		tags: ['ReactJS', 'UmiJS', 'Ant Design'],
		status: 'Đã đăng',
		views: 28,
		createdAt: '2026-04-21',
		authorName: 'Nguyen Van A',
	},
];
