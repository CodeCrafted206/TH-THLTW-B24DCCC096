export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/quan-ly-san-pham',
		name: 'QuanLySanPham',
		component: './QuanLySanPham',
		icon: 'AppstoreOutlined',
	},
	{
		path: '/quan-ly-san-pham-2',
		name: 'Quản lý Sản phẩm 2',
		icon: 'ShopOutlined',
		component: './QuanLySanPham2',
	},
	{
		path: '/quan-ly-lich-hen',
		name: 'Quản lý Lịch hẹn',
		icon: 'CalendarOutlined',
		component: './QuanLyLichHen',
	},
	{
		path: '/van-bang-tot-nghiep',
		name: 'Văn bằng tốt nghiệp',
		icon: 'BookOutlined',
		component: './VanBangTotNghiep',
	},
	{
		path: '/th01/b1',
		name: 'TH01 - Bài 1',
		icon: 'NumberOutlined',
		component: './TH01/b1',
	},
	{
		path: '/th01/b2',
		name: 'TH01 - Bài 2',
		icon: 'ProfileOutlined',
		component: './TH01/b2',
	},
	{
		path: '/th02/b1',
		name: 'TH02 - Bài 1',
		icon: 'TrophyOutlined',
		component: './TH02/b1',
	},
	{
		path: '/th02/b2',
		name: 'TH02 - Bài 2',
		icon: 'FileTextOutlined',
		component: './TH02/b2',
	},
	{
		path: '/th05/quan-ly-cau-lac-bo',
		name: 'TH05 - Quản lý CLB',
		icon: 'TeamOutlined',
		component: './TH05',
	},
	{
		path: '/th06/lap-ke-hoach-du-lich',
		name: 'TH06 - Lập kế hoạch du lịch',
		icon: 'EnvironmentOutlined',
		component: './TH06',
	},
	{
		path: '/ktgk/quan-ly-phong-hoc',
		name: 'KTGK - Quản lý phòng học',
		icon: 'BankOutlined',
		component: './KTGK',
	},
	{
		path: '/th07/blog-ca-nhan',
		name: 'TH07 - Blog cá nhân',
		icon: 'ReadOutlined',
		component: './TH07',
	},
	{
		path: '/th08/ung-dung-the-duc-suc-khoe',
		name: 'TH08 - Theo dõi sức khỏe',
		icon: 'HeartOutlined',
		component: './TH08',
	},
	{
		path: '/th09/ung-dung-kanban-ca-nhan',
		name: 'TH09 - Kanban cá nhân',
		icon: 'ProjectOutlined',
		component: './TH09',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
