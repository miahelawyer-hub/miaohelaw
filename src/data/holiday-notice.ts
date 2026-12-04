/** Toronto-calendar holiday window. Banner hides at 09:00 on 2027-01-04. */
export const HOLIDAY_TZ = 'America/Toronto';
export const HOLIDAY_CLOSED_START = '2026-12-19T00:00';
export const HOLIDAY_REOPEN = '2027-01-04T09:00';

export const holidayCopy = {
	zh: {
		advance:
			'事务所将于 <strong>2026年12月19日起</strong> 休假，<strong>2027年1月4日上午9点</strong>恢复工作。邮件和网站表格仍可提交，开年后回来再处理和回复。现在仍可联系。',
		closed:
			'事务所正在休假，<strong>2027年1月4日上午9点</strong>恢复工作。邮件和网站表格仍可提交，回来后处理和回复。',
		contactClosed: '休假至 2027年1月4日上午9点。表格和邮件仍可提交，当天9点回来后回复。',
		contactOpen: '通常3个工作日内回复 · 现正接受新案件',
		formNoteOpen: '发送本表不表示已经建立律师委托关系。通常 3 个工作日内回复。',
		formNoteClosed:
			'发送本表不表示已经建立律师委托关系。休假期间仍可提交，2027年1月4日上午9点回来后回复。',
	},
	en: {
		advance:
			'The office will be closed from <strong>19 December 2026</strong> and will reopen at <strong>9:00 a.m. on 4 January 2027</strong>. You can still send email and website forms; we will process and reply after we return. You can still contact us now.',
		closed:
			'The office is closed and will reopen at <strong>9:00 a.m. on 4 January 2027</strong>. You can still send email and website forms; we will process and reply after we return.',
		contactClosed:
			'Closed until 9:00 a.m. on 4 January 2027. You can still submit this form and email; we will reply after we return.',
		contactOpen: 'Usually responds within 3 business days · Currently accepting new files',
		formNoteOpen:
			'Sending this form does not create a lawyer-client relationship. We usually reply within 3 business days.',
		formNoteClosed:
			'Sending this form does not create a lawyer-client relationship. You can still submit during the holiday; we will reply after 9:00 a.m. on 4 January 2027.',
	},
} as const;
