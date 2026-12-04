/** Toronto-calendar holiday window. Banner hides at 09:00 on 2027-01-04. */
export const HOLIDAY_TZ = 'America/Toronto';
export const HOLIDAY_CLOSED_START = '2026-12-19T00:00';
export const HOLIDAY_REOPEN = '2027-01-04T09:00';

export const holidayCopy = {
	zh: {
		advance:
			'感谢各位客人一直以来的大力支持。事务所圣诞假期为 <strong>2026年12月19日至 2027年1月3日</strong>，<strong>1月4日上午9点</strong>恢复工作，希望大家理解。祝大家圣诞节快乐，欢迎明年再联系我们。邮件和网站表格假期里仍可提交，回来后处理和回复。',
		closed:
			'感谢各位客人一直以来的大力支持。事务所圣诞假期为 <strong>2026年12月19日至 2027年1月3日</strong>，<strong>1月4日上午9点</strong>恢复工作，希望大家理解。祝大家圣诞节快乐，欢迎明年再联系我们。邮件和网站表格仍可提交，回来后处理和回复。',
		contactClosed:
			'圣诞假期为 2026年12月19日至 2027年1月3日，希望大家理解。表格和邮件仍可提交，1月4日上午9点回来后回复。',
		contactOpen: '通常3个工作日内回复 · 现正接受新案件',
		formNoteOpen: '发送本表不表示已经建立律师委托关系。通常 3 个工作日内回复。',
		formNoteClosed:
			'发送本表不表示已经建立律师委托关系。休假期间仍可提交，2027年1月4日上午9点回来后回复。',
	},
	en: {
		advance:
			'Thank you for your continued support. Our Christmas holiday is <strong>19 December 2026 through 3 January 2027</strong>. We reopen at <strong>9:00 a.m. on 4 January 2027</strong>, and we appreciate your understanding. Merry Christmas — we look forward to hearing from you in the new year. You can still send email and website forms; we will process and reply after we return.',
		closed:
			'Thank you for your continued support. Our Christmas holiday is <strong>19 December 2026 through 3 January 2027</strong>. We reopen at <strong>9:00 a.m. on 4 January 2027</strong>, and we appreciate your understanding. Merry Christmas — we look forward to hearing from you in the new year. You can still send email and website forms; we will process and reply after we return.',
		contactClosed:
			'Christmas holiday 19 December 2026 through 3 January 2027. We appreciate your understanding. You can still submit this form and email; we will reply after 9:00 a.m. on 4 January 2027.',
		contactOpen: 'Usually responds within 3 business days · Currently accepting new files',
		formNoteOpen:
			'Sending this form does not create a lawyer-client relationship. We usually reply within 3 business days.',
		formNoteClosed:
			'Sending this form does not create a lawyer-client relationship. You can still submit during the holiday; we will reply after 9:00 a.m. on 4 January 2027.',
	},
} as const;
