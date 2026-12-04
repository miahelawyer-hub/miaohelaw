(function () {
	var TZ = 'America/Toronto';
	var root = document.querySelector('[data-holiday-notice]');
	var closedStart = (root && root.getAttribute('data-closed-start')) || '2026-12-19T00:00';
	var reopenAt = (root && root.getAttribute('data-reopen')) || '2027-01-04T09:00';

	function torontoStamp(date) {
		var parts = {};
		new Intl.DateTimeFormat('en-CA', {
			timeZone: TZ,
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			hourCycle: 'h23',
		})
			.formatToParts(date)
			.forEach(function (part) {
				if (part.type !== 'literal') parts[part.type] = part.value;
			});
		return parts.year + '-' + parts.month + '-' + parts.day + 'T' + parts.hour + ':' + parts.minute;
	}

	function phase(now) {
		var stamp = torontoStamp(now);
		if (stamp >= reopenAt) return 'gone';
		if (stamp >= closedStart) return 'closed';
		return 'advance';
	}

	var current = phase(new Date());
	document.documentElement.setAttribute('data-holiday-phase', current);

	document.querySelectorAll('[data-holiday-notice]').forEach(function (el) {
		if (current === 'gone') {
			el.hidden = true;
			return;
		}
		el.hidden = false;
		el.querySelectorAll('[data-holiday-phase]').forEach(function (node) {
			node.hidden = node.getAttribute('data-holiday-phase') !== current;
		});
	});

	document.querySelectorAll('[data-holiday-response-note]').forEach(function (el) {
		var closed = el.getAttribute('data-closed');
		var open = el.getAttribute('data-open');
		if (current === 'closed' && closed) {
			el.textContent = closed;
		} else if (open) {
			el.textContent = open;
		}
	});
})();
