/* [PRD] TOP 15 — рисует топ из данных, которые присылает плагин PRDRank.
   D — строки "ник|убийства|смерти|номер_звания"
   M — место игрока, T — всего игроков */
(function () {
	// звания — в том же порядке, что и в PRDRank.sma
	var RANKS = [
		"Новичок", "Салага", "Рекрут", "Рядовой", "Боец",
		"Стрелок", "Снайпер", "Разведчик", "Следопыт", "Охотник",
		"Наёмник", "Ветеран", "Штурмовик", "Диверсант", "Ниндзя",
		"Самурай", "Ассасин", "Призрак", "Тень", "Хищник",
		"Гладиатор", "Викинг", "Берсерк", "Спартанец", "Рыцарь",
		"Паладин", "Чемпион", "Мастер", "Гранд-Мастер", "Элита",
		"Командир", "Полковник", "Генерал", "Маршал", "Полководец",
		"Завоеватель", "Терминатор", "Палач", "Жнец", "Демон",
		"Титан", "Легенда", "Миф", "Повелитель", "Император",
		"Бессмертный", "Полубог", "Бог Войны", "Апокалипсис", "Рагнарёк"
	];

	var rows = window.D || [];
	var me = window.M || 0;
	var total = window.T || rows.length;
	if (rows.length === 1 && rows[0] === '') rows = [];

	function esc(s) {
		return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	}

	var html = '';

	// туман внизу
	html += '<div class="fog f1"></div><div class="fog f2"></div>';

	html += '<div class="ttl"><h1>ТОП 15</h1>' +
		'<div class="sub">Всего игроков: <b>' + total + '</b>' +
		(me ? ' &nbsp;&#9670;&nbsp; Твоё место: <b>' + me + '</b>' : '') +
		'</div></div>';

	html += '<table><tr><th>#</th><th class="nick">Ник</th><th>Звание</th><th>Убийства</th><th>Смерти</th></tr>';

	if (!rows.length) {
		html += '<tr><td colspan="5">Пока никого нет</td></tr>';
	}

	for (var i = 0; i < rows.length; i++) {
		var p = rows[i].split('|');
		var place = i + 1;
		var rank = RANKS[+p[3]] || RANKS[0];
		var cls = place <= 3 ? 't' + place : '';

		html += '<tr class="' + cls + '">' +
			'<td class="pos">' + (place <= 3 ? '<img class="cup" src="cup' + place + '.png" alt="' + place + '">' : place) + '</td>' +
			'<td class="nick">' + esc(p[0]) + '</td>' +
			'<td class="rk">' + rank + '</td>' +
			'<td>' + (+p[1]) + '</td>' +
			'<td>' + (+p[2]) + '</td>' +
			'</tr>';
	}

	html += '</table>';
	html += '<div class="foot">Беги, если сможешь...</div>';

	var box = document.getElementById('a');
	box.innerHTML = html;

	// подгоняем размер шрифта под окно игры, чтобы всё влезло без прокрутки
	function winH() {
		return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight || 480;
	}
	function winW() {
		return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth || 640;
	}
	function fit() {
		var h = winH(), w = winW();
		var fs = Math.floor(h / 36);
		if (fs > 16) fs = 16;
		if (fs < 6) fs = 6;
		document.body.style.fontSize = fs + 'px';
		var guard = 0;
		while (fs > 6 && guard++ < 12 && (box.offsetHeight + 6 > h || box.scrollWidth > w)) {
			fs--;
			document.body.style.fontSize = fs + 'px';
		}
	}
	document.documentElement.style.overflow = 'hidden';
	document.body.style.overflow = 'hidden';
	fit();
	window.onresize = fit;
	setTimeout(fit, 300);
	setTimeout(fit, 1200);
	var imgs = box.getElementsByTagName('img');
	for (var n = 0; n < imgs.length; n++) imgs[n].onload = fit;
})();
